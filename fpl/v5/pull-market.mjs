// Node 20+; no dependencies, keys, account writes or third-party proxy.
import {buildMarket, runTests} from "./market.mjs";
import {mkdir,writeFile} from "node:fs/promises";
import {join} from "node:path";
import {createHash} from "node:crypto";
const endpoints={
  bootstrap:"https://fantasy.premierleague.com/api/bootstrap-static/",
  fixtures:"https://fantasy.premierleague.com/api/fixtures/",
  cat:"https://fplcat.com/api/v1/projections"
};
if(process.argv[2]==="--self-test"){
  const results=runTests(buildMarket);
  console.log(JSON.stringify(results,null,2));
  if(results.some(x=>!x.pass))process.exitCode=1;
}else{
  try{
    const season=Number(process.argv[2]),gameweek=Number(process.argv[3]),out=process.argv[4];
    if(!Number.isInteger(season)||!Number.isInteger(gameweek)||!out)throw Error("Usage: node fpl/v5/pull-market.mjs SEASON_START_YEAR GW PRIVATE_OUTPUT_DIRECTORY");
    async function get([key,url]){
      const r=await fetch(url,{signal:AbortSignal.timeout(20000),headers:{Accept:"application/json"}});
      if(!r.ok)throw Error(key+" HTTP "+r.status);
      const body=await r.text();
      return [key,{payload:JSON.parse(body),sha256:createHash("sha256").update(body).digest("hex"),retrievedAt:new Date().toISOString(),url}];
    }
    const feeds=Object.fromEntries(await Promise.all(Object.entries(endpoints).map(get)));
    const retrievedAt=new Date().toISOString();
    const market=buildMarket(feeds.bootstrap.payload,feeds.fixtures.payload,feeds.cat.payload,{season,gameweek,retrievedAt});
    market.sources=Object.fromEntries(Object.entries(feeds).map(([k,{payload,...metadata}])=>[k,metadata]));
    const target=join(out,"market-"+season+"-gw"+gameweek+"-"+retrievedAt.replace(/[:.]/g,"-")+".json");
    await mkdir(out,{recursive:true});
    await writeFile(target,JSON.stringify(market,null,2),{flag:"wx"});
    console.log(JSON.stringify({target,coverage:market.coverage,blockers:market.blockers,marketReady:market.marketReady,decisionAuthorized:false},null,2));
    if(!market.marketReady)process.exitCode=2;
  }catch(error){console.error("MARKET INGESTION FAILED:",error.message);process.exitCode=1;}
}
