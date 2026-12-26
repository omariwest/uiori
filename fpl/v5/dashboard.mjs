import {archiveSpec,checkShadow,evidenceSummary,verifyArchiveSolverCatalog} from "./shadow.mjs";
const $=id=>document.getElementById(id),pos=["GKP","DEF","MID","FWD"],quota=[2,5,5,3];
const state={market:null,worker:null,abort:null,seq:0,busy:false,output:null,accountKind:"NONE"};
const num=n=>Number.isFinite(n)?n.toFixed(2):"—",money=n=>Number.isFinite(n)?"£"+(n/10).toFixed(1)+"m":"—";
function el(tag,txt,cls){const e=document.createElement(tag);if(txt!==undefined)e.textContent=String(txt);if(cls)e.className=cls;return e;}
function table(headers,rows){const wrap=el("div",undefined,"scroll"),t=el("table"),head=el("thead"),h=el("tr"),body=el("tbody");for(const x of headers)h.append(el("th",x));head.append(h);for(const a of rows){const tr=el("tr");for(const x of a)tr.append(el("td",x));body.append(tr);}t.append(head,body);wrap.append(t);return wrap;}
function status(id,message,ok=false){const e=$(id);e.textContent=message;e.className=ok?"good":"bad";}
function clearOutput(){state.output=null;$("output").replaceChildren();$("export").disabled=true;$("runStatus").textContent="No research result.";}
function stop(){state.seq++;state.abort?.abort();state.abort=null;state.worker?.terminate();state.worker=null;state.busy=false;}
function syncButtons(){
 $("cancel").disabled=!state.busy&&!state.output;
 for(const id of ["archive","current","bundle"])$(id).disabled=state.busy;
 let good=false;
 try{checkShadow(state.market,readAccount(),new Date().toISOString(),$("allowQuarantine").checked);good=true;}catch{}
 $("transfer").disabled=$("qualified").disabled=$("strategy").disabled=$("lineup").disabled=$("integrated").disabled=state.busy||!good;
 $("pairEvidence").disabled=$("generalSolverBundle").disabled=state.busy||!good;
 $("export").disabled=!state.output||state.busy;
 $("availabilitySensitivity").disabled=state.busy||!good;
 $("solverCatalog").disabled=state.busy||state.accountKind!=="ARCHIVE_EXAMPLE"||!good;if(state.accountKind!=="ARCHIVE_EXAMPLE")$("solverCatalog").checked=false;
}
function clearMarket(){stop();clearOutput();state.market=null;$("pairEvidence").value="";$("generalSolverBundle").value="";$("allowQuarantine").checked=false;state.accountKind="NONE";$("solverCatalog").checked=false;$("marketView").hidden=true;$("marketMetrics").replaceChildren();$("sourceDetails").hidden=true;$("ownedRows").replaceChildren();$("accountMode").textContent="No research account. Load a market first.";$("bank").value="";$("ft").value="";$("made").value="0";$("priorFH").checked=false;for(const e of document.querySelectorAll("#chips input,#nextChips input"))e.checked=false;$("accountStatus").textContent="Account not initialized.";}
function begin(message){clearMarket();state.busy=true;state.abort=new AbortController();status("dataStatus",message,true);syncButtons();return {id:state.seq,signal:state.abort.signal};}
async function readURL(url,signal){const timeout=AbortSignal.timeout(25000),combined=signal?AbortSignal.any([signal,timeout]):timeout;const r=await fetch(url,{signal:combined,cache:"no-store",credentials:"omit",referrerPolicy:"no-referrer"});if(!r.ok)throw Error("HTTP "+r.status+" from "+new URL(url,location.href).hostname);return r.text();}
async function gitBlobHash(text){const b=new TextEncoder().encode(text),prefix=new TextEncoder().encode("blob "+b.length+"\0"),buf=new Uint8Array(prefix.length+b.length);buf.set(prefix);buf.set(b,prefix.length);const hash=await crypto.subtle.digest("SHA-1",buf);return [...new Uint8Array(hash)].map(x=>x.toString(16).padStart(2,"0")).join("");}
function workerRequest(m,id,callback){
 const w=new Worker(new URL("./shadow-worker.mjs",import.meta.url),{type:"module"});state.worker=w;
 w.onmessage=e=>{if(id!==state.seq||state.worker!==w||e.data.id!==id)return;w.terminate();state.worker=null;state.busy=false;state.abort=null;try{if(!e.data.ok)throw Error(e.data.error);callback(e.data);}catch(err){status(m.type==="ingest"?"dataStatus":"runStatus",err.message);}syncButtons();};
 w.onerror=e=>{if(id!==state.seq||state.worker!==w)return;stop();status(m.type==="ingest"?"dataStatus":"runStatus",e.message||"Worker failed");syncButtons();};
 w.postMessage({...m,id});
}
function ingest(bundle,id,example=false){
 if(id!==state.seq)return;
 workerRequest({type:"ingest",bundle,example},id,m=>{state.market=m.market;showMarket();setupAccount(m.example);if(m.market.marketReady)status("dataStatus",m.market.mode==="ARCHIVE"?"Archived research market validated — never current account evidence.":"Current-at-retrieval market validated for research only.",true);else status("dataStatus","Blocked: "+m.market.blockers.join(", "));});
}
async function archive(){
 const {id,signal}=begin("Loading pinned archived data…");
 const root="https://raw.githubusercontent.com/TopMarx/fpl/"+archiveSpec.officialCommit+"/data/2026/",fr="https://raw.githubusercontent.com/zaki2993/fpl-forecast/"+archiveSpec.forecastCommit+"/docs/";
 const urls={bootstrap:root+"fpl-bootstrap_2026.json",fixtures:root+"fpl-fixtures_2026.json",manifest:root+"fetch-manifest.json",csv:fr+"predictions.csv",meta:fr+"team.json"};
 try{
  const raw=Object.fromEntries(await Promise.all(Object.entries(urls).map(async([k,url])=>[k,await readURL(url,signal)])));
  for(const [k,t] of Object.entries(raw))if(await gitBlobHash(t)!==archiveSpec.hashes[k])throw Error("Pinned source hash mismatch: "+k);
  const manifest=JSON.parse(raw.manifest);if(!manifest.completed||manifest.season!==2026)throw Error("Invalid archive manifest");
  ingest({mode:"ARCHIVE",asOf:archiveSpec.asOf,officialCapturedAt:manifest.last_run,bootstrap:JSON.parse(raw.bootstrap),fixtures:JSON.parse(raw.fixtures),csv:raw.csv,meta:JSON.parse(raw.meta),sourceRefs:{urls,hashes:archiveSpec.hashes}},id,true);
 }catch(e){if(id===state.seq){stop();status("dataStatus","Archive load failed: "+e.message+". No data substituted.");syncButtons();}}
}
async function current(){
 const {id,signal}=begin("Attempting local current-data bridge…");
 try{
  const response=await fetch(new URL("./current-data",import.meta.url),{signal:AbortSignal.any([signal,AbortSignal.timeout(25000)]),cache:"no-store",credentials:"omit"});
  if(response.status!==404){
   const payload=await response.json();if(!response.ok)throw Error(payload.error??("Bridge HTTP "+response.status));
   if(payload.decisionAuthorized!==false||payload.bundle?.mode!=="CURRENT"||payload.bundle?.sourceRefs?.kind!=="LOCAL_FIXED_PUBLIC_ENDPOINT_BRIDGE")throw Error("Invalid bridge response");
   if(id!==state.seq)return;
   ingest(payload.bundle,id);return;
  }
  // Only an absent bridge (static hosting) permits the explicit current-feed path.
  // A bridge network/validation error never silently falls back to archive or other sources.
  status("dataStatus","Local bridge not installed; attempting direct public feeds…",true);
  const urls={bootstrap:"https://fantasy.premierleague.com/api/bootstrap-static/",fixtures:"https://fantasy.premierleague.com/api/fixtures/",csv:"https://raw.githubusercontent.com/zaki2993/fpl-forecast/master/docs/predictions.csv",meta:"https://raw.githubusercontent.com/zaki2993/fpl-forecast/master/docs/team.json"};
  const raw=Object.fromEntries(await Promise.all(Object.entries(urls).map(async([k,url])=>[k,await readURL(url,signal)])));
  const asOf=new Date().toISOString(),hashes=Object.fromEntries(await Promise.all(Object.entries(raw).map(async([k,t])=>[k,await gitBlobHash(t)])));
  ingest({mode:"CURRENT",asOf,officialCapturedAt:asOf,bootstrap:JSON.parse(raw.bootstrap),fixtures:JSON.parse(raw.fixtures),csv:raw.csv,meta:JSON.parse(raw.meta),sourceRefs:{urls,hashes,officialTimestampKind:"Browser retrieval, not provider generation"}},id);
 }catch(e){if(id===state.seq){stop();status("dataStatus","Current feeds unavailable: "+e.message+". No archive fallback. Use the local bridge on a network-enabled machine.");syncButtons();}}
}
async function importBundle(file){
 if(!file)return;
 const {id}=begin("Reading raw research bundle…");
 try{if(file.size>20*1024*1024)throw Error("Bundle exceeds 20 MB");const b=JSON.parse(await file.text());if(id!==state.seq)return;
  // Imported timestamps are user-declared; never label imported content CURRENT.
  if(b.mode!=="ARCHIVE")throw Error("Imported bundles must use ARCHIVE mode; direct current feeds are a separate action");
  ingest({...b,sourceRefs:{kind:"USER_IMPORTED_UNAUTHENTICATED_BUNDLE",file:file.name}},id);
 }catch(e){if(id===state.seq){stop();status("dataStatus","Import failed: "+e.message);syncButtons();}}
}
function metric(label,value){const d=el("div",undefined,"metric");d.append(el("small",label),el("strong",value));return d;}
function showMarket(){
 const m=state.market;$("marketMetrics").replaceChildren(metric("Data mode",m.mode),metric("Target","GW"+m.gameweek),metric("Matched",m.coverage.valid+"/"+m.coverage.official),metric("Horizon",m.horizons.length+" GWs"));
 $("sourceDetails").hidden=false;$("sourceDetails").textContent=JSON.stringify({asOf:m.retrievedAt,officialCapturedAt:m.officialCapturedAt,forecastSnapshotAt:m.forecastSnapshotAt,deadline:m.deadline,model:m.forecastVersion,run:m.forecastRunId,issues:m.coverage.issues,blockers:m.blockers,sourceRefs:m.sourceRefs},null,2);
 $("marketView").hidden=false;showRows();
}
function showRows(){
 const m=state.market;if(!m)return;const q=$("query").value.trim().toLowerCase(),p=$("position").value,s=$("sort").value;
 const score=x=>x.projection?(s==="one"?x.projection.xp[0].xp:x.projection.xp.reduce((a,v)=>a+v.xp,0)):-Infinity;
 const rows=m.players.filter(x=>(!p||x.position===p)&&(!q||(x.name+" "+x.team+" "+x.id).toLowerCase().includes(q))).sort((a,b)=>(s==="price"?a.buyPriceTenths-b.buyPriceTenths:score(b)-score(a))||a.id-b.id);
 $("rowCount").textContent=rows.length+" of "+m.players.length+" players · includes non-buyable and missing projections";
 const fragment=document.createDocumentFragment();for(const r of rows){const tr=el("tr"),v=r.projection;for(const x of [r.name+" #"+r.id,r.team,r.position,money(r.buyPriceTenths),v?num(v.xp[0].xp):"—",v?num(v.xp.reduce((a,b)=>a+b.xp,0)):"—",v?(100*v.startProbability).toFixed(0)+"%":"—",r.status+" · "+(v?v.buyable?"source-buyable":"not buyable":r.issues.join(", "))])tr.append(el("td",x));fragment.append(tr);}$("marketRows").replaceChildren(fragment);
}
function setupAccount(example){
 const m=state.market,map=new Map(m.players.map(p=>[p.id,p]));state.accountKind=example?"ARCHIVE_EXAMPLE":"USER_ENTERED_RESEARCH";
 $("accountMode").textContent=example?"Public £100m example with hypothetical sale prices equal to buy prices. Not your account. Any edits make it a custom archive scenario.":"Enter all 15 players and their actual selling prices. No price is inferred.";
 const fragment=document.createDocumentFragment();
 for(let i=0;i<4;i++){
  const pool=m.players.filter(p=>p.position===pos[i]).sort((a,b)=>a.name.localeCompare(b.name)||a.id-b.id),selected=example?.owned.filter(p=>map.get(p.id).position===pos[i])??[];
  for(let j=0;j<quota[i];j++){const tr=el("tr"),td=el("td"),saleTD=el("td"),select=el("select"),sale=el("input");select.className="owned-id";select.setAttribute("aria-label",pos[i]+" "+(j+1)+" player");select.append(new Option("Choose player",""));for(const p of pool)select.append(new Option(p.name+" · "+p.team+" · "+money(p.buyPriceTenths)+" (#"+p.id+")",String(p.id)));sale.className="sale";sale.type="number";sale.step="0.1";sale.min="0.1";sale.setAttribute("aria-label",pos[i]+" "+(j+1)+" verified selling price");if(selected[j]){select.value=String(selected[j].id);sale.value=(selected[j].sellPriceTenths/10).toFixed(1);}select.addEventListener("change",()=>{sale.value="";});td.append(select);saleTD.append(sale);tr.append(el("td",pos[i]),td,saleTD);fragment.append(tr);}
 }
 $("ownedRows").replaceChildren(fragment);$("bank").value=example?(example.bankTenths/10).toFixed(1):"";$("ft").value=example?String(example.freeTransfers):"";$("made").value="0";$("priorFH").checked=false;
 for(const e of document.querySelectorAll("#chips input"))e.checked=Boolean(example?.unusedChips.includes(e.value));
 for(const e of document.querySelectorAll("#nextChips input")){e.checked=false;e.disabled=m.gameweek>=20;}
 accountChanged(false);
}
function tenths(v){if(!/^\d+(\.\d)?$/.test(v.trim()))throw Error("Enter prices in £m with at most one decimal place");const n=Math.round(Number(v)*10);if(!Number.isSafeInteger(n))throw Error("Invalid monetary amount");return n;}
function readAccount(){
 if(!state.market)throw Error("No market");
 const ids=[...document.querySelectorAll(".owned-id")],sales=[...document.querySelectorAll(".sale")];if(ids.length!==15||ids.some(x=>!x.value))throw Error("Choose all 15 players");
 if(!$("ft").value)throw Error("Choose banked FT");
 return {owned:ids.map((x,i)=>({id:Number(x.value),sellPriceTenths:tenths(sales[i].value)})),bankTenths:tenths($("bank").value),freeTransfers:Number($("ft").value),alreadyMadeTransfers:Number($("made").value),previousFreeHit:$("priorFH").checked,unusedChips:[...document.querySelectorAll("#chips input:checked")].map(e=>e.value),secondHalfPlayable:[...document.querySelectorAll("#nextChips input:checked")].map(e=>e.value)};
}
function accountChanged(edited=true){if(!state.market)return;if(edited){stop();clearOutput();state.accountKind="USER_ENTERED_RESEARCH";$("accountMode").textContent=state.market.mode==="ARCHIVE"?"Custom archived scenario. Not live account evidence.":"Custom current-data research account. No execution authority.";}
 try{checkShadow(state.market,readAccount(),new Date().toISOString(),$("allowQuarantine").checked);status("accountStatus","Legal research account. Execution remains blocked.",true);}catch(e){status("accountStatus",e.message);}syncButtons();
}
async function run(kind){
 let account;try{account=readAccount();checkShadow(state.market,account,new Date().toISOString(),$("allowQuarantine").checked);}catch(e){status("runStatus",e.message);return;}
 stop();clearOutput();state.busy=true;const id=state.seq,request=kind==="integrated"?{kind,maxTransfers:Number($("maxFT").value),credit:Number($("credit").value)}:(kind==="transfer"||kind==="qualified")?{kind,maxTransfers:Number($("maxFT").value)}:kind==="lineup"?{kind,chip:$("lineupChip").value}:{kind,credit:Number($("credit").value)};
 request.allowQuarantine=$("allowQuarantine").checked;
 if(kind==="strategy"||kind==="integrated")request.availabilitySensitivity=$("availabilitySensitivity").checked;
 status("runStatus","Calculating in isolated worker…",true);syncButtons();
 try{
  const readLocal=async id=>{const f=$(id).files[0];if(!f)return null;if(f.size>12*1024*1024)throw Error("Local JSON exceeds 12 MB");return JSON.parse(await f.text());};
  if(kind==="qualified"||kind==="integrated"){const evidence=await readLocal("pairEvidence");request.pairEvidence=Array.isArray(evidence)?evidence:evidence?.pairs??[];request.timing=Array.isArray(evidence)?{}:evidence?.timing??{};}
  if(kind==="strategy"||kind==="integrated"){const bundle=await readLocal("generalSolverBundle");if(bundle)request.solverBundle=bundle;}
  if(id!==state.seq)return;
  if((kind==="strategy"||kind==="integrated")&&$("solverCatalog").checked){
   if(state.accountKind!=="ARCHIVE_EXAMPLE")throw Error("Solver catalog only available for the original archive example");
   state.abort=new AbortController();
   const catalog=JSON.parse(await readURL(new URL("../docs/research/v5-task6-archive-solver-catalog.json",import.meta.url),state.abort.signal));
   if(id!==state.seq)return;
   request.extraSquads=verifyArchiveSolverCatalog(state.market,account,catalog);
  }
  if(id!==state.seq)return;
  workerRequest({type:"run",market:state.market,account,request},id,m=>{checkShadow(state.market,account,new Date().toISOString(),$("allowQuarantine").checked);showResult(m.output);state.output={market:state.market,account,accountKind:state.accountKind,request,...m.output,decisionAuthorized:false};});
 }catch(e){if(id===state.seq){stop();clearOutput();status("runStatus",e.message);syncButtons();}}
}
function showResult(o){
 const m=state.market,map=new Map(m.players.map(p=>[p.id,p])),names=a=>a.map(id=>map.get(id)?.name+" ("+id+")").join(", ")||"—";
 const target=$("output");target.replaceChildren();if(o.scope?.quarantined.length)target.append(el("p","Restricted research: "+o.scope.eligibleProjectionCount+"/"+o.scope.officialCount+" players; excluded "+o.scope.quarantined.map(p=>p.name+" (#"+p.id+")").join(", ")+". Not a complete-market optimum.","bad"));target.append(el("p","Execution blocked: "+o.executionBlockers.join(" · "),"bad"));
 if(o.kind==="integrated"){
  status("runStatus",o.status+" · acquisition evidence "+o.acquisitionEvidenceStatus+" · NO EXECUTION",o.calculationComplete);
  target.append(el("p",o.release.releaseId+" — "+o.release.note,"bad"),table(["Stage","Calculation status","Details"],Object.entries(o.stages).map(([k,v])=>[k,v.status,v.error??"See section below"])));
  for(const [k,v] of Object.entries(o.stages)){
   if(!v.output)continue;const section=el("details",undefined,"result");section.append(el("summary",k+" · "+v.status));
   const x=v.output;
   if(k==="rawTransfers"||k==="qualifiedTransfers"){
    section.append(el("p",k==="qualifiedTransfers"?x.result.status+" · "+x.result.resolvedPairs+"/"+x.result.possiblePairs+" resolved pairs":"Raw roll baseline "+num(x.result.baseline.score)+" xPts"));
    for(const [n,rows] of Object.entries(x.result.rankings))if(rows.length)section.append(el("h3",n+" FT"),table(["Out","In","Horizon xP","Gain","Bank","Gate status"],rows.map(r=>[names(r.out),names(r.in),num(r.score),num(r.delta),money(r.bankAfterTenths),r.gateAudit?.status??"BASELINE"])));
   }else if(k==="lineup"){
    section.append(el("p",x.assumption),table(["Conditional appearance assumption","xP","Captain","Vice","XI","Bench"],x.results.map(({conditionalAppearanceIfNotStarting:q,result:r})=>[q,num(r.expectedPoints),names([r.captain]),names([r.vice]),names(r.xi),names(r.bench)])));
   }else{
    section.append(table(["Scenario","Status","xP","FT left","First action"],Object.entries(x.results).map(([name,r])=>[name,r.status,num(r.results[0]?.projectedPoints),r.results[0]?.terminalFT??"—",r.results[0]?.path[0]?.action??"—"])),el("p",x.assumption?.note??"Raw expected points; catalog-limited strategy.","muted"));
    for(const [name,r] of Object.entries(x.results))if(r.results.length)section.append(el("h3",name),table(["GW","Action","Out","In","xP","Captain","Vice"],r.results[0].path.map(w=>[w.gw,w.action,names(w.out),names(w.in),num(w.xp),names([w.captain]),names([w.vice])])));
   }
   target.append(section);
  }
 }else if(o.kind==="qualified"){
  const r=o.result;status("runStatus",r.status+" · "+r.suppliedPairs+"/"+r.possiblePairs+" pair records supplied · "+r.resolvedPairs+" fully reviewed",r.completeWithinEvidence);
  target.append(el("p","Missing evidence is unresolved, not proof that rolling is optimal. Raw five-GW objective; no execution authority.","muted"),el("p",r.qualifiedPairs+" pair candidates passed · "+r.stats.qualified+" legal qualified routes · "+r.unreviewedPairs+" pairs without records"));
  for(const [k,rows] of Object.entries(r.rankings))if(rows.length)target.append(el("h3",k+" FT"),table(["Out","In","Raw gain","Gain after stress","Bank","Timing review"],rows.map(v=>[names(v.out),names(v.in),num(v.delta),num(v.netSquadDelta),money(v.bankAfterTenths),v.timingReview?.status??"ROLL / BASELINE"])));
  if(r.rejectedPairs.length)target.append(el("h3","Rejected supplied pairs"),table(["Out","In","Reason"],r.rejectedPairs.map(v=>[names([v.out]),names([v.in]),v.reason])));
 }else if(o.kind==="transfer"){
  const r=o.result;status("runStatus",r.searchComplete?"Exact 0–"+r.requestedTransfers+" FT search complete within the defined objective.":"Node limit reached; partial ranking only, not an optimum.",r.searchComplete);
  target.append(el("p",r.nodes.toLocaleString()+" examined · "+r.eligibleIncoming+" eligible incoming players · roll "+num(r.baseline.score)+" xPts"));
  for(const [k,rows] of Object.entries(r.rankings)){if(!rows.length)continue;target.append(el("h3",k+" transfer(s)"),table(["Out","In","Horizon xP","Gain","Bank","Gate audit","Timing"],rows.map(v=>[names(v.out),names(v.in),num(v.score),num(v.delta),money(v.bankAfterTenths),v.gateAudit?.status??"ROLL / NO ACQUISITION",v.timingReview?.status??"—"])));
   for(const v of rows){const d=el("details",undefined,"result");d.append(el("summary",k+" FT · "+num(v.score)+" xPts · "+names(v.in)),table(["GW","Formation","xP","Captain","Vice","XI","Bench"],v.weeks.map(w=>[w.gw,w.formation,num(w.xp),names([w.captain]),names([w.vice]),names(w.xi),names(w.bench)])));if(v.gateAudit){d.append(el("p","Route audit: "+v.gateAudit.status,"bad"));if(v.timingReview)d.append(el("p","CC3: "+v.timingReview.status+" — "+v.timingReview.reason,"muted"));d.append(table(["Incoming","Outgoing","Freshness","Owned state","Missing / failed gates"],v.gateAudit.pairs.map(p=>[names([p.in]),names([p.out]),p.freshness?"Current":"Missing or conflict",p.state,Object.entries(p.gates).filter(([k,ok])=>!ok&&k!=="marketSignal").map(([k])=>k).join(", ")])));}target.append(d);}
  }
 }else if(o.kind==="lineup"){
  status("runStatus","All legal XIs and bench orders evaluated under explicit independent appearance scenarios. Research only.",true);
  target.append(el("p",o.assumption,"muted"),table(["P(appear | not start) assumption","Modeled xP","Auto-sub EV","Captain bonus EV","Captain","Vice","Formation","Bench order"],o.results.map(({conditionalAppearanceIfNotStarting:q,result:v})=>[(q*100)+"%",num(v.expectedPoints),num(v.keeperSubEV+v.outfieldSubEV),num(v.captainBonusEV),names([v.captain]),names([v.vice]),v.formation,names(v.bench)])));
  for(const {conditionalAppearanceIfNotStarting:q,result:v} of o.results){const d=el("details",undefined,"result");d.append(el("summary","Scenario "+(q*100)+"% · "+num(v.expectedPoints)),el("p","Starting XI: "+names(v.xi)),el("p","Bench: "+names(v.bench)),el("p",v.xiCount+" legal XIs, "+v.orderCount+" lineup/bench combinations; probabilities not calibrated.","muted"));target.append(d);}
 }else{
  const completed=Object.entries(o.results).filter(([,r])=>r.catalogComplete&&r.results.length),all=Object.entries(o.results);
  status("runStatus","Catalog-limited comparison; "+completed.length+"/"+all.length+" scenarios returned feasible completed paths. Not a global optimum.",completed.length===all.length);
  target.append(el("p",o.catalog.examined.toLocaleString()+" squad proposals · "+o.catalog.squads.length+" retained squads"+($("solverCatalog").checked?" · includes 5 independently verified static MILP squads":"")));
  const rows=completed.map(([name,r])=>({name,v:r.results[0]})).sort((a,b)=>b.v.objective-a.v.objective);
  target.append(table(o.assumption?["Scenario","Raw xP","Sensitivity xP","FT after horizon","FT credit","Objective"]:["Scenario","Modeled xP","FT after horizon","FT credit","Objective"],rows.map(({name,v})=>[name,...(o.assumption?[num(o.rawResults[name]?.results[0]?.projectedPoints)]:[]),num(v.projectedPoints),v.terminalFT,num(v.terminalCredit),num(v.objective)])));
  if(o.assumption){target.append(el("p",o.assumption.note+" Uncalibrated. No route or chip qualification from this comparison.","bad"));for(const [k,r] of Object.entries(o.rankings)){if(r.length)target.append(el("h3",k+" FT candidate reranking"),table(["Out","In","Raw gain","Sensitivity gain","Bank"],r.map(v=>[names(v.out),names(v.in),num(v.rawDelta),num(v.delta),money(v.bankAfterTenths)])));}}
  if(o.solverVerification)target.append(el("p",o.solverVerification.entries.length+" locally supplied solver candidates independently checked for feasibility and objective; no global strategy claim.","muted"));
  if(o.chipReviews)target.append(el("h3","CC4 · First-action chip review"),table(["Scenario","Chip","Slack","Honest gain","Review"],Object.entries(o.chipReviews).map(([name,v])=>[name,v.chip,v.slack,num(v.gain),v.status])));
  for(const [name,r] of all)if(!r.results.length)target.append(el("p",name+": "+r.status,"bad"));
  for(const {name,v} of rows){const d=el("details",undefined,"result");d.append(el("summary",name+" · "+num(v.objective)),table(["GW","Action","Moves","Out","In","xP","FT after","Bank","Captain","Vice","Scoring"],v.path.map(w=>[w.gw,w.action,w.transfers,names(w.out),names(w.in),num(w.xp),w.ftAfter,money(w.bankAfterTenths),names([w.captain]),names([w.vice]),w.scoringMode??"RAW_XP"])));target.append(d);}
  target.append(el("p","Terminal FT credit is a sensitivity assumption, not FPL points. Price scenario is static. Calibrated future appearance EV and complete transfer gates remain open.","muted"));
 }
}
async function showEvidence(){
 try{const files=["v5-task5-gw15-results.json","v5-task5-gw16-results.json","v5-task5-gw17-holdout-decisions.json"],a=await Promise.all(files.map(async name=>JSON.parse(await readURL(new URL("../docs/research/"+name,import.meta.url),undefined))));
  const s=evidenceSummary(...a);status("evidenceStatus",s.weeks+" retrospective weeks · GW"+s.holdoutGW+" "+s.holdoutStatus+" · "+s.accounts+" research accounts",true);
  $("evidence").replaceChildren(table(["Policy","Squad A","Squad B","Mean points","Mean FT left"],s.rows.map(r=>[r.policy,...r.totals,r.mean,r.meanFT])));
 }catch(e){status("evidenceStatus","Frozen records unavailable: "+e.message);}
}
$("archive").addEventListener("click",archive);$("current").addEventListener("click",current);$("bundle").addEventListener("change",e=>{const f=e.target.files[0];e.target.value="";importBundle(f);});
$("cancel").addEventListener("click",()=>{const loading=state.busy&&!state.market;stop();clearOutput();if(loading)status("dataStatus","Cancelled. No market loaded.");else status("runStatus","Cancelled / results cleared.");syncButtons();});
for(const id of ["query","position","sort"])$(id).addEventListener("input",showRows);
$("accountForm").addEventListener("submit",e=>e.preventDefault());$("accountForm").addEventListener("input",()=>accountChanged());
$("accountForm").addEventListener("change",()=>accountChanged());
$("allowQuarantine").addEventListener("change",()=>accountChanged());
for(const id of ["maxFT","credit","solverCatalog","lineupChip","availabilitySensitivity","pairEvidence","generalSolverBundle"])$(id).addEventListener("change",()=>{if(state.busy&&!state.market)return;stop();clearOutput();syncButtons();});
$("integrated").addEventListener("click",()=>run("integrated"));$("transfer").addEventListener("click",()=>run("transfer"));$("qualified").addEventListener("click",()=>run("qualified"));$("strategy").addEventListener("click",()=>run("strategy"));$("lineup").addEventListener("click",()=>run("lineup"));
$("export").addEventListener("click",()=>{if(!state.output)return;const u=URL.createObjectURL(new Blob([JSON.stringify(state.output,null,2)],{type:"application/json"})),a=el("a");a.href=u;a.download="or1-v5-RESEARCH-gw"+state.market.gameweek+".json";a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);});
setInterval(()=>{if(state.market?.mode==="CURRENT"&&!state.busy){try{checkShadow(state.market,readAccount(),new Date().toISOString(),$("allowQuarantine").checked);}catch(e){if(state.output){clearOutput();status("runStatus","Result invalidated: "+e.message);}syncButtons();}}},15000);

async function showTeamProcess(){
 try{
 const a=JSON.parse(await readURL(new URL("../docs/research/v5-gw17-team-process.json",import.meta.url),undefined));
 if(a.model!=="TEAM_PROCESS_DIAGNOSTICS_V1"||a.gameweek!==17||a.decisionAuthorized!==false||a.forecastAdjustment!==0||a.teams.length!==20)throw Error("Unexpected archived team evidence");
 status("teamProcessStatus","Archived through GW16 · "+a.matchedFixtures+" matched fixtures · "+(100*a.shotCoverage).toFixed(0)+"% shot coverage · "+(100*a.xgCoverage).toFixed(1)+"% xG coverage (not ranked)",true);
 $("teamProcess").replaceChildren(table(["Team","Table","Shots / match","SOT / match","SOT rank","Goals","Goal gap proxy","SOT against / match","Research flag"],[...a.teams].sort((a,b)=>a.sotRank-b.sotRank).map(t=>[t.name,t.tableRank,num(t.season.shotsPerMatch),num(t.season.sotPerMatch),t.sotRank,t.season.goals,num(t.season.leagueRateGoalGap),num(t.season.sotAgainstPerMatch),t.attackSignal==="HIGH_SHOT_VOLUME_LOW_REALIZED_GOALS"?"High volume / low goals":"—"])),el("p","Goal gap compares goals with league-average goals per shot on target, not xG. It is a research trigger, not a guaranteed correction. Source: open-matchday and official FPL archived results.","muted"));
 }catch(e){status("teamProcessStatus","Archived football evidence unavailable: "+e.message);}
}

syncButtons();showEvidence();showTeamProcess();
