// Post-RC1 acquisition research queue. No fabricated ledger or gate approval.
import {strategyModel} from "./strategy.mjs";
import {assessLedger,assessTransferPair} from "./route-gates.mjs";

export function sourceReadiness({bootstrap,manifest,forecastMeta,asOf}){
 const fail=s=>{throw Error(s)},t=Date.parse(asOf),captured=Date.parse(manifest?.last_run),snapshot=Date.parse(forecastMeta?.snapshot_time);
 const next=bootstrap?.events?.filter(e=>e.is_next),active=bootstrap?.events?.filter(e=>e.is_current);
 if(!Number.isFinite(t)||!Number.isFinite(captured)||captured>t||!Array.isArray(next)||next.length!==1||active.length>1)fail("Invalid official archive timing/events");
 const event=next[0],deadline=Date.parse(event.deadline_time),blockers=[];
 if(!Number.isFinite(deadline)||deadline<=t)blockers.push("NEXT_DEADLINE_CLOSED_OR_UNKNOWN");
 if(t-captured>86400000)blockers.push("OFFICIAL_ARCHIVE_OLDER_THAN_24H");
 if(forecastMeta?.next_gw!==event.id)blockers.push("FORECAST_WRONG_GAMEWEEK");
 if(!Number.isFinite(snapshot)||snapshot>t||t-snapshot>86400000)blockers.push("FORECAST_TIME_INVALID_OR_STALE");
 if(forecastMeta?.deadline!==event.deadline_time)blockers.push("FORECAST_DEADLINE_MISMATCH");
 if(active.some(e=>!e.finished||!e.data_checked))blockers.push("ACTIVE_GW_NOT_SETTLED_FOR_TRAINING");
 return {asOf,nextGW:event.id,nextDeadline:event.deadline_time,activeGW:active[0]?.id??null,activeSettled:active.length===1&&active[0].finished===true&&active[0].data_checked===true,officialCapture:manifest.last_run,forecastGW:forecastMeta?.next_gw??null,forecastCapture:forecastMeta?.snapshot_time??null,blockers,archivePreflightPassed:blockers.length===0,liveConnectivityVerified:false,decisionAuthorized:false,note:"Archive metadata preflight only; a matching forecast still requires full ingestion and real live acceptance."};
}

export function evidenceQueue(market,account,{history=null,pairs=[],now,priorityRoutes=[],maxResearchPairs=30}={}){
 const fail=s=>{throw Error(s)},finite=Number.isFinite,m=strategyModel(market,account),t=Date.parse(now),at=Date.parse(market.retrievedAt),deadline=Date.parse(market.deadline);
 if(market.decisionAuthorized!==false||!["CURRENT","ARCHIVE"].includes(market.mode)||![t,at,deadline].every(finite)||t<at||t>=deadline||t-at>86400000)fail("Valid predeadline research snapshot required");
 if(market.mode==="CURRENT"&&[market.officialCapturedAt,market.forecastSnapshotAt].some(x=>!finite(Date.parse(x))||Date.parse(x)>t||t-Date.parse(x)>86400000))fail("Current source stale");
 if(!Array.isArray(pairs)||!Array.isArray(priorityRoutes)||!Number.isInteger(maxResearchPairs)||maxResearchPairs<1||maxResearchPairs>200)fail("Invalid evidence queue inputs");
 const players=new Map(market.players.map(p=>[p.id,p])),owned=new Set(m.initial.ids),historical=new Map();
 if(history){
  if(history.gameweek!==market.gameweek||history.season!==market.season||history.asOf!==market.retrievedAt||history.decisionAuthorized!==false||!Array.isArray(history.players))fail("Historical context mismatch");
  for(const h of history.players){if(historical.has(h.id)||h.code!==players.get(h.id)?.code||h.evidenceGrade!=="HISTORICAL_PROXY_NOT_EXECUTION_GRADE")fail("Invalid historical player context");historical.set(h.id,h);}
 }
 const possible=new Map(),total=(p,n)=>p.projection.xp.slice(0,n).reduce((s,x)=>s+x.xp,0);
 for(const out of owned)for(const p of m.map.values()){
  if(owned.has(p.id)||!p.buyable||p.pos!==m.map.get(out).pos)continue;
  const inc=players.get(p.id),old=players.get(out),x=[total(inc,3),total(inc,5),total(old,3),total(old,5)],ready=market.horizons.length===5&&x.every(v=>finite(v)&&v>0),d3=ready?x[0]-x[2]:null,d5=ready?x[1]-x[3]:null;
  // Exact necessary conditions of the present research pair gate only.
  // Never screen by uncertain minutes, individual budget or ownership.
  const numeric=market.horizons.length!==5?"HORIZON_UNRESOLVED":!ready?"PROJECTION_HORIZON_FAIL":d5<0?"NEGATIVE_FIVE_GW_DELTA":!(d3>=0||d5>=1)?"RELATIVE_EV_FAIL":"NEEDS_EVIDENCE";
  const key=out+":"+p.id;possible.set(key,{key,out,in:p.id,d3,d5,numeric,priceDifferenceTenths:inc.buyPriceTenths-account.owned.find(v=>v.id===out).sellPriceTenths,priorityRoute:false});
 }
 for(const r of priorityRoutes){if(!Array.isArray(r.out)||!Array.isArray(r.in)||r.out.length!==r.in.length||r.out.length<1||r.out.length>Math.min(2,account.freeTransfers)||new Set(r.out).size!==r.out.length||new Set(r.in).size!==r.in.length||r.out.some(id=>!owned.has(id))||r.in.some(id=>owned.has(id)))fail("Invalid priority route");
  const ids=m.initial.ids.filter(id=>!r.out.includes(id)).concat(r.in);
  if(!m.legal(ids)||!m.transition(m.initial,ids))fail("Illegal priority route");
  for(const out of r.out)for(const inc of r.in){const p=possible.get(out+":"+inc);if(p)p.priorityRoute=true;}
 }
 const supplied=new Map();
 for(const e of pairs){const key=e?.out+":"+e?.in;if(!possible.has(key)||supplied.has(key))fail("Invalid/duplicate evidence pair");supplied.set(key,e);}
 const pct=v=>finite(v)&&v>=0&&v<=100,note=v=>typeof v==="string"&&v.trim().length>=8;
 const rows=[];
 for(const p of possible.values()){
  const e=supplied.get(p.key),a=e?assessTransferPair(players,e,now):null,missing=[];
  for(const [side,ledger] of [["incoming",e?.inLedger],["outgoing",e?.outLedger]]){
   const l=assessLedger(ledger??[],now);
   if(!l.current)missing.push(side+"_CURRENT_START_AND_MINUTES");
   else if(l.blocked)missing.push(side+"_CONFLICT_REVIEW");
   if(Array.isArray(ledger)&&new Set(ledger.map(x=>String(x?.source??"").trim().toLowerCase())).size!==ledger.length)missing.push(side+"_DUPLICATE_SOURCE");
  }
  if(!pct(e?.inGateStartPct)||!pct(e?.outGateStartPct))missing.push("GATE_START_REFERENCES");
  if(typeof e?.inRepeatable!=="boolean"||typeof e?.outRepeatable!=="boolean"||!note(e?.repeatabilityNote))missing.push("ROLE_REPEATABILITY");
  if(typeof e?.outStructureProblem!=="boolean")missing.push("OUTGOING_STRUCTURE");
  if(!note(e?.falsifier))missing.push("FALSIFIER");
  if(typeof e?.or1Review!=="boolean"||!note(e?.opportunityNote))missing.push("OPPORTUNITY_REVIEW");
  if(a&&!a.freshness&&!missing.some(x=>x.includes("CURRENT")||x.includes("CONFLICT")))missing.push("FRESHNESS_OR_START_DRIFT");
  rows.push({...p,missing,recordSupplied:Boolean(e),researchStatus:p.numeric!=="NEEDS_EVIDENCE"?p.numeric:missing.length?"UNRESOLVED":a?.hardPass?"READY_FOR_QUALIFIED_SEARCH_REVIEW":"REVIEWED_PAIR_FAIL"});
 }
 const order=(a,b)=>Number(b.priorityRoute)-Number(a.priorityRoute)||(b.d5??-Infinity)-(a.d5??-Infinity)||(b.d3??-Infinity)-(a.d3??-Infinity)||a.out-b.out||a.in-b.in;
 const unresolved=rows.filter(p=>p.researchStatus==="UNRESOLVED").sort(order),selected=unresolved.slice(0,maxResearchPairs);
 const context=id=>{const p=players.get(id),h=historical.get(id);return {id,name:p.name,team:p.team,position:p.position,status:p.status,news:p.news??null,forecastStartPct:finite(p.projection?.startProbability)?100*p.projection.startProbability:null,forecastExpectedMinutes:finite(p.projection?.expectedMinutes)?p.projection.expectedMinutes:null,historicalContext:h?{fixtures:h.historyFixtures,minutesPerFixture:h.minutesPerFixture,startPerFixtureProxy:h.startPerFixtureProxy,evidenceGrade:h.evidenceGrade}:null,required:"Independent current availability/minutes and role review; no proxy is gate-grade."};};
 const counts={};for(const r of rows)counts[r.researchStatus]=(counts[r.researchStatus]??0)+1;
 const blankTemplate=selected.filter(p=>!p.recordSupplied).map(p=>({out:p.out,in:p.in,inLedger:[],outLedger:[],inGateStartPct:null,outGateStartPct:null,inRepeatable:null,repeatabilityNote:"",outRepeatable:null,outStructureProblem:null,falsifier:"",or1Review:null,opportunityNote:""}));
 return {mode:"ACQUISITION_RESEARCH_QUEUE",gameweek:market.gameweek,asOf:now,possiblePairs:rows.length,counts,unresolvedPairs:unresolved.length,selectedPairs:selected,selectedPlayers:[...new Set(selected.flatMap(p=>[p.out,p.in]))].map(context),pairIndex:rows,blankTemplate,decisionAuthorized:false,limitations:["Numeric screens are exact necessary conditions of this version of the raw pair gate, not player-quality judgments and not full canonical parity.","Queue priority is a research heuristic, not an acquisition rank. Individually unaffordable pairs remain eligible for joint funding.","Blank templates are not reviewed evidence. No synthetic confidence, minutes or qualitative approvals. Do not mark omitted pairs reviewed.","Historical data and pStart are diagnostic only; source credibility still needs human verification."]};
}
