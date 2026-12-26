// Local research runner, no account actions. Inputs private, output no overwrite.
import {readFile,writeFile} from "node:fs/promises";
import {availabilityStrategy} from "./availability-strategy.mjs";
const [marketFile,accountFile,policyFile,output]=process.argv.slice(2);
if(!marketFile||!accountFile||!policyFile||!output)throw Error("Usage: node fpl/v5/run-availability-strategy.mjs MARKET.json ACCOUNT.json POLICY.json OUTPUT.json");
const read=async p=>JSON.parse(await readFile(p,"utf8"));
const [market,account,policy]=await Promise.all([marketFile,accountFile,policyFile].map(read));
if(market.decisionAuthorized!==false||market.mode!=="ARCHIVE")throw Error("CLI requires explicitly archived research market; current snapshots must use shadow freshness checks");
const result=availabilityStrategy(market,account,policy);
await writeFile(output,JSON.stringify({market,account,policy,result,decisionAuthorized:false},null,2)+"\n",{flag:"wx"});
console.log(JSON.stringify({mode:result.mode,catalogSize:result.catalog.squads.length,scoredLineups:result.scoredLineups,output,decisionAuthorized:false}));
