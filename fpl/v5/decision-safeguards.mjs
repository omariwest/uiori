// Pure research CC3/CC4 reviews; legacy thresholds preserved; no production authority.
export function timingReview({now,deadline,gateAudit,rankedFirst=false,newsPending=null,priceRisk=null,planBreaking=null,scope=null}){
 const t=Date.parse(now),d=Date.parse(deadline),hours=(d-t)/3600000;
 const result=(status,reason)=>({status,reason,hoursToDeadline:Number.isFinite(hours)?hours:null,decisionAuthorized:false});
 if(!Number.isFinite(hours)||hours<=0)return result("BLOCKED","Invalid or closed deadline");
 if(gateAudit?.status!=="SHADOW_GATE_ELIGIBLE_NOT_AUTHORIZED"||!gateAudit.pairs?.length||!gateAudit.pairs.every(p=>p.hardPass&&p.freshness))return result("BLOCKED","Acquisition or current two-sided evidence incomplete");
 if(scope?.quarantined?.length)return result("MANUAL_REVIEW","Restricted market: cannot establish best complete-market route");
 if(rankedFirst!==true)return result("MANUAL_REVIEW","Best qualified route not established");
 if(newsPending!==false)return result("WAIT","Pending or unverified information events");
 if(hours<=24)return result("FINAL_WINDOW_REVIEW","Qualified route and current evidence; final human review still required");
 if(["likely","very_likely"].includes(priceRisk)&&planBreaking===true)return result("EARLY_EXCEPTION_REVIEW","Plan-breaking price risk and no pending information; independently verify risk");
 return result("WAIT","Preserve information optionality; cosmetic price changes insufficient");
}

export function chipReview({gw,unused,chip,gain=null,swaps=null,horizon=null,comparisonComplete=false}){
 const valid=["FH","WC","TC","BB"];
 if(!Number.isInteger(gw)||gw<1||gw>38||!Array.isArray(unused)||new Set(unused).size!==unused.length||unused.some(c=>!valid.includes(c))||!["NONE",...valid].includes(chip))throw Error("Invalid chip review inputs");
 const halfEnd=gw<=19?19:38,slots=halfEnd-gw+1,slack=slots-unused.length,urgent=slack<=1;
 const band=!unused.length?"CLEAR":slack>=3?"COMFORTABLE":slack===2?"PLAN NOW":slack===1?"TIGHT":"CONGESTED";
 const make=(status,threshold=null)=>({gw,chip,slots,slack,band,gain,threshold,swaps,horizon,status,decisionAuthorized:false});
 if(chip==="NONE")return make(unused.length&&slack<=0?"DEFER_REQUIRES_EXPIRY_REVIEW":"NO_CHIP");
 if(!unused.includes(chip))return make("UNAVAILABLE");
 if(!comparisonComplete||!Number.isFinite(gain))return make("INSUFFICIENT_COMPARISON");
 if(chip==="TC"||chip==="BB"){
  const threshold=chip==="TC"?(urgent?6.5:8):(urgent?7:10);
  return make(gw===halfEnd?"EXPIRY_ADDITIVE_REVIEW":gain>=threshold?"ADDITIVE_CANDIDATE":urgent?"DEFER_ONLY_WITH_BETTER_SLOT":"WAIT",threshold);
 }
 if(chip==="FH")return make(gain>=6?"FH_CANDIDATE":gain>0&&urgent?"BORDERLINE_POSITIVE_MANUAL_REVIEW":"WAIT_NO_STRUCTURAL_EDGE",6);
 if(!Number.isInteger(horizon)||horizon<3||horizon>5||!Number.isInteger(swaps))return make("INSUFFICIENT_COMPARISON",6);
 return make(gain>=6&&swaps>=4?"WC_CANDIDATE":"DO_NOT_FORCE_WC",6);
}

export function reviewFirstAction(market,account,catalog,results,model,solve,runtime={}){
 const m=model(market,account),s=m.initial,gw=market.gameweek,lineup=runtime.lineupEvaluator??m.lineup;
 if(typeof lineup!=="function")throw Error("Invalid review objective");
 const legalTargets=catalog.filter(a=>m.legal(a)).map(ids=>({ids,tr:m.transition(s,ids)})).filter(a=>a.tr&&a.tr.n<=s.ft);
 const bestOrdinary=legalTargets.reduce((best,a)=>Math.max(best,lineup(a.ids,0).xp),lineup(s.ids,0).xp);
 const baseline=solve(market,account,catalog,{schedule:Object.fromEntries(market.horizons.map(g=>[g,"NONE"])),terminalFTValues:[0],nodeLimit:1000000},runtime);
 const noChip=baseline.status==="EXACT_WITHIN_CATALOG"?baseline.results[0]:null;
 const out={};
 for(const [label,r] of Object.entries(results)){
  if(r.status!=="EXACT_WITHIN_CATALOG"||!r.results?.length)continue;
  const p=r.results[0].path[0],chip=p.chip,ids=p.weekSquad;
  const normal=lineup(ids,0,"NONE").xp;
  if(Math.abs(lineup(ids,0,chip==="TC"||chip==="BB"?chip:"NONE").xp-p.xp)>1e-7)throw Error("Mixed chip review objectives");
  let gain=null,horizon=null,complete=true;
  if(chip==="FH"){gain=p.xp-bestOrdinary;horizon=1;}
  if(chip==="TC"||chip==="BB"){gain=p.xp-normal;horizon=1;}
  if(chip==="WC"){horizon=market.horizons.length;complete=!!noChip&&horizon>=3;gain=complete?market.horizons.reduce((v,_,i)=>v+lineup(ids,i,"NONE").xp,0)-noChip.projectedPoints:null;}
  out[label]={...chipReview({gw,unused:account.unusedChips,chip,gain,swaps:p.transfers,horizon,comparisonComplete:complete}),firstAction:p.action,bestOrdinaryNextXP:bestOrdinary,firstWeekNetVsOrdinary:p.xp-bestOrdinary,noChipHorizonXP:noChip?.projectedPoints??null,comparisonScope:"CATALOG_ONLY",objectiveMode:runtime.lineupEvaluator?"SAME_RESEARCH_AVAILABILITY_SCENARIO":"RAW_XP",notes:["FH gain versus best feasible ordinary first-week XI in shared catalog; WC fixed new squad vs optimized ordinary no-chip horizon, credit zero.","TC/BB additive increment on same squad; net versus ordinary reported separately.","Ordinary comparison is legal within catalog, not necessarily acquisition-gate qualified.","Future chip windows require fresh review; no path automatically authorized."]};
 }
 return out;
}

export function safeguardTests(timing,chip){
 const tests=[],test=(n,f)=>{try{if(!f())throw Error("false");tests.push({name:n,pass:true})}catch(e){tests.push({name:n,pass:false,error:e.message})}};
 const b={now:"2026-12-26T08:00:00Z",deadline:"2026-12-26T11:00:00Z",gateAudit:{status:"SHADOW_GATE_ELIGIBLE_NOT_AUTHORIZED",pairs:[{hardPass:true,freshness:true}]},rankedFirst:true,newsPending:false};
 test("final-window review",()=>timing(b).status==="FINAL_WINDOW_REVIEW");
 test("expired blocked",()=>timing({...b,now:b.deadline}).status==="BLOCKED");
 test("missing current evidence blocked",()=>timing({...b,gateAudit:null}).status==="BLOCKED");
 test("unknown pending news waits",()=>timing({...b,newsPending:null}).status==="WAIT");
 test("pending news overrides early exception",()=>timing({...b,now:"2026-12-24T08:00:00Z",newsPending:true,priceRisk:"likely",planBreaking:true}).status==="WAIT");
 test("early requires plan-breaking price risk",()=>timing({...b,now:"2026-12-24T08:00:00Z",priceRisk:"likely",planBreaking:false}).status==="WAIT");
 test("early exception review",()=>timing({...b,now:"2026-12-24T08:00:00Z",priceRisk:"likely",planBreaking:true}).status==="EARLY_EXCEPTION_REVIEW");
 test("quarantine cannot hide missing gate evidence",()=>timing({...b,gateAudit:null,scope:{quarantined:[{id:1}]}}).status==="BLOCKED");
 test("quarantine not full-route authority",()=>timing({...b,scope:{quarantined:[{id:1}]}}).status==="MANUAL_REVIEW");
 const c={gw:17,unused:["FH","WC"],chip:"FH",gain:2,comparisonComplete:true};
 test("FH small positive urgent goes manual",()=>chip(c).status==="BORDERLINE_POSITIVE_MANUAL_REVIEW");
 test("FH negative never forced",()=>chip({...c,gw:19,gain:-1}).status==="WAIT_NO_STRUCTURAL_EDGE");
 test("WC requires 4 swaps and +6",()=>chip({...c,chip:"WC",horizon:5,swaps:3,gain:7}).status==="DO_NOT_FORCE_WC"&&chip({...c,chip:"WC",horizon:5,swaps:4,gain:6}).status==="WC_CANDIDATE");
 test("WC short horizon cannot qualify",()=>chip({...c,chip:"WC",horizon:2,swaps:7,gain:20}).status==="INSUFFICIENT_COMPARISON");
 test("normal TC threshold 8",()=>chip({...c,gw:10,unused:["TC"],chip:"TC",gain:7}).status==="WAIT");
 test("urgent TC threshold 6.5",()=>chip({...c,gw:18,unused:["TC"],chip:"TC",gain:6.5}).status==="ADDITIVE_CANDIDATE");
 test("final additive review not auto execution",()=>{const r=chip({...c,gw:19,unused:["BB"],chip:"BB",gain:1});return r.status==="EXPIRY_ADDITIVE_REVIEW"&&!r.decisionAuthorized});
 test("missing comparison not eligible",()=>chip({...c,comparisonComplete:false}).status==="INSUFFICIENT_COMPARISON");
 test("unavailable chip blocked",()=>chip({...c,chip:"TC"}).status==="UNAVAILABLE");
 return tests;
}
