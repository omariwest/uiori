// Private offline queue runner for the exact validated market and account.
import {readFile,writeFile} from "node:fs/promises";
import {evidenceQueue} from "./evidence-queue.mjs";
import {checkShadow} from "./shadow.mjs";
const [marketPath,accountPath,policyPath,output]=process.argv.slice(2);
if(!marketPath||!accountPath||!policyPath||!output)throw Error("Usage: node fpl/v5/run-evidence-queue.mjs MARKET.json ACCOUNT.json POLICY.json OUTPUT.json");
const read=async p=>JSON.parse(await readFile(p,"utf8"));
const [market,account,policy]=await Promise.all([marketPath,accountPath,policyPath].map(read));
const now=market.mode==="ARCHIVE"?policy.now??market.retrievedAt:new Date().toISOString();
checkShadow(market,account,now);
const result=evidenceQueue(market,account,{...policy,now});
if(market.mode==="CURRENT")checkShadow(market,account,new Date().toISOString());
await writeFile(output,JSON.stringify(result,null,2)+"\n",{flag:"wx",mode:0o600});
console.log(JSON.stringify({mode:result.mode,possiblePairs:result.possiblePairs,counts:result.counts,unresolvedPairs:result.unresolvedPairs,selectedPlayers:result.selectedPlayers.length,output,decisionAuthorized:false}));
