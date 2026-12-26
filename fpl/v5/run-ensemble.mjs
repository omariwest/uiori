// Reproduce a calibration report using already verified, pinned origin cohort JSONs.
// The runner does not authenticate source commits. Verify their immutable blobs
// and actual commit timestamps independently before calling a cohort prospective.
import {readFile,writeFile} from "node:fs/promises";
import {evaluateEnsemble} from "./ensemble-calibration.mjs";
const [policyFile,output,...inputs]=process.argv.slice(2);
if(!policyFile||!output||!inputs.length)throw Error("Usage: node fpl/v5/run-ensemble.mjs POLICY.json OUTPUT.json COHORT.json [COHORT.json ...]");
const policy=JSON.parse(await readFile(policyFile,"utf8"));
const cohorts=await Promise.all(inputs.map(async p=>JSON.parse(await readFile(p,"utf8"))));
const result=evaluateEnsemble(cohorts,policy);
await writeFile(output,JSON.stringify({result,inputPaths:inputs,policy,decisionAuthorized:false},null,2)+"\n",{flag:"wx"});
console.log(JSON.stringify({status:result.status,retrospectiveOrigins:result.retrospectiveOrigins,prospectiveOrigins:result.prospectiveOrigins,evaluatedOrigins:result.evaluatedOrigins,output,decisionAuthorized:false}));
