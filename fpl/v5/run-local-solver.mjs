// Local, private SciPy/HiGHS orchestration. No service, network or account writes.
import {readFile,writeFile,mkdtemp,rm} from "node:fs/promises";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {fileURLToPath} from "node:url";
import {createHash} from "node:crypto";
import {spawnSync} from "node:child_process";
import {solverSignature,verifySolverBundle} from "./solver-bundle.mjs";
const [marketPath,accountPath,policyPath,output]=process.argv.slice(2);
if(!marketPath||!accountPath||!policyPath||!output)throw Error("Usage: node fpl/v5/run-local-solver.mjs MARKET.json ACCOUNT.json POLICY.json OUTPUT.json");
const read=async p=>JSON.parse(await readFile(p,"utf8"));
const [market,account,policy]=await Promise.all([marketPath,accountPath,policyPath].map(read));
if(market.decisionAuthorized!==false||!["ARCHIVE","CURRENT"].includes(market.mode))throw Error("Explicit research market required");
if(market.mode==="CURRENT"){const now=Date.now();if(!Number.isFinite(Date.parse(market.deadline))||now>=Date.parse(market.deadline)||[market.retrievedAt,market.officialCapturedAt,market.forecastSnapshotAt].some(x=>!Number.isFinite(Date.parse(x))||Date.parse(x)>now||now-Date.parse(x)>86400000))throw Error("Current market stale or deadline closed");}
const signature=solverSignature(market,account),objectives=policy.objectives;
if(!Array.isArray(objectives)||!objectives.length||objectives.length>10||new Set(objectives.map(x=>x.label)).size!==objectives.length)throw Error("Supply 1–10 unique static objectives");
const seconds=policy.timeLimitSeconds??60;
if(!Number.isInteger(seconds)||seconds<1||seconds>300)throw Error("Invalid solver time limit");
const python=process.env.OR1_PYTHON||"python3",solverPath=fileURLToPath(new URL("./squad_milp.py",import.meta.url)),bytes=await readFile(solverPath),codeBlob=createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex");
const dir=await mkdtemp(join(tmpdir(),"or1-solver-")),entries=[],failures=[];
try{
 const marketFile=join(dir,"market.json"),accountFile=join(dir,"account.json"),weeksFile=join(dir,"weeks.json");
 await writeFile(marketFile,JSON.stringify(market),{mode:0o600});await writeFile(accountFile,JSON.stringify(account),{mode:0o600});
 // Pass explicit time limit via the Python API; no shell or user-supplied code.
 const script="import sys,json;sys.path.insert(0,sys.argv[1]);from squad_milp import solve;print(json.dumps(solve(*[json.load(open(p,encoding='utf-8')) for p in sys.argv[2:5]],time_limit=int(sys.argv[5]))))";
 for(const o of objectives){
  if(typeof o.label!=="string"||!o.label.trim()||!Array.isArray(o.weeks)||!o.weeks.length||new Set(o.weeks.map(w=>w.gw)).size!==o.weeks.length||o.weeks.some(w=>!market.horizons.includes(w.gw)||!["NONE","TC","BB"].includes(w.chip??"NONE")||!Number.isFinite(w.weight??1)||(w.weight??1)<=0))throw Error("Invalid objective");
  await writeFile(weeksFile,JSON.stringify(o.weeks),{mode:0o600});
  const r=spawnSync(python,["-c",script,fileURLToPath(new URL(".",import.meta.url)),marketFile,accountFile,weeksFile,String(seconds)],{encoding:"utf8",timeout:(seconds+30)*1000,maxBuffer:1024*1024});
  if(r.error||r.status!==0){failures.push({label:o.label,reason:r.error?.message??"Solver process failed"});continue;}
  const result=JSON.parse(r.stdout);
  if(!result.optimal&&!(policy.allowIncumbent===true&&result.status===1&&result.squad)){failures.push({label:o.label,reason:"No accepted solver incumbent",status:result.status});continue;}
  entries.push({label:o.label,weeks:o.weeks,result});
 }
 if(!entries.length)throw Error("No accepted solver candidates: "+JSON.stringify(failures));
 const bundle={mode:"STATIC_SOLVER_CANDIDATES_RESEARCH",signature,solver:{name:"SciPy/HiGHS",codeBlob},entries,failures,decisionAuthorized:false};
 verifySolverBundle(market,account,bundle,{allowIncumbent:policy.allowIncumbent===true});
 if(market.mode==="CURRENT"&&(Date.now()>=Date.parse(market.deadline)||[market.retrievedAt,market.officialCapturedAt,market.forecastSnapshotAt].some(x=>Date.now()-Date.parse(x)>86400000)))throw Error("Market expired during solve");
 await writeFile(output,JSON.stringify(bundle,null,2)+"\n",{flag:"wx",mode:0o600});
 console.log(JSON.stringify({accepted:entries.length,failed:failures.length,output,decisionAuthorized:false}));
}finally{await rm(dir,{recursive:true,force:true});}
