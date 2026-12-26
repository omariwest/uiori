// Research audit of separately sourced xG/xA fields. No forecast weights.
export function auditChanceQuality({bootstrap,fixtures,history,catalogue,manifest,sourceCommitAt,asOf}){
 const fail=x=>{throw Error(x)},finite=Number.isFinite,num=x=>typeof x==="string"&&x.trim()!==""?Number(x):NaN;
 const next=bootstrap.events.find(e=>e.is_next),g=next?.id,t=Date.parse(asOf),capture=Date.parse(sourceCommitAt);
 if(!Number.isInteger(g)||!finite(t)||!finite(capture)||capture>t||t>=Date.parse(next.deadline_time)||manifest.season!=="2026-27"||manifest.gw_range?.[1]!==g-1)fail("Invalid pinned chance-quality origin");
 const weeks=Array.from({length:6},(_,i)=>g-6+i);
 if(Object.keys(catalogue).map(Number).sort((a,b)=>a-b).join(",")!==weeks.join(","))fail("Six exact prior gameweeks required");
 const names=new Map(bootstrap.teams.map(p=>[p.name,p.id])),official=new Map(bootstrap.elements.map(p=>[p.id,p])),fx=new Map(fixtures.map(f=>[f.id,f]));
 const out=[],summary=[],issues={};const bump=k=>issues[k]=(issues[k]??0)+1;
 for(const w of weeks){
  if(!bootstrap.events.find(e=>e.id===w)?.finished||!bootstrap.events.find(e=>e.id===w)?.data_checked)fail("Unsettled history");
  const live=new Map(history[w].elements.map(p=>[p.id,p])),rows=catalogue[w],seen=new Set(),valid=new Map();let positiveXG=0,positiveXA=0;
  for(const r of rows){
   const id=num(r.element),fid=num(r.fixture_id),p=official.get(id),a=live.get(id),f=fx.get(fid),key=id+":"+fid;
   if(seen.has(key))fail("Duplicate source fixture/player "+key);seen.add(key);
   const problems=[];
   if(!p||p.code!==num(r.code)||num(r.gw)!==w)problems.push("IDENTITY");
   const team=names.get(r.team),opp=names.get(r.opponent),home=num(r.was_home);
   if(!f||f.event!==w||!f.finished||!(home===0||home===1)||team!==(home?f.team_h:f.team_a)||opp!==(home?f.team_a:f.team_h)||num(r.team_score)!==(home?f.team_h_score:f.team_a_score)||num(r.opp_score)!==(home?f.team_a_score:f.team_h_score))problems.push("FIXTURE_CONTEXT");
   // Single-fixture GW audit; never treat an aggregate DGW stat line as a match.
   if(!a||!p||p.team!==team||fixtures.filter(x=>x.event===w&&(x.team_h===team||x.team_a===team)).length!==1||a.explain.some(e=>e.fixture!==fid)||!["minutes","starts","goals_scored","assists","total_points"].every(k=>num(r[k])===a.stats[k]))problems.push("OFFICIAL_CONTEXT");
   const xg=num(r.expected_goals),xa=num(r.expected_assists),xgi=num(r.expected_goal_involvements);
   if(![xg,xa,xgi].every(x=>finite(x)&&x>=0)||Math.abs(xg+xa-xgi)>.021||(num(r.minutes)===0&&(xg!==0||xa!==0)))problems.push("CHANCE_FIELDS");
   if(problems.length){problems.forEach(bump);continue;}
   if(valid.has(id))fail("Multiple valid rows for single-fixture player");
   valid.set(id,{id,code:p.code,gw:w,fixture:fid,minutes:a.stats.minutes,xg,xa});
   if(a.stats.minutes>0){positiveXG+=Number(xg>0);positiveXA+=Number(xa>0);}
  }
  const played=[...live.values()].filter(p=>p.stats.minutes>0),matchedPlayed=played.filter(p=>valid.has(p.id)).length;
  summary.push({gw:w,sourceRows:rows.length,officialRows:live.size,matched:valid.size,officialPlayed:played.length,matchedPlayed,positiveXG,positiveXA});
  out.push(...valid.values());
 }
 const counts={sourceRows:summary.reduce((s,r)=>s+r.sourceRows,0),matched:out.length,officialPlayed:summary.reduce((s,r)=>s+r.officialPlayed,0),matchedPlayed:summary.reduce((s,r)=>s+r.matchedPlayed,0)};
 return {model:"CATALOGUE_CHANCE_QUALITY_AUDIT_V1",gameweek:g,asOf,sourceCommitAt,summary,counts,issues,rows:out,decisionAuthorized:false,limitations:["Provider-labelled expected goals/assists fields, not independently validated shot-quality models","Exact official context checks, not proof of accuracy of xG/xA values or upstream rights","Only personal noncommercial research; keep raw files external","No numeric forecast adjustment"]};
}
