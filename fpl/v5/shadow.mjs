// Task6 shadow adapter. No account credentials, storage or execution authority.
import {decodeForecast,buildMarket} from "./market.mjs";
import {searchMarket} from "./search-market.mjs";
import {strategyModel,buildStrategyCatalog,optimizeStrategy} from "./strategy.mjs";
import {auditTransferRoute} from "./route-gates.mjs";
import {researchMarketView} from "./research-scope.mjs";
import {optimizeAvailabilityLineup} from "./availability-lineup.mjs";
import {timingReview,reviewFirstAction} from "./decision-safeguards.mjs";
import {availabilityStrategy} from "./availability-strategy.mjs";
import {searchQualifiedRoutes} from "./qualified-search.mjs";
import {verifySolverBundle} from "./solver-bundle.mjs";
import {releaseStatus,expirySchedules} from "./release-status.mjs";
const fail=x=>{throw Error(x)},time=x=>typeof x==="string"?Date.parse(x):NaN;
export const archiveSpec={
  officialCommit:"a7acd5ddc357f5af8244e140cdc17e89cd8dd792",
  forecastCommit:"658fb78b3ddc4bf38c4590b34c807041a194ae01",
  asOf:"2026-12-25T20:00:00Z",
  hashes:{bootstrap:"3f67eccf5ae3c78ca8b14b7c38e6df4f0e9b95a1",fixtures:"184bed59a97a4519abc3769efac0f18cef323894",manifest:"4322a6aa668ffaebd5daeb683d3919c240b7592e",csv:"20d4c9380940d7e1cca628478740056891569b65",meta:"87d0d097ddf7799716ce5553a413f677e09ae002"}
};
export function ingestShadow(bundle){
 const {bootstrap,fixtures,csv,meta,officialCapturedAt,asOf,mode}=bundle;
 if(!["ARCHIVE","CURRENT"].includes(mode)||!bootstrap||!meta||typeof csv!=="string")fail("Explicit data mode and all raw sources required");
 const now=time(asOf),stamp=time(officialCapturedAt),season=Number(meta.season?.slice(0,4)),gw=meta.next_gw;
 if(!Number.isFinite(now)||!Number.isFinite(stamp)||stamp>now||!Number.isInteger(season))fail("Invalid official capture timestamp");
 const event=bootstrap.events?.find(e=>e.id===gw);
 if(!event?.is_next||event.finished||event.data_checked)fail("Forecast does not target official next Gameweek");
 const opts={season,gameweek:gw,retrievedAt:asOf},forecast=decodeForecast(csv,meta,opts);
 const official=new Map(bootstrap.elements.map(p=>[p.id,p]));
 for(const [id,p] of forecast.players){const o=official.get(id);if(o&&(o.can_transact===false||o.removed===true))forecast.players.set(id,{...p,buyable:false});}
 const market=buildMarket(bootstrap,fixtures,forecast,opts);
 if(now-stamp>86400000)market.blockers.push("STALE_OFFICIAL_SNAPSHOT");
 market.marketReady=market.blockers.length===0;
 const nextFixtureCounts=Object.fromEntries(bootstrap.teams.map(t=>[t.id,fixtures.filter(f=>f.event===gw&&(f.team_h===t.id||f.team_a===t.id)).length]));
 return {...market,nextFixtureCounts,mode,officialCapturedAt,forecastSnapshotAt:forecast.snapshotAt,forecastVersion:forecast.version,sourceRefs:bundle.sourceRefs??{},decisionAuthorized:false};
}
export function exampleAccount(market,meta){
 if(market.mode!=="ARCHIVE"||!market.marketReady)fail("Example available only for verified archive");
 const players=new Map(market.players.map(p=>[p.id,p]));
 const owned=[...meta.starters,...meta.bench].map(p=>({id:p.element,sellPriceTenths:players.get(p.element)?.buyPriceTenths}));
 if(owned.some(p=>!Number.isInteger(p.sellPriceTenths)))fail("Example missing exact snapshot price");
 const cost=owned.reduce((s,p)=>s+p.sellPriceTenths,0),a={owned,bankTenths:1000-cost,freeTransfers:2,unusedChips:["FH","WC"],secondHalfPlayable:[],previousFreeHit:false,alreadyMadeTransfers:0};
 strategyModel(market,a);return a;
}
export function checkShadow(market,account,now=new Date().toISOString(),allowQuarantine=false){
 if(allowQuarantine&&market&&!market.marketReady)market=researchMarketView(market,account);
 if(!market||!market.marketReady||market.blockers?.length||market.decisionAuthorized!==false)fail("Market not ready");
 if(market.mode==="CURRENT"){
  const t=time(now);if(!Number.isFinite(t)||t<time(market.retrievedAt)||t>=time(market.deadline)||[market.forecastSnapshotAt,market.officialCapturedAt].some(x=>!Number.isFinite(time(x))||time(x)>t||t-time(x)>86400000))fail("Current snapshot stale or deadline closed; reload sources");
 }else if(market.mode!=="ARCHIVE")fail("Unknown market mode");
 if(account.alreadyMadeTransfers!==0)fail("Only pre-transfer account states supported");
 strategyModel(market,account);
 return {decisionAuthorized:false,releaseId:releaseStatus().releaseId,productionReady:false,mode:market.mode,scope:market.scope??null,executionBlockers:["SHADOW_ONLY","SINGLE_UNCALIBRATED_MODEL","EXPECTED_MINUTES_MISSING","TRANSFER_GATES_NOT_COMPLETE","AUTOSUB_EV_NOT_MODELED","COMPETITIVE_VALIDATION_INCOMPLETE","CHIP_SQUAD_GLOBAL_OPTIMALITY_UNPROVEN"]};
}
export function runShadow(market,account,request,now=new Date().toISOString()){
 const guard=checkShadow(market,account,now,request.allowQuarantine===true);
 if(guard.scope&&!market.marketReady)market=researchMarketView(market,account);
 if(request.kind==="integrated"){
  if(![0,1,2].includes(request.maxTransfers)||![0,1,2].includes(request.credit))fail("Invalid integrated research policy");
  const stages={},shared={allowQuarantine:request.allowQuarantine===true,timing:request.timing};
  const tasks=[
   ["rawTransfers",{...shared,kind:"transfer",maxTransfers:request.maxTransfers,routeEvidence:request.routeEvidence}],
   ["qualifiedTransfers",{...shared,kind:"qualified",maxTransfers:request.maxTransfers,pairEvidence:request.pairEvidence??[]}],
   ["lineup",{...shared,kind:"lineup",chip:"NONE"}],
   ["strategy",{...shared,kind:"strategy",credit:request.credit,availabilitySensitivity:request.availabilitySensitivity===true,solverBundle:request.solverBundle,extraSquads:request.extraSquads}]
  ];
  for(const [name,sub] of tasks){
   try{const output=runShadow(market,account,sub,now);if(output.decisionAuthorized!==false)fail("Unexpected execution authority");
    const complete=name==="rawTransfers"?output.result.searchComplete:name==="qualifiedTransfers"?output.result.completeWithinEvidence:name==="strategy"?Object.values(output.results).every(v=>v.catalogComplete===true):true;
    stages[name]={status:complete?"CALCULATED":"INCOMPLETE",output};
   }catch(e){stages[name]={status:"BLOCKED",error:String(e.message??e)};}
  }
  const release=releaseStatus(),qualified=stages.qualifiedTransfers.output?.result;
  const complete=Object.values(stages).every(x=>x.status==="CALCULATED");
  // A calculated qualified-search with zero supplied records is still unresolved.
  return {...guard,kind:"integrated",release,stages,calculationComplete:complete,acquisitionEvidenceStatus:qualified?.allPairsReviewed?"REVIEWED_WITHIN_SUPPLIED_EVIDENCE":"UNRESOLVED",status:complete?"RESEARCH_CALCULATIONS_COMPLETE":"RESEARCH_CALCULATIONS_INCOMPLETE",decisionAuthorized:false,productionReady:false,limitations:["Same snapshot and account across all sections; raw and sensitivity objectives remain separate.","No automatic action or claim of optimal rolling when evidence is missing.","Current snapshot freshness must be rechecked after calculations before any export."]};
 }
 if(request.kind==="qualified"){
  const result=searchQualifiedRoutes(market,account,{pairs:request.pairEvidence??[],now:market.mode==="ARCHIVE"?market.retrievedAt:now,maxTransfers:request.maxTransfers??1,topK:10,timing:request.timing??{}});
  return {...guard,kind:"qualified",result,decisionAuthorized:false};
 }
 if(request.kind==="lineup"){
  const map=new Map(market.players.map(p=>[p.id,p])),chip=request.chip??"NONE";
  if(chip!=="NONE"&&!account.unusedChips.includes(chip))fail("Chip not available");
  const owned=account.owned.map(o=>map.get(o.id));
  if(owned.some(p=>market.nextFixtureCounts?.[p.teamId]!==1||!Number.isFinite(p.projection?.startProbability)))fail("Single-fixture GW and explicit start estimates required for this sensitivity");
  const results=[0,.5,1].map(q=>({conditionalAppearanceIfNotStarting:q,result:optimizeAvailabilityLineup(owned.map(p=>({id:p.id,position:p.position,xp:p.projection.xp[0].xp,pAny:p.projection.startProbability+(1-p.projection.startProbability)*q})),{chip})}));
  return {...guard,kind:"lineup",results,assumption:"Hypothetical pAny = pStart + (1-pStart)*q; q not calibrated; unconditional xP held fixed. No actual lineup authorization.",decisionAuthorized:false};
 }
 if(request.kind==="transfer"){
  if(![0,1,2].includes(request.maxTransfers))fail("Invalid transfer search size");
  const result=searchMarket(market,{...account,maxTransfers:request.maxTransfers,topK:5,nodeLimit:3000000});
  const map=new Map(market.players.map(p=>[p.id,p])),auditAt=market.mode==="ARCHIVE"?market.retrievedAt:now;
  for(const [k,rows] of Object.entries(result.rankings)){
   if(k==="0")continue;
   for(const route of rows){
    const provided=(request.routeEvidence??[]).find(e=>Array.isArray(e.in)&&Array.isArray(e.out)&&e.in.slice().sort((a,b)=>a-b).join(",")===route.in.slice().sort((a,b)=>a-b).join(",")&&e.out.slice().sort((a,b)=>a-b).join(",")===route.out.slice().sort((a,b)=>a-b).join(","));
    // No supplied ledger: construct position-compatible pairs only for the missing-evidence audit.
    const remaining=[...route.out];
    const pairs=route.in.map(id=>{const j=remaining.findIndex(x=>map.get(x)?.position===map.get(id)?.position);return {in:id,out:remaining.splice(j,1)[0],inLedger:[],outLedger:[]};});
    route.gateAudit=auditTransferRoute(market,account,route,provided?.pairs??pairs,auditAt);
    route.timingReview=timingReview({now:auditAt,deadline:market.deadline,gateAudit:route.gateAudit,scope:guard.scope,rankedFirst:false,newsPending:request.timing?.newsPending??null,priceRisk:request.timing?.priceRisk??null,planBreaking:request.timing?.planBreaking??null});
   }
  }
  return {...guard,kind:"transfer",result,decisionAuthorized:false};
 }
 if(request.kind!=="strategy"||![0,1,2].includes(request.credit))fail("Invalid strategy request");
 const solverVerification=request.solverBundle?verifySolverBundle(market,account,request.solverBundle):null;
 const extraSquads=[...(request.extraSquads??[]),...(solverVerification?.extraSquads??[])];
 const scenarios={unrestricted:{},noChips:Object.fromEntries(market.horizons.map(g=>[g,"NONE"])),rollOnly:Object.fromEntries(market.horizons.map(g=>[g,"ROLL"]))};
 Object.assign(scenarios,expirySchedules(market.gameweek,market.horizons,account.unusedChips));
 if(request.availabilitySensitivity===true){
  const a=availabilityStrategy(market,account,{scenario:{mode:"FIRST_GW_SENSITIVITY",q:.5},extraSquads,maxTransfers:1,topK:5,depth:4,schedules:scenarios,terminalFTValues:[request.credit]});
  return {...guard,...a,kind:"strategy",solverVerification,executionBlockers:[...guard.executionBlockers.filter(x=>x!=="AUTOSUB_EV_NOT_MODELED"),"APPEARANCE_PROBABILITIES_UNCALIBRATED","FUTURE_AUTOSUB_EV_NOT_MODELED","CHIP_GATE_EVIDENCE_INCOMPLETE"],decisionAuthorized:false};
 }
 const cat=buildStrategyCatalog(market,account,{depth:4,maxCatalog:100,extraSquads});
 if(cat.truncated)fail("Candidate catalog truncated; no comparison published");
 const results=Object.fromEntries(Object.entries(scenarios).map(([name,schedule])=>[name,optimizeStrategy(market,account,cat.squads,{schedule,terminalFTValues:[request.credit],nodeLimit:1000000})]));
 const chipReviews=reviewFirstAction(market,account,cat.squads,results,strategyModel,optimizeStrategy);
 return {...guard,kind:"strategy",catalog:cat,results,chipReviews,solverVerification,decisionAuthorized:false};
}
export function evidenceSummary(a,b,holdout){
 const policies=["ROLL","ONE_GW","FIVE_GW","FIVE_GW_HURDLE3","STRATEGY"];
 if(a.gw!==15||b.gw!==16||holdout.gw!==17||holdout.evidence!=="PROSPECTIVE_HOLDOUT_PRE_DEADLINE_FREEZE_RESEARCH_ACCOUNTS")fail("Unexpected research evidence");
 const rows=policies.map(policy=>{
  const totals=["A","B"].map(k=>a.results[k][policy].points+b.results[k][policy].points),fts=["A","B"].map(k=>b.results[k][policy].ftAfter);
  if([...totals,...fts].some(x=>!Number.isFinite(x)))fail("Invalid evidence totals");
  return {policy,totals,mean:(totals[0]+totals[1])/2,meanFT:(fts[0]+fts[1])/2};
 });
 return {rows:rows.sort((a,b)=>b.mean-a.mean),weeks:2,holdoutGW:17,holdoutStatus:"FROZEN — NOT SCORED",accounts:Object.values(holdout.decisions).reduce((s,x)=>s+Object.keys(x).length,0),decisionAuthorized:false};
}

// Only the pinned, exact example may reuse these independently solved static squads.
export function verifyArchiveSolverCatalog(market,account,catalog){
 checkShadow(market,account);
 if(market.mode!=="ARCHIVE"||catalog.mode!=="ARCHIVE_SOLVER_RESEARCH_ONLY"||catalog.decisionAuthorized!==false||catalog.market.season!==market.season||catalog.market.gameweek!==market.gameweek||catalog.market.forecastRunId!==market.forecastRunId||catalog.market.asOf!==market.retrievedAt)fail("Solver catalog targets a different snapshot");
 for(const [k,v] of Object.entries(archiveSpec.hashes))if(market.sourceRefs.hashes?.[k]!==v||catalog.market.sourceHashes?.[k]!==v)fail("Solver catalog source hash mismatch");
 const signature=a=>JSON.stringify([a.owned.map(o=>[o.id,o.sellPriceTenths]).sort((x,y)=>x[0]-y[0]),a.bankTenths,a.freeTransfers,[...a.unusedChips].sort(),[...(a.secondHalfPlayable??[])].sort(),Boolean(a.previousFreeHit),a.alreadyMadeTransfers]);
 if(signature(account)!==signature(catalog.account))fail("Solver catalog account or selling basis differs");
 if(!Array.isArray(catalog.entries)||catalog.entries.length!==5||catalog.solver.codeBlob!=="8821c418ea8aaeef369fba55f2bf82aa78119a52")fail("Unexpected solver evidence");
 const model=strategyModel(market,account);
 return catalog.entries.map(e=>{
  if(!e.optimal||e.mipGap!==0||!Number.isFinite(e.objective)||!Array.isArray(e.gws)||!e.gws.length||new Set(e.gws).size!==e.gws.length||e.gws.some(g=>!market.horizons.includes(g))||!model.legal(e.squad))fail("Invalid solver squad evidence");
  const tr=model.transition(model.initial,e.squad);
  const score=e.gws.reduce((s,g)=>s+model.lineup(e.squad,market.horizons.indexOf(g)).xp,0);
  if(!tr||tr.cash!==e.bankAfterTenths||Math.abs(score-e.objective)>1e-7||Math.abs(e.upperBound-e.objective)>1e-7)fail("Solver evidence does not reproduce");
  return [...e.squad];
 });
}
