// Research-only competitive replay, protocol V5_TASK5_PROTOCOL_2026-12-26.
// This module never reads future results when making a decision.
import {decodeForecast,buildMarket} from "./market.mjs";
import {searchMarket} from "./search-market.mjs";
import {strategyModel,buildStrategyCatalog,optimizeStrategy} from "./strategy.mjs";
const fail=x=>{throw Error(x)},int=Number.isInteger,finite=Number.isFinite;
const positions=["GKP","DEF","MID","FWD"],need=[2,5,5,3];
export const policies=["ROLL","ONE_GW","FIVE_GW","FIVE_GW_HURDLE3","STRATEGY"];
const ordered=ids=>[...ids].sort((a,b)=>a-b);
const unique=a=>new Set(a).size===a.length;
const counts=(ids,map)=>positions.map(pos=>ids.filter(id=>map.get(id)?.position===pos).length);
function legalSquad(ids,map){
 const c=new Map();for(const id of ids){const p=map.get(id);if(!p)return false;c.set(p.teamId,(c.get(p.teamId)||0)+1);}
 return ids.length===15&&unique(ids)&&counts(ids,map).every((n,i)=>n===need[i])&&[...c.values()].every(n=>n<=3);
}
function legalXI(ids,map){const n=counts(ids,map);return ids.length===11&&unique(ids)&&n[0]===1&&n[1]>=3&&n[2]>=2&&n[3]>=1&&n.reduce((a,b)=>a+b,0)===11;}
export function replayMarket({bootstrap,fixtures,manifest,csv,meta,asOf}){
 const event=bootstrap.events.find(e=>e.id===meta.next_gw),at=Date.parse(asOf),t=Date.parse(manifest.last_run);
 if(!event?.is_next||manifest.season!==Number(meta.season.slice(0,4))||!manifest.completed||!finite(at)||!finite(t)||t>at||at-t>86400000||at>=Date.parse(event.deadline_time))fail("Invalid archived official snapshot");
 const opts={season:manifest.season,gameweek:meta.next_gw,retrievedAt:asOf};
 const f=decodeForecast(csv,meta,opts),original=buildMarket(bootstrap,fixtures,f,opts);
 if(original.blockers.some(b=>b!=="INCOMPLETE_OR_CONFLICTING_COVERAGE")||original.coverage.unknownProjectionIds.length||Object.keys(original.coverage.issues).some(k=>k!=="PRICE_OR_STATUS_CONFLICT"))fail("Archive has non-price/status reconciliation failure");
 const conflicts=[],map=new Map(bootstrap.elements.map(p=>[p.id,p]));
 const adjusted=new Map();
 for(const [id,p] of f.players){const o=map.get(id);if(!o)fail("Unknown forecast identity");const mismatch=p.buyPriceTenths!==o.now_cost||p.status!==o.status;
  if(mismatch)conflicts.push({id,forecastPrice:p.buyPriceTenths,officialPrice:o.now_cost,forecastStatus:p.status,officialStatus:o.status});
  adjusted.set(id,{...p,buyPriceTenths:o.now_cost,status:o.status,buyable:p.buyable&&!mismatch&&o.can_transact!==false&&!o.removed});
 }
 const m=buildMarket(bootstrap,fixtures,{...f,players:adjusted},opts);
 if(!m.marketReady)fail("Replay reconciliation failed");
 // This is explicitly not live market authorization.
 return {...m,mode:"ARCHIVED_RECONCILED_RESEARCH_ONLY",decisionAuthorized:false,conflicts,sourceOfficialAt:manifest.last_run};
}
export function sellPrice(paid,current){
 if(!int(paid)||!int(current)||paid<=0||current<=0)fail("Invalid price basis");
 return current<=paid?current:paid+Math.floor((current-paid)/2);
}
export function seedAccounts(market,meta){
 const map=new Map(market.players.map(p=>[p.id,p])),cost=ids=>ids.reduce((s,id)=>s+map.get(id).buyPriceTenths,0);
 function account(ids){
  if(!legalSquad(ids,map)||cost(ids)>1000)fail("Invalid fixed seed squad");
  return {owned:ordered(ids).map(id=>({id,paid:map.get(id).buyPriceTenths})),bankTenths:1000-cost(ids),freeTransfers:2};
 }
 const A=[...meta.starters,...meta.bench].map(x=>x.element);
 const eligible=market.players.filter(p=>p.projection.buyable&&finite(p.officialBaselineXp)),club=new Map(),B=[];
 for(let i=0;i<4;i++){
  const pool=eligible.filter(p=>p.position===positions[i]).sort((a,b)=>a.buyPriceTenths-b.buyPriceTenths||b.officialBaselineXp-a.officialBaselineXp||a.id-b.id);
  for(const p of pool){if(B.filter(id=>map.get(id).position===positions[i]).length>=need[i])break;if((club.get(p.teamId)||0)>=3)continue;B.push(p.id);club.set(p.teamId,(club.get(p.teamId)||0)+1);}
 }
 if(!legalSquad(B,map)||cost(B)>1000)fail("Official seed construction failed");
 // Deterministic steepest-ascent official-only score; all candidates are scanned.
 let swaps=0;
 while(true){
  let best=null,gain=0;
  for(const out of ordered(B))for(const p of eligible){
   const old=map.get(out);if(old.position!==p.position||B.includes(p.id))continue;
   const delta=p.officialBaselineXp-old.officialBaselineXp;if(delta<=gain+1e-9||cost(B)-old.buyPriceTenths+p.buyPriceTenths>1000)continue;
   const ids=B.map(id=>id===out?p.id:id);if(!legalSquad(ids,map))continue;
   best={out,in:p.id};gain=delta;
  }
  if(!best)break;
  B[B.indexOf(best.out)]=best.in;if(++swaps>10000)fail("Seed did not converge");
 }
 return {A:account(A),B:account(B),officialSeedSwaps:swaps};
}
export function decide(market,state,policy){
 if(!policies.includes(policy)||market.mode!=="ARCHIVED_RECONCILED_RESEARCH_ONLY")fail("Invalid replay decision");
 const map=new Map(market.players.map(p=>[p.id,p]));
 const owned=state.owned.map(o=>{const p=map.get(o.id);if(!p)fail("Owned identity disappeared");return {id:o.id,sellPriceTenths:sellPrice(o.paid,p.buyPriceTenths)};});
 const input={owned,bankTenths:state.bankTenths,freeTransfers:state.freeTransfers,unusedChips:[],secondHalfPlayable:[]};
 let out=[],ins=[],diagnostics={};
 if(policy==="STRATEGY"){
  const cat=buildStrategyCatalog(market,input,{depth:3});
  if(cat.truncated)fail("Strategy catalog truncated");
  const r=optimizeStrategy(market,input,cat.squads,{terminalFTValues:[1],nodeLimit:1000000});
  if(!r.catalogComplete||r.status!=="EXACT_WITHIN_CATALOG")fail("Strategy replay incomplete");
  const first=r.results[0].path[0];out=first.out;ins=first.in;
  diagnostics={catalogSize:cat.squads.length,nodes:r.nodes,mode:r.status,planXP:r.results[0].projectedPoints,terminalFT:r.results[0].terminalFT};
 }else if(policy!=="ROLL"){
  const weights=market.horizons.map((_,i)=>policy==="ONE_GW"?(i===0?1:0):1);
  const r=searchMarket(market,{...input,maxTransfers:1,topK:1,horizonWeights:weights});
  if(!r.searchComplete)fail("Single-transfer search incomplete");
  const best=r.rankings[1][0],hurdle=policy==="FIVE_GW_HURDLE3"?3:0;
  if(best&&best.delta>1e-9&&best.delta+1e-9>=hurdle){out=best.out;ins=best.in;}
  diagnostics={bestDelta:best?.delta??null,examined:r.stats[1].examined,hurdle};
 }
 if(out.length!==ins.length||out.length>state.freeTransfers||!unique(out)||!unique(ins)||out.some(id=>!owned.some(p=>p.id===id))||ins.some(id=>owned.some(p=>p.id===id)||!map.get(id)?.projection.buyable))fail("Illegal policy transfer");
 const bankAfter=state.bankTenths+out.reduce((s,id)=>s+owned.find(p=>p.id===id).sellPriceTenths,0)-ins.reduce((s,id)=>s+map.get(id).buyPriceTenths,0);
 const nextOwned=state.owned.filter(p=>!out.includes(p.id)).concat(ins.map(id=>({id,paid:map.get(id).buyPriceTenths}))).sort((a,b)=>a.id-b.id);
 if(bankAfter<0||!legalSquad(nextOwned.map(p=>p.id),map))fail("Illegal policy state");
 const model=strategyModel(market,input);
 const line=model.lineup(nextOwned.map(p=>p.id),0);
 const order=(a,b)=>map.get(b).projection.xp[0].xp-map.get(a).projection.xp[0].xp||a-b;
 const bench=line.bench.filter(id=>map.get(id).position==="GKP").concat(line.bench.filter(id=>map.get(id).position!=="GKP").sort(order));
 const nextState={owned:nextOwned,bankTenths:bankAfter,freeTransfers:Math.min(5,state.freeTransfers-out.length+1)};
 return {gw:market.gameweek,policy,out,ins,startingXI:line.xi,captain:line.captain,vice:line.vice,bench,projectedXP:line.xp,nextState,diagnostics,decisionAuthorized:false};
}
export function scoreDecision(market,decision,post,live){
 const gw=decision.gw,event=post.events.find(e=>e.id===gw);
 if(!event?.finished||!event.data_checked)fail("Unsettled outcome");
 const map=new Map(market.players.map(p=>[p.id,p])),postMap=new Map(post.elements.map(p=>[p.id,p])),actual=new Map(live.elements.map(p=>[p.id,p.stats]));
 const {startingXI:xi,bench,captain,vice}=decision,ids=[...xi,...bench];
 if(!legalSquad(ids,map)||!legalXI(xi,map)||!xi.includes(captain)||!xi.includes(vice)||captain===vice)fail("Invalid frozen team sheet");
 for(const id of ids){const p=map.get(id),v=actual.get(id);if(postMap.get(id)?.code!==p.code||!v||!finite(v.total_points)||!finite(v.minutes)||v.minutes<0||!finite(v.yellow_cards)||!finite(v.red_cards))fail("Missing or conflicting actual outcome "+id);}
 const played=id=>{const v=actual.get(id);return v.minutes>0||v.yellow_cards>0||v.red_cards>0;};
 const pts=id=>actual.get(id).total_points;
 let final=[...xi],substitutions=[];
 const keeper=xi.find(id=>map.get(id).position==="GKP"),reserve=bench.find(id=>map.get(id).position==="GKP");
 if(!played(keeper)&&played(reserve)){final[final.indexOf(keeper)]=reserve;substitutions.push({out:keeper,in:reserve});}
 // Find the lexicographically highest eligible bench-priority subset that
 // permits a legal final formation; ties favor more substitutions, then IDs.
 const available=bench.filter(id=>map.get(id).position!=="GKP"&&played(id));
 const absent=final.filter(id=>map.get(id).position!=="GKP"&&!played(id));
 let best={priority:-1,final,changes:[]};
 function recur(i,team,changes,remaining,priority){
  if(i===available.length){if(legalXI(team,map)&&priority>best.priority)best={priority,final:team,changes};return;}
  recur(i+1,team,changes,remaining,priority);
  for(const out of remaining){const p=available[i],next=team.map(id=>id===out?p:id);recur(i+1,next,[...changes,{out,in:p}],remaining.filter(id=>id!==out),priority+(1<<(available.length-i-1)));}
 }
 recur(0,final,[],absent,0);
 if(best.priority<0)fail("No legal autosub resolution");
 final=best.final;substitutions.push(...best.changes);
 const effectiveCaptain=played(captain)?captain:played(vice)?vice:null,bonus=effectiveCaptain===null?0:pts(effectiveCaptain);
 const raw=xi.reduce((s,id)=>s+pts(id),0),finalBase=final.reduce((s,id)=>s+pts(id),0);
 return {gw,policy:decision.policy,points:finalBase+bonus,rawXI:raw,autosubDelta:finalBase-raw,captainBonus:bonus,effectiveCaptain,substitutions,finalXI:final,out:decision.out,in:decision.ins,bankAfter:decision.nextState.bankTenths,ftAfter:decision.nextState.freeTransfers,projectedXP:decision.projectedXP,diagnostics:decision.diagnostics};
}
export function replayTests(){
 const results=[],test=(name,fn)=>{try{if(!fn())fail("false");results.push({name,pass:true});}catch(e){results.push({name,pass:false,error:e.message});}};
 const players=[];for(let j=0;j<4;j++)for(let k=0;k<need[j];k++){const id=players.length+1;players.push({id,code:1000+id,position:positions[j],teamId:id%8+1});}
 const m={players},post={events:[{id:15,finished:true,data_checked:true}],elements:players},xi=[1,3,4,5,8,9,10,11,13,14,15],bench=[2,12,6,7];
 const d={gw:15,policy:"TEST",startingXI:xi,bench,captain:3,vice:8,out:[],ins:[],nextState:{bankTenths:0,freeTransfers:3},projectedXP:0};
 const mk=absent=>({elements:players.map(p=>({id:p.id,stats:{minutes:absent.includes(p.id)?0:90,total_points:absent.includes(p.id)?0:2,yellow_cards:0,red_cards:0}}))});
 test("sale half profit rounded down",()=>sellPrice(50,53)===51&&sellPrice(50,49)===49&&sellPrice(50,51)===50);
 test("all play, captain doubled",()=>scoreDecision(m,d,post,mk([])).points===24);
 test("GK replacement and formation constrained bench",()=>{const r=scoreDecision(m,d,post,mk([1,3]));return r.points===24&&r.substitutions.some(s=>s.out===1&&s.in===2)&&r.substitutions.some(s=>s.out===3&&s.in===6)&&r.effectiveCaptain===8;});
 test("bench priority across multiple absences",()=>{const r=scoreDecision(m,d,post,mk([3,8]));return r.points===22&&r.effectiveCaptain===null&&r.substitutions.some(s=>s.in===12)&&r.substitutions.some(s=>s.in===6);});
 test("no appearance including cards handled",()=>{const l=mk([3]);const p=l.elements.find(x=>x.id===3).stats;p.yellow_cards=1;p.total_points=-1;const r=scoreDecision(m,d,post,l);return r.effectiveCaptain===3&&r.captainBonus===-1&&!r.substitutions.length;});
 test("unsettled blocked",()=>{try{scoreDecision(m,d,{...post,events:[{id:15,finished:true,data_checked:false}]},mk([]));return false}catch{return true;}});
 test("missing outcomes blocked",()=>{try{scoreDecision(m,d,post,{elements:mk([]).elements.slice(1)});return false}catch{return true;}});
 return results;
}
