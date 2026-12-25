export function parseCSV(s){
  const rows=[];let row=[],field="",quoted=false,after=false;
  for(let i=0;i<s.length;i++){const c=s[i];if(quoted){if(c==='"'){if(s[i+1]==='"'){field+='"';i++;}else{quoted=false;after=true;}}else field+=c;continue;}
    if(c==='"'&&!field&&!after){quoted=true;continue;}
    if(c===","||c==="\n"||c==="\r"){row.push(field);field="";after=false;if(c!==","){if(c==="\r"&&s[i+1]==="\n")i++;if(row.some(x=>x!==""))rows.push(row);row=[];}continue;}
    if(after||c==='"')throw Error("Malformed CSV");field+=c;
  }
  if(quoted)throw Error("Unclosed CSV quote");if(row.length||field){row.push(field);rows.push(row);}
  const header=rows.shift();if(!header||new Set(header).size!==header.length)throw Error("Missing/duplicate CSV headers");
  return rows.map(r=>{if(r.length!==header.length)throw Error("CSV row width mismatch");return Object.fromEntries(header.map((h,i)=>[h,r[i]]));});
}

export function decodeForecast(csv, meta, {season,gameweek,retrievedAt}){
  const time=x=>typeof x==="string"?Date.parse(x):NaN, n=x=>typeof x==="string"&&x.trim()!==""?Number(x):NaN;
  const now=time(retrievedAt), deadline=time(meta.deadline), snapshot=time(meta.snapshot_time), updated=time(meta.updated);
  if(!Number.isInteger(season)||!Number.isInteger(gameweek)||gameweek<1||gameweek>38||meta.season!==`${season}-${String(season+1).slice(-2)}`||meta.next_gw!==gameweek||meta.status!=="ok"||!meta.run_id||!meta.model_version)throw Error("Invalid forecast season/GW/manifest");
  if(![now,deadline,snapshot,updated].every(Number.isFinite)||!(snapshot<=updated&&updated<=now&&now<deadline))throw Error("Invalid forecast timestamps/deadline");
  const gws=Array.from({length:Math.min(5,39-gameweek)},(_,i)=>gameweek+i);
  if(JSON.stringify(meta.gws)!==JSON.stringify(gws))throw Error("Forecast horizon mismatch");
  const map=new Map();
  for(const r of parseCSV(csv)){
    const id=n(r.element),code=n(r.code),price=n(r.price),start=n(r.start_0),pos=({GK:"GKP",GKP:"GKP",DEF:"DEF",MID:"MID",FWD:"FWD"})[r.position];
    if(!Number.isInteger(id)||id<=0||!Number.isInteger(code)||code<=0||map.has(id)||r.run_id!==meta.run_id||n(r.next_gw)!==gameweek||!pos||!r.club_short||!Number.isFinite(price)||price<=0||!["a","d","i","s","u","n"].includes(r.status)||!Number.isFinite(start)||start<0||start>100||!["True","False"].includes(r.buyable))throw Error("Invalid/duplicate forecast row "+id);
    const xp=gws.map((gw,i)=>({gw,xp:n(r["pred_"+i]),opponents:r["opp_"+i]}));
    if(xp.some(x=>!Number.isFinite(x.xp)||typeof x.opponents!=="string"))throw Error("Missing/invalid per-GW prediction "+id);
    for(const [h,col] of [[3,"pred_3gw"],[5,"pred_5gw"]])if(gws.length>=h&&(!Number.isFinite(n(r[col]))||Math.abs(xp.slice(0,h).reduce((a,x)=>a+x.xp,0)-n(r[col]))>0.035))throw Error("Horizon sum inconsistent "+id);
    map.set(id,{id,code,position:pos,team:r.club_short,buyPriceTenths:Math.round(price*10),status:r.status,buyable:r.buyable==="True",startProbability:start/100,expectedMinutes:null,appearanceProbability:null,xp});
  }
  if(map.size<500)throw Error("Incomplete forecast universe");
  return {source:"FPL Forecast",season,gameweek,deadline:meta.deadline,computedAt:meta.updated,snapshotAt:meta.snapshot_time,ageHours:(now-snapshot)/3600000,version:meta.model_version,runId:meta.run_id,gws,players:map};
}

export function buildMarket(bootstrap, fixtures, forecast, options){
  const fail=x=>{throw Error(x)},time=x=>typeof x==="string"?Date.parse(x):NaN;
  const gw=options.gameweek,now=time(options.retrievedAt),event=bootstrap.events?.find(x=>x.id===gw);
  const deadline=time(event?.deadline_time);
  if(!Number.isInteger(options.season)||options.season!==forecast.season||gw!==forecast.gameweek||!Number.isFinite(now)||!Number.isFinite(deadline)||deadline!==time(forecast.deadline)||now>=deadline)fail("Official deadline/season/GW mismatch");
  const d=new Date(deadline);if((d.getUTCMonth()>=6?d.getUTCFullYear():d.getUTCFullYear()-1)!==options.season)fail("Official season mismatch");
  if(time(forecast.snapshotAt)>now||time(forecast.computedAt)>now)fail("Future forecast");
  function unique(a,label){if(!Array.isArray(a)||!a.length)fail("Missing "+label);const m=new Map();for(const r of a){if(!Number.isInteger(r.id)||r.id<=0||m.has(r.id))fail("Invalid/duplicate "+label);m.set(r.id,r);}return m;}
  const players=unique(bootstrap.elements,"players"),teams=unique(bootstrap.teams,"teams"),fs=unique(fixtures,"fixtures");
  if(players.size<500||teams.size!==20)fail("Incomplete official universe");
  const opp=new Map();for(const [id] of teams)for(const g of forecast.gws)opp.set(id+":"+g,[]);
  for(const f of fs.values()){if(!teams.has(f.team_h)||!teams.has(f.team_a)||f.team_h===f.team_a)fail("Invalid fixture");if(forecast.gws.includes(f.event)){opp.get(f.team_h+":"+f.event).push(teams.get(f.team_a).short_name+" (H)");opp.get(f.team_a+":"+f.event).push(teams.get(f.team_h).short_name+" (A)");}}
  if(![...opp.entries()].some(([k,v])=>k.endsWith(":"+gw)&&v.length))fail("No target fixtures");
  const unknown=[...forecast.players.keys()].filter(id=>!players.has(id)), issues={}, rows=[];
  for(const [id,p] of players){
    const t=teams.get(p.team),position=({1:"GKP",2:"DEF",3:"MID",4:"FWD"})[p.element_type];
    if(!t||!position||!Number.isInteger(p.code)||!Number.isInteger(p.now_cost)||p.now_cost<=0||!["a","d","i","s","u","n"].includes(p.status))fail("Invalid official player "+id);
    const v=forecast.players.get(id),problems=[];
    if(!v)problems.push("MISSING_PROJECTION");
    else{
      if(v.code!==p.code||v.position!==position||v.team!==t.short_name)problems.push("IDENTITY_CONFLICT");
      if(v.buyPriceTenths!==p.now_cost||v.status!==p.status)problems.push("PRICE_OR_STATUS_CONFLICT");
      for(const x of v.xp){const expected=opp.get(p.team+":"+x.gw);const got=[...x.opponents.matchAll(/[A-Z]{2,4} \([HA]\)/g)].map(m=>m[0]).sort();if(JSON.stringify(got)!==JSON.stringify([...expected].sort())||(!expected.length&&x.xp!==0)){problems.push("FIXTURE_CONFLICT");break;}}
    }
    for(const x of problems)issues[x]=(issues[x]||0)+1;
    const ep=p.ep_next===null||p.ep_next===undefined||String(p.ep_next).trim()===""?null:Number(p.ep_next);
    rows.push({id,code:p.code,name:p.web_name,teamId:p.team,team:t.short_name,position,buyPriceTenths:p.now_cost,status:p.status,news:p.news??null,ownershipPct:p.selected_by_percent??null,officialBaselineXp:Number.isFinite(ep)?ep:null,projection:problems.length?null:{source:forecast.source,runId:forecast.runId,xp:v.xp.map(({gw,xp})=>({gw,xp})),startProbability:v.startProbability,expectedMinutes:null,appearanceProbability:null,buyable:v.buyable,computedAt:forecast.computedAt},issues:problems});
  }
  const valid=rows.filter(r=>r.projection).length,blockers=[];
  if((now-time(forecast.snapshotAt))/3600000>24)blockers.push("STALE_PROJECTION");
  if(unknown.length)blockers.push("UNKNOWN_PROJECTION_IDS");
  if(valid!==rows.length)blockers.push("INCOMPLETE_OR_CONFLICTING_COVERAGE");
  return {schemaVersion:2,season:options.season,gameweek:gw,retrievedAt:options.retrievedAt,deadline:event.deadline_time,forecastRunId:forecast.runId,coverage:{official:rows.length,valid,ratio:valid/rows.length,unknownProjectionIds:unknown,issues},blockers,marketReady:!blockers.length,decisionAuthorized:false,horizons:forecast.gws,players:rows};
}
