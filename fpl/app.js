const $ = s => document.querySelector(s);
let machine = null;
let research = null;

const SLOT_POSITIONS = ["GKP","GKP","DEF","DEF","DEF","DEF","DEF","MID","MID","MID","MID","MID","FWD","FWD","FWD"];
const NUMERIC_FIELDS = new Set(["m1","m2","m3","appearance","minutes","ceiling","routes","p10","p15","p20","cs","savePts","own","eliteOwn"]);
const STORAGE_KEY = "or1-machine-workspace-v2";
const TRANSFER_KEY = "or1-machine-transfer-v45";
const REGIME_KEY = "or1-machine-regime-v45";
let squad = [];
let lastResult = null;
let seasonRegimeResult = null;

function escapeHtml(v){
  return String(v ?? "").replace(/[&<>\"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
}
function maybeNumber(v){
  if(v===null || v===undefined || v==="") return null;
  const x=Number(v);
  return Number.isFinite(x) ? x : null;
}
function n(v, fallback=0){ const x=maybeNumber(v); return x===null ? fallback : x; }
function fmt(v,d=2){ return Number.isFinite(v) ? v.toFixed(d) : "—"; }
function avg(xs){ return xs.length ? xs.reduce((a,b)=>a+b,0)/xs.length : 0; }
function spread(xs){ return xs.length > 1 ? Math.max(...xs)-Math.min(...xs) : 0; }
function playerModels(p){ return [p.m1,p.m2,p.m3].map(maybeNumber).filter(x=>x!==null); }
function modelCount(p){ return playerModels(p).length; }
function meanXPts(p){ return avg(playerModels(p)); }
function modelSpread(p){ return spread(playerModels(p)); }
function modelReliabilityPenalty(p,w){
  const count=modelCount(p);
  if(count<=1) return n(w?.oneModelPenalty,0);
  if(count===2) return n(w?.twoModelPenalty,0);
  return 0;
}
function appearance(p){ return n(p.appearance,100); }
function ceiling(p){ return n(p.ceiling,meanXPts(p)); }
function routes(p){ return n(p.routes,3); }
function tailProbability(p,key){
  const x=maybeNumber(p?.[key]);
  if(x===null || x<0 || x>100) return null;
  return x;
}
function completeTail(p){
  return ["p10","p15","p20"].every(k=>tailProbability(p,k)!==null);
}
function tailIndex(p){
  if(!completeTail(p)) return null;
  const w=machine?.tailUpside?.tailIndex?.weights || {p10:0.5,p15:0.3,p20:0.2};
  return w.p10*(tailProbability(p,"p10")/100) +
    w.p15*(tailProbability(p,"p15")/100) +
    w.p20*(tailProbability(p,"p20")/100);
}
function tailTierUsable(tier){
  return Array.isArray(tier) && tier.length>=2 && tier.every(completeTail);
}
function captainTailBonus(p,tier){
  if(!tailTierUsable(tier)) return 0;
  const cfg=machine.tailUpside.captaincy;
  const mean=avg(tier.map(tailIndex));
  const raw=(tailIndex(p)-mean)*n(cfg.scale,1);
  const cap=n(cfg.maxAbsoluteBonus,0.18);
  return Math.max(-cap,Math.min(cap,raw));
}
function captainFinalScore(p,tier){
  return captainRobustScore(p)+captainTailBonus(p,tier);
}

function blankSquad(){
  return SLOT_POSITIONS.map((pos,i)=>({
    slot:i+1,name:"",team:"",pos,m1:null,m2:null,m3:null,
    appearance:null,minutes:null,ceiling:null,routes:null,p10:null,p15:null,p20:null,cs:null,savePts:null,own:null,eliteOwn:null
  }));
}

function loadSquad(){
  try{
    const raw=localStorage.getItem(STORAGE_KEY);
    if(!raw) return blankSquad();
    const parsed=JSON.parse(raw);
    if(!Array.isArray(parsed) || parsed.length!==15) return blankSquad();
    return parsed.map((p,i)=>Object.assign(blankSquad()[i],p,{slot:i+1}));
  }catch(e){ return blankSquad(); }
}
function saveSquad(){ localStorage.setItem(STORAGE_KEY,JSON.stringify(squad)); }

async function boot(){
  [machine,research] = await Promise.all([
    fetch("./data/machine.json").then(r=>r.json()),
    fetch("./data/research.json").then(r=>r.json())
  ]);
  squad=loadSquad();
  renderSquadRows();
  bindWorkspace();
  bindTransfer();
  bindRegime();
  renderLearning();
  restoreTransfer();
  restoreRegime();
  runRegimeEngine();
  updateStatus();
}

function updateStatus(){
  const loaded=squad.filter(p=>p.name.trim()).length;
  $("#machineStatus").textContent = loaded ? loaded+" / 15 players loaded" : "Permanent system · clean workspace";
}

function inputCell(i,field,value,cls,type="number",step=".1"){
  const val=value===null || value===undefined ? "" : escapeHtml(value);
  return '<input class="'+(cls||"")+'" data-i="'+i+'" data-field="'+field+'" type="'+type+'" '+(type==="number"?'step="'+step+'"':'')+' value="'+val+'">';
}

function renderSquadRows(){
  const body=$("#squadRows");
  body.innerHTML=squad.map((p,i)=>{
    const opts=["GKP","DEF","MID","FWD"].map(x=>'<option '+(p.pos===x?'selected':'')+'>'+x+'</option>').join("");
    return '<tr>'+
      '<td>'+(i+1)+'</td>'+
      '<td>'+inputCell(i,"name",p.name,"name","text")+'</td>'+
      '<td>'+inputCell(i,"team",p.team,"team","text")+'</td>'+
      '<td><select data-i="'+i+'" data-field="pos">'+opts+'</select></td>'+
      '<td>'+inputCell(i,"m1",p.m1)+'</td><td>'+inputCell(i,"m2",p.m2)+'</td><td>'+inputCell(i,"m3",p.m3)+'</td>'+
      '<td>'+inputCell(i,"appearance",p.appearance,"","number","1")+'</td>'+
      '<td>'+inputCell(i,"minutes",p.minutes,"","number","1")+'</td>'+
      '<td>'+inputCell(i,"ceiling",p.ceiling)+'</td>'+
      '<td>'+inputCell(i,"routes",p.routes,"","number","1")+'</td>'+
      '<td>'+inputCell(i,"p10",p.p10)+'</td>'+
      '<td>'+inputCell(i,"p15",p.p15)+'</td>'+
      '<td>'+inputCell(i,"p20",p.p20)+'</td>'+
      '<td>'+inputCell(i,"cs",p.cs)+'</td>'+
      '<td>'+inputCell(i,"savePts",p.savePts)+'</td>'+
      '<td>'+inputCell(i,"own",p.own)+'</td>'+
      '<td>'+inputCell(i,"eliteOwn",p.eliteOwn)+'</td>'+
    '</tr>';
  }).join("");
}

function bindWorkspace(){
  $("#squadRows").addEventListener("input",workspaceChange);
  $("#squadRows").addEventListener("change",workspaceChange);
  $("#runMachine").addEventListener("click",runMachine);
  $("#exportWorkspace").addEventListener("click",()=>{ $("#ioBox").value=JSON.stringify(squad,null,2); });
  $("#importWorkspace").addEventListener("click",()=>{
    try{
      const parsed=JSON.parse($("#ioBox").value);
      if(!Array.isArray(parsed)||parsed.length!==15) throw new Error("Expected an array of exactly 15 players.");
      squad=parsed.map((p,i)=>Object.assign(blankSquad()[i],p,{slot:i+1}));
      saveSquad(); renderSquadRows(); updateStatus(); clearResults();
    }catch(e){ alert("Import failed: "+e.message); }
  });
  $("#resetWorkspace").addEventListener("click",()=>{
    if(!confirm("Clear the OR1 Machine workspace? Historical audit files are not affected.")) return;
    squad=blankSquad(); saveSquad(); renderSquadRows(); $("#ioBox").value=""; lastResult=null; clearResults(); updateStatus();
  });
}

function workspaceChange(e){
  const el=e.target; const i=Number(el.dataset.i); const field=el.dataset.field;
  if(!Number.isInteger(i)||!field) return;
  if(NUMERIC_FIELDS.has(field)) squad[i][field]=el.value===""?null:Number(el.value);
  else squad[i][field]=el.value;
  saveSquad(); updateStatus();
}

function clearResults(){
  $("#xiResult").className="result-box empty"; $("#xiResult").textContent="Load all 15 players and run the machine.";
  $("#benchResult").className="result-box empty"; $("#benchResult").textContent="Run the Start Gate first.";
  $("#gkResult").className="result-box empty"; $("#gkResult").textContent="Run the machine to compare both goalkeepers.";
  $("#captainResult").className="result-box empty"; $("#captainResult").textContent="Run the machine to rank the XI for captaincy.";
}

function validateSquad(){
  const missing=squad.filter(p=>!p.name.trim());
  if(missing.length) return "Need all 15 player names. "+missing.length+" slot(s) are empty.";
  const counts={GKP:0,DEF:0,MID:0,FWD:0}; squad.forEach(p=>counts[p.pos]=(counts[p.pos]||0)+1);
  if(counts.GKP!==2||counts.DEF!==5||counts.MID!==5||counts.FWD!==3) return "Squad must contain exactly 2 GKP, 5 DEF, 5 MID and 3 FWD.";
  const noModels=squad.filter(p=>playerModels(p).length===0);
  if(noModels.length) return "Every player needs at least one xPts model. Missing: "+noModels.map(p=>p.name).join(", ");
  const noAvailability=squad.filter(p=>maybeNumber(p.appearance)===null || maybeNumber(p.minutes)===null);
  if(noAvailability.length) return "Every player needs appearance probability and expected minutes. Missing: "+noAvailability.map(p=>p.name).join(", ");
  return null;
}

function startScore(p){
  const w=machine.startingXI.weights;
  const m=meanXPts(p), sp=modelSpread(p), c=ceiling(p), ap=appearance(p);
  return m - w.modelSpreadPenalty*sp + w.ceilingBonus*(c-m) - w.appearancePenalty*Math.max(0,90-ap) - modelReliabilityPenalty(p,w);
}
function benchScore(p,xiCounts){
  const w=machine.bench.weights;
  const m=meanXPts(p), ap=appearance(p), c=ceiling(p);
  const mins={DEF:3,MID:2,FWD:1};
  const protect=mins[p.pos]!==undefined && xiCounts[p.pos]===mins[p.pos] ? w.formationProtectionBonus : 0;
  return m*(ap/100) + w.ceilingBonus*(c-m) + protect;
}
function gkScore(p){
  const w=machine.goalkeeper.weights;
  const m=meanXPts(p), sp=modelSpread(p), c=ceiling(p), ap=appearance(p);
  const cs=n(p.cs,30);
  const saves=n(p.savePts,0);
  return m - w.modelSpreadPenalty*sp + w.ceilingBonus*(c-m) + w.cleanSheetTieBreak*(cs-30) + w.savePointsTieBreak*saves - w.appearancePenalty*Math.max(0,90-ap) - modelReliabilityPenalty(p,w);
}
function captainBaseScore(p){
  const w=machine.captaincy.weights.stage1;
  const ap=appearance(p), mins=n(p.minutes,90);
  if(ap<60 || mins<45) return -999;
  return meanXPts(p) - w.modelSpreadPenalty*modelSpread(p) - w.appearancePenalty*Math.max(0,95-ap) - modelReliabilityPenalty(p,w);
}
function captainRobustScore(p){
  const w=machine.captaincy.weights.stage2;
  const base=captainBaseScore(p);
  if(base<=-900) return base;
  const ap=appearance(p);
  return base - w.additionalSpreadPenalty*modelSpread(p) + w.routesBonus*(routes(p)-3) + w.appearanceBonus*(ap-90);
}

function combinations(arr,k){
  const out=[];
  function rec(start,pick){
    if(pick.length===k){ out.push(pick.slice()); return; }
    for(let i=start;i<=arr.length-(k-pick.length);i++){ pick.push(arr[i]); rec(i+1,pick); pick.pop(); }
  }
  rec(0,[]); return out;
}
function validFormation(players){
  const c={DEF:0,MID:0,FWD:0}; players.forEach(p=>c[p.pos]++);
  return c.DEF>=3&&c.DEF<=5&&c.MID>=2&&c.MID<=5&&c.FWD>=1&&c.FWD<=3;
}
function posOrder(p){ return ({GKP:0,DEF:1,MID:2,FWD:3})[p.pos]??9; }

function runMachine(){
  const err=validateSquad();
  if(err){ alert(err); return; }
  const keepers=squad.filter(p=>p.pos==="GKP").slice().sort((a,b)=>gkScore(b)-gkScore(a));
  const startingGK=keepers[0], benchGK=keepers[1];
  const outfield=squad.filter(p=>p.pos!=="GKP");
  let best=null;
  combinations(outfield,10).forEach(combo=>{
    if(!validFormation(combo)) return;
    const score=combo.reduce((s,p)=>s+startScore(p),0);
    if(!best||score>best.score) best={players:combo,score};
  });
  if(!best){ alert("No legal XI could be created from the current squad evidence."); return; }
  const xi=[startingGK].concat(best.players);
  const xiCounts={DEF:0,MID:0,FWD:0}; best.players.forEach(p=>xiCounts[p.pos]++);
  const benchOut=outfield.filter(p=>!best.players.includes(p)).sort((a,b)=>benchScore(b,xiCounts)-benchScore(a,xiCounts));
  const capRank=xi.slice().sort((a,b)=>captainBaseScore(b)-captainBaseScore(a));
  const bestBase=captainBaseScore(capRank[0]);
  const closeWindow=machine.captaincy.closeCallWindow;
  const captainTier=capRank.filter(p=>captainBaseScore(p)>=bestBase-closeWindow);
  const tailTierActive=tailTierUsable(captainTier);
  const captain=captainTier.slice().sort((a,b)=>captainFinalScore(b,captainTier)-captainFinalScore(a,captainTier))[0];
  const remaining=capRank.filter(p=>p!==captain);
  const rawVice=remaining[0];
  const viceWindow=machine.captaincy.viceCaptain.independenceWindow;
  const independent=remaining.filter(p=>p.team && captain.team && p.team!==captain.team && captainBaseScore(p)>=captainBaseScore(rawVice)-viceWindow).sort((a,b)=>captainRobustScore(b)-captainRobustScore(a))[0];
  const vice=independent||rawVice;
  lastResult={xi,startingGK,benchGK,benchOut,xiCounts,capRank,captain,vice,captainTier,tailTierActive};
  renderXI(lastResult); renderBench(lastResult); renderGK(keepers); renderCaptain(lastResult);
}

function renderXI(r){
  const sorted=r.xi.slice().sort((a,b)=>posOrder(a)-posOrder(b)||startScore(b)-startScore(a));
  const formation=r.xiCounts.DEF+"-"+r.xiCounts.MID+"-"+r.xiCounts.FWD;
  $("#xiResult").className="result-box";
  $("#xiResult").innerHTML='<div class="panel-head"><div><p class="eyebrow">SYSTEM XI · '+formation+'</p><h3>Highest-scoring legal formation</h3></div><span class="pill green">'+fmt(r.xi.reduce((s,p)=>s+meanXPts(p),0),1)+' consensus xPts</span></div>'+
    '<div class="result-grid">'+sorted.map(p=>'<div class="result-card"><b>'+escapeHtml(p.name)+'</b><small>'+p.pos+' · '+escapeHtml(p.team||"—")+' · xPts '+fmt(meanXPts(p),2)+' · '+modelCount(p)+' model(s) · Start '+fmt(startScore(p),2)+'</small></div>').join('')+'</div>';
}

function renderBench(r){
  $("#benchResult").className="result-box";
  $("#benchResult").innerHTML='<div class="result-grid">'+
    '<div class="result-card"><b>GK · '+escapeHtml(r.benchGK.name)+'</b><small>Reserve goalkeeper · GK score '+fmt(gkScore(r.benchGK),2)+'</small></div>'+
    r.benchOut.map((p,i)=>'<div class="result-card"><b>'+(i+1)+'. '+escapeHtml(p.name)+'</b><small>'+p.pos+' · bench score '+fmt(benchScore(p,r.xiCounts),2)+' · xPts '+fmt(meanXPts(p),2)+'</small></div>').join('')+
    '</div>';
}

function renderGK(keepers){
  $("#gkResult").className="result-box";
  $("#gkResult").innerHTML='<table class="rank-table"><thead><tr><th>Call</th><th>Goalkeeper</th><th>Avg xPts</th><th>Models</th><th>Spread</th><th>CS%</th><th>Save xPts</th><th>GK score</th></tr></thead><tbody>'+keepers.map((p,i)=>'<tr><td><span class="tag '+(i===0?'start':'bench')+'">'+(i===0?'START':'BENCH')+'</span></td><td>'+escapeHtml(p.name)+'</td><td>'+fmt(meanXPts(p),2)+'</td><td>'+modelCount(p)+'</td><td>'+fmt(modelSpread(p),2)+'</td><td>'+fmt(n(p.cs,30),1)+'</td><td>'+fmt(n(p.savePts,0),2)+'</td><td>'+fmt(gkScore(p),2)+'</td></tr>').join('')+'</tbody></table>';
}

function renderCaptain(r){
  const ranked=r.capRank;
  const tierNames=new Set((r.captainTier||[]).map(p=>p.name));
  $("#captainResult").className="result-box";
  $("#captainResult").innerHTML='<div class="result-grid">'+
    '<div class="result-card captain"><span class="eyebrow">CAPTAIN</span><b>'+escapeHtml(r.captain.name)+'</b><small>Base EV '+fmt(captainBaseScore(r.captain),2)+' · robust '+fmt(captainRobustScore(r.captain),2)+' · tail '+(r.tailTierActive?signed(captainTailBonus(r.captain,r.captainTier),2):'OFF')+' · final '+fmt(captainFinalScore(r.captain,r.captainTier),2)+' · consensus '+fmt(meanXPts(r.captain),2)+' xPts</small></div>'+
    '<div class="result-card vice"><span class="eyebrow">VICE</span><b>'+escapeHtml(r.vice.name)+'</b><small>Base EV '+fmt(captainBaseScore(r.vice),2)+' · robust '+fmt(captainRobustScore(r.vice),2)+(r.vice!==ranked.filter(p=>p!==r.captain)[0]?' · independent-risk preference':'')+'</small></div>'+
    '<div class="result-card"><span class="eyebrow">RULE</span><b>EV tier → robustness → bounded tail</b><small>Only candidates within '+machine.captaincy.closeCallWindow.toFixed(2)+' of the best reliable EV enter the close-call tier. Tail is '+(r.tailTierActive?'ACTIVE because all close-tier candidates have P10/P15/P20 evidence.':'OFF because complete close-tier tail evidence is missing.')+' Ownership = 0 weight.</small></div></div>'+
    '<table class="rank-table"><thead><tr><th>#</th><th>Player</th><th>Avg xPts</th><th>Models</th><th>Spread</th><th>Appear%</th><th>Routes</th><th>P10+</th><th>P15+</th><th>P20+</th><th>Tail Δ</th><th>Own%</th><th>Elite%</th><th>Base EV</th><th>Robust</th><th>Final</th><th>Tier</th><th>Call</th></tr></thead><tbody>'+ranked.map((p,i)=>{
      let call=''; if(p===r.captain) call='<span class="tag captain">C</span>'; else if(p===r.vice) call='<span class="tag vice">VC</span>';
      const inTier=tierNames.has(p.name);
      const tailBonus=(inTier&&r.tailTierActive)?captainTailBonus(p,r.captainTier):0;
      return '<tr><td>'+(i+1)+'</td><td>'+escapeHtml(p.name)+'</td><td>'+fmt(meanXPts(p),2)+'</td><td>'+modelCount(p)+'</td><td>'+fmt(modelSpread(p),2)+'</td><td>'+fmt(appearance(p),0)+'</td><td>'+routes(p)+'</td><td>'+fmt(tailProbability(p,"p10"),1)+'</td><td>'+fmt(tailProbability(p,"p15"),1)+'</td><td>'+fmt(tailProbability(p,"p20"),1)+'</td><td>'+(inTier&&r.tailTierActive?signed(tailBonus,2):'—')+'</td><td>'+fmt(n(p.own,0),1)+'</td><td>'+fmt(n(p.eliteOwn,0),1)+'</td><td>'+fmt(captainBaseScore(p),2)+'</td><td>'+fmt(captainRobustScore(p),2)+'</td><td>'+fmt(inTier?captainFinalScore(p,r.captainTier):captainRobustScore(p),2)+'</td><td>'+(inTier?'<span class="tag start">CLOSE</span>':'')+'</td><td>'+call+'</td></tr>';
    }).join('')+'</tbody></table>';
}

function regimeInputValue(id){
  const el=$("#"+id);
  return el ? maybeNumber(el.value) : null;
}
function readRegime(){
  return {
    top10AtOrBelow8Pct:regimeInputValue("rgTop10AtOrBelow8Pct"),
    top10Under6Count:regimeInputValue("rgTop10Under6Count"),
    bestPremiumMidPoints:regimeInputValue("rgBestPremiumMidPoints"),
    bestAtOrBelow8MidPoints:regimeInputValue("rgBestAtOrBelow8MidPoints"),
    leagueCleanSheetPct:regimeInputValue("rgLeagueCleanSheetPct"),
    top3CleanSheetPct:regimeInputValue("rgTop3CleanSheetPct"),
    defGkInTop10Count:regimeInputValue("rgDefGkTop10Count"),
    avgTop2CaptainXptsGapLast4:regimeInputValue("rgCaptainGap")
  };
}
function classifySeasonRegime(x){
  const cfg=machine.seasonRegime;
  const bth=cfg.axes.budgetValue.thresholds;
  const pth=cfg.axes.premiumMidfield.thresholds;
  const dth=cfg.axes.defensiveConcentration.thresholds;
  const mth=cfg.axes.positionalMix.thresholds;
  const cth=cfg.axes.captaincyConcentration.thresholds;
  const complete=(...vals)=>vals.every(v=>v!==null&&Number.isFinite(v));
  let budgetValue="UNRESOLVED";
  if(complete(x.top10AtOrBelow8Pct,x.top10Under6Count)){
    if(x.top10AtOrBelow8Pct>=bth.abundantTop10AtOrBelow8Pct&&x.top10Under6Count>=bth.abundantTop10Under6Count) budgetValue="VALUE_ABUNDANT";
    else if(x.top10AtOrBelow8Pct<=bth.scarceTop10AtOrBelow8Pct&&x.top10Under6Count<=bth.scarceTop10Under6Count) budgetValue="VALUE_SCARCE";
    else budgetValue="BALANCED";
  }
  let premiumMidfield="UNRESOLVED",premiumRatio=null;
  if(complete(x.bestPremiumMidPoints,x.bestAtOrBelow8MidPoints)&&x.bestAtOrBelow8MidPoints>0){
    premiumRatio=x.bestPremiumMidPoints/x.bestAtOrBelow8MidPoints;
    premiumMidfield=premiumRatio<pth.scarceBelowRatio?"PREMIUM_SCARCE":premiumRatio>pth.dominantAboveRatio?"PREMIUM_DOMINANT":"BALANCED";
  }
  let defensiveConcentration="UNRESOLVED",defenceRatio=null;
  if(complete(x.leagueCleanSheetPct,x.top3CleanSheetPct)&&x.leagueCleanSheetPct>0){
    defenceRatio=x.top3CleanSheetPct/x.leagueCleanSheetPct;
    defensiveConcentration=defenceRatio>dth.concentratedAboveRatio?"CONCENTRATED":defenceRatio<dth.broadBelowRatio?"BROAD":"BALANCED";
  }
  let positionalMix="UNRESOLVED";
  if(complete(x.defGkInTop10Count)){
    positionalMix=x.defGkInTop10Count>=mth.defensiveHeavyAtLeast?"DEFENSIVE_HEAVY":x.defGkInTop10Count<=mth.attackHeavyAtMost?"ATTACK_HEAVY":"MIXED";
  }
  let captaincyConcentration="UNRESOLVED";
  if(complete(x.avgTop2CaptainXptsGapLast4)){
    captaincyConcentration=x.avgTop2CaptainXptsGapLast4<=cth.openAtOrBelow?"OPEN":
      x.avgTop2CaptainXptsGapLast4>=cth.anchorAtOrAbove?"ANCHOR_HEAVY":"MIXED";
  }
  const cashVsSlots=(budgetValue==="UNRESOLVED"||premiumMidfield==="UNRESOLVED")?"UNRESOLVED":
    budgetValue==="VALUE_ABUNDANT"&&premiumMidfield==="PREMIUM_SCARCE"?"CASH_LOOSE_SLOT_SCARCE":
    budgetValue==="VALUE_SCARCE"&&premiumMidfield==="PREMIUM_DOMINANT"?"CASH_TIGHT_PREMIUM_PRESSURE":"BALANCED";
  const benchEnvironment=x.top10Under6Count===null?"UNRESOLVED":
    x.top10Under6Count>=3?"CHEAP_DEPTH_AVAILABLE":x.top10Under6Count===0?"CHEAP_DEPTH_SCARCE":"BALANCED";
  const states={budgetValue,premiumMidfield,defensiveConcentration,positionalMix,captaincyConcentration,cashVsSlots,benchEnvironment};
  const strategyKeys=[cashVsSlots,premiumMidfield,defensiveConcentration,positionalMix,benchEnvironment,captaincyConcentration];
  const strategies=[];
  strategyKeys.forEach(k=>(cfg.strategicResponses[k]||[]).forEach(t=>{if(!strategies.includes(t)) strategies.push(t);}));
  return {inputs:x,states,metrics:{premiumRatio,defenceRatio},strategies};
}
function renderRegime(result){
  const box=$("#regimeResult");
  if(!box) return;
  const cards=[
    ["Budget value",result.states.budgetValue,result.inputs.top10AtOrBelow8Pct===null?"—":fmt(result.inputs.top10AtOrBelow8Pct,0)+"% top-10 ≤£8m"],
    ["Premium midfield",result.states.premiumMidfield,result.metrics.premiumRatio===null?"—":"premium/value ratio "+fmt(result.metrics.premiumRatio,2)],
    ["Defence",result.states.defensiveConcentration,result.metrics.defenceRatio===null?"—":"top-3 CS rate "+fmt(result.metrics.defenceRatio,2)+"× league"],
    ["Positional mix",result.states.positionalMix,result.inputs.defGkInTop10Count===null?"—":fmt(result.inputs.defGkInTop10Count,0)+" DEF/GKP in top 10"],
    ["Cash vs slots",result.states.cashVsSlots,"What resource is actually scarce?"],
    ["Bench environment",result.states.benchEnvironment,result.inputs.top10Under6Count===null?"—":fmt(result.inputs.top10Under6Count,0)+" sub-£6m players in top 10"],
    ["Captaincy",result.states.captaincyConcentration,result.inputs.avgTop2CaptainXptsGapLast4===null?"Projection-gap series not yet loaded":"Avg top-2 gap "+fmt(result.inputs.avgTop2CaptainXptsGapLast4,2)]
  ];
  box.className="result-box";
  box.innerHTML='<div class="result-grid">'+cards.map(c=>'<div class="result-card"><span class="eyebrow">'+escapeHtml(c[0])+'</span><b>'+escapeHtml(c[1].replaceAll("_"," "))+'</b><small>'+escapeHtml(c[2])+'</small></div>').join('')+'</div>'+
    '<div class="research-rule"><b>REGIME STRATEGY</b><ul>'+result.strategies.map(x=>'<li>'+escapeHtml(x)+'</li>').join('')+'</ul>'+
    '<p class="muted">Regime outputs are strategic context only. They cannot rescue a failed transfer gate, create captain EV, or justify a hit.</p></div>';
}
function saveRegime(x){ localStorage.setItem(REGIME_KEY,JSON.stringify(x)); }
function restoreRegime(){
  let x=null;
  try{x=JSON.parse(localStorage.getItem(REGIME_KEY)||"null");}catch(e){}
  if(!x) x=research?.currentSeasonRegimeSnapshot?.inputs||{};
  const map={
    rgTop10AtOrBelow8Pct:"top10AtOrBelow8Pct",rgTop10Under6Count:"top10Under6Count",
    rgBestPremiumMidPoints:"bestPremiumMidPoints",rgBestAtOrBelow8MidPoints:"bestAtOrBelow8MidPoints",
    rgLeagueCleanSheetPct:"leagueCleanSheetPct",rgTop3CleanSheetPct:"top3CleanSheetPct",
    rgDefGkTop10Count:"defGkInTop10Count",rgCaptainGap:"avgTop2CaptainXptsGapLast4"
  };
  Object.entries(map).forEach(([id,k])=>{const el=$("#"+id);if(el)el.value=x[k]??"";});
}
function runRegimeEngine(){
  const x=readRegime();
  seasonRegimeResult=classifySeasonRegime(x);
  saveRegime(x);
  renderRegime(seasonRegimeResult);
}
function bindRegime(){
  const form=$("#regimeForm");
  if(!form) return;
  form.addEventListener("submit",e=>{e.preventDefault();runRegimeEngine();});
  const reset=$("#regimeUseResearch");
  if(reset) reset.addEventListener("click",()=>{
    localStorage.removeItem(REGIME_KEY);
    const x=research?.currentSeasonRegimeSnapshot?.inputs||{};
    const map={
      rgTop10AtOrBelow8Pct:"top10AtOrBelow8Pct",rgTop10Under6Count:"top10Under6Count",
      rgBestPremiumMidPoints:"bestPremiumMidPoints",rgBestAtOrBelow8MidPoints:"bestAtOrBelow8MidPoints",
      rgLeagueCleanSheetPct:"leagueCleanSheetPct",rgTop3CleanSheetPct:"top3CleanSheetPct",
      rgDefGkTop10Count:"defGkInTop10Count",rgCaptainGap:"avgTop2CaptainXptsGapLast4"
    };
    Object.entries(map).forEach(([id,k])=>{const el=$("#"+id);if(el)el.value=x[k]??"";});
    runRegimeEngine();
  });
}
function regimeTransferSignal(t){
  if(!seasonRegimeResult) return null;
  const s=seasonRegimeResult.states;
  if(s.premiumMidfield==="PREMIUM_SCARCE"&&Number.isFinite(t.candidatePrice)&&t.candidatePrice>=9){
    return {name:"Season regime",cls:"warn",text:"PREMIUM SCARCE: this price tier must beat cheaper alternatives on football EV; price/status alone has no strategic value."};
  }
  if(s.cashVsSlots==="CASH_LOOSE_SLOT_SCARCE"){
    return {name:"Season regime",cls:"good",text:"CASH LOOSE / SLOT SCARCE: leaving money in the bank is acceptable. Optimise the slot, not budget utilisation."};
  }
  if(s.defensiveConcentration==="CONCENTRATED"){
    return {name:"Season regime",cls:"",text:"DEFENCE CONCENTRATED: favour team-specific defensive evidence over broad club reputation."};
  }
  return {name:"Season regime",cls:"",text:"Current regime is "+Object.values(s).filter(x=>x!=="UNRESOLVED").slice(0,3).join(" · ").replaceAll("_"," ")+". Regime is context, not an override."};
}

function bindTransfer(){
  $("#transferForm").addEventListener("submit",e=>{e.preventDefault();runTransferGate();});
}
function readTransfer(){
  const val=id=>$("#"+id).value;
  const num=id=>Number(val(id)||0);
  const maybe=id=>maybeNumber(val(id));
  return {
    name:val("trName").trim(),current:val("trCurrent").trim(),own:num("trOwn"),eliteOwn:num("trEliteOwn"),
    start:num("trStart"),minutes:num("trMinutes"),currentStart:maybe("trCurrentStart"),currentMinutes:maybe("trCurrentMinutes"),
    xPts:num("trXPts"),currentXPts:num("trCurrentXPts"),
    candidateP10:maybe("trP10"),candidateP15:maybe("trP15"),candidateP20:maybe("trP20"),
    currentP10:maybe("trCurrentP10"),currentP15:maybe("trCurrentP15"),currentP20:maybe("trCurrentP20"),
    next5:num("trNext5"),currentNext5:num("trCurrentNext5"),fixture:num("trFixture"),underlying:num("trUnderlying"),
    prevPts:num("trPrevPts"),inRank:num("trInRank"),outRank:num("trOutRank"),repeatable:$("#trRepeatable").checked,
    currentRepeatable:$("#trCurrentRepeatable").checked,currentStructureProblem:$("#trCurrentStructureProblem").checked,
    structure:$("#trStructure").checked,or1:$("#trOR1").checked,oneFixture:$("#trOneFixture").checked,
    freeTransfers:maybe("trFreeTransfers"),bank:maybe("trBank"),candidatePrice:maybe("trCandidatePrice"),currentSale:maybe("trCurrentSale"),
    fundOutName:val("trFundOutName").trim(),fundInName:val("trFundInName").trim(),
    fundOutSale:maybe("trFundOutSale"),fundInPrice:maybe("trFundInPrice"),
    fundOutGW:maybe("trFundOutGW"),fundInGW:maybe("trFundInGW"),
    fundOutNext5:maybe("trFundOutNext5"),fundInNext5:maybe("trFundInNext5"),
    fundingQualified:$("#trFundingQualified").checked,
    expectedStarters:maybe("trExpectedStarters"),legalXI:$("#trLegalXI").checked,restoresLegalXI:$("#trRestoresLegalXI").checked,
    falsifier:val("trFalsifier").trim()
  };
}

function currentPlayerState(t){
  const cfg=machine.transfer.decisionAsymmetry;
  const th=cfg.thresholds;
  if(t.currentStart===null || t.currentMinutes===null){
    return {key:"unknown",label:"CURRENT EVIDENCE MISSING",cls:"warn",reason:"Load current-player start probability and expected minutes before the Machine can distinguish HOLD from SELL."};
  }
  if(t.currentStructureProblem || !t.currentRepeatable || t.currentStart<th.brokenStartProbability || t.currentMinutes<th.brokenExpectedMinutes){
    return {key:"broken",label:"BROKEN / SELL CANDIDATE",cls:"bad",reason:"Current minutes, repeatability or squad structure has crossed the v4.5 broken threshold."};
  }
  if(t.currentStart<th.holdMinStartProbability || t.currentMinutes<th.holdMinExpectedMinutes){
    return {key:"fragile",label:"FRAGILE HOLD",cls:"warn",reason:"Current player is below normal HOLD standards, so the execution hurdle is reduced but not removed."};
  }
  return {key:"holdable",label:"HOLDABLE",cls:"good",reason:"Current player remains viable. A replacement must create enough 3–5 GW edge to earn the transfer."};
}

function executionHurdleForState(state){
  const th=machine.transfer.decisionAsymmetry.thresholds;
  if(!state || state.key==="unknown") return null;
  if(state.key==="broken") return th.executeEdgeVsBroken;
  if(state.key==="fragile") return th.executeEdgeVsFragile;
  return th.executeEdgeVsHoldable;
}

function transferDecision(t,hardPass){
  const th=machine.transfer.decisionAsymmetry.thresholds;
  const state=currentPlayerState(t);
  const edge=t.next5-t.currentNext5;
  const immediate=t.xPts-t.currentXPts;
  if(!hardPass){
    return {code:"reject",title:"REJECT BUY",cls:"fail",state,edge,immediate,hurdle:null,
      text:"The candidate fails at least one hard acquisition gate. HOLD/SELL assessment remains separate; do not force a weak replacement."};
  }
  if(state.key==="unknown"){
    return {code:"review",title:"QUALIFIES · CURRENT STATE NEEDED",cls:"warn",state,edge,immediate,hurdle:null,
      text:"Candidate clears the hard acquisition gates, but v4.5 will not execute until the owned player's HOLD/SELL state is loaded."};
  }
  const hurdle=executionHurdleForState(state);
  if(edge>=hurdle){
    return {code:"execute",title:"EXECUTE BUY / SELL CURRENT",cls:"pass",state,edge,immediate,hurdle,
      text:"Candidate clears the acquisition gates and the 3–5 GW edge clears the execution hurdle for the current player's state."};
  }
  if(edge>=th.noTradeZoneMinEdge){
    return {code:"no-trade",title:"NO-TRADE ZONE · HOLD CURRENT",cls:"warn",state,edge,immediate,hurdle,
      text:"The candidate is attractive enough to qualify, but not enough to justify spending the transfer from this owned-player state."};
  }
  return {code:"hold",title:"HOLD CURRENT · DO NOT BUY",cls:"warn",state,edge,immediate,hurdle,
    text:"The replacement edge is too small. Preserve the owned player and the transfer."};
}

function signed(v,d=1){
  if(!Number.isFinite(v)) return "—";
  return (v>=0?"+":"")+v.toFixed(d);
}

function validPct(x){ return Number.isFinite(x)&&x>=0&&x<=100; }
function transferTailSignal(t){
  const vals=[t.candidateP10,t.candidateP15,t.candidateP20,t.currentP10,t.currentP15,t.currentP20];
  if(!vals.every(validPct)){
    return {available:false,cls:"",text:"Tail evidence incomplete. P10/P15/P20 is display-only until both candidate and current player have complete probabilities."};
  }
  const d10=t.candidateP10-t.currentP10;
  const d15=t.candidateP15-t.currentP15;
  const d20=t.candidateP20-t.currentP20;
  const th=machine.tailUpside.transfers.signalThresholds;
  const materiallyHigher=d10>=th.materialP10DeltaPct || d15>=th.materialP15DeltaPct || d20>=th.materialP20DeltaPct;
  const materiallyLower=d10<=-th.materialP10DeltaPct || d15<=-th.materialP15DeltaPct || d20<=-th.materialP20DeltaPct;
  return {
    available:true,
    cls:materiallyHigher?"good":materiallyLower?"warn":"",
    d10,d15,d20,
    text:"Candidate tail vs current: P10 "+signed(d10,1)+"pp · P15 "+signed(d15,1)+"pp · P20 "+signed(d20,1)+"pp. "+
      (materiallyHigher?"Upside distribution is materially stronger. This can raise confidence only after the normal transfer gates pass.":
       materiallyLower?"Upside distribution is weaker. Do not let a small mean edge hide the reduced ceiling.":
       "Tail shape is broadly similar. Mean EV and transfer cost remain decisive.")
  };
}

function emergencyHitEligible(t,hitsNeeded,netImmediate,hardPass,fundingQualified=true){
  const cfg=machine.transfer.combinatorialSearch;
  const th=cfg.thresholds;
  const squadBroken=(t.expectedStarters!==null&&t.expectedStarters<11)||!t.legalXI;
  return hardPass && fundingQualified && squadBroken && t.restoresLegalXI &&
    hitsNeeded>0 && hitsNeeded<=th.maxEmergencyHits && netImmediate>=th.emergencyMinNetImmediateEdge;
}

function buildTransferRoutes(t,hardPass,decision){
  const cfg=machine.transfer.combinatorialSearch;
  const rth=cfg.thresholds;
  const state=decision.state;
  const hurdle=executionHurdleForState(state);
  const free=Math.max(0,Math.floor(t.freeTransfers===null?0:t.freeTransfers));
  const main5=t.next5-t.currentNext5;
  const mainGW=t.xPts-t.currentXPts;
  const routes=[];
  let bankBuild=null;

  routes.push({
    code:"roll",name:"ROLL / HOLD",transfers:0,hits:0,cash:null,gw:0,next5:0,eligible:true,
    status:"AVAILABLE",detail:"Preserve transfer optionality."
  });

  const priceReady=[t.bank,t.candidatePrice,t.currentSale].every(x=>x!==null);
  if(!priceReady){
    routes.push({code:"direct",name:"DIRECT → "+(t.name||"target"),transfers:1,hits:0,cash:null,gw:mainGW,next5:main5,eligible:false,
      status:"LOAD PRICES",detail:"Bank, target price and outgoing sale value are required."});
  }else{
    const cash=t.bank+t.currentSale-t.candidatePrice;
    const affordable=cash>=-0.0001;
    const hitsNeeded=Math.max(0,1-free);
    const netGW=mainGW-rth.hitPointCost*hitsNeeded;
    const net5=main5-rth.hitPointCost*hitsNeeded;
    let eligible=false,status="";
    if(!affordable) status="UNAFFORDABLE · SEARCH FUNDING";
    else if(!hardPass) status="TARGET FAILS ACQUISITION GATES";
    else if(hurdle===null) status="CURRENT STATE NEEDED";
    else if(hitsNeeded===0){
      eligible=main5>=hurdle;
      status=eligible?"EXECUTE DIRECT":(main5>=machine.transfer.decisionAsymmetry.thresholds.noTradeZoneMinEdge?"NO-TRADE ZONE":"HOLD");
    }else{
      const rescue=emergencyHitEligible(t,hitsNeeded,netGW,hardPass,true);
      eligible=rescue&&net5>=hurdle;
      status=eligible?"EMERGENCY HIT ELIGIBLE":"HIT BLOCKED · OR1 NO-HIT RULE";
    }
    routes.push({
      code:hitsNeeded?"direct-hit":"direct",name:"DIRECT → "+(t.name||"target"),transfers:1,hits:hitsNeeded,cash,gw:netGW,next5:net5,eligible,
      status,detail:hitsNeeded?"A direct hit is legal only as emergency squad rescue.":"One-transfer route."
    });
  }

  const fundingReady=!!(t.fundOutName&&t.fundInName)&&
    [t.bank,t.candidatePrice,t.currentSale,t.fundOutSale,t.fundInPrice,t.fundOutGW,t.fundInGW,t.fundOutNext5,t.fundInNext5].every(x=>x!==null);

  if(fundingReady){
    const cash=t.bank+t.currentSale+t.fundOutSale-t.candidatePrice-t.fundInPrice;
    const affordable=cash>=-0.0001;
    const fundGW=t.fundInGW-t.fundOutGW;
    const fund5=t.fundInNext5-t.fundOutNext5;
    const grossGW=mainGW+fundGW;
    const gross5=main5+fund5;
    const flexCost=rth.secondTransferFlexibilityCostNext5;
    const hitsNeeded=Math.max(0,2-free);
    const hitCost=hitsNeeded*rth.hitPointCost;
    const netGW=grossGW-hitCost;
    const net5=gross5-flexCost-hitCost;
    let eligible=false,status="";
    if(!affordable) status="STILL UNAFFORDABLE";
    else if(!hardPass) status="PRIMARY TARGET FAILS GATES";
    else if(!t.fundingQualified) status="FUNDING INCOMING NOT GATE-QUALIFIED";
    else if(hurdle===null) status="CURRENT STATE NEEDED";
    else if(hitsNeeded===0){
      eligible=net5>=hurdle;
      status=eligible?"EXECUTE FUNDED 2FT":(net5>=machine.transfer.decisionAsymmetry.thresholds.noTradeZoneMinEdge?"NO-TRADE ZONE":"HOLD");
    }else{
      const rescue=emergencyHitEligible(t,hitsNeeded,netGW,hardPass,t.fundingQualified);
      eligible=rescue&&net5>=hurdle;
      status=eligible?"EMERGENCY HIT RESCUE":"HIT BLOCKED · BANK / REASSESS";
      if(!eligible&&affordable&&hardPass&&t.fundingQualified&&hurdle!==null&&(gross5-flexCost)>=hurdle){
        bankBuild={
          name:"BANK FT → BUILD "+(t.name||"target")+" ROUTE",
          next5:gross5-flexCost,
          detail:"Two-transfer route is strong enough, but spending points is forbidden. Preserve the FT and rebuild next deadline."
        };
      }
    }
    routes.push({
      code:hitsNeeded?"funded-hit":"funded",name:(t.fundOutName+" → "+t.fundInName)+" + "+(t.current||"current")+" → "+(t.name||"target"),
      transfers:2,hits:hitsNeeded,cash,gw:netGW,next5:net5,eligible,status,
      detail:"Funding leg "+signed(fund5)+" next-5; second-FT flexibility cost "+rth.secondTransferFlexibilityCostNext5.toFixed(2)+"."
    });
  }else if(t.fundOutName||t.fundInName){
    routes.push({code:"funded",name:"FUNDED 2FT ROUTE",transfers:2,hits:0,cash:null,gw:null,next5:null,eligible:false,
      status:"FUNDING DATA INCOMPLETE",detail:"Complete both prices and GW / next-five projections for the funding leg."});
  }

  const eligible=routes.filter(r=>r.eligible&&r.code!=="roll");
  let best=null;
  if(eligible.length){
    best=eligible.slice().sort((x,y)=>y.next5-x.next5)[0];
    const direct=eligible.find(r=>r.code==="direct");
    const funded=eligible.find(r=>r.code==="funded");
    if(direct&&funded&&funded.next5<direct.next5+rth.routeSwitchBuffer) best=direct;
  }

  let recommendation;
  if(best){
    recommendation={action:best.status,route:best.name,cls:"pass",text:"Best eligible route: "+best.name+" · net next-5 edge "+signed(best.next5)+".",code:best.code};
  }else if(bankBuild){
    recommendation={action:"ROLL / BANK FT",route:bankBuild.name,cls:"warn",text:bankBuild.detail+" Projected funded-route edge before delay: "+signed(bankBuild.next5)+".",code:"bank-build"};
  }else{
    recommendation={action:"ROLL / HOLD",route:"No eligible execution route",cls:"warn",text:"No route currently earns execution. Preserve the transfer.",code:"roll"};
  }
  return {routes,recommendation,bankBuild};
}

function renderTransferRoutes(result){
  const box=$("#routeResult");
  if(!box) return;
  const rec=result.recommendation;
  box.className="result-box "+(rec.cls==="pass"?"":"");
  box.innerHTML='<div class="panel-head"><div><p class="eyebrow">COMBINATORIAL ROUTE SEARCH</p><h3>'+escapeHtml(rec.action)+'</h3></div><span class="pill '+(rec.cls==="pass"?"green":"")+'">'+escapeHtml(rec.code.toUpperCase())+'</span></div>'+
    '<p class="muted">'+escapeHtml(rec.text)+'</p>'+
    '<div class="table-wrap"><table class="rank-table"><thead><tr><th>Route</th><th>Transfers</th><th>Hits</th><th>Cash after</th><th>GW edge</th><th>Net next-5</th><th>Status</th></tr></thead><tbody>'+
    result.routes.map(r=>'<tr><td><b>'+escapeHtml(r.name)+'</b><small style="display:block">'+escapeHtml(r.detail||"")+'</small></td><td>'+r.transfers+'</td><td>'+r.hits+'</td><td>'+(r.cash===null?"—":"£"+fmt(r.cash,1)+"m")+'</td><td>'+signed(r.gw)+'</td><td>'+signed(r.next5)+'</td><td><span class="tag '+(r.eligible&&r.code!=="roll"?"start":"bench")+'">'+escapeHtml(r.status)+'</span></td></tr>').join('')+
    '</tbody></table></div>'+
    '<div class="research-rule"><b>OR1 HIT DISCIPLINE:</b> a -4 cannot be selected for upside. It exists only as emergency rescue when the squad is broken, the route restores a legal XI, every incoming passes its gates, and immediate EV after the hit is non-negative.</div>';
}

function runTransferGate(){
  const t=readTransfer(); localStorage.setItem(TRANSFER_KEY,JSON.stringify(t));
  const th=machine.transfer.thresholds;
  const chase=t.inRank>0&&t.inRank<=3&&t.prevPts>=10&&t.underlying<=3;
  const early=(t.eliteOwn-t.own)>=th.eliteOwnershipGapTrigger&&t.own<=30;
  const selloff=t.outRank>0&&t.outRank<=3&&t.prevPts<=2&&t.underlying>=3;
  const marketPass=early||(t.xPts-t.currentXPts>=0.3)||(t.next5-t.currentNext5>=2)||selloff;
  const gates=[
    t.start>=th.minStartProbability&&t.minutes>=th.minExpectedMinutes,
    t.repeatable,
    t.fixture>=th.fixtureHorizonPass,
    (t.xPts-t.currentXPts)>=th.immediateCompetitiveMargin||(t.next5-t.currentNext5)>=th.mediumTermEdge,
    t.structure,
    marketPass,
    t.falsifier.length>=8,
    t.or1
  ];
  const hardPass=gates.every((ok,i)=>ok||!machine.transfer.gates[i].hardFail);
  const score=gates.filter(Boolean).length;
  const warnings=[chase&&"CHASE RISK",t.oneFixture&&"ONE-FIXTURE FRAGILITY"].filter(Boolean);
  const decision=transferDecision(t,hardPass);
  const routeResult=buildTransferRoutes(t,hardPass,decision);
  const v=$("#transferVerdict");
  const verdictClass=decision.cls==="pass" ? (warnings.length?"warn":"pass") : decision.cls;
  const hurdleText=decision.hurdle===null ? "—" : (decision.hurdle>=0?"+":"")+fmt(decision.hurdle,1);
  const edgeText=(decision.edge>=0?"+":"")+fmt(decision.edge,1);
  v.className="gate-score "+verdictClass;
  v.innerHTML='<div class="score-big">'+score+'/8</div><b>'+decision.title+'</b><p class="muted">'+decision.text+
    '<br><strong>Current:</strong> '+decision.state.label+
    ' · <strong>Next-5 edge:</strong> '+edgeText+
    ' · <strong>Execution hurdle:</strong> '+hurdleText+'</p>';
  $("#transferGates").innerHTML=machine.transfer.gates.map((g,i)=>'<div class="gate"><span class="num">'+g.id+'</span><div><b>'+escapeHtml(g.name)+'</b><small>'+(g.hardFail?'Hard gate':'Soft signal gate')+'</small></div><strong class="'+(gates[i]?'pass-txt':'fail-txt')+'">'+(gates[i]?'PASS':'FAIL')+'</strong></div>').join('');
  const noTrade=decision.code==="no-trade";
  const tailSignal=transferTailSignal(t);
  const regimeSignal=regimeTransferSignal(t);
  const signals=[
    ...(regimeSignal?[{name:regimeSignal.name,active:true,cls:regimeSignal.cls,text:regimeSignal.text}]:[]),
    {name:"Owned-player state",active:true,cls:decision.state.cls,text:decision.state.label+" — "+decision.state.reason},
    {name:"No-trade zone",active:noTrade,cls:noTrade?'warn':'good',text:noTrade?'Candidate passes the acquisition test but has not earned the transaction cost. HOLD the owned player.':'No active no-trade-zone block.'},
    {name:"Tail upside",active:tailSignal.available,cls:tailSignal.cls,text:tailSignal.text},
    {name:"Crowd chase",active:chase,cls:chase?'warn':'good',text:chase?'Heavy buying follows a 10+ haul without strong underlying acceleration. Regression risk.':'No obvious haul-chasing flag.'},
    {name:"Elite-before-mass",active:early,cls:early?'good':'',text:early?'Elite ownership leads global by '+fmt(t.eliteOwn-t.own,1)+'pp. Research trigger confirmed.':'No large elite/global ownership gap.'},
    {name:"Sell-off watch",active:selloff,cls:selloff?'good':'',text:selloff?'Heavy selling after a blank while underlying evidence remains acceptable. Do not sell automatically.':'No contrarian sell-off signal.'},
    {name:"Fixture certainty",active:t.oneFixture,cls:t.oneFixture?'bad':'good',text:t.oneFixture?'Thesis leans too heavily on one matchup. Require stronger multi-GW evidence.':'Thesis is not declared dependent on one fixture.'}
  ];
  $("#marketSignals").innerHTML=signals.map(s=>'<div class="signal '+s.cls+'"><b>'+s.name+'</b><span>'+s.text+'</span></div>').join('');
  renderTransferRoutes(routeResult);
}

function restoreTransfer(){
  try{
    const t=JSON.parse(localStorage.getItem(TRANSFER_KEY)||"null"); if(!t) return;
    const map={
      trName:"name",trCurrent:"current",trOwn:"own",trEliteOwn:"eliteOwn",trStart:"start",trMinutes:"minutes",
      trCurrentStart:"currentStart",trCurrentMinutes:"currentMinutes",trXPts:"xPts",trCurrentXPts:"currentXPts",
      trP10:"candidateP10",trP15:"candidateP15",trP20:"candidateP20",
      trCurrentP10:"currentP10",trCurrentP15:"currentP15",trCurrentP20:"currentP20",
      trNext5:"next5",trCurrentNext5:"currentNext5",trFixture:"fixture",trUnderlying:"underlying",trPrevPts:"prevPts",
      trInRank:"inRank",trOutRank:"outRank",trFreeTransfers:"freeTransfers",trBank:"bank",trCandidatePrice:"candidatePrice",
      trCurrentSale:"currentSale",trFundOutName:"fundOutName",trFundInName:"fundInName",trFundOutSale:"fundOutSale",
      trFundInPrice:"fundInPrice",trFundOutGW:"fundOutGW",trFundInGW:"fundInGW",trFundOutNext5:"fundOutNext5",
      trFundInNext5:"fundInNext5",trExpectedStarters:"expectedStarters",trFalsifier:"falsifier"
    };
    Object.entries(map).forEach(([id,k])=>{ const el=$("#"+id); if(el) el.value=t[k]??""; });
    $("#trRepeatable").checked=!!t.repeatable;
    $("#trCurrentRepeatable").checked=t.currentRepeatable===undefined ? true : !!t.currentRepeatable;
    $("#trCurrentStructureProblem").checked=!!t.currentStructureProblem;
    $("#trStructure").checked=!!t.structure; $("#trOR1").checked=!!t.or1; $("#trOneFixture").checked=!!t.oneFixture;
    $("#trFundingQualified").checked=!!t.fundingQualified;
    $("#trLegalXI").checked=t.legalXI===undefined ? true : !!t.legalXI;
    $("#trRestoresLegalXI").checked=!!t.restoresLegalXI;
  }catch(e){}
}

function renderLearning(){
  const c=research.crowdReactionStudy, f=research.fixtureUncertaintyStudy, elite=research.eliteCohorts.seasonCore2026_27, own=research.ownProjectCalibration;
  const delta=c.mostBought.nextGWAveragePoints-c.mostBought.previousGWAveragePoints;
  const cards=[
    {k:"Most-bought regression",big:fmt(delta,2)+" pts",text:"Across "+c.gameweeks+" Gameweeks, the most-bought player fell from "+c.mostBought.previousGWAveragePoints+" previous-GW points to "+c.mostBought.nextGWAveragePoints+" after the buying wave. This is a chase warning, not an anti-buy rule."},
    {k:"Most-sold reality",big:c.mostSold.averagePoints+" pts",text:"The most-sold player still blanked for 0–2 in "+c.mostSold.blank0to2Pct+"% of weeks. Blindly opposing the crowd is mathematically weak."},
    {k:"Fixture uncertainty",big:f.favoriteFailToWinPct+"%",text:"Even in the rough heavy-favourite FDR sample, favourites failed to win this often and conceded in "+f.favoriteConcedePct+"% of matches. Easy is not certain."},
    {k:"Our forecast calibration",big:own.forecast.meanAbsoluteError+" MAE",text:"GW8–12 is only a five-week calibration sample. The machine keeps uncertainty bands instead of fitting weights to realised points."},
    {k:"Our transfer audit",big:"+"+own.transfers.recordedImmediateCounterfactualGain,text:own.transfers.regularTransfers+" regular transfers across GW9–12 produced this recorded immediate counterfactual gain. Strong signal, still too small to overfit."},
    {k:"Our GK leak",big:own.goalkeeper.realisedHigherScorerGap+" pts",text:"GW8–12 versus the higher-scoring keeper. This is why goalkeeper selection now has its own engine."},
    {k:"Season-core elite cohort",big:elite.length+" managers",text:elite.map(x=>x.team).join(" · ")+". We keep a stable learning cohort and compare it with the moving current leaderboard."}
  ];
  $("#learningCards").innerHTML=cards.map(x=>'<div class="learning-card"><span class="eyebrow">'+escapeHtml(x.k)+'</span><div class="big">'+escapeHtml(x.big)+'</div><p>'+escapeHtml(x.text)+'</p></div>').join('');
}

boot().catch(e=>{ document.body.insertAdjacentHTML("beforeend",'<pre>'+escapeHtml(e.stack||e.message)+'</pre>'); });