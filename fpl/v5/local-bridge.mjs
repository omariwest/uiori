// Local-only, dependency-free same-origin bridge. Never accepts account credentials.
import {createServer} from "node:http";
import {readFile} from "node:fs/promises";
import {createHash} from "node:crypto";
import {fileURLToPath,pathToFileURL} from "node:url";
import {ingestShadow} from "./shadow.mjs";
const urls=Object.freeze({
 bootstrap:"https://fantasy.premierleague.com/api/bootstrap-static/",
 fixtures:"https://fantasy.premierleague.com/api/fixtures/",
 csv:"https://raw.githubusercontent.com/zaki2993/fpl-forecast/master/docs/predictions.csv",
 meta:"https://raw.githubusercontent.com/zaki2993/fpl-forecast/master/docs/team.json"
});
const cap=12*1024*1024;
const sha=b=>createHash("sha256").update(b).digest("hex");
export async function fetchCurrent({fetcher=fetch,clock=()=>new Date().toISOString()}={}){
 const responses=await Promise.all(Object.entries(urls).map(async ([key,url])=>{
  const r=await fetcher(url,{signal:AbortSignal.timeout(20000),redirect:"error",credentials:"omit",headers:{accept:key==="csv"?"text/plain":"application/json"}});
  if(!r.ok)throw Error(key+" HTTP "+r.status);
  if(Number(r.headers.get("content-length"))>cap)throw Error(key+" response too large");
  if(!r.body)throw Error(key+" empty response");
  const reader=r.body.getReader(),chunks=[];let size=0;
  try{for(;;){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>cap){await reader.cancel();throw Error(key+" response too large");}chunks.push(Buffer.from(value));}}finally{reader.releaseLock();}
  const body=Buffer.concat(chunks);
  return [key,{text:body.toString("utf8"),sha256:sha(body),retrievedAt:clock(),url}];
 }));
 const raw=Object.fromEntries(responses),asOf=clock();
 const sourceRefs={kind:"LOCAL_FIXED_PUBLIC_ENDPOINT_BRIDGE",officialTimestampKind:"Retrieval, not upstream generation",sources:Object.fromEntries(responses.map(([k,{text,...v}])=>[k,v]))};
 const bundle={mode:"CURRENT",asOf,officialCapturedAt:[raw.bootstrap.retrievedAt,raw.fixtures.retrievedAt].sort()[0],bootstrap:JSON.parse(raw.bootstrap.text),fixtures:JSON.parse(raw.fixtures.text),csv:raw.csv.text,meta:JSON.parse(raw.meta.text),sourceRefs};
 const market=ingestShadow(bundle);
 // A complete but blocked snapshot is useful for diagnosis, never authorization.
 return {bundle,coverage:market.coverage,blockers:market.blockers,marketReady:market.marketReady,decisionAuthorized:false};
}
const files=new Map([
 ...["index.html","shadow.css","dashboard.mjs","shadow-worker.mjs","shadow.mjs","market.mjs","search-market.mjs","strategy.mjs","route-gates.mjs","research-scope.mjs","availability-lineup.mjs","decision-safeguards.mjs","availability-strategy.mjs","qualified-search.mjs","solver-bundle.mjs","release-status.mjs"].map(x=>["/fpl/v5/"+x,new URL(x,import.meta.url)]),
 ...["v5-task5-gw15-results.json","v5-task5-gw16-results.json","v5-task5-gw17-holdout-decisions.json","v5-task6-archive-solver-catalog.json","v5-gw17-team-process.json"].map(x=>["/fpl/docs/research/"+x,new URL("../docs/research/"+x,import.meta.url)])
]);
const types={html:"text/html; charset=utf-8",css:"text/css; charset=utf-8",mjs:"text/javascript; charset=utf-8",json:"application/json; charset=utf-8"};
export function makeServer({current=fetchCurrent}={}){
 let active=false;
 return createServer(async(req,res)=>{
  res.setHeader("Cache-Control","no-store");
  res.setHeader("X-Content-Type-Options","nosniff");
  res.setHeader("Referrer-Policy","no-referrer");
  res.setHeader("Content-Security-Policy","default-src 'self'; script-src 'self'; style-src 'self'; worker-src 'self'; connect-src 'self' https://raw.githubusercontent.com https://fantasy.premierleague.com; object-src 'none'; base-uri 'none'; frame-ancestors 'none'");
  const host=req.headers.host??"";
  const answer=(status,body,type="application/json; charset=utf-8")=>{res.writeHead(status,{"Content-Type":type});res.end(typeof body==="string"||Buffer.isBuffer(body)?body:JSON.stringify(body));};
  if(!/^(127\.0\.0\.1|localhost)(:\d+)?$/.test(host)||req.headers.origin&&req.headers.origin!=="http://"+host||req.headers["sec-fetch-site"]==="cross-site")return answer(403,{error:"Local origin only"});
  if(req.method!=="GET")return answer(405,{error:"GET only"});
  const path=req.url;
  if(path==="/"){res.writeHead(302,{Location:"/fpl/v5/"});res.end();return;}
  if(path==="/fpl/v5/current-data"){
   if(active)return answer(429,{error:"A current-data request is already active"});
   active=true;
   try{return answer(200,await current());}catch(e){return answer(502,{error:String(e.message??e),decisionAuthorized:false});}finally{active=false;}
  }
  const key=path==="/fpl/v5/"?"/fpl/v5/index.html":path,file=files.get(key);
  if(!file)return answer(404,{error:"Not found"});
  try{return answer(200,await readFile(file),types[key.split(".").pop()]);}catch{return answer(404,{error:"Not found"});}
 });
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 const port=Number(process.argv[2]??8000);
 if(!Number.isInteger(port)||port<1024||port>65535)throw Error("Port must be 1024–65535");
 makeServer().listen(port,"127.0.0.1",()=>console.log("OR1 research only: http://127.0.0.1:"+port+"/fpl/v5/"));
}
