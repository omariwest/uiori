// Chance6: fixed research variants with verified historical components.
export function chanceForecast({process,audit,bootstrap,fixtures,history}){
 const fail=s=>{throw Error(s)},finite=Number.isFinite, g=process.gameweek;
 if(process.model!=="OR1_PROCESS6_ATTACK_V1"||audit.model!=="CATALOGUE_CHANCE_QUALITY_AUDIT_V1"||process.decisionAuthorized!==false||audit.decisionAuthorized!==false||audit.gameweek!==g||audit.asOf!==process.asOf||audit.summary.length!==6||audit.summary.some(r=>!r.officialPlayed||r.matchedPlayed/r.officialPlayed<.95))fail("Unverified chance-quality inputs");
 const by=new Map(),pmap=new Map(bootstrap.elements.map(p=>[p.id,p])),events=new Map(bootstrap.events.map(e=>[e.id,e])),samples=new Map(process.trainingGWs.map(w=>[w,new Map(history[w].elements.map(p=>[p.id,p]))]));
 for(const r of audit.rows){const k=r.id+":"+r.gw;if(by.has(k)||![r.xg,r.xa,r.minutes].every(finite)||r.xg<0||r.xa<0||r.minutes<0)fail("Duplicate or invalid audited chance record");by.set(k,r);}
 const fsMap=new Map();for(const f of fixtures)for(const id of [f.team_h,f.team_a]){const k=id+":"+f.event;if(!fsMap.has(k))fsMap.set(k,[]);fsMap.get(k).push(f);}
 const players=process.players.map(p=>{
  const o=pmap.get(p.id);if(!o||o.code!==p.code)fail("Process identity mismatch");
  const fallback=reason=>({id:p.id,code:p.code,position:p.position,history:p.baseXp,process:p.xp,blend:p.xp,full:p.xp,evidence:{eligible:false,reason}});
  if(o.element_type===1)return fallback("GK_NO_ATTACK_ADJUSTMENT");
  let n=0,minutes=0,xg=0,xa=0,goals=0,assists=0;const join=Date.parse(o.team_join_date??"");
  for(const w of process.trainingGWs){const fs=fsMap.get(o.team+":"+w)??[],r=samples.get(w)?.get(o.id);
   if(!fs.length||!r||(finite(join)&&join>Date.parse(events.get(w).deadline_time))||r.explain.some(e=>!fs.some(f=>f.id===e.fixture))||r.stats.minutes>90*fs.length||r.stats.starts>fs.length)continue;
   if(fs.length!==1)return fallback("MULTI_FIXTURE_HISTORY");
   const a=by.get(p.id+":"+w);
   if(!a||a.code!==p.code||a.fixture!==fs[0].id||a.minutes!==r.stats.minutes)return fallback("MISSING_OR_CONFLICTING_CHANCE_ROW");
   n++;minutes+=a.minutes;xg+=a.xg;xa+=a.xa;goals+=r.stats.goals_scored;assists+=r.stats.assists;
  }
  if(n!==p.historyFixtures||goals!==p.components.goals||assists!==p.components.assists||Math.abs(minutes-(p.minutesPerFixture*(n+2)-50))>1e-7)return fallback("HISTORY_COMPONENT_MISMATCH");
  if(minutes<180)return fallback("LOW_MINUTES");
  const goalValue=[null,6,5,4][o.element_type-1],actual=p.components.historicalAttackPoints;
  if(!finite(goalValue)||Math.abs(actual-(goalValue*goals+3*assists)/(n+2))>1e-8)return fallback("SCORING_COMPONENT_MISMATCH");
  const expected=(goalValue*xg+3*xa)/(n+2),delta=expected-actual;
  const variant=w=>p.xp.map(v=>({gw:v.gw,xp:v.xp+w*delta*p.detail.filter(f=>f.gw===v.gw).reduce((s,f)=>s+f.attackMultiplier*f.availability,0)}));
  return {id:p.id,code:p.code,position:p.position,history:p.baseXp,process:p.xp,blend:variant(.5),full:variant(1),evidence:{eligible:true,minutes,n,goals,assists,xg,xa,actualAttackPoints:actual,expectedAttackPoints:expected}};
 });
 const eligible=players.filter(p=>p.evidence.eligible).length;
 return {model:"OR1_CHANCE6_V1",gameweek:g,season:process.season,asOf:process.asOf,deadline:process.deadline,horizons:process.horizons,players,eligible,fallback:players.length-eligible,fallbackReasons:players.filter(p=>!p.evidence.eligible).reduce((m,p)=>(m[p.evidence.reason]=(m[p.evidence.reason]??0)+1,m),{}),decisionAuthorized:false,limitations:["Provider chance-quality inputs not independently validated; FPL assists differ from expected assists","Same historical minutes exposure and status factor as Process6; not calibrated","No active model weights"]};
}
export function scoreChance({model,external,bootstrap,post,live}){
 const g=model.gameweek,ev=post.events.find(e=>e.id===g);if(!ev?.finished||!ev.data_checked||external.gameweek!==g)throw Error("Unsettled or mismatched outcome");
 const by=new Map(model.players.map(p=>[p.id,p])),po=new Map(post.elements.map(p=>[p.id,p])),ac=new Map(live.elements.map(p=>[p.id,p.stats])),rows=[];
 for(const p of bootstrap.elements){const m=by.get(p.id),f=external.players.get(p.id),r=ac.get(p.id);if(!m||!f||!r||m.code!==p.code||f.code!==p.code||po.get(p.id)?.code!==p.code)continue;
 const official=p.ep_next===null||p.ep_next===undefined||String(p.ep_next).trim()===""?NaN:Number(p.ep_next);
 const v={id:p.id,actual:r.total_points,minutes:r.minutes,history:m.history[0].xp,process:m.process[0].xp,blend:m.blend[0].xp,full:m.full[0].xp,external:f.xp[0].xp,official};
 if(Object.values(v).every(Number.isFinite))rows.push({...v,eligible:m.evidence.eligible});}
 if(rows.length/bootstrap.elements.length<.95)throw Error("Insufficient matched outcomes");
 const metrics=(rs,k)=>{if(!rs.length)throw Error("Empty cohort");return {n:rs.length,rmse:Math.sqrt(rs.reduce((s,r)=>s+(r[k]-r.actual)**2,0)/rs.length),mae:rs.reduce((s,r)=>s+Math.abs(r[k]-r.actual),0)/rs.length,bias:rs.reduce((s,r)=>s+r[k]-r.actual,0)/rs.length,top20Actual:[...rs].sort((a,b)=>b[k]-a[k]||a.id-b.id).slice(0,20).reduce((s,r)=>s+r.actual,0)/Math.min(20,rs.length)};};
 return {gw:g,matched:rows.length,eligibleMatched:rows.filter(r=>r.eligible).length,models:Object.fromEntries(["history","process","blend","full","external","official"].map(k=>[k,{all:metrics(rows,k),played60:metrics(rows.filter(r=>r.minutes>=60),k),eligible:metrics(rows.filter(r=>r.eligible),k)}])),decisionAuthorized:false,autoPromote:false};
}
