// Stage C: conservative route-level shadow gate. Never authorizes execution.
import {strategyModel} from "./strategy.mjs";
const finite=Number.isFinite,validPct=n=>finite(n)&&n>=0&&n<=100;
const sources=["OFFICIAL_TEAM_NEWS","CLUB_PRESSER","INDEPENDENT_CURRENT_MODEL","VERIFIED_MANUAL_ANALYSIS"];
export function assessLedger(entries,now){
 const t=Date.parse(now);
 if(!finite(t)||!Array.isArray(entries))throw Error("Invalid evidence ledger");
 const current=[],excluded=[];
 for(const e of entries){
  const age=(t-Date.parse(e.timestamp))/3600000;
  const valid=e.credible===true&&sources.includes(e.kind)&&typeof e.source==="string"&&e.source.trim().length>0&&typeof e.url==="string"&&/^https:\/\//.test(e.url)&&finite(age)&&age>=0&&age<=24&&validPct(e.startProbabilityPct)&&finite(e.expectedMinutes)&&e.expectedMinutes>=0&&e.expectedMinutes<=90&&["playable","doubtful","ruled_out"].includes(e.availability)&&e.evidenceGrade!=="HISTORICAL_PROXY_NOT_EXECUTION_GRADE";
  (valid?current:excluded).push(e);
 }
 const names=new Set(current.map(e=>e.source.trim().toLowerCase()));
 const range=current.length?Math.max(...current.map(e=>e.startProbabilityPct))-Math.min(...current.map(e=>e.startProbabilityPct)):null;
 const conflict=current.some(e=>e.availability==="ruled_out")&&current.some(e=>e.availability!=="ruled_out");
 const mean=k=>current.length?current.reduce((s,e)=>s+e[k],0)/current.length:null;
 return {current:current.length,distinctSourceLabels:names.size,excluded:excluded.length,range,conflict,blocked:!current.length||range>20||conflict,meanStart:mean("startProbabilityPct"),meanMinutes:mean("expectedMinutes"),ruledOut:current.some(e=>e.availability==="ruled_out")};
}
export function auditTransferRoute(market,account,route,pairEvidence,now){
 const m=strategyModel(market,account),deadline=Date.parse(market.deadline),t=Date.parse(now);
 if(!finite(t)||!finite(deadline)||t>=deadline||t<Date.parse(market.retrievedAt))throw Error("Evidence audit must use a valid pre-deadline time");
 if(market.mode!=="CURRENT"&&market.mode!=="ARCHIVE")throw Error("Explicit snapshot mode required");
 if(!Array.isArray(route.out)||!Array.isArray(route.in)||route.out.length!==route.in.length||route.in.length<1||route.in.length>2||route.in.length>account.freeTransfers||new Set(route.out).size!==route.out.length||new Set(route.in).size!==route.in.length||route.out.some(id=>!m.initial.ids.includes(id))||route.in.some(id=>m.initial.ids.includes(id)))throw Error("Invalid ordinary transfer route");
 const target=m.initial.ids.filter(id=>!route.out.includes(id)).concat(route.in).sort((a,b)=>a-b);
 const tr=m.legal(target)?m.transition(m.initial,target):null;
 if(!tr)return {status:"STRUCTURE_OR_BUDGET_FAIL",decisionAuthorized:false,pairs:[]};
 if(!Array.isArray(pairEvidence)||pairEvidence.length!==route.in.length||new Set(pairEvidence.map(e=>e.in)).size!==route.in.length||new Set(pairEvidence.map(e=>e.out)).size!==route.out.length||pairEvidence.some(e=>!route.in.includes(e.in)||!route.out.includes(e.out)||m.map.get(e.in)?.pos!==m.map.get(e.out)?.pos))throw Error("Explicit position-compatible pairing required");
 const players=new Map(market.players.map(p=>[p.id,p]));
 const pairs=pairEvidence.map(e=>assessTransferPair(players,e,now));
 const score=ids=>market.horizons.reduce((sum,g,i)=>sum+m.lineup(ids,i).xp,0);
 const squadDelta=score(target)-score(m.initial.ids);
 const flexibilityStress=route.in.length===2?1.25:0;
 // Conservative v5 research overlay: each incoming independently clears its pair hurdle,
 // and the optimized whole-squad improvement remains positive after route flexibility stress.
 const allPass=pairs.every(p=>p.hardPass)&&market.horizons.length===5&&squadDelta-flexibilityStress>0;
 return {status:allPass?"SHADOW_GATE_ELIGIBLE_NOT_AUTHORIZED":"BLOCKED_OR_INCOMPLETE",pairs,squadDelta,flexibilityStress,netSquadDelta:squadDelta-flexibilityStress,bankAfterTenths:tr.cash,decisionAuthorized:false,limitations:["Manual source credibility and qualitative evidence are supplied, not independently authenticated","Per-pair hurdle for both legs is a conservative research overlay, not exact legacy route equivalence","Global best qualified route, timing, independent forecast calibration and final execution still unresolved"]};
}
// Pair-only qualification deliberately excludes individual budget: a funded two-leg
// route may be legal even when one leg alone is not affordable.
export function assessTransferPair(players,e,now){
 const total=(p,n)=>p.projection?.xp?.length>=n?p.projection.xp.slice(0,n).reduce((s,x)=>s+x.xp,0):null;

  const incoming=players.get(e.in),outgoing=players.get(e.out),a=assessLedger(e.inLedger??[],now),b=assessLedger(e.outLedger??[],now);
  const v=[total(incoming,3),total(incoming,5),total(outgoing,3),total(outgoing,5)];
  const ready=v.every(x=>finite(x)&&x>0),d3=ready?v[0]-v[2]:null,d5=ready?v[1]-v[3]:null;
  const state=b.blocked||typeof e.outRepeatable!=="boolean"||typeof e.outStructureProblem!=="boolean"?"UNKNOWN":e.outStructureProblem||!e.outRepeatable||b.meanStart<60||b.meanMinutes<45?"BROKEN":b.meanStart<70||b.meanMinutes<55?"FRAGILE":"HOLDABLE";
  const hurdle=({BROKEN:0,FRAGILE:2,HOLDABLE:3})[state]??null;
  const drift=(l,input)=>validPct(input)&&finite(l.meanStart)&&Math.abs(input-l.meanStart)>20;
  const gates={
   availability:!a.blocked&&!a.ruledOut&&a.meanStart>=85&&a.meanMinutes>=70&&incoming.status!=="i"&&incoming.status!=="s"&&incoming.status!=="u"&&incoming.status!=="n",
   repeatability:e.inRepeatable===true&&typeof e.repeatabilityNote==="string"&&e.repeatabilityNote.trim().length>=8,
   horizon:ready,
   relativeEV:ready&&(d3>=0||d5>=1),
   legalBudget:true,
   marketSignal:ready&&(d3>=1||d5>=2||(finite(e.ownershipPct)&&e.ownershipPct<=20&&finite(e.eliteGapPP)&&e.eliteGapPP>=10)),
   falsifier:typeof e.falsifier==="string"&&e.falsifier.trim().length>=8,
   opportunityReview:e.or1Review===true&&typeof e.opportunityNote==="string"&&e.opportunityNote.trim().length>=8
  };
  const freshness=!a.blocked&&!b.blocked&&!drift(a,e.inGateStartPct)&&!drift(b,e.outGateStartPct);
  const hurdlePassed=ready&&hurdle!==null&&d5>=hurdle;
  const hardPass=Object.entries(gates).every(([k,v])=>k==="marketSignal"||v)&&freshness&&hurdlePassed;
  return {in:e.in,out:e.out,gates,inLedger:a,outLedger:b,freshness,state,hurdle,d3,d5,hurdlePassed,hardPass};

}
export function gateTests(){
 const t="2026-12-26T08:00:00Z",base={credible:true,kind:"INDEPENDENT_CURRENT_MODEL",source:"test A",url:"https://example.org",timestamp:"2026-12-26T07:00:00Z",startProbabilityPct:90,expectedMinutes:80,availability:"playable"};
 const tests=[],test=(name,f)=>{try{if(!f())throw Error("false");tests.push({name,pass:true})}catch(e){tests.push({name,pass:false,error:e.message})}};
 test("valid current evidence",()=>!assessLedger([base],t).blocked);
 test("stale evidence blocked",()=>assessLedger([{...base,timestamp:"2026-12-24T08:00:00Z"}],t).blocked);
 test("future evidence blocked",()=>assessLedger([{...base,timestamp:"2026-12-26T09:00:00Z"}],t).blocked);
 test("historical proxy not execution grade",()=>assessLedger([{...base,evidenceGrade:"HISTORICAL_PROXY_NOT_EXECUTION_GRADE"}],t).blocked);
 test("missing minutes blocked",()=>assessLedger([{...base,expectedMinutes:null}],t).blocked);
 test("greater than 20pp conflict blocked",()=>assessLedger([base,{...base,source:"test B",startProbabilityPct:69}],t).blocked);
 test("exactly 20pp not auto-blocked",()=>!assessLedger([base,{...base,source:"test B",startProbabilityPct:70}],t).blocked);
 test("availability conflict blocked",()=>assessLedger([base,{...base,source:"test B",availability:"ruled_out"}],t).blocked);
 test("empty ledger fails",()=>assessLedger([],t).blocked);
 return tests;
}
