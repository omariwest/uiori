// Family-aware, strictly temporal research calibration. No active weights.
export function evaluateEnsemble(origins,{horizon=1,representative="chance-full",diagnostics=["history","process","chance-blend"],versions,minCoverage=.95,minPlayers=100}={}){
 const fail=s=>{throw Error(s)},finite=Number.isFinite,int=Number.isInteger,time=s=>typeof s==="string"?Date.parse(s):NaN;
 const primary="external",models=horizon===1?[primary,"official",representative]:[primary,representative],allModels=[...models,...diagnostics];
 if(!int(horizon)||horizon<1||horizon>5||representative!=="chance-full"||new Set(allModels).size!==allModels.length||!Array.isArray(origins)||!versions||models.some(k=>typeof versions[k]!=="string"||!versions[k])||!finite(minCoverage)||minCoverage<.95||minCoverage>1||!int(minPlayers)||minPlayers<100)fail("Invalid ensemble policy");
 const grid=[];for(let a=4;a>=0;a--)for(let b=4-a;b>=0;b--){if(models.length===2){if(b!==4-a)continue;grid.push([a/4,b/4]);}else grid.push([a/4,b/4,(4-a-b)/4]);}
 const equal=models.map(()=>1/models.length),heavy=models.map((_,i)=>i===0?.5:.5/(models.length-1)),unit=i=>models.map((_,j)=>+(i===j)),keys=new Set(),chronology=new Set();
 const valid=[],rejected=[];
 for(const g of origins){
  if(g.horizon!==horizon)continue;
  const d=time(g.originDeadline),td=time(g.targetDeadline),settled=time(g.settledAt),key=g.season+":"+g.originGw+":"+g.targetGw;
  if(!int(g.season)||!int(g.originGw)||g.originGw<1||g.targetGw!==g.originGw+horizon-1||g.targetGw>38||!finite(d)||!finite(td)||!finite(settled)||d>td||(horizon===1&&d!==td)||settled<=td||keys.has(key)||chronology.has(d)||!["prospective","retrospective"].includes(g.mode)||!int(g.officialCount)||g.officialCount<minPlayers||!Array.isArray(g.rows)||g.rows.length!==g.officialCount)fail("Invalid origin/cohort "+key);
  keys.add(key);chronology.add(d);
  const validArtifact=k=>{const a=g.artifacts?.[k];if(!a)return false;const gen=time(a.generatedAt),archive=time(a.archivedAt);return typeof a.version==="string"&&a.version.length>0&&/^[0-9a-f]{40}$|^[0-9a-f]{64}$/.test(a.hash??"")&&finite(gen)&&finite(archive)&&gen<=archive&&(g.mode==="retrospective"||archive<d);};
  for(const k of models){if(!validArtifact(k)||g.artifacts[k].version!==versions[k])fail("Missing or incompatible model provenance: "+key+" "+k);}
  for(const k of diagnostics)if(g.artifacts?.[k]&&!validArtifact(k))fail("Invalid diagnostic provenance");
  const ids=new Set(),codes=new Set(),rows=[];
  for(const r of g.rows){
   if(!int(r.id)||r.id<=0||!int(r.code)||r.code<=0||ids.has(r.id)||codes.has(r.code)||!["GKP","DEF","MID","FWD"].includes(r.position)||!finite(r.actual)||!finite(r.minutes)||r.minutes<0||!int(r.starts)||r.starts<0||!int(r.fixtureCount)||r.fixtureCount<0||r.starts>r.fixtureCount||typeof r.appeared!=="boolean"||(r.starts>0&&!r.appeared)||r.minutes>90*r.fixtureCount)fail("Invalid player outcome "+key);
   ids.add(r.id);codes.add(r.code);
   for(const k of allModels){const v=r.predictions?.[k];if(v!==undefined&&v!==null&&(!finite(v)||!validArtifact(k)))fail("Invalid prediction "+k);}
   if(r.pStart!==null&&r.pStart!==undefined&&(!finite(r.pStart)||r.pStart<0||r.pStart>1))fail("Invalid start probability");
   if(models.every(k=>finite(r.predictions?.[k])))rows.push(r);
  }
  if(rows.length<minPlayers||rows.length/g.officialCount<minCoverage){rejected.push({key,mode:g.mode,matched:rows.length,official:g.officialCount});continue;}
  valid.push({...g,key,d,td,settled,rows,coverage:rows.length/g.officialCount});
 }
 valid.sort((a,b)=>a.d-b.d);
 const mean=(a,f)=>a.length?a.reduce((s,x)=>s+f(x),0)/a.length:null;
 const metric=(rs,predict)=>{if(!rs.length)return null;const values=rs.map(r=>({r,x:predict(r)})),mse=mean(values,v=>(v.x-v.r.actual)**2),top=[...values].sort((a,b)=>b.x-a.x||a.r.id-b.r.id).slice(0,20);return {n:rs.length,mse,rmse:Math.sqrt(mse),mae:mean(values,v=>Math.abs(v.x-v.r.actual)),bias:mean(values,v=>v.x-v.r.actual),top20Actual:mean(top,v=>v.r.actual)};};
 const predictor=w=>r=>models.reduce((s,k,i)=>s+w[i]*r.predictions[k],0);
 const score=(g,w)=>{const p=predictor(w);return {all:metric(g.rows,p),played60:metric(g.rows.filter(r=>r.minutes>=60),p),forecastEligible:metric(g.rows.filter(r=>r.predictions.external>=3),p)};};
 const fixed=Object.fromEntries(models.map((k,i)=>[k,unit(i)]));fixed.equal=equal;fixed.externalHeavy=heavy;
 const summarize=(weeks,k)=>Object.fromEntries(["all","played60","forecastEligible"].map(c=>[c,Object.fromEntries(["rmse","mae","bias","top20Actual"].map(m=>[m,mean(weeks.filter(w=>w[k]?.[c]),w=>w[k][c][m])]))]));
 const historical=valid.filter(g=>g.mode==="retrospective"),prospective=valid.filter(g=>g.mode==="prospective"),retrospective=historical.map(g=>({key:g.key,coverage:g.coverage,...Object.fromEntries(Object.entries(fixed).map(([k,w])=>[k,score(g,w)]))}));
 const evaluated=[];
 for(const g of prospective){
  const past=prospective.filter(p=>p.settled<g.d&&p.d<g.d);
  if(past.length<8)continue;
  const ranked=grid.map(w=>({w,loss:mean(past,p=>score(p,w).all.mse)})).sort((a,b)=>Math.abs(a.loss-b.loss)<=1e-12?b.w[0]-a.w[0]:a.loss-b.loss);
  const w=ranked[0].w;evaluated.push({key:g.key,trainingOrigins:past.map(p=>p.key),weights:Object.fromEntries(models.map((k,i)=>[k,w[i]])),coverage:g.coverage,...Object.fromEntries(Object.entries(fixed).map(([k,w])=>[k,score(g,w)])),walkForward:score(g,w)});
 }
 function corr(gs){
  const rs=gs.flatMap(g=>g.rows).filter(r=>allModels.every(k=>finite(r.predictions[k])));
  const result={};for(let i=0;i<allModels.length;i++)for(let j=i+1;j<allModels.length;j++){const a=allModels[i],b=allModels[j],x=r=>r.predictions[a]-r.actual,y=r=>r.predictions[b]-r.actual,mx=mean(rs,x),my=mean(rs,y),vx=mean(rs,r=>(x(r)-mx)**2),vy=mean(rs,r=>(y(r)-my)**2);result[a+":"+b]=rs.length&&vx>0&&vy>0?mean(rs,r=>(x(r)-mx)*(y(r)-my))/Math.sqrt(vx*vy):null;}
  return {commonRows:rs.length,correlations:result};
 }
 function availability(gs){
  // Starting likelihood is a per-fixture target; restrict to one-fixture,
  // horizon-1 outcomes. Not a proxy for appearance or expected minutes.
  const rs=horizon===1?gs.flatMap(g=>g.rows).filter(r=>r.fixtureCount===1&&finite(r.pStart)):[];
  return {n:rs.length,brier:mean(rs,r=>(r.pStart-+(r.starts===1))**2),bins:Array.from({length:5},(_,i)=>{const x=rs.filter(r=>r.pStart>=i/5&&(i===4?r.pStart<=1:r.pStart<(i+1)/5));return {from:i/5,to:(i+1)/5,n:x.length,predicted:mean(x,r=>r.pStart),observedStart:mean(x,r=>+(r.starts===1)),observedAppearance:mean(x,r=>+r.appeared)};})};
 }
 return {horizon,models,versions,gridSize:grid.length,retrospectiveOrigins:historical.length,prospectiveOrigins:prospective.length,evaluatedOrigins:evaluated.length,rejected,retrospective:{weeks:retrospective,summary:Object.fromEntries(Object.keys(fixed).map(k=>[k,summarize(retrospective,k)])),residuals:corr(historical),availability:availability(historical)},prospective:{weeks:evaluated,summary:Object.fromEntries([...Object.keys(fixed),"walkForward"].map(k=>[k,summarize(evaluated,k)])),residuals:corr(prospective),availability:availability(prospective)},status:evaluated.length>=8?"EVIDENCE_READY_FOR_INDEPENDENT_REVIEW":"INSUFFICIENT_PROSPECTIVE_EVIDENCE",autoPromote:false,decisionAuthorized:false,limitations:["Provenance metadata requires independently verified immutable archive adapter","Retrospective data never trains walk-forward weights","Equal-origin MSE; no player-row independence or statistical superiority claim","pStart diagnostic only; no conversion to pAny or minutes","Representative fixed; related models not separate votes"]};
}
