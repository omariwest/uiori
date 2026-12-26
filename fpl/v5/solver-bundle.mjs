// Portable static solver evidence binding and independent JS checks.
import {strategyModel} from "./strategy.mjs";
export function solverSignature(market,account){
 strategyModel(market,account);
 return JSON.stringify({season:market.season??null,gameweek:market.gameweek,mode:market.mode??null,retrievedAt:market.retrievedAt??null,forecastRunId:market.forecastRunId??null,scope:market.scope??null,horizons:market.horizons,players:market.players.map(p=>[p.id,p.position,p.teamId,p.buyPriceTenths,p.projection.buyable===true,p.projection.xp.map(v=>[v.gw,v.xp])]).sort((a,b)=>a[0]-b[0]),account:{owned:account.owned.map(o=>[o.id,o.sellPriceTenths]).sort((a,b)=>a[0]-b[0]),bankTenths:account.bankTenths,freeTransfers:account.freeTransfers,unusedChips:[...account.unusedChips].sort(),secondHalfPlayable:[...(account.secondHalfPlayable??[])].sort(),previousFreeHit:account.previousFreeHit??false,alreadyMadeTransfers:account.alreadyMadeTransfers??0}});
}
export function verifySolverBundle(market,account,bundle,{allowIncumbent=false}={}){
 const fail=x=>{throw Error(x)},finite=Number.isFinite,m=strategyModel(market,account),tol=1e-6;
 if(market.decisionAuthorized!==false||bundle?.mode!=="STATIC_SOLVER_CANDIDATES_RESEARCH"||bundle.decisionAuthorized!==false||bundle.signature!==solverSignature(market,account)||!Array.isArray(bundle.entries)||!bundle.entries.length||bundle.entries.length>20)fail("Solver bundle snapshot or account mismatch");
 if(bundle.solver?.name!=="SciPy/HiGHS"||!/^[0-9a-f]{40}$/.test(bundle.solver.codeBlob??""))fail("Missing solver identity");
 const labels=new Set(),entries=[];
 for(const e of bundle.entries){
  if(typeof e.label!=="string"||!e.label.trim()||labels.has(e.label)||!Array.isArray(e.weeks)||!e.weeks.length||new Set(e.weeks.map(w=>w.gw)).size!==e.weeks.length||e.weeks.some(w=>!market.horizons.includes(w.gw)||!["NONE","TC","BB"].includes(w.chip??"NONE")||!finite(w.weight??1)||(w.weight??1)<=0))fail("Invalid solver objective");
  labels.add(e.label);const r=e.result;
  if(!r||r.decisionAuthorized!==false||!m.legal(r.squad)||!finite(r.objective)||!finite(r.upperBound)||!finite(r.mipGap)||r.mipGap<0||r.upperBound+tol<r.objective||typeof r.optimal!=="boolean")fail("Missing or invalid solver incumbent");
  if(r.optimal&&(r.status!==0||r.mipGap>tol||Math.abs(r.upperBound-r.objective)>tol))fail("Inconsistent claimed optimum");
  if(!r.optimal&&(!allowIncumbent||r.status!==1))fail("Unproven solver incumbent not enabled");
  const tr=m.transition(m.initial,r.squad);if(!tr||tr.cash!==r.bankAfterTenths)fail("Solver squad not affordable or buyable");
  if(r.budgetTenths!==undefined&&r.budgetTenths!==account.bankTenths+account.owned.reduce((s,o)=>s+o.sellPriceTenths,0))fail("Solver budget mismatch");
  const recomputed=e.weeks.reduce((s,w)=>s+(w.weight??1)*m.lineup(r.squad,market.horizons.indexOf(w.gw),w.chip??"NONE").xp,0);
  if(Math.abs(recomputed-r.objective)>tol)fail("Solver objective does not independently reproduce");
  if(r.weeks!==undefined){
   if(!Array.isArray(r.weeks)||r.weeks.length!==e.weeks.length)fail("Invalid returned solver lineups");
   for(let i=0;i<e.weeks.length;i++){
    const w=e.weeks[i],l=r.weeks[i],ids=new Set(l.xi),n=m.positions.map((_,j)=>l.xi.filter(id=>m.map.get(id)?.pos===j).length);
    if(l.gw!==w.gw||l.xi.length!==11||ids.size!==11||l.xi.some(id=>!r.squad.includes(id))||!ids.has(l.captain)||n[0]!==1||n[1]<3||n[2]<2||n[3]<1)fail("Illegal solver XI");
    const g=market.horizons.indexOf(w.gw),xp=(w.chip==="BB"?r.squad:l.xi).reduce((s,id)=>s+m.map.get(id).x[g],0)+(w.chip==="TC"?2:1)*m.map.get(l.captain).x[g];
    if(!finite(l.xp)||Math.abs(xp-l.xp)>tol||Math.abs(xp-m.lineup(r.squad,g,w.chip??"NONE").xp)>tol)fail("Solver XI score mismatch");
   }
  }
  entries.push({label:e.label,squad:[...r.squad].sort((a,b)=>a-b),objective:recomputed,bankAfterTenths:tr.cash,solverReportedOptimal:r.optimal,solverReportedUpperBound:r.upperBound,solverReportedGap:r.mipGap,verifiedFeasible:true,verifiedObjective:true});
 }
 return {mode:"VERIFIED_STATIC_CANDIDATES",entries,extraSquads:entries.map(e=>e.squad),decisionAuthorized:false,globalOptimal:false,limitations:["Independent legality, exact sale basis, source/input signature and objective checks; not independent proof of the solver's global bound or source authenticity.","Static raw-xP squads only, not a multiweek strategy optimum, not availability calibrated, not gate-qualified acquisitions."]};
}
