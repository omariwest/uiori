const $=s=>document.querySelector(s);
let gates,captaincy,cheatcodes,lineupCfg,goalkeeperCfg,v45,captainPool=[],lineupPool=[],freshnessEvidence=[],lastGateHardPass=false,lastCandidate=null,lastTransferDecision=null,lastRouteResult=null,seasonRegimeResult=null,lastStartingXI=[];
const CANDIDATE_KEY="fpl-or1-v41-candidate";
const CAPTAIN_KEY="fpl-or1-v41-captain-pool";
const LINEUP_KEY="fpl-or1-v43-lineup-pool";
const FRESHNESS_KEY="fpl-or1-v43-freshness-ledger";
const REGIME_KEY="fpl-or1-v45-regime";
const workspaceStore=()=>sessionStorage;

async function boot(){
  [gates,captaincy,cheatcodes,lineupCfg,goalkeeperCfg,v45]=await Promise.all([
    fetch("./data/gates.json").then(r=>r.json()),
    fetch("./data/captaincy.json").then(r=>r.json()),
    fetch("./data/cheatcodes.json").then(r=>r.json()),
    fetch("./data/lineup.json").then(r=>r.json()),
    fetch("./data/goalkeeper.json").then(r=>r.json()),
    fetch("./data/v45.json").then(r=>r.json())
  ]);

  // Weekly decision workspaces are session-scoped so an old Gameweek cannot silently reappear after reopening the app.
  // Remove legacy persistent keys from earlier builds; the owned 15-man squad remains intentionally persistent.
  ["fpl-gate-candidate","fpl-captain-overrides",CANDIDATE_KEY,CAPTAIN_KEY,FRESHNESS_KEY].forEach(k=>localStorage.removeItem(k));

  $("#systemStatus").textContent="OR1 v4.5 RC1 • canonical v4.4 + regression-tested upgrades";
  renderCheatCodes();
  $("#candidateForm").addEventListener("submit",e=>{e.preventDefault();runGate(readCandidate())});
  $("#candidateForm").addEventListener("input",()=>{lastGateHardPass=false});
  $("#name").addEventListener("input",renderFreshnessLedger);
  if($("#currentName"))$("#currentName").addEventListener("input",renderFreshnessLedger);
  $("#clearCandidate").addEventListener("click",clearCandidate);
  $("#addFreshEvidence").addEventListener("click",saveFreshEvidence);
  $("#clearFreshEvidence").addEventListener("click",clearFreshEvidence);
  $("#runTiming").addEventListener("click",runTimingCheck);
  $("#runChipExpiry").addEventListener("click",runChipExpiryCheck);
  $("#lineupForm").addEventListener("submit",e=>{e.preventDefault();saveLineupPlayer()});
  $("#runLineup").addEventListener("click",runLineupEngine);
  $("#clearLineupPool").addEventListener("click",clearLineupPool);
  $("#captainForm").addEventListener("submit",e=>{e.preventDefault();saveCaptain()});
  $("#clearCaptainPool").addEventListener("click",()=>{captainPool=[];workspaceStore().removeItem(CAPTAIN_KEY);renderCaptaincy()});
  if($("#regimeForm"))$("#regimeForm").addEventListener("submit",e=>{e.preventDefault();runRegimeEngine()});
  if($("#regimeUseSnapshot"))$("#regimeUseSnapshot").addEventListener("click",()=>{localStorage.removeItem(REGIME_KEY);restoreRegime(true);runRegimeEngine()});

  const saved=workspaceStore().getItem(CANDIDATE_KEY);
  if(saved){try{fillCandidate(JSON.parse(saved))}catch{}}
  const savedLineup=localStorage.getItem(LINEUP_KEY);
  if(savedLineup){try{lineupPool=JSON.parse(savedLineup)||[]}catch{}}
  const savedFreshness=workspaceStore().getItem(FRESHNESS_KEY);
  if(savedFreshness){try{freshnessEvidence=JSON.parse(savedFreshness)||[]}catch{}}
  const savedCaps=workspaceStore().getItem(CAPTAIN_KEY);
  if(savedCaps){try{captainPool=JSON.parse(savedCaps)||[]}catch{}}
  restoreRegime();
  runRegimeEngine();
  renderFreshnessLedger();
  renderLineupPool();
  renderCaptaincy();
}

function num(id){const v=$("#"+id).value;return v===""?NaN:Number(v)}
function maybeNum(id){const el=$("#"+id);if(!el||el.value==="")return null;const x=Number(el.value);return Number.isFinite(x)?x:null}
function readCandidate(){
  return{
    name:$("#name").value.trim(),
    currentName:$("#currentName")?$("#currentName").value.trim():"",
    ownership:num("ownership"),
    eliteGap:num("eliteGap"),
    startProb:num("startProb"),
    minutes:num("minutes"),
    currentStartProb:maybeNum("currentStartProb"),
    currentMinutes:maybeNum("currentMinutes"),
    gwXPts:num("gwXPts"),
    currentGWXPts:num("currentGWXPts"),
    next3:num("next3"),
    currentNext3:num("currentNext3"),
    next5:num("next5"),
    currentNext5:num("currentNext5"),
    candidatePrice:num("candidatePrice"),
    currentPrice:num("currentPrice"),
    bank:num("bank"),
    candidateP10:maybeNum("candidateP10"),candidateP15:maybeNum("candidateP15"),candidateP20:maybeNum("candidateP20"),
    currentP10:maybeNum("currentP10"),currentP15:maybeNum("currentP15"),currentP20:maybeNum("currentP20"),
    freeTransfers:maybeNum("freeTransfers"),
    fundOutName:$("#fundOutName")?$("#fundOutName").value.trim():"",
    fundInName:$("#fundInName")?$("#fundInName").value.trim():"",
    fundOutSale:maybeNum("fundOutSale"),fundInPrice:maybeNum("fundInPrice"),
    fundOutGW:maybeNum("fundOutGW"),fundInGW:maybeNum("fundInGW"),
    fundOutNext5:maybeNum("fundOutNext5"),fundInNext5:maybeNum("fundInNext5"),
    fundingQualified:$("#fundingQualified")?$("#fundingQualified").checked:false,
    expectedStarters:maybeNum("expectedStarters"),
    legalXI:$("#legalXI")?$("#legalXI").checked:true,
    restoresLegalXI:$("#restoresLegalXI")?$("#restoresLegalXI").checked:false,
    repeatable:$("#repeatable").checked,
    currentRepeatable:$("#currentRepeatable")?$("#currentRepeatable").checked:true,
    currentStructureProblem:$("#currentStructureProblem")?$("#currentStructureProblem").checked:false,
    structure:$("#structure").checked,
    or1:$("#or1").checked,
    falsifier:$("#falsifier").value.trim()
  };
}

function candidateComplete(c){
  return c.name&&c.currentName&&["ownership","eliteGap","startProb","minutes","currentStartProb","currentMinutes","gwXPts","currentGWXPts","next3","currentNext3","next5","currentNext5","candidatePrice","currentPrice","bank","freeTransfers"].every(k=>Number.isFinite(c[k]));
}


function currentPlayerState(c){
  const t=v45.decisionAsymmetry.thresholds;
  if(c.currentStructureProblem||!c.currentRepeatable||c.currentStartProb<t.brokenStartProbability||c.currentMinutes<t.brokenExpectedMinutes){
    return{key:"broken",label:"BROKEN / SELL CANDIDATE",reason:"Owned player's minutes, repeatability or structure has crossed the broken threshold."};
  }
  if(c.currentStartProb<t.holdMinStartProbability||c.currentMinutes<t.holdMinExpectedMinutes){
    return{key:"fragile",label:"FRAGILE HOLD",reason:"Owned player remains usable but is below normal HOLD standards."};
  }
  return{key:"holdable",label:"HOLDABLE",reason:"Owned player remains viable; the replacement must earn the transaction."};
}
function executionHurdle(state){
  const t=v45.decisionAsymmetry.thresholds;
  if(state.key==="broken")return t.executeEdgeVsBroken;
  if(state.key==="fragile")return t.executeEdgeVsFragile;
  return t.executeEdgeVsHoldable;
}
function validPct(v){return Number.isFinite(v)&&v>=0&&v<=100}
function transferTailSignal(c){
  const vals=[c.candidateP10,c.candidateP15,c.candidateP20,c.currentP10,c.currentP15,c.currentP20];
  if(!vals.every(validPct))return{available:false,text:"Tail evidence incomplete — no tail influence."};
  const d10=c.candidateP10-c.currentP10,d15=c.candidateP15-c.currentP15,d20=c.candidateP20-c.currentP20;
  const t=v45.tailUpside.transfers;
  const stronger=d10>=t.materialP10DeltaPct||d15>=t.materialP15DeltaPct||d20>=t.materialP20DeltaPct;
  const weaker=d10<=-t.materialP10DeltaPct||d15<=-t.materialP15DeltaPct||d20<=-t.materialP20DeltaPct;
  return{available:true,stronger,weaker,d10,d15,d20,text:"P10 "+signed(d10)+"pp • P15 "+signed(d15)+"pp • P20 "+signed(d20)+"pp. "+(stronger?"Materially stronger upside shape; confidence only.":weaker?"Weaker upside shape; mean EV still decides.":"Similar tail shape.")};
}
function fundedRouteReady(c){
  return !!(c.fundOutName&&c.fundInName)&&[c.fundOutSale,c.fundInPrice,c.fundOutGW,c.fundInGW,c.fundOutNext5,c.fundInNext5].every(Number.isFinite);
}
function directAffordable(c){return c.currentPrice+c.bank>=c.candidatePrice-0.0001}
function fundedAffordable(c){return fundedRouteReady(c)&&c.bank+c.currentPrice+c.fundOutSale>=c.candidatePrice+c.fundInPrice-0.0001}
function routeStructureFeasible(c){return c.structure&&(directAffordable(c)||(fundedAffordable(c)&&c.fundingQualified))}
function transferDecision(c,footballHardPass,routeFeasible){
  const state=currentPlayerState(c),edge=c.next5-c.currentNext5,hurdle=executionHurdle(state);
  if(!footballHardPass)return{code:"reject",title:"REJECT BUY",state,edge,hurdle,text:"At least one non-route hard acquisition gate failed. Route engineering cannot rescue weak football EV."};
  if(edge<hurdle){
    if(edge>=v45.decisionAsymmetry.thresholds.noTradeZoneMinEdge)return{code:"no-trade",title:"NO-TRADE ZONE · HOLD CURRENT",state,edge,hurdle,text:"The player may be attractive, but the replacement edge has not earned the transaction."};
    return{code:"hold",title:"HOLD CURRENT · DO NOT BUY",state,edge,hurdle,text:"Replacement edge is too small; preserve the transfer."};
  }
  if(!routeFeasible)return{code:"route-needed",title:"FOOTBALL QUALIFIED · ROUTE REQUIRED",state,edge,hurdle,text:"The target earns consideration, but no complete affordable/structurally valid route is loaded. Do not execute until route search solves Gate 5."};
  return{code:"qualified",title:"QUALIFIES — ROUTE SEARCH",state,edge,hurdle,text:"Candidate clears the football gates, owned-player execution hurdle and current route-feasibility gate."};
}
function emergencyHitEligible(c,hitsNeeded,netImmediate,footballHardPass){
  const t=v45.combinatorialSearch.thresholds;
  const broken=(Number.isFinite(c.expectedStarters)&&c.expectedStarters<11)||c.legalXI===false;
  return footballHardPass&&broken&&c.restoresLegalXI&&hitsNeeded===1&&hitsNeeded<=t.maxEmergencyHits&&netImmediate>=t.emergencyMinNetImmediateEdge;
}
function buildTransferRoutes(c,footballHardPass,decision){
  const t=v45.combinatorialSearch.thresholds;
  const flex=t.flexibilityCostNext5;
  const hurdle=decision.hurdle;
  const free=Number.isFinite(c.freeTransfers)?Math.max(0,Math.floor(c.freeTransfers)):0;
  const mainGW=c.gwXPts-c.currentGWXPts,main3=c.next3-c.currentNext3,main5=c.next5-c.currentNext5;
  const routes=[{code:"roll",name:"ROLL / HOLD",status:"AVAILABLE",eligible:true,next5:0,next5Best:0,next5Worst:0,gw:null,hits:0,cash:c.bank,detail:"Preserve transfer optionality."}];

  const dAffordable=directAffordable(c);
  const directHits=Math.max(0,1-free);
  const directImmediate=mainGW-directHits*t.hitPointCost;
  const directNet5=main5-directHits*t.hitPointCost;
  let directEligible=false,directStatus="";
  if(!dAffordable)directStatus="UNAFFORDABLE · SEARCH FUNDING";
  else if(!c.structure)directStatus="STRUCTURE FAIL";
  else if(!footballHardPass)directStatus="TARGET FAILS GATES";
  else if(decision.code==="no-trade"||decision.code==="hold")directStatus=decision.title;
  else if(directHits===0){directEligible=true;directStatus="EXECUTE DIRECT 1FT";}
  else if(emergencyHitEligible(c,directHits,directImmediate,footballHardPass)){directEligible=directNet5>=hurdle;directStatus=directEligible?"EMERGENCY HIT RESCUE":"HIT FAILS EDGE";}
  else directStatus="HIT BLOCKED · OR1 NO-UPSIDE-HIT RULE";
  const direct={code:directHits?"direct-hit":"direct",name:(c.currentName||"Current")+" → "+c.name,status:directStatus,eligible:directEligible,next5:directNet5,next5Best:directNet5,next5Worst:directNet5,gw:directImmediate,hits:directHits,cash:c.bank+c.currentPrice-c.candidatePrice,detail:directHits?"A direct hit is emergency-only.":"One-transfer route."};
  routes.push(direct);

  let funded=null,bankBuild=null;
  if(fundedRouteReady(c)){
    const fAffordable=fundedAffordable(c);
    const fundGW=c.fundInGW-c.fundOutGW;
    const fund5=c.fundInNext5-c.fundOutNext5;
    const grossGW=mainGW+fundGW,gross5=main5+fund5;
    const hits=Math.max(0,2-free);
    const hitCost=hits*t.hitPointCost;
    const netBest=gross5-flex.min-hitCost;
    const netCentral=gross5-flex.central-hitCost;
    const netWorst=gross5-flex.max-hitCost;
    const immediate=grossGW-hitCost;
    let status="",eligible=false,sensitive=false;
    if(!fAffordable)status="STILL UNAFFORDABLE";
    else if(!c.structure)status="STRUCTURE FAIL";
    else if(!footballHardPass)status="PRIMARY TARGET FAILS GATES";
    else if(!c.fundingQualified)status="FUNDING INCOMING NOT GATE-QUALIFIED";
    else if(decision.code==="no-trade"||decision.code==="hold")status=decision.title;
    else if(hits===0){
      if(netWorst>=hurdle){eligible=true;status="EXECUTE FUNDED 2FT · ROBUST";}
      else if(netCentral>=hurdle){sensitive=true;status="ROUTE SENSITIVE · MANUAL REVIEW";}
      else status="FUNDED ROUTE BELOW HURDLE";
    }else if(hits===1){
      if(emergencyHitEligible(c,hits,immediate,footballHardPass)&&netWorst>=hurdle){eligible=true;status="EMERGENCY HIT RESCUE";}
      else{
        status="HIT BLOCKED · BANK / REASSESS";
        const futureBest=gross5-flex.min;
        const futureCentral=gross5-flex.central;
        const futureWorst=gross5-flex.max;
        if(fAffordable&&c.structure&&footballHardPass&&c.fundingQualified&&futureCentral>=hurdle){
          bankBuild={code:"bank-build",name:"BANK FT → BUILD "+c.name+" ROUTE",status:futureWorst>=hurdle?"ROBUST FUTURE ROUTE":"SENSITIVE FUTURE ROUTE",eligible:false,next5:futureCentral,next5Best:futureBest,next5Worst:futureWorst,hits:0,cash:null,detail:"The two-transfer route is attractive without a hit. Bank the FT, preserve the -4, and re-run next deadline with fresh evidence."};
        }
      }
    }else status="MULTIPLE HITS BLOCKED";
    funded={code:hits?"funded-hit":"funded",name:c.fundOutName+" → "+c.fundInName+" + "+c.currentName+" → "+c.name,status,eligible,sensitive,next5:netCentral,next5Best:netBest,next5Worst:netWorst,gw:immediate,hits,cash:c.bank+c.currentPrice+c.fundOutSale-c.candidatePrice-c.fundInPrice,detail:"Funding leg next-5 "+signed(fund5)+" • flexibility cost "+flex.min.toFixed(2)+"–"+flex.max.toFixed(2)+"."};
    routes.push(funded);
  }

  const executable=routes.filter(r=>r.eligible&&r.code!=="roll");
  let best=null;
  if(executable.length){
    best=executable.sort((a,b)=>b.next5Worst-a.next5Worst)[0];
    if(direct.eligible&&funded&&funded.eligible&&funded.next5Worst<direct.next5+ t.routeSwitchBuffer)best=direct;
  }
  let recommendation;
  if(best)recommendation={code:best.code,action:best.status,route:best.name,autoExecutable:true,text:"Best robust route: "+best.name+" • central next-5 "+signed(best.next5)+" • worst-case "+signed(best.next5Worst)+"."};
  else if(funded&&funded.sensitive)recommendation={code:"manual",action:"ROUTE SENSITIVE · MANUAL REVIEW",route:funded.name,autoExecutable:false,text:"The funded route clears the central flexibility-cost assumption but fails the worst-case assumption. Do not auto-execute."};
  else if(bankBuild)recommendation={code:"bank-build",action:"ROLL / BANK FT",route:bankBuild.name,autoExecutable:false,text:bankBuild.detail+" Central next-5 "+signed(bankBuild.next5)+"."};
  else recommendation={code:"roll",action:"ROLL / HOLD",route:"No eligible execution route",autoExecutable:false,text:"No route currently earns execution."};
  return{routes,recommendation,bankBuild};
}
function renderRouteResult(result){
  const box=$("#routeResult");if(!box)return;
  const rec=result.recommendation;
  box.className="gate-score "+(rec.autoExecutable?"pass":"");
  box.innerHTML='<div class="score-big">'+rec.action+'</div><b>'+rec.route+'</b><p class="muted">'+rec.text+'</p>'+
    '<div class="table-scroll"><table><thead><tr><th>Route</th><th>Hits</th><th>Cash after</th><th>Central 5GW</th><th>Range</th><th>Status</th></tr></thead><tbody>'+
    result.routes.map(r=>'<tr><td>'+r.name+'</td><td>'+r.hits+'</td><td>'+(Number.isFinite(r.cash)?'£'+r.cash.toFixed(1)+'m':'—')+'</td><td>'+signed(r.next5)+'</td><td>'+signed(r.next5Worst)+' → '+signed(r.next5Best)+'</td><td>'+r.status+'</td></tr>').join("")+
    '</tbody></table></div><p class="muted">OR1 rule: a -4 is not an upside tool. Funded-route flexibility cost is stress-tested, not treated as a precise constant.</p>';
}

function runGate(c){
  if(!candidateComplete(c)){
    $("#gateScore").className="gate-score fail";
    $("#gateScore").innerHTML='<div class="score-big">—</div><b>INPUT REQUIRED</b><p class="muted">Complete candidate + current-player evidence before the machine can judge the transaction.</p>';
    return;
  }
  workspaceStore().setItem(CANDIDATE_KEY,JSON.stringify(c));
  const t=gates.thresholds;
  const d3=c.next3-c.currentNext3,d5=c.next5-c.currentNext5;
  const direct=directAffordable(c),funded=fundedAffordable(c);
  const results=[
    c.startProb>=t.minStartProbability&&c.minutes>=t.minExpectedMinutes,
    c.repeatable,
    c.next3>0&&c.next5>0&&c.currentNext3>0&&c.currentNext5>0,
    d3>=t.shortTermEdge||d5>=t.mediumTermEdge,
    routeStructureFeasible(c),
    ((c.ownership<=20&&c.eliteGap>=t.eliteOwnershipGapTrigger)||d3>=t.marketEdge3||d5>=t.marketEdge5),
    c.falsifier.length>=8,
    c.or1
  ];
  const hardPass=results.every((v,i)=>v||!gates.gates[i].hardFail);
  const footballHardPass=results.every((v,i)=>i===4||v||!gates.gates[i].hardFail);
  const score=results.filter(Boolean).length;
  const decision=transferDecision(c,footballHardPass,results[4]);
  const routeResult=buildTransferRoutes(c,footballHardPass,decision);
  lastGateHardPass=footballHardPass;lastCandidate=c;lastTransferDecision=decision;lastRouteResult=routeResult;
  const tail=transferTailSignal(c);
  $("#gateScore").className="gate-score "+(decision.code==="qualified"?"pass":decision.code==="reject"?"fail":"");
  $("#gateScore").innerHTML='<div class="score-big">'+score+'/8</div><b>'+decision.title+'</b><p class="muted">'+decision.text+
    ' Current state: '+decision.state.label+' • 3GW edge '+signed(d3)+' • 5GW edge '+signed(d5)+' • hurdle '+signed(decision.hurdle)+
    '. Direct affordability: '+(direct?"YES":"NO")+' • funded feasibility: '+(funded?"YES":"NO")+'.'+
    (tail.available?' Tail: '+tail.text:'')+regimeTransferNote(c)+'</p>';
  $("#gateResults").innerHTML=gates.gates.map((g,i)=>
    '<div class="gate"><span class="num">'+g.id+'</span><div><b>'+g.name+'</b><small>'+g.rule+'</small></div><strong class="'+(results[i]?"pass-txt":"fail-txt")+'">'+(results[i]?"PASS":"FAIL")+'</strong></div>'
  ).join("");
  renderRouteResult(routeResult);
}


function signed(n){return(n>=0?"+":"")+n.toFixed(1)}

function renderCheatCodes(){
  $("#cheatCodeStack").innerHTML=cheatcodes.codes.map(c=>
    '<article class="cc-card"><div class="cc-top"><span class="cc-number">#'+c.id+'</span><span class="tag enter">'+c.status+'</span></div>'+
    '<h4>'+c.name+'</h4><p>'+c.rule+'</p><small><b>'+c.question+'</b><br>'+c.role+'</small></article>'
  ).join("");
}



function readRegime(){
  const get=id=>{const el=$("#"+id);if(!el||el.value==="")return null;const x=Number(el.value);return Number.isFinite(x)?x:null};
  return{
    throughGameweek:get("rgGameweek"),
    top10AtOrBelow8Pct:get("rgTop10AtOrBelow8Pct"),
    top10Under6Count:get("rgTop10Under6Count"),
    bestPremiumMidPoints:get("rgBestPremiumMidPoints"),
    bestAtOrBelow8MidPoints:get("rgBestAtOrBelow8MidPoints"),
    leagueCleanSheetPct:get("rgLeagueCleanSheetPct"),
    top3CleanSheetPct:get("rgTop3CleanSheetPct"),
    defGkInTop10Count:get("rgDefGkTop10Count"),
    avgTop2CaptainXptsGapLast4:get("rgCaptainGap")
  };
}
function restoreRegime(forceSnapshot=false){
  let x=null;
  if(!forceSnapshot){try{x=JSON.parse(localStorage.getItem(REGIME_KEY)||"null")}catch{}}
  if(!x)x=v45.seasonRegime.currentSnapshot;
  const map={rgGameweek:"throughGameweek",rgTop10AtOrBelow8Pct:"top10AtOrBelow8Pct",rgTop10Under6Count:"top10Under6Count",rgBestPremiumMidPoints:"bestPremiumMidPoints",rgBestAtOrBelow8MidPoints:"bestAtOrBelow8MidPoints",rgLeagueCleanSheetPct:"leagueCleanSheetPct",rgTop3CleanSheetPct:"top3CleanSheetPct",rgDefGkTop10Count:"defGkInTop10Count",rgCaptainGap:"avgTop2CaptainXptsGapLast4"};
  Object.entries(map).forEach(([id,k])=>{const el=$("#"+id);if(el)el.value=x[k]??""});
}
function classifySeasonRegime(x){
  const cfg=v45.seasonRegime,ax=cfg.axes;
  const mature=Number.isFinite(x.throughGameweek)&&x.throughGameweek>=cfg.minGameweekForClassification;
  if(!mature)return{mature:false,states:{budgetValue:"UNRESOLVED",premiumMidfield:"UNRESOLVED",defensiveConcentration:"UNRESOLVED",positionalMix:"UNRESOLVED",captaincyConcentration:"UNRESOLVED",cashVsSlots:"UNRESOLVED",benchEnvironment:"UNRESOLVED"},metrics:{premiumRatio:null,defenceRatio:null},strategies:[],reason:"SAMPLE IMMATURE — wait until GW"+cfg.minGameweekForClassification+" before structural classification."};
  const all=(...v)=>v.every(Number.isFinite);
  let budgetValue="UNRESOLVED";
  if(all(x.top10AtOrBelow8Pct,x.top10Under6Count)){
    budgetValue=x.top10AtOrBelow8Pct>=ax.budgetValue.abundantTop10AtOrBelow8Pct&&x.top10Under6Count>=ax.budgetValue.abundantTop10Under6Count?"VALUE_ABUNDANT":
      x.top10AtOrBelow8Pct<=ax.budgetValue.scarceTop10AtOrBelow8Pct&&x.top10Under6Count<=ax.budgetValue.scarceTop10Under6Count?"VALUE_SCARCE":"BALANCED";
  }
  let premiumMidfield="UNRESOLVED",premiumRatio=null;
  if(all(x.bestPremiumMidPoints,x.bestAtOrBelow8MidPoints)&&x.bestAtOrBelow8MidPoints>0){
    premiumRatio=x.bestPremiumMidPoints/x.bestAtOrBelow8MidPoints;
    premiumMidfield=premiumRatio<ax.premiumMidfield.scarceBelowRatio?"PREMIUM_SCARCE":premiumRatio>ax.premiumMidfield.dominantAboveRatio?"PREMIUM_DOMINANT":"BALANCED";
  }
  let defensiveConcentration="UNRESOLVED",defenceRatio=null;
  if(all(x.leagueCleanSheetPct,x.top3CleanSheetPct)&&x.leagueCleanSheetPct>0){
    defenceRatio=x.top3CleanSheetPct/x.leagueCleanSheetPct;
    defensiveConcentration=defenceRatio>ax.defensiveConcentration.concentratedAboveRatio?"CONCENTRATED":defenceRatio<ax.defensiveConcentration.broadBelowRatio?"BROAD":"BALANCED";
  }
  let positionalMix="UNRESOLVED";
  if(Number.isFinite(x.defGkInTop10Count))positionalMix=x.defGkInTop10Count>=ax.positionalMix.defensiveHeavyAtLeast?"DEFENSIVE_HEAVY":x.defGkInTop10Count<=ax.positionalMix.attackHeavyAtMost?"ATTACK_HEAVY":"MIXED";
  let captaincyConcentration="UNRESOLVED";
  if(Number.isFinite(x.avgTop2CaptainXptsGapLast4))captaincyConcentration=x.avgTop2CaptainXptsGapLast4<=ax.captaincyConcentration.openAtOrBelow?"OPEN":x.avgTop2CaptainXptsGapLast4>=ax.captaincyConcentration.anchorAtOrAbove?"ANCHOR_HEAVY":"MIXED";
  const cashVsSlots=budgetValue==="UNRESOLVED"||premiumMidfield==="UNRESOLVED"?"UNRESOLVED":budgetValue==="VALUE_ABUNDANT"&&premiumMidfield==="PREMIUM_SCARCE"?"CASH_LOOSE_SLOT_SCARCE":budgetValue==="VALUE_SCARCE"&&premiumMidfield==="PREMIUM_DOMINANT"?"CASH_TIGHT_PREMIUM_PRESSURE":"BALANCED";
  const benchEnvironment=!Number.isFinite(x.top10Under6Count)?"UNRESOLVED":x.top10Under6Count>=3?"CHEAP_DEPTH_AVAILABLE":x.top10Under6Count===0?"CHEAP_DEPTH_SCARCE":"BALANCED";
  const states={budgetValue,premiumMidfield,defensiveConcentration,positionalMix,captaincyConcentration,cashVsSlots,benchEnvironment};
  const keys=[cashVsSlots,premiumMidfield,defensiveConcentration,positionalMix,benchEnvironment,captaincyConcentration];
  const strategies=[];
  keys.forEach(k=>(cfg.strategicResponses[k]||[]).forEach(v=>{if(!strategies.includes(v))strategies.push(v)}));
  return{mature:true,states,metrics:{premiumRatio,defenceRatio},strategies,reason:"Mature sample."};
}
function runRegimeEngine(){
  const x=readRegime();localStorage.setItem(REGIME_KEY,JSON.stringify(x));
  seasonRegimeResult=classifySeasonRegime(x);
  const box=$("#regimeResult");if(!box)return;
  const st=seasonRegimeResult.states;
  box.className="gate-score "+(seasonRegimeResult.mature?"pass":"");
  box.innerHTML='<div class="score-big">'+(seasonRegimeResult.mature?st.cashVsSlots.replaceAll("_"," "):"SAMPLE IMMATURE")+'</div>'+
    '<b>Budget '+st.budgetValue+' • Premium MID '+st.premiumMidfield+' • Defence '+st.defensiveConcentration+' • Mix '+st.positionalMix+' • Bench '+st.benchEnvironment+' • Captaincy '+st.captaincyConcentration+'</b>'+
    '<p class="muted">'+seasonRegimeResult.reason+(seasonRegimeResult.metrics.premiumRatio!==null?' Premium/value MID ratio '+seasonRegimeResult.metrics.premiumRatio.toFixed(2)+'.':'')+(seasonRegimeResult.metrics.defenceRatio!==null?' Defensive concentration '+seasonRegimeResult.metrics.defenceRatio.toFixed(2)+'×.':'')+'</p>'+
    (seasonRegimeResult.strategies.length?'<div class="gate-results">'+seasonRegimeResult.strategies.map((v,i)=>'<div class="gate"><span class="num">'+(i+1)+'</span><div><b>Strategic overlay</b><small>'+v+'</small></div><strong class="pass-txt">CONTEXT</strong></div>').join("")+'</div>':'');
}
function regimeTransferNote(c){
  if(!seasonRegimeResult||!seasonRegimeResult.mature)return"";
  const st=seasonRegimeResult.states;
  if(st.premiumMidfield==="PREMIUM_SCARCE"&&c.candidatePrice>=9)return" Regime: PREMIUM SCARCE — expensive status does not create EV.";
  if(st.cashVsSlots==="CASH_LOOSE_SLOT_SCARCE")return" Regime: CASH LOOSE / SLOT SCARCE — leaving bank unused is acceptable.";
  if(st.defensiveConcentration==="CONCENTRATED")return" Regime: DEFENCE CONCENTRATED — team-specific defensive evidence matters more than reputation.";
  return"";
}

function evidenceCandidateName(){return $("#name").value.trim()}
function evidenceCurrentName(){return $("#currentName")?$("#currentName").value.trim():""}
function evidenceSubjectName(){
  const mode=$("#freshSubject")?$("#freshSubject").value:"candidate";
  return mode==="current"?evidenceCurrentName():evidenceCandidateName();
}
function evidenceAgeHours(entry,nowMs=Date.now()){
  const ts=Date.parse(entry.timestamp);
  return Number.isFinite(ts)?(nowMs-ts)/3600000:Infinity;
}
function saveFreshEvidence(){
  const candidateName=evidenceSubjectName();
  const source=$("#freshSource").value.trim();
  const rawTimestamp=$("#freshTimestamp").value;
  const timestampMs=Date.parse(rawTimestamp);
  const startProbability=num("freshStartProb");
  const expectedMinutes=num("freshMinutes");
  const availability=$("#freshAvailability").value;
  const credible=$("#freshCredible").checked;
  if(!candidateName){
    $("#freshnessVerdict").className="gate-score fail timing-verdict";
    $("#freshnessVerdict").innerHTML='<div class="score-big">—</div><b>PLAYER REQUIRED</b><p class="muted">Name both the candidate and current player before attaching execution evidence.</p>';
    return;
  }
  if(!source||!Number.isFinite(timestampMs)||timestampMs>Date.now()||!Number.isFinite(startProbability)||startProbability<0||startProbability>100||!Number.isFinite(expectedMinutes)||expectedMinutes<0||expectedMinutes>120){
    $("#freshnessVerdict").className="gate-score fail timing-verdict";
    $("#freshnessVerdict").innerHTML='<div class="score-big">—</div><b>COMPLETE SOURCE REQUIRED</b><p class="muted">Record source/model name, its real update time, start probability and expected minutes. Future timestamps are rejected.</p>';
    return;
  }
  const entry={candidateName,source,timestamp:new Date(timestampMs).toISOString(),startProbability,expectedMinutes,availability,credible};
  const key=(candidateName+"|"+source).toLowerCase();
  const i=freshnessEvidence.findIndex(x=>(x.candidateName+"|"+x.source).toLowerCase()===key);
  if(i>=0)freshnessEvidence[i]=entry;else freshnessEvidence.push(entry);
  workspaceStore().setItem(FRESHNESS_KEY,JSON.stringify(freshnessEvidence));
  $("#freshSource").value="";$("#freshTimestamp").value="";$("#freshStartProb").value="";$("#freshMinutes").value="";
  $("#freshAvailability").value="playable";$("#freshCredible").checked=true;
  renderFreshnessLedger();
}
function removeFreshEvidence(candidateName,source){
  freshnessEvidence=freshnessEvidence.filter(x=>!(x.candidateName===candidateName&&x.source===source));
  workspaceStore().setItem(FRESHNESS_KEY,JSON.stringify(freshnessEvidence));renderFreshnessLedger();
}
function clearFreshEvidence(){freshnessEvidence=[];workspaceStore().removeItem(FRESHNESS_KEY);renderFreshnessLedger()}
function freshnessAssessment(candidateName,nowMs=Date.now()){
  const cfg=cheatcodes.execution.freshnessGate;
  const all=freshnessEvidence.filter(x=>x.candidateName.toLowerCase()===String(candidateName||"").toLowerCase());
  const credible=all.filter(x=>x.credible);
  const current=credible.filter(x=>{const age=evidenceAgeHours(x,nowMs);return age>=0&&age<=cfg.staleAfterHours});
  const stale=credible.filter(x=>!current.includes(x));
  const startValues=current.map(x=>x.startProbability).filter(Number.isFinite);
  const minuteValues=current.map(x=>x.expectedMinutes).filter(Number.isFinite);
  const startRange=startValues.length>1?Math.max(...startValues)-Math.min(...startValues):0;
  const minuteRange=minuteValues.length>1?Math.max(...minuteValues)-Math.min(...minuteValues):0;
  const highDisagreement=startValues.length>1&&startRange>cfg.startProbabilityDisagreementPP;
  const statuses=new Set(current.map(x=>x.availability));
  const availabilityConflict=statuses.has("ruled_out")&&[...statuses].some(x=>x!=="ruled_out");
  const hasCurrent=current.length>=cfg.currentEvidenceMinimum;
  let label="CURRENT",reason="Timestamped evidence is current and no blocking disagreement is detected.";
  if(!candidateName){label="NO PLAYER";reason="Player name is missing."}
  else if(!credible.length){label="NO EVIDENCE";reason="No credible timestamped execution evidence is recorded for this player."}
  else if(!hasCurrent){label="STALE";reason="No credible source for this player is current enough to support execution."}
  else if(availabilityConflict){label="AVAILABILITY CONFLICT";reason="Current credible sources directly disagree on ruled-out versus playable availability."}
  else if(highDisagreement){label="HIGH MODEL DISAGREEMENT";reason="Current credible start-probability models differ by more than "+cfg.startProbabilityDisagreementPP+" percentage points."}
  const meanStart=startValues.length?startValues.reduce((a,b)=>a+b,0)/startValues.length:null;
  const meanMinutes=minuteValues.length?minuteValues.reduce((a,b)=>a+b,0)/minuteValues.length:null;
  return{all,credible,current,stale,startRange,minuteRange,meanStart,meanMinutes,highDisagreement,availabilityConflict,hasCurrent,label,reason,blocked:!hasCurrent||highDisagreement||availabilityConflict};
}
function combinedFreshnessAssessment(){
  const candidate=freshnessAssessment(evidenceCandidateName());
  const current=freshnessAssessment(evidenceCurrentName());
  const blocked=candidate.blocked||current.blocked;
  return{candidate,current,blocked};
}
function renderFreshnessLedger(){
  if(!cheatcodes?.execution?.freshnessGate)return;
  const a=combinedFreshnessAssessment();
  const box=$("#freshnessVerdict");
  box.className="gate-score timing-verdict "+(a.blocked?"fail":"pass");
  box.innerHTML='<div class="score-big">'+(a.blocked?"REVIEW":"CURRENT")+'</div><b>CANDIDATE: '+a.candidate.label+' • CURRENT: '+a.current.label+'</b>'+
    '<p class="muted">'+evidenceCandidateName()+': '+a.candidate.reason+(a.candidate.current.length?' Spread '+a.candidate.startRange.toFixed(0)+'pp.':'')+
    '<br>'+evidenceCurrentName()+': '+a.current.reason+(a.current.current.length?' Spread '+a.current.startRange.toFixed(0)+'pp.':'')+'</p>';
  if(!freshnessEvidence.length){$("#freshnessLedger").innerHTML="";return}
  const cfg=cheatcodes.execution.freshnessGate;
  const rows=[...freshnessEvidence].sort((x,y)=>Date.parse(y.timestamp)-Date.parse(x.timestamp));
  $("#freshnessLedger").innerHTML='<table><thead><tr><th>Player</th><th>Source</th><th>Updated</th><th>Age</th><th>Start %</th><th>Min</th><th>Availability</th><th>Status</th><th></th></tr></thead><tbody>'+
    rows.map(x=>{const age=evidenceAgeHours(x);const current=x.credible&&age>=0&&age<=cfg.staleAfterHours;const status=!x.credible?"CONTEXT ONLY":current?"CURRENT":"STALE";return '<tr><td>'+x.candidateName+'</td><td>'+x.source+'</td><td>'+new Date(x.timestamp).toLocaleString()+'</td><td>'+(Number.isFinite(age)?Math.max(0,age).toFixed(1)+"h":"—")+'</td><td>'+x.startProbability.toFixed(0)+'</td><td>'+x.expectedMinutes.toFixed(0)+'</td><td>'+x.availability+'</td><td><span class="tag '+(current?"enter":"watch")+'">'+status+'</span></td><td><button class="mini-btn" data-fresh-candidate="'+encodeURIComponent(x.candidateName)+'" data-fresh-source="'+encodeURIComponent(x.source)+'">Remove</button></td></tr>'}).join("")+
    '</tbody></table>';
  document.querySelectorAll("[data-fresh-source]").forEach(btn=>btn.addEventListener("click",()=>removeFreshEvidence(decodeURIComponent(btn.dataset.freshCandidate),decodeURIComponent(btn.dataset.freshSource))));
}
function timingFreshnessBlock(box,a,title,subject){
  box.className="gate-score fail timing-verdict";
  box.innerHTML='<div class="score-big">'+a.label+'</div><b>'+title+'</b><p class="muted">'+(subject?subject+": ":"")+a.reason+' Refresh or reconcile the evidence, then rerun the execution check.</p>';
}
function runTimingCheck(){
  const hours=Number($("#hoursToDeadline").value),risk=$("#priceRisk").value,blocks=$("#priceBlocksPlan").checked,pending=$("#newsPending").checked,box=$("#timingVerdict");
  if(!lastGateHardPass){
    box.className="gate-score fail timing-verdict";box.innerHTML='<div class="score-big">NO</div><b>DO NOT EXECUTE</b><p class="muted">The candidate has not passed the hard transfer gates.</p>';return;
  }
  if(!lastRouteResult||!lastRouteResult.recommendation||!lastRouteResult.recommendation.autoExecutable){
    box.className="gate-score timing-verdict";box.innerHTML='<div class="score-big">HOLD</div><b>NO ROBUST EXECUTION ROUTE</b><p class="muted">'+(lastRouteResult?.recommendation?.text||"Run the route search first.")+' Timing cannot rescue a No-Trade Zone, sensitive route or blocked hit.</p>';return;
  }
  if(!Number.isFinite(hours)){
    box.className="gate-score fail timing-verdict";box.innerHTML='<div class="score-big">—</div><b>HOURS REQUIRED</b><p class="muted">Enter the time remaining to the FPL deadline.</p>';return;
  }
  const finalWindow=hours<=cheatcodes.execution.defaultFinalWindowHours;
  const materialRisk=(risk==="likely"||risk==="very_likely")&&blocks;
  if(pending){
    box.className="gate-score timing-verdict";box.innerHTML='<div class="score-big">WAIT</div><b>INFORMATION EVENT STILL PENDING</b><p class="muted">Preserve optionality until the major event arrives.</p>';return;
  }
  if(finalWindow||materialRisk){
    const a=combinedFreshnessAssessment();renderFreshnessLedger();
    if(a.candidate.blocked){timingFreshnessBlock(box,a.candidate,a.candidate.highDisagreement||a.candidate.availabilityConflict?"MANUAL REVIEW REQUIRED":"CURRENT EVIDENCE REQUIRED","Candidate");return}
    if(a.current.blocked){timingFreshnessBlock(box,a.current,a.current.highDisagreement||a.current.availabilityConflict?"MANUAL REVIEW REQUIRED":"CURRENT EVIDENCE REQUIRED","Current player");return}
    const driftLimit=cheatcodes.execution.freshnessGate.startProbabilityDisagreementPP;
    const candidateDrift=lastCandidate&&Number.isFinite(a.candidate.meanStart)&&Math.abs(lastCandidate.startProb-a.candidate.meanStart)>driftLimit;
    const currentDrift=lastCandidate&&Number.isFinite(a.current.meanStart)&&Math.abs(lastCandidate.currentStartProb-a.current.meanStart)>driftLimit;
    if(candidateDrift||currentDrift){
      box.className="gate-score fail timing-verdict";
      box.innerHTML='<div class="score-big">RERUN GATE</div><b>FRESH EVIDENCE HAS MOVED</b><p class="muted">'+
        (candidateDrift?'Candidate gate input '+lastCandidate.startProb.toFixed(0)+'% vs current-ledger mean '+a.candidate.meanStart.toFixed(0)+'%. ':'')+
        (currentDrift?'Current-player gate input '+lastCandidate.currentStartProb.toFixed(0)+'% vs current-ledger mean '+a.current.meanStart.toFixed(0)+'%. ':'')+
        'The execution ledger is newer than the transaction state. Update the Transfer Gate inputs and rerun before execution.</p>';
      return;
    }
  }
  if(finalWindow){
    box.className="gate-score pass timing-verdict";box.innerHTML='<div class="score-big">FINAL WINDOW</div><b>CURRENT EVIDENCE → EXECUTE ROBUST ROUTE</b><p class="muted">Football gates, transaction hurdle, route robustness and both-player freshness checks pass.</p>';return;
  }
  if(materialRisk){
    box.className="gate-score pass timing-verdict";box.innerHTML='<div class="score-big">EARLY OK</div><b>EARLY EXECUTION JUSTIFIED</b><p class="muted">A robust qualified route faces plan-breaking feasibility damage and both-player evidence is current.</p>';return;
  }
  box.className="gate-score timing-verdict";box.innerHTML='<div class="score-big">WAIT</div><b>PRESERVE INFORMATION OPTIONALITY</b><p class="muted">Continue researching. Price movement alone is not enough unless it materially damages the plan.</p>';
}

function runChipExpiryCheck(){
  const gw=Number($("#chipGw").value);
  const box=$("#chipSlackVerdict");
  const rec=$("#chipRecommendations");
  if(!Number.isFinite(gw)||gw<1||gw>38){
    box.className="gate-score fail";
    box.innerHTML='<div class="score-big">—</div><b>GAMEWEEK REQUIRED</b><p class="muted">Enter a Gameweek from 1 to 38.</p>';
    rec.innerHTML="";
    return;
  }

  const unused=[];
  if($("#chipTC").checked)unused.push("TC");
  if($("#chipBB").checked)unused.push("BB");
  if($("#chipFH").checked)unused.push("FH");
  if($("#chipWC").checked)unused.push("WC");

  const halfEnd=gw<=19?19:38;
  const remainingSlots=halfEnd-gw+1;
  const slack=remainingSlots-unused.length;
  const policy=cheatcodes.chipExpiryPolicy;
  const band=policy.bands.find(b=>slack>=b.minSlack)||policy.bands[policy.bands.length-1];

  if(!unused.length){
    box.className="gate-score pass";
    box.innerHTML='<div class="score-big">CLEAR</div><b>NO UNUSED CHIPS IN THIS HALF</b><p class="muted">There is no expiry congestion to manage.</p>';
    rec.innerHTML="";
    return;
  }

  const impossible=slack<0;
  box.className="gate-score "+(impossible?"fail":slack<=1?"":"pass");
  box.innerHTML='<div class="score-big">'+slack+'</div><b>'+(impossible?"IMPOSSIBLE TO USE ALL":band.label+' • CHIP SLACK')+'</b>'+
    '<p class="muted">'+remainingSlots+' execution slot'+(remainingSlots===1?'':'s')+' remain through GW'+halfEnd+' for '+unused.length+' unused chip'+(unused.length===1?'':'s')+'. '+band.rule+'</p>';

  const normal=policy.additive.normalThresholds;
  const urgent=policy.additive.urgentThresholds;
  const additiveUrgent=slack<=1;
  const finalSlot=gw===halfEnd;

  const rows=[];
  if(unused.includes("TC")){
    const x=num("chipTcXPts");
    const threshold=additiveUrgent?urgent.tcCaptainXPts:normal.tcCaptainXPts;
    let call="INPUT xPts",pass=false;
    if(Number.isFinite(x)){
      if(finalSlot){call="USE BEFORE EXPIRY";pass=true}
      else if(x>=threshold){call="USE / STRONG WINDOW";pass=true}
      else call=additiveUrgent?"DEFER ONLY WITH A BETTER PLANNED SLOT":"WAIT";
    }
    rows.push({name:"Triple Captain",detail:"Captain xPts "+(Number.isFinite(x)?x.toFixed(1):"—")+" • hurdle "+threshold.toFixed(1),call,pass});
  }
  if(unused.includes("BB")){
    const x=num("chipBbXPts");
    const threshold=additiveUrgent?urgent.bbBenchXPts:normal.bbBenchXPts;
    let call="INPUT xPts",pass=false;
    if(Number.isFinite(x)){
      if(finalSlot){call="USE BEFORE EXPIRY";pass=true}
      else if(x>=threshold){call="USE / STRONG WINDOW";pass=true}
      else call=additiveUrgent?"DEFER ONLY WITH A BETTER PLANNED SLOT":"WAIT";
    }
    rows.push({name:"Bench Boost",detail:"Bench xPts "+(Number.isFinite(x)?x.toFixed(1):"—")+" • hurdle "+threshold.toFixed(1),call,pass});
  }
  if(unused.includes("FH")){
    const gain=num("chipFhGain");
    let call="INPUT HONEST GAIN",pass=false;
    if(Number.isFinite(gain)){
      if(gain>=policy.structural.freeHitBaselineHonestGain){call="FH CANDIDATE";pass=true}
      else call=slack<=1?"MANUAL REVIEW — DO NOT AUTO-FORCE":"WAIT";
    }
    rows.push({name:"Free Hit",detail:"Honest 1GW gain "+(Number.isFinite(gain)?signed(gain):"—")+" pts",call,pass});
  }
  if(unused.includes("WC")){
    const gain=num("chipWcGain"),swaps=num("chipWcSwaps");
    const qualifies=Number.isFinite(gain)&&Number.isFinite(swaps)&&gain>=policy.structural.wildcardBaselineHonestGain&&swaps>=policy.structural.wildcardMinimumSwaps;
    const call=!Number.isFinite(gain)||!Number.isFinite(swaps)?"INPUT GAIN + SWAPS":qualifies?"WC CANDIDATE":"DO NOT FORCE";
    rows.push({name:"Wildcard",detail:"Honest 3–5GW gain "+(Number.isFinite(gain)?signed(gain):"—")+" pts • swaps "+(Number.isFinite(swaps)?swaps:"—")+" / min "+policy.structural.wildcardMinimumSwaps,call,pass:qualifies});
  }

  rec.innerHTML=rows.map((r,i)=>
    '<div class="gate"><span class="num">'+(i+1)+'</span><div><b>'+r.name+'</b><small>'+r.detail+'</small></div><strong class="'+(r.pass?"pass-txt":"fail-txt")+'">'+r.call+'</strong></div>'
  ).join("");
}

function fillCandidate(c){
  const map={
    name:"name",currentName:"currentName",ownership:"ownership",eliteGap:"eliteGap",startProb:"startProb",minutes:"minutes",
    currentStartProb:"currentStartProb",currentMinutes:"currentMinutes",gwXPts:"gwXPts",currentGWXPts:"currentGWXPts",
    next3:"next3",currentNext3:"currentNext3",next5:"next5",currentNext5:"currentNext5",
    candidatePrice:"candidatePrice",currentPrice:"currentPrice",bank:"bank",freeTransfers:"freeTransfers",
    candidateP10:"candidateP10",candidateP15:"candidateP15",candidateP20:"candidateP20",
    currentP10:"currentP10",currentP15:"currentP15",currentP20:"currentP20",
    fundOutName:"fundOutName",fundInName:"fundInName",fundOutSale:"fundOutSale",fundInPrice:"fundInPrice",
    fundOutGW:"fundOutGW",fundInGW:"fundInGW",fundOutNext5:"fundOutNext5",fundInNext5:"fundInNext5",
    expectedStarters:"expectedStarters",falsifier:"falsifier"
  };
  Object.entries(map).forEach(([k,id])=>{const el=$("#"+id);if(el&&c[k]!==undefined&&c[k]!==null)el.value=c[k]});
  ["repeatable","structure","or1","currentRepeatable","currentStructureProblem","fundingQualified","legalXI","restoresLegalXI"].forEach(k=>{const el=$("#"+k);if(el&&c[k]!==undefined)el.checked=!!c[k]});
}

function clearCandidate(){
  workspaceStore().removeItem(CANDIDATE_KEY);
  lastGateHardPass=false;
  $("#candidateForm").reset();
  $("#gateResults").innerHTML="";
  lastCandidate=null;lastTransferDecision=null;lastRouteResult=null;
  if($("#routeResult"))$("#routeResult").innerHTML='<div class="score-big">—</div><b>ROUTE SEARCH WAITING</b><p class="muted">Run a complete transaction.</p>';
  $("#gateScore").className="gate-score";
  $("#gateScore").innerHTML='<div class="score-big">—</div><b>WAITING FOR EVIDENCE</b><p class="muted">Passing the gate means eligible for comparison, not “buy”.</p>';
  $("#timingVerdict").className="gate-score timing-verdict";
  $("#timingVerdict").innerHTML='<div class="score-big">—</div><b>WAITING FOR A QUALIFIED MOVE</b><p class="muted">The default is to preserve optionality.</p>';
  renderFreshnessLedger();
}


function parseNumberList(value){
  return String(value||"").split(",").map(x=>Number(x.trim())).filter(Number.isFinite);
}
function lineAvg(p){return p.models.length?p.models.reduce((a,b)=>a+b,0)/p.models.length:0}
function lineSpread(p){return p.models.length>1?Math.max(...p.models)-Math.min(...p.models):0}
function lineEligible(p){return p.availability!=="ruled_out"&&p.roleIntegrity&&p.models.length>0}
function positionCounts(pool){
  return pool.reduce((a,p)=>{a[p.position]=(a[p.position]||0)+1;return a},{GKP:0,DEF:0,MID:0,FWD:0});
}
function validSquadComposition(){
  const n=positionCounts(lineupPool);
  return lineupPool.length===15&&n.GKP===2&&n.DEF===5&&n.MID===5&&n.FWD===3;
}
function saveLineupPlayer(){
  const p={
    name:$("#lineName").value.trim(),
    position:$("#linePos").value,
    models:parseNumberList($("#lineModels").value),
    startProbability:num("lineStartProb"),
    expectedMinutes:num("lineMinutes"),
    availability:$("#lineAvailability").value,
    roleIntegrity:$("#lineRole").checked
  };
  if(!p.name||!["GKP","DEF","MID","FWD"].includes(p.position)||!p.models.length||!Number.isFinite(p.startProbability)||!Number.isFinite(p.expectedMinutes))return;
  const i=lineupPool.findIndex(x=>x.name.toLowerCase()===p.name.toLowerCase());
  if(i>=0)lineupPool[i]=p;else lineupPool.push(p);
  localStorage.setItem(LINEUP_KEY,JSON.stringify(lineupPool));
  $("#lineupForm").reset();
  $("#lineRole").checked=true;
  renderLineupPool();
}
function removeLineupPlayer(name){
  lineupPool=lineupPool.filter(p=>p.name!==name);
  localStorage.setItem(LINEUP_KEY,JSON.stringify(lineupPool));
  renderLineupPool();
}
function clearLineupPool(){
  lineupPool=[];
  lastStartingXI=[];
  localStorage.removeItem(LINEUP_KEY);
  $("#lineupForm").reset();
  $("#lineRole").checked=true;
  $("#lineupOutput").innerHTML="";
  $("#goalkeeperVerdict").className="gate-score";
  $("#goalkeeperVerdict").innerHTML='<div class="score-big">—</div><b>GOALKEEPER ENGINE WAITING</b><p class="muted">The two owned goalkeepers will be compared separately when the squad is complete.</p>';
  renderLineupPool();
}
function renderLineupPool(){
  const n=positionCounts(lineupPool);
  const composition=validSquadComposition();
  $("#lineupVerdict").className="gate-score "+(composition?"pass":lineupPool.length>15?"fail":"");
  $("#lineupVerdict").innerHTML='<div class="score-big">'+lineupPool.length+'/15</div><b>'+(composition?"SQUAD READY":"BUILD CURRENT SQUAD")+'</b><p class="muted">'+
    'GKP '+n.GKP+'/2 • DEF '+n.DEF+'/5 • MID '+n.MID+'/5 • FWD '+n.FWD+'/3'+
    (composition?' • Ready to enumerate legal XIs.':' • Exact official squad composition is required.')+'</p>';
  if(!lineupPool.length){$("#lineupPoolTable").innerHTML="";return}
  const order={GKP:0,DEF:1,MID:2,FWD:3};
  const rows=[...lineupPool].sort((a,b)=>order[a.position]-order[b.position]||lineAvg(b)-lineAvg(a));
  $("#lineupPoolTable").innerHTML='<table><thead><tr><th>Player</th><th>Pos</th><th>xPts</th><th>Spread</th><th>Start %</th><th>Min</th><th>Status</th><th></th></tr></thead><tbody>'+
    rows.map(p=>'<tr><td>'+p.name+'</td><td>'+p.position+'</td><td>'+lineAvg(p).toFixed(2)+'</td><td>'+lineSpread(p).toFixed(2)+'</td><td>'+p.startProbability.toFixed(0)+'</td><td>'+p.expectedMinutes.toFixed(0)+'</td><td><span class="tag '+(lineEligible(p)?"enter":"watch")+'">'+(lineEligible(p)?"VALID":p.availability==="ruled_out"?"OUT":"REVIEW")+'</span></td><td><button class="mini-btn" data-remove="'+encodeURIComponent(p.name)+'">Remove</button></td></tr>').join("")+
    '</tbody></table>';
  document.querySelectorAll("[data-remove]").forEach(btn=>btn.addEventListener("click",()=>removeLineupPlayer(decodeURIComponent(btn.dataset.remove))));
}
function combinations(arr,k){
  const out=[];
  function rec(start,pick){
    if(pick.length===k){out.push([...pick]);return}
    for(let i=start;i<=arr.length-(k-pick.length);i++){pick.push(arr[i]);rec(i+1,pick);pick.pop()}
  }
  rec(0,[]);
  return out;
}
function legalOutfieldXI(players){
  const n=positionCounts(players);
  return players.length===10&&n.DEF>=3&&n.DEF<=5&&n.MID>=2&&n.MID<=5&&n.FWD>=1&&n.FWD<=3;
}
function formationLabel(players){
  const n=positionCounts(players);
  return n.DEF+"-"+n.MID+"-"+n.FWD;
}
function aggregateSecurity(players){return players.reduce((s,p)=>s+p.startProbability,0)}
function aggregateMinutes(players){return players.reduce((s,p)=>s+p.expectedMinutes,0)}
function aggregateSpread(players){return players.reduce((s,p)=>s+lineSpread(p),0)}
function compareNearTieXI(a,b){
  const band=lineupCfg.selection.nearTieBandTotalXPts||0;
  if(Math.abs(a.xPts-b.xPts)>band)return b.xPts-a.xPts;
  if(aggregateSecurity(a.players)!==aggregateSecurity(b.players))return aggregateSecurity(b.players)-aggregateSecurity(a.players);
  if(aggregateMinutes(a.players)!==aggregateMinutes(b.players))return aggregateMinutes(b.players)-aggregateMinutes(a.players);
  return aggregateSpread(a.players)-aggregateSpread(b.players);
}
function benchCompare(a,b){
  if(lineEligible(a)!==lineEligible(b))return lineEligible(a)?-1:1;
  const band=lineupCfg.bench.nearTieBandXPts||0;
  if(Math.abs(lineAvg(a)-lineAvg(b))>band)return lineAvg(b)-lineAvg(a);
  if(a.startProbability!==b.startProbability)return b.startProbability-a.startProbability;
  if(a.expectedMinutes!==b.expectedMinutes)return b.expectedMinutes-a.expectedMinutes;
  return lineSpread(a)-lineSpread(b);
}
function confidenceFromMargin(margin,bands){
  if(!Number.isFinite(margin))return"FORMATION";
  const band=bands.find(x=>{
    const min=Number.isFinite(x.minMargin)?x.minMargin:x.minEdge;
    const max=Number.isFinite(x.maxMargin)?x.maxMargin:x.maxEdge;
    return margin>=min&&margin<=max;
  });
  return band?band.label:"LOW";
}
function capConfidenceForEvidence(label,p){
  const order={LOW:0,MEDIUM:1,HIGH:2,FORMATION:3};
  let max=label;
  if(p.models.length===1&&order[max]>order.MEDIUM)max="MEDIUM";
  if(lineSpread(p)>1.1)max="LOW";
  return max;
}
function chooseGoalkeeper(){
  const keepers=lineupPool.filter(p=>p.position==="GKP");
  const eligible=keepers.filter(lineEligible);
  if(!eligible.length)return{error:"No eligible goalkeeper passes availability / role / projection gates."};
  if(eligible.length===1){
    const starter=eligible[0],reserve=keepers.find(p=>p!==starter);
    return{starter,reserve,edge:null,confidence:"HIGH",reason:"Only one goalkeeper currently passes the hard gates."};
  }
  const near=goalkeeperCfg.ranking.nearTieBandXPts||0;
  eligible.sort((a,b)=>{
    const diff=lineAvg(b)-lineAvg(a);
    if(Math.abs(diff)>near)return diff;
    if(lineSpread(a)!==lineSpread(b))return lineSpread(a)-lineSpread(b);
    if(a.expectedMinutes!==b.expectedMinutes)return b.expectedMinutes-a.expectedMinutes;
    return b.startProbability-a.startProbability;
  });
  const starter=eligible[0],reserve=keepers.find(p=>p!==starter);
  const edge=reserve?lineAvg(starter)-lineAvg(reserve):null;
  let confidence=confidenceFromMargin(edge,goalkeeperCfg.confidence.bands);
  confidence=capConfidenceForEvidence(confidence,starter);
  return{starter,reserve,edge,confidence,reason:"Consensus xPts first; near-tie rules only inside "+near.toFixed(2)+" xPts."};
}
function starterMargin(starter,chosenOutfield,bench){
  let bestAlt=null;
  for(const sub of bench){
    if(!lineEligible(sub))continue;
    const candidate=chosenOutfield.filter(p=>p!==starter).concat(sub);
    if(!legalOutfieldXI(candidate))continue;
    const x=candidate.reduce((s,p)=>s+lineAvg(p),0);
    if(!bestAlt||x>bestAlt.xPts)bestAlt={player:sub,xPts:x};
  }
  if(!bestAlt)return{margin:null,alternative:null};
  const current=chosenOutfield.reduce((s,p)=>s+lineAvg(p),0);
  return{margin:current-bestAlt.xPts,alternative:bestAlt.player};
}
function runLineupEngine(){
  if(!validSquadComposition()){
    $("#lineupVerdict").className="gate-score fail";
    $("#lineupVerdict").innerHTML='<div class="score-big">NO</div><b>INVALID SQUAD WORKSPACE</b><p class="muted">Load exactly 2 GKP, 5 DEF, 5 MID and 3 FWD before optimisation.</p>';
    $("#lineupOutput").innerHTML="";
    return;
  }
  const gk=chooseGoalkeeper();
  if(gk.error){
    $("#goalkeeperVerdict").className="gate-score fail";
    $("#goalkeeperVerdict").innerHTML='<div class="score-big">NO</div><b>NO ELIGIBLE GOALKEEPER</b><p class="muted">'+gk.error+'</p>';
    $("#lineupOutput").innerHTML="";
    return;
  }
  const outfield=lineupPool.filter(p=>p.position!=="GKP"&&lineEligible(p));
  const candidates=combinations(outfield,10).filter(legalOutfieldXI).map(players=>({
    players,
    xPts:players.reduce((s,p)=>s+lineAvg(p),0)+lineAvg(gk.starter)
  })).sort(compareNearTieXI);
  if(!candidates.length){
    $("#lineupVerdict").className="gate-score fail";
    $("#lineupVerdict").innerHTML='<div class="score-big">NO</div><b>NO LEGAL ELIGIBLE XI</b><p class="muted">Availability/role exclusions leave no legal FPL formation. Review the flagged players rather than forcing an invalid XI.</p>';
    $("#lineupOutput").innerHTML="";
    return;
  }
  const best=candidates[0];
  const chosenOutfield=best.players;
  const bench=lineupPool.filter(p=>p.position!=="GKP"&&!chosenOutfield.includes(p)).sort(benchCompare);
  const formation=formationLabel(chosenOutfield);
  $("#lineupVerdict").className="gate-score pass";
  $("#lineupVerdict").innerHTML='<div class="score-big">'+formation+'</div><b>MAX-EV LEGAL XI</b><p class="muted">Projected XI: '+best.xPts.toFixed(2)+' xPts • every legal formation was enumerated from current valid evidence.</p>';
  const edgeText=Number.isFinite(gk.edge)?signed(gk.edge):"gate";
  $("#goalkeeperVerdict").className="gate-score "+(gk.confidence==="LOW"?"":"pass");
  $("#goalkeeperVerdict").innerHTML='<div class="score-big">'+gk.starter.name+'</div><b>START GK • '+gk.confidence+' CONFIDENCE</b><p class="muted">'+lineAvg(gk.starter).toFixed(2)+' xPts'+(gk.reserve?' vs '+lineAvg(gk.reserve).toFixed(2)+' '+gk.reserve.name:'')+' • edge '+edgeText+'. '+gk.reason+'</p>';

  const posOrder={DEF:0,MID:1,FWD:2};
  const starters=[...chosenOutfield].sort((a,b)=>posOrder[a.position]-posOrder[b.position]||lineAvg(b)-lineAvg(a));
  lastStartingXI=[gk.starter,...starters].map(p=>p.name);
  const starterRows=starters.map(p=>{
    const m=starterMargin(p,chosenOutfield,bench);
    let conf=confidenceFromMargin(m.margin,lineupCfg.confidence.bands);
    conf=capConfidenceForEvidence(conf,p);
    return{p,margin:m.margin,alternative:m.alternative,confidence:conf};
  });
  const nearest=starterRows.filter(x=>Number.isFinite(x.margin)).sort((a,b)=>a.margin-b.margin)[0];
  const benchNames=bench.map((p,i)=>(i+1)+". "+p.name+" ("+lineAvg(p).toFixed(2)+")").join(" • ");

  $("#lineupOutput").innerHTML=
    '<div class="grid two lineup-summary">'+
      '<div class="gate-score"><b>STARTING XI</b><div class="players"><span class="player c">'+gk.starter.name+' GKP '+lineAvg(gk.starter).toFixed(2)+'</span>'+
      starters.map(p=>'<span class="player">'+p.name+' '+p.position+' '+lineAvg(p).toFixed(2)+'</span>').join("")+'</div></div>'+
      '<div class="gate-score"><b>BENCH ORDER</b><p class="muted">GK: '+(gk.reserve?gk.reserve.name+" "+lineAvg(gk.reserve).toFixed(2):"—")+'</p><p>'+benchNames+'</p>'+
      (nearest?'<p class="muted">Closest starter/bench call: '+nearest.p.name+' over '+nearest.alternative.name+' by '+nearest.margin.toFixed(2)+' xPts • '+nearest.confidence+' confidence.</p>':'')+'</div>'+
    '</div>'+
    '<div class="table-scroll"><table><thead><tr><th>Starter</th><th>Pos</th><th>xPts</th><th>Best legal bench alternative</th><th>Margin</th><th>Confidence</th></tr></thead><tbody>'+
    starterRows.map(x=>'<tr><td>'+x.p.name+'</td><td>'+x.p.position+'</td><td>'+lineAvg(x.p).toFixed(2)+'</td><td>'+(x.alternative?x.alternative.name:'Formation lock')+'</td><td>'+(Number.isFinite(x.margin)?signed(x.margin):'—')+'</td><td><span class="tag '+(x.confidence==="LOW"?"watch":"enter")+'">'+x.confidence+'</span></td></tr>').join("")+
    '</tbody></table></div>'+
    '<p class="muted engine-note">Confidence describes ex-ante uncertainty. It does not rewrite the decision after the points are known.</p>';
  renderCaptaincy();
}


function parseModels(){
  return $("#capModels").value.split(",").map(x=>Number(x.trim())).filter(Number.isFinite);
}
function capAvg(c){return c.models.length?c.models.reduce((a,b)=>a+b,0)/c.models.length:0}
function capSpread(c){return c.models.length>1?Math.max(...c.models)-Math.min(...c.models):0}
function capRobustness(c){const n=c.models.length,s=capSpread(c);if(n<3)return 2;if(s<=.5)return 5;if(s<=.8)return 4;if(s<=1.1)return 3;return 2}
function capScore(c){
  if(!c.availability||!c.roleIntegrity||!c.models.length)return-999;
  const w=captaincy.scoring.weights;
  return capAvg(c)+w.ceiling*(c.ceiling-3)+w.routes*(c.routes-3)+w.fixture*(c.fixture-3)+w.robustness*(capRobustness(c)-3)+w.rankLeverage*(c.rankLeverage-3);
}
function capTailComplete(c){return["p10","p15","p20"].every(k=>validPct(c[k]))}
function capTailIndex(c){
  if(!capTailComplete(c))return null;
  const w=v45.tailUpside.indexWeights;
  return w.p10*(c.p10/100)+w.p15*(c.p15/100)+w.p20*(c.p20/100);
}
function capTailContext(ranked){
  if(!ranked.length)return{active:false,tier:[]};
  const cfg=v45.tailUpside.captaincy,top=capScore(ranked[0]);
  const tier=ranked.filter(c=>capScore(c)>=top-cfg.activationWindow);
  const active=tier.length>=2&&tier.every(capTailComplete);
  return{active,tier};
}
function capTailBonus(c,ctx){
  if(!ctx.active||!ctx.tier.includes(c))return 0;
  const cfg=v45.tailUpside.captaincy;
  const mean=ctx.tier.reduce((s,x)=>s+capTailIndex(x),0)/ctx.tier.length;
  const raw=(capTailIndex(c)-mean)*cfg.scale;
  return Math.max(-cfg.maxAbsoluteBonus,Math.min(cfg.maxAbsoluteBonus,raw));
}
function capFinalScore(c,ctx){return capScore(c)+capTailBonus(c,ctx)}

function saveCaptain(){
  const models=parseModels();
  const c={
    name:$("#capName").value.trim(),
    models,
    ceiling:num("capCeiling"),
    routes:num("capRoutes"),
    fixture:num("capFixture"),
    rankLeverage:num("capLeverage"),
    p10:maybeNum("capP10"),p15:maybeNum("capP15"),p20:maybeNum("capP20"),
    availability:$("#capAvailability").checked,
    roleIntegrity:$("#capRole").checked
  };
  if(!c.name||!models.length||["ceiling","routes","fixture","rankLeverage"].some(k=>!Number.isFinite(c[k])))return;
  const i=captainPool.findIndex(x=>x.name.toLowerCase()===c.name.toLowerCase());
  if(i>=0)captainPool[i]=c;else captainPool.push(c);
  workspaceStore().setItem(CAPTAIN_KEY,JSON.stringify(captainPool));
  $("#captainForm").reset();
  renderCaptaincy();
}

function renderCaptaincy(){
  if(!lastStartingXI.length){
    $("#captainVerdict").className="gate-score";
    $("#captainVerdict").innerHTML='<div class="score-big">XI FIRST</div><b>RUN THE LINEUP ENGINE</b><p class="muted">v4.5 will not finalize captaincy until the current starting XI exists, preventing the GW14 manual-pool coverage gap.</p>';
    $("#captainRanking").innerHTML="";
    return;
  }
  const starterSet=new Set(lastStartingXI.map(x=>x.toLowerCase()));
  const savedByName=new Map(captainPool.map(c=>[c.name.toLowerCase(),c]));
  const missing=lastStartingXI.filter(n=>!savedByName.has(n.toLowerCase()));
  const eligible=[...captainPool].filter(c=>starterSet.has(c.name.toLowerCase())&&capScore(c)>-900).sort((a,b)=>capScore(b)-capScore(a));
  if(missing.length){
    $("#captainVerdict").className="gate-score fail";
    $("#captainVerdict").innerHTML='<div class="score-big">'+missing.length+' MISSING</div><b>CAPTAIN POOL INCOMPLETE</b><p class="muted">Load every owned starter before the Machine can finalize the armband. Missing: '+missing.join(", ")+'.</p>';
  }else if(!eligible.length){
    $("#captainVerdict").className="gate-score fail";
    $("#captainVerdict").innerHTML='<div class="score-big">—</div><b>NO ELIGIBLE CAPTAIN</b><p class="muted">Every starter currently fails availability/role integrity or lacks model evidence.</p>';
  }
  if(!eligible.length){$("#captainRanking").innerHTML="";return}

  const ctx=capTailContext(eligible);
  const ranked=[...eligible].sort((a,b)=>capFinalScore(b,ctx)-capFinalScore(a,ctx));
  const top=ranked[0],vice=ranked[1];
  if(!missing.length){
    $("#captainVerdict").className="gate-score pass";
    $("#captainVerdict").innerHTML='<div class="score-big">'+top.name+'</div><b>SYSTEM CAPTAIN</b><p class="muted">Base '+capScore(top).toFixed(2)+' • tail '+(ctx.active?signed(capTailBonus(top,ctx)):"OFF")+' • final '+capFinalScore(top,ctx).toFixed(2)+' • consensus '+capAvg(top).toFixed(2)+' xPts'+(vice?' • vice: '+vice.name:'')+'. Tail activates only inside '+v45.tailUpside.captaincy.activationWindow.toFixed(2)+' of the leader with complete evidence.</p>';
  }
  $("#captainRanking").innerHTML='<table><thead><tr><th>#</th><th>Player</th><th>Avg xPts</th><th>Spread</th><th>Robust</th><th>P10</th><th>P15</th><th>P20</th><th>Base</th><th>Tail Δ</th><th>Final</th><th>Call</th></tr></thead><tbody>'+
    ranked.map((c,i)=>'<tr><td>'+(i+1)+'</td><td>'+c.name+'</td><td>'+capAvg(c).toFixed(2)+'</td><td>'+capSpread(c).toFixed(2)+'</td><td>'+capRobustness(c)+'/5</td><td>'+(validPct(c.p10)?c.p10.toFixed(1):'—')+'</td><td>'+(validPct(c.p15)?c.p15.toFixed(1):'—')+'</td><td>'+(validPct(c.p20)?c.p20.toFixed(1):'—')+'</td><td>'+capScore(c).toFixed(2)+'</td><td>'+(ctx.active&&ctx.tier.includes(c)?signed(capTailBonus(c,ctx)):'—')+'</td><td>'+capFinalScore(c,ctx).toFixed(2)+'</td><td><span class="tag '+(i===0?"enter":i===1?"watch":"")+'">'+(i===0?"CAPTAIN":i===1?"VICE":"NO C")+'</span></td></tr>').join("")+
    '</tbody></table>'+
    '<p class="muted">Ownership/rank leverage remains the existing tiny 0.02 tie-breaker. Tail upside cannot pull a materially worse candidate into contention.</p>';
}

boot().catch(e=>{document.body.insertAdjacentHTML("beforeend",'<pre>'+e.stack+'</pre>')});