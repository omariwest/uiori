// Single local RC1 report. Exact research market/account required, no account actions.
import {readFile,writeFile} from "node:fs/promises";
import {checkShadow,runShadow} from "./shadow.mjs";
const [marketFile,accountFile,policyFile,output]=process.argv.slice(2);
if(!marketFile||!accountFile||!policyFile||!output)throw Error("Usage: node fpl/v5/run-rc-report.mjs MARKET.json ACCOUNT.json POLICY.json OUTPUT.json");
const read=async p=>JSON.parse(await readFile(p,"utf8"));
const [market,account,policy]=await Promise.all([marketFile,accountFile,policyFile].map(read));
const request={...policy,kind:"integrated"};
const startedAt=new Date().toISOString();
checkShadow(market,account,startedAt,request.allowQuarantine===true);
const report=runShadow(market,account,request,startedAt);
const completedAt=new Date().toISOString();
checkShadow(market,account,completedAt,request.allowQuarantine===true);
await writeFile(output,JSON.stringify({startedAt,completedAt,market,account,request,report,decisionAuthorized:false,productionReady:false},null,2)+"\n",{flag:"wx",mode:0o600});
console.log(JSON.stringify({releaseId:report.release.releaseId,status:report.status,acquisitionEvidenceStatus:report.acquisitionEvidenceStatus,stages:Object.fromEntries(Object.entries(report.stages).map(([k,v])=>[k,v.status])),output,decisionAuthorized:false,productionReady:false}));
if(!report.calculationComplete)process.exitCode=2;
