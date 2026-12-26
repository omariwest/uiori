// Run the real Node/Python CLI on a known small synthetic market. No network.
import assert from "node:assert/strict";
import {mkdtemp,writeFile,readFile,rm,stat} from "node:fs/promises";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {fileURLToPath} from "node:url";
import {spawnSync} from "node:child_process";
import {createHash} from "node:crypto";
const dir=await mkdtemp(join(tmpdir(),"or1-cli-test-")),tests=[];
const check=(name,f)=>{f();tests.push({name,pass:true});};
const runner=fileURLToPath(new URL("./run-local-solver.mjs",import.meta.url));
try{
 const players=[],owned=[];
 for(const [pos,count] of [["GKP",2],["DEF",5],["MID",5],["FWD",3]])for(let k=0;k<count+1;k++){const id=players.length+1;players.push({id,position:pos,teamId:id%8+1,buyPriceTenths:k<count?50:51,projection:{buyable:true,xp:[{gw:17,xp:(id*7)%13-2},{gw:18,xp:(id*3)%11-1}]}});if(k<count)owned.push({id,sellPriceTenths:50});}
 const market={marketReady:true,blockers:[],decisionAuthorized:false,mode:"ARCHIVE",season:2026,gameweek:17,horizons:[17,18],players},account={owned,bankTenths:2,freeTransfers:2,unusedChips:["FH","WC","TC","BB"]},policy={objectives:[{label:"twoGW",weeks:[{gw:17},{gw:18}]},{label:"TC",weeks:[{gw:17,chip:"TC"}]},{label:"BB",weeks:[{gw:17,chip:"BB"}]}],timeLimitSeconds:30};
 const file=n=>join(dir,n+".json"),put=(n,v)=>writeFile(file(n),JSON.stringify(v));
 await Promise.all([put("market",market),put("account",account),put("policy",policy)]);
 const run=(out="bundle",env=process.env,marketName="market")=>spawnSync(process.execPath,[runner,file(marketName),file("account"),file("policy"),file(out)],{encoding:"utf8",env,timeout:180000});
 const first=run();if(first.status!==0)throw Error(first.stderr||first.error?.message||"Solver CLI failed");
 const bytes=await readFile(file("bundle")),b=JSON.parse(bytes),solverBytes=await readFile(new URL("./squad_milp.py",import.meta.url)),expectedBlob=createHash("sha1").update("blob "+solverBytes.length+"\0").update(solverBytes).digest("hex");
 check("real Node-to-Python runner returned 3 verified objectives",()=>assert.deepEqual(b.entries.map(e=>[e.label,e.result.objective,e.result.mipGap]),[["twoGW",154,0],["TC",87,0],["BB",81,0]]));
 check("all outputs research-only and solver hash matches local bytes",()=>{assert.equal(b.decisionAuthorized,false);assert(b.entries.every(e=>e.result.decisionAuthorized===false));assert.equal(b.solver.codeBlob,expectedBlob);});
 const mode=(await stat(file("bundle"))).mode&0o777;if(process.platform!=="win32")check("private output permissions",()=>assert.equal(mode,0o600));
 const duplicate=run();check("overwrite refused",()=>{assert.notEqual(duplicate.status,0);assert.match(duplicate.stderr,/EEXIST/);});
 const unchanged=await readFile(file("bundle"));check("existing bundle unchanged",()=>assert.equal(createHash("sha256").update(unchanged).digest("hex"),createHash("sha256").update(bytes).digest("hex")));
 await put("stale",{...market,mode:"CURRENT",deadline:"2020-01-01T00:00:00Z",retrievedAt:"2019-12-31T00:00:00Z",officialCapturedAt:"2019-12-31T00:00:00Z",forecastSnapshotAt:"2019-12-31T00:00:00Z"});
 const stale=run("stale-output",process.env,"stale");check("stale current inputs refused",()=>{assert.notEqual(stale.status,0);assert.match(stale.stderr,/stale|deadline closed/);});
 const missing=run("missing-python",{...process.env,OR1_PYTHON:join(dir,"no-such-python")});check("missing Python fails closed",()=>{assert.notEqual(missing.status,0);assert.match(missing.stderr,/No accepted solver candidates/);});
 console.log(JSON.stringify({tests,passed:tests.length,objectives:b.entries.map(e=>({label:e.label,objective:e.result.objective,mipGap:e.result.mipGap})),decisionAuthorized:false},null,2));
}finally{await rm(dir,{recursive:true,force:true});}
