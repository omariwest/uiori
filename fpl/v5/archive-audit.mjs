// Private research: frozen archives, not a live-account feed.
export function auditArchivedWeek({meta,csvRows,pre,preManifest,post,postManifest,live,commits,hashes}){
 const t=x=>typeof x==="string"?Date.parse(x):NaN,finite=Number.isFinite,gw=meta.next_gw,season=Number(meta.season?.slice(0,4));
 const event=pre.events?.find(e=>e.id===gw),settled=post.events?.find(e=>e.id===gw),deadline=t(event?.deadline_time);
 if(!Number.isInteger(season)||!Number.isInteger(gw)||gw<1||gw>38||!event?.is_next||t(meta.deadline)!==deadline||!settled?.finished||!settled?.data_checked||t(settled.deadline_time)!==deadline||preManifest.season!==season||postManifest.season!==season||postManifest.last_closed_gw<gw||!postManifest.completed||meta.status!=="ok"||!meta.run_id)throw Error("Unverified target/outcome state");
 const ft=t(meta.snapshot_time),fu=t(meta.updated),fc=t(commits.forecastAt),bt=t(preManifest.last_run),bc=t(commits.preAt),at=t(postManifest.last_run),ac=t(commits.postAt);
 if(![deadline,ft,fu,fc,bt,bc,at,ac].every(finite)||!(ft<=fu&&fu<=fc&&fc<deadline&&Math.floor(bt/1000)<=Math.floor(bc/1000)&&bc<deadline&&deadline<at&&Math.floor(at/1000)<=Math.floor(ac/1000))||deadline-ft>86400000||deadline-bt>86400000)throw Error("Unverified chronology or stale origin");
 if(!hashes||Object.keys(hashes).length<7||Object.values(hashes).some(x=>typeof x!=="string"||!/^[a-f0-9]{40,64}$/.test(x)))throw Error("Missing archive blob hashes");
 const unique=(rows,key)=>{const m=new Map();for(const r of rows){const id=Number(r[key]);if(!Number.isInteger(id)||id<=0||m.has(id))throw Error("Duplicate/invalid identity");m.set(id,r);}return m};
 const p=unique(pre.elements,"id"),f=unique(csvRows,"element"),l=unique(live.elements,"id"),q=unique(post.elements,"id");
 if(p.size<500)throw Error("Incomplete player universe");
 const rows=[],missing=[];
 for(const [id,r] of p){
  const a=f.get(id),b=l.get(id)?.stats,after=q.get(id),pos=({1:"GKP",2:"DEF",3:"MID",4:"FWD"})[r.element_type];
  const xp=a?.pred_0?.trim()?Number(a.pred_0):NaN,off=r.ep_next!==null&&r.ep_next!==undefined&&String(r.ep_next).trim()!==""?Number(r.ep_next):NaN;
  if(!a||!b||!after||after.code!==r.code||Number(a.code)!==r.code||Number(a.next_gw)!==gw||a.run_id!==meta.run_id||!pos||![xp,off,b.total_points,b.minutes].every(finite)||b.minutes<0){missing.push(id);continue;}
  rows.push({id,position:pos,name:r.web_name,actual:b.total_points,minutes:b.minutes,forecast:xp,official:off});
 }
 if(rows.length/p.size<.95)throw Error("Matched coverage below 95%");
 function metric(rs,key){if(!rs.length)return null;const sorted=[...rs].sort((a,b)=>b[key]-a[key]||a.id-b.id),top=sorted.slice(0,20);return {n:rs.length,mae:rs.reduce((a,r)=>a+Math.abs(r[key]-r.actual),0)/rs.length,rmse:Math.sqrt(rs.reduce((a,r)=>a+(r[key]-r.actual)**2,0)/rs.length),bias:rs.reduce((a,r)=>a+r[key]-r.actual,0)/rs.length,top20Actual:top.reduce((a,r)=>a+r.actual,0)/top.length,topCaptain:sorted[0].name,topCaptainActual:sorted[0].actual};}
 const metrics=Object.fromEntries(["forecast","official"].map(k=>[k,{all:metric(rows,k),played60:metric(rows.filter(r=>r.minutes>=60),k),positions:Object.fromEntries(["GKP","DEF","MID","FWD"].map(pos=>[pos,metric(rows.filter(r=>r.position===pos),k)]))}]));
 const records=rows.map(r=>({season,originGw:gw,targetGw:gw,horizon:1,id:r.id,position:r.position,actual:r.actual,minutes:r.minutes,originDeadline:event.deadline_time,targetDeadline:event.deadline_time,settledAt:postManifest.last_run,predictions:{"fpl-forecast":{xp:r.forecast,generatedAt:meta.updated,archivedAt:commits.forecastAt,version:meta.model_version,artifactHash:hashes.forecast,mode:"prospective"},official:{xp:r.official,generatedAt:preManifest.last_run,archivedAt:commits.preAt,version:"ep_next",artifactHash:hashes.pre,mode:"prospective"}}}));
 return {season,gw,deadline:event.deadline_time,officialCount:p.size,matched:rows.length,missing,metrics,records:missing.length?null:records,hashes,commits,autoPromote:false,decisionAuthorized:false};
}

export function auditArchiveMarket({bootstrap,fixtures,forecast,manifest,asOf,build}){
 const at=Date.parse(asOf),stamp=Date.parse(manifest.last_run);
 if(manifest.season!==forecast.season||!manifest.completed||!Number.isFinite(at)||!Number.isFinite(stamp)||stamp>at)throw Error("Invalid archived official data provenance");
 const m=build(bootstrap,fixtures,forecast,{season:forecast.season,gameweek:forecast.gameweek,retrievedAt:asOf});
 if(!bootstrap.events?.find(e=>e.id===forecast.gameweek)?.is_next) m.blockers.push("ARCHIVE_TARGET_NOT_NEXT");
 if(at-stamp>86400000)m.blockers.push("STALE_OFFICIAL_ARCHIVE");
 m.marketReady=m.blockers.length===0;m.decisionAuthorized=false;m.officialArchiveAt=manifest.last_run;m.mode="ARCHIVED_DATA_TEST";return m;
}
