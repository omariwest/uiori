/* Task 2: paired prospective validation, no automatic promotion. */
export function compareModels(records,{models,horizon=1,minCoverage=.95,minTrainingWeeks=8,minTestWeeks=8,minPlayers=100}={}){
  const allowed=new Set(["official","fpl-forecast","openfpl-local","dastan-local","pitchside-local","fpl-mcp-local"]);
  if(!Array.isArray(models)||models.length!==2||new Set(models).size!==2||models.some(m=>!allowed.has(m))||!Number.isInteger(horizon)||horizon<1||horizon>5||!Number.isFinite(minCoverage)||minCoverage<=0||minCoverage>1||![minTrainingWeeks,minTestWeeks,minPlayers].every(x=>Number.isInteger(x)&&x>=1))throw Error("Invalid comparison policy");
  const finite=Number.isFinite,time=x=>typeof x==="string"?Date.parse(x):NaN,groups=new Map();
  for(const r of records){
    if(r.horizon!==horizon)continue;
    if(!Number.isInteger(r.season)||!Number.isInteger(r.targetGw)||!Number.isInteger(r.originGw)||r.originGw+horizon-1!==r.targetGw||r.originGw<1||r.targetGw>38||!Number.isInteger(r.id)||r.id<=0||!["GKP","DEF","MID","FWD"].includes(r.position)||!finite(r.actual)||!finite(r.minutes)||r.minutes<0)throw Error("Invalid outcome");
    const deadline=time(r.originDeadline),targetDeadline=time(r.targetDeadline),settled=time(r.settledAt);
    if(![deadline,targetDeadline,settled].every(finite)||deadline>targetDeadline||settled<=targetDeadline)throw Error("Invalid outcome chronology");
    const key=r.season+":"+r.originGw+":"+r.targetGw;
    if(!groups.has(key))groups.set(key,{key,deadline,targetDeadline,settled,ids:new Set(),all:0,rows:[]});
    const g=groups.get(key);
    if(g.ids.has(r.id)||g.deadline!==deadline||g.targetDeadline!==targetDeadline||g.settled!==settled)throw Error("Duplicate/inconsistent cohort");
    g.ids.add(r.id);g.all++;
    const p=models.map(m=>r.predictions?.[m]);
    for(const v of p)if(v&&(!finite(v.xp)||!finite(time(v.generatedAt))||!finite(time(v.archivedAt))||time(v.generatedAt)>time(v.archivedAt)||time(v.archivedAt)>=deadline||!v.version||!v.artifactHash||v.mode!=="prospective"))throw Error("Non-prospective/invalid forecast");
    if(p.every(Boolean))g.rows.push({id:r.id,position:r.position,actual:r.actual,minutes:r.minutes,x:p.map(v=>v.xp)});
  }
  const all=[...groups.values()].sort((a,b)=>a.deadline-b.deadline),ok=g=>g.rows.length>=minPlayers&&g.rows.length/g.all>=minCoverage;
  const valid=all.filter(ok),rejected=all.filter(g=>!ok(g)).map(g=>({key:g.key,matched:g.rows.length,official:g.all}));
  const weights=[0,.25,.5,.75,1];
  function score(g,w){
    const rows=g.rows.map(r=>({...r,p:r.x[0]*w+r.x[1]*(1-w)}));
    function error(rs){if(!rs.length)return null;return {n:rs.length,mae:rs.reduce((a,r)=>a+Math.abs(r.p-r.actual),0)/rs.length,rmse:Math.sqrt(rs.reduce((a,r)=>a+(r.p-r.actual)**2,0)/rs.length),bias:rs.reduce((a,r)=>a+r.p-r.actual,0)/rs.length};}
    const ranked=[...rows].sort((a,b)=>b.p-a.p||a.id-b.id),top=ranked.slice(0,20);
    return {all:error(rows),played60:error(rows.filter(r=>r.minutes>=60)),top20:error(top),top20ActualMean:top.reduce((a,r)=>a+r.actual,0)/top.length,captainActual:ranked[0].actual,captainRegret:Math.max(...rows.map(r=>r.actual))-ranked[0].actual,positions:Object.fromEntries(["GKP","DEF","MID","FWD"].map(p=>[p,error(rows.filter(r=>r.position===p))]))};
  }
  const avg=(a,k)=>a.length?a.reduce((s,x)=>s+k(x),0)/a.length:null;
  const out=[];
  for(const g of valid){
    const past=valid.filter(p=>p.settled<g.deadline&&p.deadline<g.deadline);
    if(past.length<minTrainingWeeks)continue;
    const w=weights.map(w=>({w,loss:avg(past,p=>score(p,w).all.rmse)})).sort((a,b)=>a.loss-b.loss||Math.abs(a.w-.5)-Math.abs(b.w-.5))[0].w;
    out.push({key:g.key,trainingWeeks:past.length,weightFirst:w,coverage:g.rows.length/g.all,first:score(g,1),second:score(g,0),equal:score(g,.5),walkForward:score(g,w)});
  }
  const summary={};
  for(const k of ["first","second","equal","walkForward"]){const s=out.map(x=>x[k]);summary[k]={rmse:avg(s,x=>x.all.rmse),mae:avg(s,x=>x.all.mae),bias:avg(s,x=>x.all.bias),top20ActualMean:avg(s,x=>x.top20ActualMean),captainActual:avg(s,x=>x.captainActual),captainRegret:avg(s,x=>x.captainRegret),played60RMSE:avg(s.filter(x=>x.played60),x=>x.played60.rmse)};}
  return {models,horizon,validWeeks:valid.length,rejectedWeeks:rejected,evaluatedWeeks:out.length,summary,weeks:out,status:out.length>=minTestWeeks?"EVIDENCE_READY_FOR_INDEPENDENT_REVIEW":"INSUFFICIENT_PROSPECTIVE_EVIDENCE",autoPromote:false,decisionAuthorized:false};
}

export function benchTests(compare){
  const models=["fpl-forecast","official"],rows=[];
  for(let gw=1;gw<=18;gw++){
    const day=new Date(Date.UTC(2025,7,1+gw*7)),deadline=day.toISOString(),generatedAt=new Date(+day-3600000).toISOString(),settledAt=new Date(+day+3*86400000).toISOString();
    for(let id=1;id<=120;id++){
      const actual=id%8,p={generatedAt,archivedAt:generatedAt,version:"test",artifactHash:"fixture",mode:"prospective"};
      rows.push({season:2025,originGw:gw,targetGw:gw,horizon:1,id,position:["GKP","DEF","MID","FWD"][id%4],actual,minutes:id%3?90:0,originDeadline:deadline,targetDeadline:deadline,settledAt,predictions:{"fpl-forecast":{...p,xp:actual+.1},official:{...p,xp:actual+2}}});
    }
  }
  const results=[],test=(name,f)=>{try{if(!f())throw Error("false");results.push({name,pass:true})}catch(e){results.push({name,pass:false,error:String(e)})}},throws=f=>{try{f();return false}catch{return true}},clone=x=>JSON.parse(JSON.stringify(x));
  const run=(r=rows,o={})=>compare(r,{models,...o});
  test("walk-forward chooses stronger synthetic model",()=>{const r=run();return r.evaluatedWeeks===10&&r.weeks.every(w=>w.weightFirst===1)&&r.summary.walkForward.rmse<r.summary.equal.rmse&&!r.autoPromote});
  test("insufficient evidence cannot promote",()=>run(rows.slice(0,240)).status==="INSUFFICIENT_PROSPECTIVE_EVIDENCE");
  test("missing prediction excluded not zero",()=>run(rows.map(x=>x.id===1?{...x,predictions:{official:x.predictions.official}}:x)).weeks[0].coverage===119/120);
  test("poor coverage rejects",()=>run(rows.map(x=>x.id<=20?{...x,predictions:{official:x.predictions.official}}:x)).rejectedWeeks.length===18);
  test("post-deadline archive rejected",()=>{const r=clone(rows);r[0].predictions.official.archivedAt=r[0].originDeadline;return throws(()=>run(r))});
  test("reconstructed forecasts rejected",()=>{const r=clone(rows);r[0].predictions.official.mode="retrospective";return throws(()=>run(r))});
  test("duplicate player rejected",()=>throws(()=>run([...rows,rows[0]])));
  test("freemium provider rejected",()=>throws(()=>compare(rows,{models:["fpl-cat","official"]})));
  test("unsettled outcomes not used in fit",()=>run(rows.map(x=>({...x,settledAt:"2026-12-01T00:00:00Z"}))).evaluatedWeeks===0);
  return results;
}
