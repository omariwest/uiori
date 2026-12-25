// Node 20+, no paid services, accounts, API keys or third-party proxy.
import {buildMarket,decodeForecast} from "./market.mjs";
import {mkdir,writeFile} from "node:fs/promises";
import {join} from "node:path";
import {createHash} from "node:crypto";
const endpoints={
  bootstrap:"https://fantasy.premierleague.com/api/bootstrap-static/",
  fixtures:"https://fantasy.premierleague.com/api/fixtures/",
  forecasts:"https://raw.githubusercontent.com/zaki2993/fpl-forecast/master/docs/predictions.csv",
  manifest:"https://raw.githubusercontent.com/zaki2993/fpl-forecast/master/docs/team.json"
};
try{
  const season=Number(process.argv[2]),gameweek=Number(process.argv[3]),out=process.argv[4];
  if(!Number.isInteger(season)||!Number.isInteger(gameweek)||!out)throw Error("Usage: node fpl/v5/pull-market.mjs SEASON_START_YEAR GW PRIVATE_OUTPUT_DIRECTORY");
  async function get([key,url]){
    const r=await fetch(url,{signal:AbortSignal.timeout(20000)});
    if(!r.ok)throw Error(key+" HTTP "+r.status);
    const body=await r.text();
    return [key,{body,sha256:createHash("sha256").update(body).digest("hex"),retrievedAt:new Date().toISOString(),url}];
  }
  const feeds=Object.fromEntries(await Promise.all(Object.entries(endpoints).map(get)));
  const retrievedAt=new Date().toISOString(),options={season,gameweek,retrievedAt};
  const forecast=decodeForecast(feeds.forecasts.body,JSON.parse(feeds.manifest.body),options);
  const market=buildMarket(JSON.parse(feeds.bootstrap.body),JSON.parse(feeds.fixtures.body),forecast,options);
  market.sources=Object.fromEntries(Object.entries(feeds).map(([k,{body,...metadata}])=>[k,metadata]));
  const target=join(out,"market-"+season+"-gw"+gameweek+"-"+retrievedAt.replace(/[:.]/g,"-")+".json");
  await mkdir(out,{recursive:true});
  await writeFile(target,JSON.stringify(market,null,2),{flag:"wx"});
  console.log(JSON.stringify({target,coverage:market.coverage,blockers:market.blockers,marketReady:market.marketReady,decisionAuthorized:false},null,2));
  if(!market.marketReady)process.exitCode=2;
}catch(error){console.error("MARKET INGESTION FAILED:",error.message);process.exitCode=1;}
