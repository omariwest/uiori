// Synthetic runtime transport tests. No account credentials, external feeds or paid services.
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {request} from "node:http";
import {pathToFileURL} from "node:url";
import {fetchCurrent,makeServer} from "./local-bridge.mjs";
export const clock=()=>"2026-12-26T08:00:00Z";
export function fixture(){
 const gws=[17,18,19,20,21],teams=Array.from({length:20},(_,i)=>({id:i+1,short_name:"T"+String.fromCharCode(65+i)}));
 const elements=Array.from({length:500},(_,i)=>({id:i+1,code:10000+i,team:i%20+1,element_type:i%4+1,now_cost:50,status:"a",web_name:"Test "+(i+1),ep_next:"2"}));
 // Rotate positional assignment independently of club so a legal 15 can be selected.
 elements.forEach((p,i)=>p.element_type=Math.floor(i/20)%4+1);
 const fixtures=gws.flatMap((event,j)=>Array.from({length:10},(_,i)=>({id:j*10+i+1,event,team_h:i*2+1,team_a:i*2+2})));
 const meta={season:"2026-27",next_gw:17,status:"ok",run_id:"SYNTHETIC_RUNTIME_TEST",model_version:"synthetic",deadline:"2026-12-26T11:00:00Z",snapshot_time:"2026-12-26T06:00:00Z",updated:"2026-12-26T06:01:00Z",gws};
 const bootstrap={teams,elements,events:[{id:17,is_next:true,finished:false,data_checked:false,deadline_time:meta.deadline}]};
 const head=["element","code","price","start_0","position","club_short","status","buyable","run_id","next_gw",...gws.flatMap((_,i)=>["pred_"+i,"opp_"+i]),"pred_3gw","pred_5gw"];
 const csv=[head.join(","),...elements.map(p=>{const opp=teams[(p.team%2?p.team+1:p.team-1)-1].short_name+" ("+(p.team%2?"H":"A")+")";return [p.id,p.code,5,90,["GKP","DEF","MID","FWD"][p.element_type-1],teams[p.team-1].short_name,"a","True",meta.run_id,17,...gws.flatMap(()=>[2,opp]),6,10].join(",");})].join("\n")+"\n";
 return {bootstrap,fixtures,meta,csv};
}
export function fakeFetcher(data=fixture(),calls=[]){return async(url,opts)=>{const k=url.includes("bootstrap-static")?"bootstrap":url.endsWith("/fixtures/")?"fixtures":url.endsWith("predictions.csv")?"csv":url.endsWith("team.json")?"meta":null;assert(k);assert.equal(opts.credentials,"omit");assert.equal(opts.redirect,"error");calls.push(k);return new Response(k==="csv"?data.csv:JSON.stringify(data[k]),{status:200});};}
export async function startFixtureServer(){const server=makeServer({current:()=>fetchCurrent({fetcher:fakeFetcher(),clock})});await new Promise(r=>server.listen(0,"127.0.0.1",r));return {server,url:"http://127.0.0.1:"+server.address().port};}
async function main(){
 const tests=[],check=async(name,f)=>{await f();tests.push({name,pass:true});};
 const calls=[],data=fixture(),payload=await fetchCurrent({fetcher:fakeFetcher(data,calls),clock});
 await check("four fixed feeds and 500/500 validated rows",()=>{assert.deepEqual(calls.sort(),["bootstrap","csv","fixtures","meta"]);assert.equal(payload.coverage.valid,500);assert.equal(payload.marketReady,true);assert.equal(payload.decisionAuthorized,false);});
 await check("source digests and retrieval labels",()=>{assert.equal(payload.bundle.sourceRefs.sources.csv.sha256,createHash("sha256").update(data.csv).digest("hex"));assert.equal(payload.bundle.officialCapturedAt,clock());});
 await check("single price conflict quarantinable but strict market blocked",async()=>{const d=fixture();d.bootstrap.elements[0].now_cost++;const x=await fetchCurrent({fetcher:fakeFetcher(d),clock});assert.equal(x.coverage.valid,499);assert.equal(x.marketReady,false);});
 await check("stale forecast stays blocked",async()=>{const d=fixture();d.meta.snapshot_time="2026-12-24T06:00:00Z";d.meta.updated="2026-12-24T06:01:00Z";const x=await fetchCurrent({fetcher:fakeFetcher(d),clock});assert(x.blockers.includes("STALE_PROJECTION"));});
 await check("wrong gameweek refuses ingestion",async()=>{const d=fixture();d.bootstrap.events[0].is_next=false;await assert.rejects(fetchCurrent({fetcher:fakeFetcher(d),clock}),/next Gameweek/);});
 await check("HTTP failure does not substitute",async()=>assert.rejects(fetchCurrent({fetcher:async()=>new Response("unavailable",{status:503}),clock}),/HTTP 503/));
 await check("oversize response refused",async()=>assert.rejects(fetchCurrent({fetcher:async()=>new Response("x",{headers:{"content-length":"13000000"}}),clock}),/too large/));
 const {server,url}=await startFixtureServer();
 const raw=(path,headers={},method="GET")=>new Promise((resolve,reject)=>{const req=request(url+path,{headers,method},res=>{res.resume();res.on("end",()=>resolve(res.statusCode));});req.on("error",reject);req.end();});
 try{
 await check("local HTTP serves actual validated bundle",async()=>{const r=await fetch(url+"/fpl/v5/current-data"),j=await r.json();assert.equal(r.status,200);assert.equal(j.coverage.valid,500);assert.equal(j.decisionAuthorized,false);assert.equal(r.headers.get("cache-control"),"no-store");assert(r.headers.get("content-security-policy").includes("frame-ancestors 'none'"));});
 await check("root redirects locally",async()=>assert.equal((await fetch(url,{redirect:"manual"})).headers.get("location"),"/fpl/v5/"));
 await check("foreign Host denied",async()=>assert.equal(await raw("/fpl/v5/current-data",{Host:"evil.example"}),403));
 await check("foreign Origin denied",async()=>assert.equal(await raw("/fpl/v5/current-data",{Origin:"https://evil.example"}),403));
 await check("cross-site request denied",async()=>assert.equal(await raw("/fpl/v5/current-data",{"Sec-Fetch-Site":"cross-site"}),403));
 await check("POST denied",async()=>assert.equal(await raw("/fpl/v5/current-data",{},"POST"),405));
 await check("private solver source not served",async()=>assert.equal(await raw("/fpl/v5/squad_milp.py"),404));
 await check("path traversal not served",async()=>assert.equal(await raw("/fpl/v5/%2e%2e%2fapp.js"),404));
 await check("allowlisted market module MIME",async()=>{const r=await fetch(url+"/fpl/v5/market.mjs");assert.equal(r.status,200);assert.match(r.headers.get("content-type"),/javascript/);});
 }finally{await new Promise(r=>server.close(r));}
 let release,entered;const gate=new Promise(r=>release=r),entry=new Promise(r=>entered=r),s=makeServer({current:async()=>{entered();await gate;throw Error("synthetic upstream failure");}});await new Promise(r=>s.listen(0,"127.0.0.1",r));const u="http://127.0.0.1:"+s.address().port+"/fpl/v5/current-data";
 try{const first=fetch(u);await entry;await check("concurrent request rate-limited",async()=>assert.equal((await fetch(u)).status,429));release();await check("upstream error returned 502 without fallback",async()=>{const r=await first,j=await r.json();assert.equal(r.status,502);assert.equal(j.decisionAuthorized,false);assert(!j.bundle);});}finally{release();await new Promise(r=>s.close(r));}
 console.log(JSON.stringify({tests,passed:tests.length,syntheticPlayers:500,decisionAuthorized:false},null,2));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){if(process.argv[2]==="--serve-fixture"){const {url}=await startFixtureServer();console.log(url);}else await main();}
