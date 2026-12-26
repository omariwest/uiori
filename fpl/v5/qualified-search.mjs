// Evidence-first ordinary transfer search. Exhaustive only over supplied qualified pairs.
import {strategyModel} from "./strategy.mjs";
import {assessTransferPair} from "./route-gates.mjs";
import {timingReview} from "./decision-safeguards.mjs";
export function searchQualifiedRoutes(market,account,{pairs=[],now,maxTransfers=2,topK=10,nodeLimit=3000000,timing={}}={}){
 const fail=x=>{throw Error(x)},finite=Number.isFinite,pct=x=>finite(x)&&x>=0&&x<=100;
 const m=strategyModel(market,account),t=Date.parse(now),deadline=Date.parse(market.deadline),retrieved=Date.parse(market.retrievedAt);
 if(market.decisionAuthorized!==false||!["ARCHIVE","CURRENT"].includes(market.mode)||![t,deadline,retrieved].every(finite)||t<retrieved||t>=deadline||t-retrieved>86400000)fail("Valid pre-deadline research snapshot required");
 if(market.mode==="CURRENT"&&[market.officialCapturedAt,market.forecastSnapshotAt].some(x=>!finite(Date.parse(x))||Date.parse(x)>t||t-Date.parse(x)>86400000))fail("Stale current sources");
 if(!Array.isArray(pairs)||![0,1,2].includes(maxTransfers)||!Number.isInteger(topK)||topK<1||topK>100||!Number.isInteger(nodeLimit)||nodeLimit<1||!timing||typeof timing!=="object")fail("Invalid qualified search inputs");
 const cap=Math.min(maxTransfers,account.freeTransfers),owned=new Set(m.initial.ids),players=new Map(market.players.map(p=>[p.id,p]));
 const possible=new Set();for(const out of owned)for(const p of m.map.values())if(!owned.has(p.id)&&p.buyable&&m.map.get(out).pos===p.pos)possible.add(out+":"+p.id);
 const supplied=new Set(),accepted=[],rejected=[];let resolvedPairs=0;
 const uniqueLedger=a=>Array.isArray(a)&&new Set(a.map(x=>String(x?.source??"").trim().toLowerCase())).size===a.length;
 for(const e of pairs){
  const key=e?.out+":"+e?.in;if(!possible.has(key)||supplied.has(key))fail("Invalid or duplicate supplied pair "+key);supplied.add(key);
  const v=assessTransferPair(players,e,now);
  // Explicit start references prevent missing drift checks; duplicate source labels
  // cannot increase their own weight. Credibility still must be verified externally.
  const reference=pct(e.inGateStartPct)&&pct(e.outGateStartPct),distinct=uniqueLedger(e.inLedger)&&uniqueLedger(e.outLedger);
  const note=x=>typeof x==="string"&&x.trim().length>=8;
  if(reference&&distinct&&v.freshness&&[e.inRepeatable,e.outRepeatable,e.outStructureProblem,e.or1Review].every(x=>typeof x==="boolean")&&[e.repeatabilityNote,e.falsifier,e.opportunityNote].every(note)&&market.horizons.length===5)resolvedPairs++;
  if(v.hardPass&&reference&&distinct&&market.horizons.length===5)accepted.push({...v,qualification:"PAIR_ONLY_BUDGET_PENDING"});
  else rejected.push({in:e.in,out:e.out,audit:v,reason:!reference?"MISSING_GATE_START_REFERENCE":!distinct?"DUPLICATE_SOURCE_LABEL":market.horizons.length!==5?"INCOMPLETE_FIVE_GW_HORIZON":"PAIR_GATE_FAILED"});
 }
 const score=ids=>market.horizons.reduce((sum,_,i)=>sum+m.lineup(ids,i).xp,0),base=score(m.initial.ids),rankings={0:[{out:[],in:[],score:base,delta:0,netSquadDelta:0,bankAfterTenths:account.bankTenths}],1:[],2:[]};
 const stats={attempted:0,legal:0,qualified:0,structureRejected:0,stressRejected:0,duplicateQualifiedRoutes:0},seenRoutes=new Set();let complete=true;
 const cmp=(a,b)=>b.netSquadDelta-a.netSquadDelta||b.bankAfterTenths-a.bankAfterTenths||a.out.join(",").localeCompare(b.out.join(","))||a.in.join(",").localeCompare(b.in.join(","));
 const routeKey=r=>r.out.join(",")+"|"+r.in.join(",");
 function consider(ps){
  if(stats.attempted>=nodeLimit){complete=false;return false;}stats.attempted++;
  const out=ps.map(p=>p.out).sort((a,b)=>a-b),ins=ps.map(p=>p.in).sort((a,b)=>a-b);
  if(new Set(out).size!==ps.length||new Set(ins).size!==ps.length)return true;
  const target=m.initial.ids.filter(id=>!out.includes(id)).concat(ins).sort((a,b)=>a-b),tr=m.legal(target)?m.transition(m.initial,target):null;
  if(!tr){stats.structureRejected++;return true;}stats.legal++;
  const key=out.join(",")+"|"+ins.join(",");
  if(seenRoutes.has(key)){stats.duplicateQualifiedRoutes++;const old=rankings[ps.length].find(r=>routeKey(r)===key);if(old)old.validPairings++;return true;}
  const xp=score(target),delta=xp-base,stress=ps.length===2?1.25:0;
  if(delta-stress<=0){stats.stressRejected++;return true;}
  stats.qualified++;
  seenRoutes.add(key);
  const row={out,in:ins,score:xp,delta,netSquadDelta:delta-stress,flexibilityStress:stress,bankAfterTenths:tr.cash,validPairings:1,gateAudit:{status:"SHADOW_GATE_ELIGIBLE_NOT_AUTHORIZED",pairs:ps,squadDelta:delta,netSquadDelta:delta-stress,flexibilityStress:stress,decisionAuthorized:false}};
  const list=rankings[ps.length];if(list.length<topK||cmp(row,list[list.length-1])<0){list.push(row);list.sort(cmp);if(list.length>topK)list.pop();}
  return true;
 }
 if(cap>=1)for(const a of accepted)if(!consider([a]))break;
 if(cap>=2&&complete)outer:for(let i=0;i<accepted.length;i++)for(let j=i+1;j<accepted.length;j++)if(!consider([accepted[i],accepted[j]]))break outer;
 for(const r of [...rankings[1],...rankings[2]]){const target=m.initial.ids.filter(id=>!r.out.includes(id)).concat(r.in);r.weeks=market.horizons.map((gw,i)=>({gw,...m.lineup(target,i)}));}
 const best=[...rankings[1],...rankings[2]].sort(cmp)[0]??null;
 // Complete evidence coverage here means all buyable same-position pairs have
 // records, not that the supplied qualitative analysis has been authenticated.
 const allPairsSupplied=supplied.size===possible.size,allPairsReviewed=resolvedPairs===possible.size;
 const bestEstablished=Boolean(best)&&complete&&allPairsReviewed&&!market.scope?.quarantined?.length;
 for(const r of [...rankings[1],...rankings[2]])r.timingReview=timingReview({now,deadline:market.deadline,gateAudit:r.gateAudit,rankedFirst:bestEstablished&&r===best,scope:market.scope,newsPending:timing.newsPending??null,priceRisk:timing.priceRisk??null,planBreaking:timing.planBreaking??null});
 return {mode:"EVIDENCE_FIRST_QUALIFIED_RESEARCH",status:!complete?"LIMIT_REACHED":best?"QUALIFIED_CANDIDATES_FOUND":supplied.size===0?"NO_EVIDENCE_SUPPLIED":"NO_QUALIFIED_ROUTE_IN_SUPPLIED_EVIDENCE",completeWithinEvidence:complete,allPairsSupplied,allPairsReviewed,resolvedPairs,bestEstablishedWithinReviewedMarket:bestEstablished,possiblePairs:possible.size,suppliedPairs:supplied.size,unreviewedPairs:possible.size-supplied.size,qualifiedPairs:accepted.length,rejectedPairs:rejected,stats,rankings,best,decisionAuthorized:false,limitations:["Exact raw five-GW route ranking after per-pair evidence and joint affordability/club checks, only within supplied qualifying evidence.","Two-transfer flexibility stress 1.25 points; conservative research overlay, not exact canonical gate parity.","Missing evidence is unresolved, not proof that a player is unsuitable. No acquisition authority, qualitative/source credibility supplied externally.","No calibrated availability-aware route gate objective; separate scenario research only."]};
}
