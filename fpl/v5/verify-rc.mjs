// Verify the exact RC1 file lock, then optionally run portable local tests.
import {readFile} from "node:fs/promises";
import {createHash} from "node:crypto";
import {fileURLToPath} from "node:url";
import {spawnSync} from "node:child_process";
import {releaseStatus} from "./release-status.mjs";
const root=new URL("../../",import.meta.url);
const lock=JSON.parse(await readFile(new URL("./release-lock.json",import.meta.url),"utf8"));
if(lock.releaseId!==releaseStatus().releaseId||lock.decisionAuthorized!==false||!Array.isArray(lock.files)||!lock.files.length)throw Error("Invalid release lock");
const mismatches=[],seen=new Set();
for(const entry of lock.files){
 if(!/^fpl\/[a-zA-Z0-9_.\/-]+$/.test(entry.path)||entry.path.split("/").includes("..")||seen.has(entry.path)||!/^[0-9a-f]{40}$/.test(entry.blob))throw Error("Invalid lock entry");
 seen.add(entry.path);
 try{const b=await readFile(new URL(entry.path,root));const actual=createHash("sha1").update("blob "+b.length+"\0").update(b).digest("hex");if(actual!==entry.blob)mismatches.push({path:entry.path,expected:entry.blob,actual});}
 catch(e){mismatches.push({path:entry.path,error:String(e.message??e)});}
}
const tests=[];
if(!mismatches.length&&process.argv.includes("--run")){
 const tasks=[
 ["search",process.execPath,["fpl/v5/run-search.mjs","--self-test"]],
 ["strategy",process.execPath,["fpl/v5/run-strategy.mjs","--self-test"]],
 ["benchmark",process.execPath,["fpl/v5/run-benchmark.mjs","--self-test"]],
 ["ensemble",process.execPath,["fpl/v5/ensemble-self-test.mjs"]],
 ["competitive",process.execPath,["fpl/v5/run-competitive.mjs","--self-test"]],
 ["integrated",process.execPath,["fpl/v5/rc-integration-test.mjs"]],
 ["http",process.execPath,["fpl/v5/runtime-smoke.mjs"]],
 ["solver",process.execPath,["fpl/v5/solver-runtime-test.mjs"]]
 ];
 if(process.argv.includes("--browser"))tasks.push(["browser",process.env.OR1_PYTHON||"python3",["fpl/v5/browser-runtime-test.py"]]);
 for(const [name,cmd,args] of tasks){const r=spawnSync(cmd,args,{cwd:fileURLToPath(root),encoding:"utf8",timeout:240000,maxBuffer:4*1024*1024});tests.push({name,pass:r.status===0&&!r.error,status:r.status,error:r.error?.message??null,stdout:r.stdout?.slice(-24000)??"",stderr:r.stderr?.slice(-12000)??""});}
}
console.log(JSON.stringify({release:releaseStatus(),checkedFiles:lock.files.length,integrityPassed:mismatches.length===0,mismatches,tests,productionReady:false,decisionAuthorized:false},null,2));
if(mismatches.length||tests.some(t=>!t.pass))process.exitCode=1;
