const $=s=>document.querySelector(s);
let gates,captaincy,cheatcodes,captainPool=[],lastGateHardPass=false;
const CANDIDATE_KEY="fpl-or1-v41-candidate";
const CAPTAIN_KEY="fpl-or1-v41-captain-pool";

async function boot(){
  [gates,captaincy,cheatcodes]=await Promise.all([
    fetch("./data/gates.json").then(r=>r.json()),
    fetch("./data/captaincy.json").then(r=>r.json()),
    fetch("./data/cheatcodes.json").then(r=>r.json())
  ]);

  // Remove the old GW12 demo/runtime keys so stale players cannot reappear.
  ["fpl-gate-candidate","fpl-captain-overrides"].forEach(k=>localStorage.removeItem(k));

  $("#systemStatus").textContent="Permanent machine • clean workspace";
  renderCheatCodes();
  $("#candidateForm").addEventListener("submit",e=>{e.preventDefault();runGate(readCandidate())});
  $("#clearCandidate").addEventListener("click",clearCandidate);
  $("#runTiming").addEventListener("click",runTimingCheck);
  $("#runChipExpiry").addEventListener("click",runChipExpiryCheck);
  $("#captainForm").addEventListener("submit",e=>{e.preventDefault();saveCaptain()});
  $("#clearCaptainPool").addEventListener("click",()=>{captainPool=[];localStorage.removeItem(CAPTAIN_KEY);renderCaptaincy()});

  const saved=localStorage.getItem(CANDIDATE_KEY);
  if(saved){try{fillCandidate(JSON.parse(saved))}catch{}}
  const savedCaps=localStorage.getItem(CAPTAIN_KEY);
  if(savedCaps){try{captainPool=JSON.parse(savedCaps)||[]}catch{}}
  renderCaptaincy();
}

function num(id){const v=$("#"+id).value;return v===""?NaN:Number(v)}
function readCandidate(){
  return{
    name:$("#name").value.trim(),
    ownership:num("ownership"),
    eliteGap:num("eliteGap"),
    startProb:num("startProb"),
    minutes:num("minutes"),
    next3:num("next3"),
    currentNext3:num("currentNext3"),
    next5:num("next5"),
    currentNext5:num("currentNext5"),
    candidatePrice:num("candidatePrice"),
    currentPrice:num("currentPrice"),
    bank:num("bank"),
    repeatable:$("#repeatable").checked,
    structure:$("#structure").checked,
    or1:$("#or1").checked,
    falsifier:$("#falsifier").value.trim()
  };
}

function candidateComplete(c){
  return c.name && ["ownership","eliteGap","startProb","minutes","next3","currentNext3","next5","currentNext5","candidatePrice","currentPrice","bank"].every(k=>Number.isFinite(c[k]));
}

function runGate(c){
  if(!candidateComplete(c)){
    $("#gateScore").className="gate-score fail";
    $("#gateScore").innerHTML='<div class="score-big">—</div><b>INPUT REQUIRED</b><p class="muted">Complete the current evidence before the machine can judge the transfer.</p>';
    return;
  }
  localStorage.setItem(CANDIDATE_KEY,JSON.stringify(c));

  const t=gates.thresholds;
  const d3=c.next3-c.currentNext3;
  const d5=c.next5-c.currentNext5;
  const availableBudget=c.currentPrice+c.bank;
  const remainingBank=availableBudget-c.candidatePrice;

  const results=[
    c.startProb>=t.minStartProbability&&c.minutes>=t.minExpectedMinutes,
    c.repeatable,
    c.next3>0&&c.next5>0&&c.currentNext3>0&&c.currentNext5>0,
    d3>=t.shortTermEdge||d5>=t.mediumTermEdge,
    c.candidatePrice<=availableBudget+0.0001&&c.structure,
    ((c.ownership<=20&&c.eliteGap>=t.eliteOwnershipGapTrigger)||d3>=t.marketEdge3||d5>=t.marketEdge5),
    c.falsifier.length>=8,
    c.or1
  ];

  const hardPass=results.every((v,i)=>v||!gates.gates[i].hardFail);
  lastGateHardPass=hardPass;
  const score=results.filter(Boolean).length;
  $("#gateScore").className="gate-score "+(hardPass?"pass":"fail");
  $("#gateScore").innerHTML=
    '<div class="score-big">'+score+'/8</div>'+
    '<b>'+(hardPass?"QUALIFIES FOR RANKING":"REJECT / DO NOT BUY")+'</b>'+
    '<p class="muted">'+
    (hardPass
      ?'Hard gates passed. 3GW edge: '+signed(d3)+' pts • 5GW edge: '+signed(d5)+' pts • projected bank after move: £'+remainingBank.toFixed(1)+'m. Passing does not automatically authorize the transfer.'
      :'At least one hard gate failed. A price rise, ownership surge or recent haul cannot rescue the candidate.')+
    '</p>';

  $("#gateResults").innerHTML=gates.gates.map((g,i)=>
    '<div class="gate"><span class="num">'+g.id+'</span><div><b>'+g.name+'</b><small>'+g.rule+'</small></div><strong class="'+(results[i]?"pass-txt":"fail-txt")+'">'+(results[i]?"PASS":"FAIL")+'</strong></div>'
  ).join("");
}

function signed(n){return(n>=0?"+":"")+n.toFixed(1)}

function renderCheatCodes(){
  $("#cheatCodeStack").innerHTML=cheatcodes.codes.map(c=>
    '<article class="cc-card"><div class="cc-top"><span class="cc-number">#'+c.id+'</span><span class="tag enter">'+c.status+'</span></div>'+
    '<h4>'+c.name+'</h4><p>'+c.rule+'</p><small><b>'+c.question+'</b><br>'+c.role+'</small></article>'
  ).join("");
}

function runTimingCheck(){
  const hours=Number($("#hoursToDeadline").value);
  const risk=$("#priceRisk").value;
  const blocks=$("#priceBlocksPlan").checked;
  const pending=$("#newsPending").checked;
  const box=$("#timingVerdict");

  if(!lastGateHardPass){
    box.className="gate-score fail timing-verdict";
    box.innerHTML='<div class="score-big">NO</div><b>DO NOT EXECUTE</b><p class="muted">The candidate has not passed the hard transfer gates. Price or timing cannot rescue football EV.</p>';
    return;
  }
  if(!Number.isFinite(hours)){
    box.className="gate-score fail timing-verdict";
    box.innerHTML='<div class="score-big">—</div><b>HOURS REQUIRED</b><p class="muted">Enter the time remaining to the FPL deadline.</p>';
    return;
  }
  if(hours<=cheatcodes.execution.defaultFinalWindowHours){
    box.className="gate-score pass timing-verdict";
    box.innerHTML='<div class="score-big">FINAL WINDOW</div><b>RECHECK → EXECUTE IF STILL #1</b><p class="muted">Availability, minutes, role, price risk, bench cover and alternatives should be refreshed immediately before confirmation.</p>';
    return;
  }
  const materialRisk=(risk==="likely"||risk==="very_likely")&&blocks;
  if(materialRisk&&!pending){
    box.className="gate-score pass timing-verdict";
    box.innerHTML='<div class="score-big">EARLY OK</div><b>EARLY EXECUTION JUSTIFIED</b><p class="muted">The move already qualifies and waiting materially threatens feasibility. Confirm that the price risk is real, not merely a cosmetic £0.1m concern.</p>';
    return;
  }
  box.className="gate-score timing-verdict";
  box.innerHTML='<div class="score-big">WAIT</div><b>PRESERVE INFORMATION OPTIONALITY</b><p class="muted">'+
    (pending?'A meaningful information event is still pending. ':'')+
    'Continue researching. A likely price change is not enough unless it materially damages the plan.</p>';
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
  ["name","ownership","eliteGap","startProb","minutes","next3","currentNext3","next5","currentNext5","candidatePrice","currentPrice","bank","falsifier"].forEach(k=>{
    const el=$("#"+k); if(el&&c[k]!==undefined) el.value=c[k];
  });
  ["repeatable","structure","or1"].forEach(k=>$("#"+k).checked=!!c[k]);
}

function clearCandidate(){
  localStorage.removeItem(CANDIDATE_KEY);
  lastGateHardPass=false;
  $("#candidateForm").reset();
  $("#gateResults").innerHTML="";
  $("#gateScore").className="gate-score";
  $("#gateScore").innerHTML='<div class="score-big">—</div><b>WAITING FOR EVIDENCE</b><p class="muted">Passing the gate means eligible for comparison, not “buy”.</p>';
  $("#timingVerdict").className="gate-score timing-verdict";
  $("#timingVerdict").innerHTML='<div class="score-big">—</div><b>WAITING FOR A QUALIFIED MOVE</b><p class="muted">The default is to preserve optionality.</p>';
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

function saveCaptain(){
  const models=parseModels();
  const c={
    name:$("#capName").value.trim(),
    models,
    ceiling:num("capCeiling"),
    routes:num("capRoutes"),
    fixture:num("capFixture"),
    rankLeverage:num("capLeverage"),
    availability:$("#capAvailability").checked,
    roleIntegrity:$("#capRole").checked
  };
  if(!c.name||!models.length||["ceiling","routes","fixture","rankLeverage"].some(k=>!Number.isFinite(c[k])))return;
  const i=captainPool.findIndex(x=>x.name.toLowerCase()===c.name.toLowerCase());
  if(i>=0)captainPool[i]=c;else captainPool.push(c);
  localStorage.setItem(CAPTAIN_KEY,JSON.stringify(captainPool));
  $("#captainForm").reset();
  renderCaptaincy();
}

function renderCaptaincy(){
  const ranked=[...captainPool].filter(c=>capScore(c)>-900).sort((a,b)=>capScore(b)-capScore(a));
  if(!captainPool.length){
    $("#captainVerdict").className="gate-score";
    $("#captainVerdict").innerHTML='<div class="score-big">—</div><b>NO CAPTAIN POOL</b><p class="muted">Add current candidates to produce a ranking.</p>';
    $("#captainRanking").innerHTML="";
    return;
  }
  if(!ranked.length){
    $("#captainVerdict").className="gate-score fail";
    $("#captainVerdict").innerHTML='<div class="score-big">—</div><b>NO ELIGIBLE CAPTAIN</b><p class="muted">Every saved candidate currently fails availability/role integrity or lacks model evidence.</p>';
    $("#captainRanking").innerHTML="";
    return;
  }
  const top=ranked[0],vice=ranked[1];
  $("#captainVerdict").className="gate-score pass";
  $("#captainVerdict").innerHTML='<div class="score-big">'+top.name+'</div><b>SYSTEM CAPTAIN</b><p class="muted">Score '+capScore(top).toFixed(2)+' • consensus '+capAvg(top).toFixed(2)+' xPts'+(vice?' • vice: '+vice.name:'')+'.</p>';
  $("#captainRanking").innerHTML='<table><thead><tr><th>#</th><th>Player</th><th>Avg xPts</th><th>Spread</th><th>Robust</th><th>Score</th><th>Call</th></tr></thead><tbody>'+
    ranked.map((c,i)=>'<tr><td>'+(i+1)+'</td><td>'+c.name+'</td><td>'+capAvg(c).toFixed(2)+'</td><td>'+capSpread(c).toFixed(2)+'</td><td>'+capRobustness(c)+'/5</td><td>'+capScore(c).toFixed(2)+'</td><td><span class="tag '+(i===0?"enter":i===1?"watch":"")+'">'+(i===0?"CAPTAIN":i===1?"VICE":"NO C")+'</span></td></tr>').join("")+
    '</tbody></table>';
}

boot().catch(e=>{document.body.insertAdjacentHTML("beforeend",'<pre>'+e.stack+'</pre>')});