// Run the registered replay in two independent phases. No API writes.
import {readFile,writeFile} from "node:fs/promises";
import {createHash} from "node:crypto";
import {replayMarket,seedAccounts,decide,scoreDecision,replayTests,policies} from "./competitive-replay.mjs";
const fail=x=>{throw Error(x)};
function blobHash(b){return createHash("sha1").update(Buffer.from("blob "+b.length+"\0")).update(b).digest("hex");}
async function load(spec,json=true){
 if(!spec||typeof spec.path!=="string"||!/^[a-f0-9]{40}$/.test(spec.sha??"")||!/^[a-f0-9]{40}$/.test(spec.commit??""))fail("Pinned archive path, Git blob SHA and commit required");
 const b=await readFile(spec.path);if(blobHash(b)!==spec.sha)fail("Archive blob mismatch "+spec.path);
 return json?JSON.parse(b.toString("utf8")):b.toString("utf8");
}
function exactKeys(obj,allowed){if(!obj||Object.keys(obj).some(k=>!allowed.includes(k)))fail("Unexpected config fields");}
const [phase,configPath,outputPath]=process.argv.slice(2);
if(phase==="--self-test"){const t=replayTests();console.log(JSON.stringify(t,null,2));if(t.some(x=>!x.pass))process.exitCode=1;}
else {
 if(!configPath||!outputPath)fail("Usage: node fpl/v5/run-competitive.mjs decide|score CONFIG.json OUTPUT.json");
 const config=JSON.parse(await readFile(configPath,"utf8"));
 let result;
 if(phase==="decide"){
  exactKeys(config,["meta","csv","bootstrap","fixtures","manifest","asOf","previousDecisionPath"]);
  const [meta,csv,bootstrap,fixtures,manifest]=await Promise.all([load(config.meta),load(config.csv,false),load(config.bootstrap),load(config.fixtures),load(config.manifest)]);
  const market=replayMarket({meta,csv,bootstrap,fixtures,manifest,asOf:config.asOf});
  const previous=config.previousDecisionPath?JSON.parse(await readFile(config.previousDecisionPath,"utf8")):null;
  if(previous&&(previous.gw!==market.gameweek-1||previous.season!==market.season||previous.mode!=="RETROSPECTIVE_POLICY_REPLAY_FROZEN_INPUTS_NOT_LIVE_DECISIONS"))fail("Invalid previous decision");
  const seed=previous?null:seedAccounts(market,meta),decisions={};
  for(const k of ["A","B"]){decisions[k]={};for(const policy of policies){decisions[k][policy]=decide(market,previous?previous.decisions[k][policy].nextState:seed[k],policy);}}
  const sourceBlobs=Object.fromEntries(["meta","csv","bootstrap","fixtures","manifest"].map(k=>[k,config[k].sha]));
  const sourceCommits=Object.fromEntries(["meta","csv","bootstrap","fixtures","manifest"].map(k=>[k,config[k].commit]));
  const codeBlobs={};for(const name of ["competitive-replay.mjs","market.mjs","search-market.mjs","strategy.mjs","run-competitive.mjs"]){codeBlobs[name]=blobHash(await readFile(new URL(name,import.meta.url)));}
  result={mode:"RETROSPECTIVE_POLICY_REPLAY_FROZEN_INPUTS_NOT_LIVE_DECISIONS",season:market.season,gw:market.gameweek,asOf:config.asOf,sourceBlobs,sourceCommits,codeBlobs,conflicts:market.conflicts,seed,decisions};
 }else if(phase==="score"){
  exactKeys(config,["decisionsPath","bootstrap","postBootstrap","postManifest","live"]);
  const d=JSON.parse(await readFile(config.decisionsPath,"utf8"));
  if(d.mode!=="RETROSPECTIVE_POLICY_REPLAY_FROZEN_INPUTS_NOT_LIVE_DECISIONS")fail("Invalid replay decision");
  const [pre,post,manifest,live]=await Promise.all([load(config.bootstrap),load(config.postBootstrap),load(config.postManifest),load(config.live)]);
  if((d.sourceBlobs.bootstrap??d.sourceBlobs["data/2026/fpl-bootstrap_2026.json"])!==config.bootstrap.sha)fail("Pre bootstrap differs from decision");
  const event=pre.events.find(e=>e.id===d.gw);
  if(!event||!manifest.completed||manifest.last_closed_gw<d.gw||Date.parse(manifest.last_run)<=Date.parse(event.deadline_time))fail("Unverified outcome");
  const positions=["GKP","DEF","MID","FWD"],market={players:pre.elements.map(p=>({id:p.id,code:p.code,position:positions[p.element_type-1],teamId:p.team}))};
  const results={};for(const k of ["A","B"]){results[k]={};for(const policy of policies)results[k][policy]=scoreDecision(market,d.decisions[k][policy],post,live);}
  result={gw:d.gw,decisionBlob:blobHash(await readFile(config.decisionsPath)),outcomeCommit:config.live.commit,outcomeBlob:config.live.sha,postBootstrapBlob:config.postBootstrap.sha,postManifestBlob:config.postManifest.sha,results};
 }else fail("Unknown phase");
 await writeFile(outputPath,JSON.stringify(result,null,2)+"\n",{flag:"wx"});
 console.log("Saved "+outputPath+" ("+phase+")");
}
