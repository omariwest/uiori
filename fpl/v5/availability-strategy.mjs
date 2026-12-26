// Availability-aware second-stage candidate ranking and legal strategy DP.
// Explicit scenario inputs; no calibrated probabilities or execution authority.
import {strategyModel,optimizeStrategy,buildStrategyCatalog} from "./strategy.mjs";
import {searchMarket} from "./search-market.mjs";
import {optimizeAvailabilityLineup} from "./availability-lineup.mjs";
import {reviewFirstAction} from "./decision-safeguards.mjs";
export function createAvailabilityEvaluator(market,account,scenario){
 const model=strategyModel(market,account),players=new Map(market.players.map(p=>[p.id,p])),cache=new Map();
 const finite=Number.isFinite,fail=s=>{throw Error(s)},mode=scenario?.mode;
 if(!["FIRST_GW_SENSITIVITY","EXPLICIT_EVENT_PROBABILITIES"].includes(mode))fail("Explicit availability scenario required");
 const q=scenario.q,probs=new Map(),gws=mode==="FIRST_GW_SENSITIVITY"?[market.gameweek]:scenario.gameweeks;
 if(!Array.isArray(gws)||!gws.length||new Set(gws).size!==gws.length||gws.some(g=>!market.horizons.includes(g)))fail("Invalid availability horizons");
 if(mode==="FIRST_GW_SENSITIVITY"&&(!finite(q)||q<0||q>1))fail("Invalid conditional appearance assumption");
 if(mode==="EXPLICIT_EVENT_PROBABILITIES"){
  if(!Array.isArray(scenario.probabilities)||typeof scenario.source!=="string"||!scenario.source.trim())fail("Explicit event probability source required");
  for(const r of scenario.probabilities){const k=r.id+":"+r.gw;if(probs.has(k)||!players.has(r.id)||!gws.includes(r.gw)||!finite(r.pAny)||r.pAny<0||r.pAny>1)fail("Invalid event probability");probs.set(k,r.pAny);}
 }
 function evaluate(ids,i,chip="NONE"){
  const key=ids.slice().sort((a,b)=>a-b).join(",")+":"+i+":"+chip;
  if(cache.has(key))return cache.get(key);
  const gw=market.horizons[i];
  if(!model.legal(ids)||!gw||!["NONE","TC","BB"].includes(chip))fail("Invalid lineup request");
  let r;
  if(!gws.includes(gw)){
   r={...model.lineup(ids,i,chip),scoringMode:"RAW_XP_NO_APPEARANCE_INPUT"};
  }else{
   const rows=ids.map(id=>{const p=players.get(id),xp=p.projection.xp[i].xp;
    let pAny;
    if(mode==="FIRST_GW_SENSITIVITY"){
     const start=p.projection.startProbability;
     if(market.nextFixtureCounts?.[p.teamId]!==1||!finite(start)||start<0||start>1)fail("First-GW sensitivity requires a single fixture and valid start estimate");
     pAny=start+(1-start)*q;
    }else pAny=probs.get(id+":"+gw);
    if(!finite(pAny)||pAny<0||pAny>1||pAny===0&&xp!==0)fail("Missing or inconsistent appearance probability for "+id+" GW"+gw);
    return {id,position:p.position,xp,pAny};
   });
   const a=optimizeAvailabilityLineup(rows,{chip});
   r={xp:a.expectedPoints,xi:a.xi,bench:a.bench,captain:a.captain,vice:a.vice,formation:a.formation,rawXI:a.rawXI,keeperSubEV:a.keeperSubEV,outfieldSubEV:a.outfieldSubEV,captainBonusEV:a.captainBonusEV,scoringMode:mode};
  }
  cache.set(key,r);return r;
 }
 return {evaluate,model,gameweeks:gws,cacheSize:()=>cache.size,assumption:mode==="FIRST_GW_SENSITIVITY"?{mode,q,gameweeks:gws,calibrated:false,note:"pAny = pStart+(1-pStart)*q; unconditional xP unchanged. Later GWs use raw xP."}:{mode,source:scenario.source,gameweeks:gws,calibrated:false,note:"Caller-supplied event appearance probabilities; authenticity and calibration not established here."}};
}
export function availabilityStrategy(market,account,{scenario,catalog=null,extraSquads=[],maxTransfers=1,topK=5,depth=3,schedules={unrestricted:{}},terminalFTValues=[0,1,2],nodeLimit=1000000}={}){
 const fail=s=>{throw Error(s)},m=strategyModel(market,account),key=ids=>ids.slice().sort((a,b)=>a-b).join(",");
 if(![0,1,2].includes(maxTransfers)||!Number.isInteger(topK)||topK<1||topK>10||!schedules||!Object.keys(schedules).length)fail("Invalid candidate policy");
 let cat,rawSearch=null;
 if(catalog===null){
  const raw=searchMarket(market,{...account,maxTransfers,topK,nodeLimit:3000000}),next=searchMarket(market,{...account,maxTransfers,topK,horizonWeights:market.horizons.map((_,i)=>+(i===0)),nodeLimit:3000000});
  if(!raw.searchComplete||!next.searchComplete)fail("Raw candidate search incomplete");
  const seeds=[...extraSquads,...[raw,next].flatMap(r=>Object.values(r.rankings).flat().map(v=>m.initial.ids.filter(id=>!v.out.includes(id)).concat(v.in)))];
  cat=buildStrategyCatalog(market,account,{depth,maxCatalog:100,extraSquads:seeds});
  if(cat.truncated)fail("Candidate catalog truncated");
  rawSearch={fullHorizonNodes:raw.nodes,firstWeekNodes:next.nodes,complete:true,topK};
 }else{if(!Array.isArray(catalog)||!catalog.length||catalog.length>100||extraSquads.length)fail("Invalid supplied candidate catalog");cat={squads:catalog,mode:"SUPPLIED_RESEARCH_CATALOG",truncated:false};}
 const unique=new Map([[key(m.initial.ids),m.initial.ids]]);
 for(const s of cat.squads){if(!m.legal(s))fail("Illegal candidate squad");unique.set(key(s),s.slice().sort((a,b)=>a-b));}
 const squads=[...unique.values()];if(squads.length>100)fail("Research candidate cap exceeded");
 const evaluator=createAvailabilityEvaluator(market,account,scenario),score=ids=>market.horizons.reduce((s,_,i)=>s+evaluator.evaluate(ids,i).xp,0),rawScore=ids=>market.horizons.reduce((s,_,i)=>s+m.lineup(ids,i).xp,0);
 const baseline=score(m.initial.ids),rawBaseline=rawScore(m.initial.ids),rankings={0:[],1:[],2:[]};
 for(const ids of squads){const t=m.transition(m.initial,ids);if(!t||t.n>Math.min(maxTransfers,account.freeTransfers))continue;
  const xp=score(ids),raw=rawScore(ids);
  rankings[t.n].push({out:t.out,in:t.ins,score:xp,delta:xp-baseline,rawScore:raw,rawDelta:raw-rawBaseline,bankAfterTenths:t.cash,weeks:market.horizons.map((gw,i)=>({gw,...evaluator.evaluate(ids,i)}))});
 }
 for(const a of Object.values(rankings))a.sort((a,b)=>b.score-a.score||b.bankAfterTenths-a.bankAfterTenths||key(a.in).localeCompare(key(b.in)));
 const results={},rawResults={};
 for(const [name,schedule] of Object.entries(schedules)){
  const policy={schedule,terminalFTValues,nodeLimit};
  results[name]=optimizeStrategy(market,account,squads,policy,{lineupEvaluator:evaluator.evaluate});
  rawResults[name]=optimizeStrategy(market,account,squads,policy);
 }
 const chipReviews=reviewFirstAction(market,account,squads,results,strategyModel,optimizeStrategy,{lineupEvaluator:evaluator.evaluate});
 return {mode:"AVAILABILITY_AWARE_CATALOG_RESEARCH",assumption:evaluator.assumption,catalog:{...cat,squads},rawSearch,baseline,rawBaseline,rankings,results,rawResults,chipReviews,scoredLineups:evaluator.cacheSize(),globalOptimal:false,decisionAuthorized:false,limitations:["Exact lineup and strategy DP within retained candidate catalog and stated independent-appearance assumption only","Transfer rankings are second-stage candidate reranking, not exhaustive availability-aware market search","No calibrated availability, no future pStart extrapolation, no gate approval; raw future weeks explicitly marked","Same static prices and terminal FT sensitivity; no change to frozen policy replay"]};
}
