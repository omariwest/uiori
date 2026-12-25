// Network-enabled local verification of the exact pinned archive, no accounts or paid API.
import {readFile} from "node:fs/promises";
import {createHash} from "node:crypto";
import {join} from "node:path";
import {archiveSpec,ingestShadow,exampleAccount,checkShadow,runShadow,evidenceSummary,verifyArchiveSolverCatalog} from "./shadow.mjs";
const root="https://raw.githubusercontent.com/TopMarx/fpl/"+archiveSpec.officialCommit+"/data/2026/";
const fr="https://raw.githubusercontent.com/zaki2993/fpl-forecast/"+archiveSpec.forecastCommit+"/docs/";
const files={bootstrap:"fpl-bootstrap_2026.json",fixtures:"fpl-fixtures_2026.json",manifest:"fetch-manifest.json",csv:"predictions.csv",meta:"team.json"};
const urls=Object.fromEntries(Object.entries(files).map(([k,v])=>[k,(["csv","meta"].includes(k)?fr:root)+v]));
const dir=process.argv[2],raw={};
for(const [k,name] of Object.entries(files)){
 let b;if(dir)b=await readFile(join(dir,name));else{const r=await fetch(urls[k],{signal:AbortSignal.timeout(25000)});if(!r.ok)throw Error("HTTP "+r.status+" "+k);b=Buffer.from(await r.arrayBuffer());}
 const hash=createHash("sha1").update(Buffer.from("blob "+b.length+"\0")).update(b).digest("hex");
 if(hash!==archiveSpec.hashes[k])throw Error("Wrong pinned blob "+k);
 raw[k]=b.toString("utf8");
}
const b={mode:"ARCHIVE",asOf:archiveSpec.asOf,officialCapturedAt:JSON.parse(raw.manifest).last_run,bootstrap:JSON.parse(raw.bootstrap),fixtures:JSON.parse(raw.fixtures),csv:raw.csv,meta:JSON.parse(raw.meta),sourceRefs:{hashes:archiveSpec.hashes}};
const market=ingestShadow(b),account=exampleAccount(market,b.meta),tests=[];
const check=(name,fn)=>{try{if(!fn())throw Error("assertion false");tests.push({name,pass:true});}catch(e){tests.push({name,pass:false,error:e.message});}};
const throws=f=>{try{f();return false;}catch{return true;}};
check("real market 686/686",()=>market.marketReady&&market.coverage.valid===686&&market.coverage.official===686&&!market.decisionAuthorized);
check("example budget and FT",()=>account.owned.length===15&&account.bankTenths===0&&account.freeTransfers===2);
check("archived research only after deadline",()=>!checkShadow(market,account,"2026-12-27T00:00:00Z").decisionAuthorized);
check("current closed deadline rejected",()=>throws(()=>checkShadow({...market,mode:"CURRENT"},account,"2026-12-26T11:00:00Z")));
check("current stale official capture rejected",()=>throws(()=>checkShadow({...market,mode:"CURRENT"},account,"2026-12-26T10:00:00Z")));
check("current within window remains blocked for execution",()=>!checkShadow({...market,mode:"CURRENT"},account,b.asOf).decisionAuthorized);
check("old official capture blocked",()=>!ingestShadow({...b,officialCapturedAt:"2026-12-22T12:48:32Z"}).marketReady);
check("wrong next GW rejected",()=>throws(()=>ingestShadow({...b,bootstrap:{...b.bootstrap,events:b.bootstrap.events.map(e=>({...e,is_next:false}))}})));
check("missing selling price rejected",()=>throws(()=>checkShadow(market,{...account,owned:account.owned.map((o,i)=>i?o:{id:o.id})})));
check("already-made transfer rejected",()=>throws(()=>checkShadow(market,{...account,alreadyMadeTransfers:1})));
check("blocked market rejected",()=>throws(()=>runShadow({...market,marketReady:false},account,{kind:"transfer",maxTransfers:1})));
const t=runShadow(market,account,{kind:"transfer",maxTransfers:1});
check("one FT actual replay exact",()=>t.result.searchComplete&&t.result.nodes===2518&&Math.abs(t.result.baseline.score-281.96)<1e-7&&Math.abs(t.result.rankings[1][0].score-283.35)<1e-7);
const s=runShadow(market,account,{kind:"strategy",credit:1});
check("nine baseline strategies completed",()=>Object.keys(s.results).length===9&&Object.values(s.results).every(r=>r.status==="EXACT_WITHIN_CATALOG"));
check("all research execution blockers remain",()=>!s.decisionAuthorized&&s.executionBlockers.includes("EXPECTED_MINUTES_MISSING")&&s.executionBlockers.includes("TRANSFER_GATES_NOT_COMPLETE"));
const load=async name=>JSON.parse(await readFile(new URL("../docs/research/"+name,import.meta.url),"utf8"));
const c=await load("v5-task6-archive-solver-catalog.json"),extra=verifyArchiveSolverCatalog(market,account,c);
check("five solver squads revalidated",()=>extra.length===5);
check("changed account invalidates solver",()=>throws(()=>verifyArchiveSolverCatalog(market,{...account,bankTenths:1},c)));
check("changed source invalidates solver",()=>throws(()=>verifyArchiveSolverCatalog({...market,sourceRefs:{hashes:{...archiveSpec.hashes,csv:"bad"}}},account,c)));
check("changed solver objective rejected",()=>throws(()=>verifyArchiveSolverCatalog(market,account,{...c,entries:c.entries.map((e,i)=>i?e:{...e,objective:e.objective+1})})));
check("current solver reuse rejected",()=>throws(()=>verifyArchiveSolverCatalog({...market,mode:"CURRENT"},account,c)));
const e=runShadow(market,account,{kind:"strategy",credit:1,extraSquads:extra});
check("solver-enriched strategy exact within catalog",()=>e.catalog.squads.length===27&&Object.values(e.results).every(r=>r.status==="EXACT_WITHIN_CATALOG")&&Math.abs(e.results.unrestricted.results[0].objective-294.95)<1e-7&&!e.decisionAuthorized);
const summary=evidenceSummary(await load("v5-task5-gw15-results.json"),await load("v5-task5-gw16-results.json"),await load("v5-task5-gw17-holdout-decisions.json"));
check("frozen actual evidence summary matches",()=>summary.rows[0].policy==="STRATEGY"&&summary.rows[0].mean===151&&summary.accounts===10&&summary.holdoutStatus==="FROZEN — NOT SCORED");
console.log(JSON.stringify({tests,passed:tests.filter(t=>t.pass).length,total:tests.length,decisionAuthorized:false},null,2));
if(tests.some(t=>!t.pass))process.exitCode=1;
