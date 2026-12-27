// Private post-RC1 availability intake and acquisition queue. No account writes.
import {readFile,writeFile} from "node:fs/promises";
import {availabilityQueue,availabilityQueueTests} from "./availability-queue.mjs";
import {availabilityEvidenceTests,attachAvailability} from "./current-availability-evidence.mjs";
import {checkShadow} from "./shadow.mjs";
if(process.argv[2]==="--self-test"){
 const sample={decisionAuthorized:false,players:[{id:1,blockers:[],ledger:[{expectedMinutes:78}]},{id:2,blockers:["CONFLICT"],ledger:[{expectedMinutes:60}]}]};
 const p={in:1,out:2,inGateStartPct:90,inRepeatable:null,or1Review:null,inLedger:[{expectedMinutes:99}],outLedger:[{}]};
 const x=attachAvailability(sample,[p])[0];
 const tests=[...availabilityEvidenceTests(),...availabilityQueueTests(),{name:"attach replaces unverified manual availability, retains references and null reviews",pass:x.inLedger[0].expectedMinutes===78&&x.outLedger.length===0&&x.inGateStartPct===90&&x.outGateStartPct===null&&x.inRepeatable===null&&x.or1Review===null},{name:"attachment rejects duplicate pair",pass:(()=>{try{attachAvailability(sample,[p,p]);return false}catch{return true}})()}];
 console.log(JSON.stringify({tests,passed:tests.filter(t=>t.pass).length,total:tests.length,decisionAuthorized:false},null,2));if(tests.some(t=>!t.pass))process.exitCode=1;
}else{
 const [marketPath,accountPath,policyPath,output]=process.argv.slice(2);
 if(!marketPath||!accountPath||!policyPath||!output)throw Error("Usage: node fpl/v5/run-availability-queue.mjs MARKET.json ACCOUNT.json POLICY.json OUTPUT.json");
 const read=async p=>JSON.parse(await readFile(p,"utf8"));
 const [market,account,policy]=await Promise.all([marketPath,accountPath,policyPath].map(read));
 const now=market.mode==="ARCHIVE"?policy.now??market.retrievedAt:new Date().toISOString();
 checkShadow(market,account,now);
 const result=availabilityQueue(market,account,{...policy,now});
 if(market.mode==="CURRENT"){
  const after=new Date().toISOString();checkShadow(market,account,after);
  // Recalculate all evidence ages at the actual completion time, never reuse a stale report.
  Object.assign(result,availabilityQueue(market,account,{...policy,now:after}));
  checkShadow(market,account,new Date().toISOString());
 }
 await writeFile(output,JSON.stringify(result,null,2)+"\n",{flag:"wx",mode:0o600});
 console.log(JSON.stringify({mode:result.mode,possiblePairs:result.queue.possiblePairs,unresolvedPairs:result.queue.unresolvedPairs,counts:result.queue.counts,output,decisionAuthorized:false}));
}
