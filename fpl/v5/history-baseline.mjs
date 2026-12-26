// Independent official-history baseline. No trained weights, external forecasts or future outcomes.
// Predeclared before evaluating Task7 baseline; research only, not a gate-grade minutes model.
export function historyBaseline({bootstrap,fixtures,history,manifest,asOf}){
 const fail=x=>{throw Error(x)},int=Number.isInteger,finite=Number.isFinite;
 const gw=bootstrap.events?.find(e=>e.is_next)?.id,deadline=bootstrap.events?.find(e=>e.id===gw)?.deadline_time;
 const t=Date.parse(asOf),captured=Date.parse(manifest.last_run);
 if(!int(gw)||gw<7||gw>38||!manifest.completed||manifest.last_closed_gw!==gw-1||!finite(t)||!finite(captured)||captured>t||t-captured>86400000||!(t<Date.parse(deadline)))fail("Invalid pre-deadline history snapshot");
 const gws=Array.from({length:6},(_,i)=>gw-6+i),future=Array.from({length:Math.min(5,39-gw)},(_,i)=>gw+i);
 if(Object.keys(history).map(Number).sort((a,b)=>a-b).join(",")!==gws.join(","))fail("Exactly six prior completed GWs required");
 const fmap=new Map(),byTeam=new Map(),add=(team,g,id)=>{const k=team+":"+g;if(!byTeam.has(k))byTeam.set(k,[]);byTeam.get(k).push(id);};
 for(const f of fixtures){if(!int(f.id)||fmap.has(f.id)||!int(f.team_h)||!int(f.team_a)||f.team_h===f.team_a)fail("Invalid fixture ID");fmap.set(f.id,f);
  if(gws.includes(f.event)){if(!f.finished)fail("Unsettled training fixture");add(f.team_h,f.event,f.id);add(f.team_a,f.event,f.id);}
  if(future.includes(f.event)){if(f.started||f.finished)fail("Future fixture already started");add(f.team_h,f.event,f.id);add(f.team_a,f.event,f.id);}
 }
 const samples=new Map();
 for(const g of gws){const event=bootstrap.events.find(e=>e.id===g);if(!event?.finished||!event.data_checked)fail("Unsettled historical event");
  const rows=history[g]?.elements;if(!Array.isArray(rows)||rows.length<500)fail("Missing prior event players");const m=new Map();
  for(const r of rows){if(!int(r.id)||m.has(r.id)||!r.stats||![r.stats.minutes,r.stats.starts,r.stats.total_points].every(finite)||r.stats.minutes<0||r.stats.starts<0||!Array.isArray(r.explain))fail("Invalid history row");m.set(r.id,r);}
  samples.set(g,m);
 }
 const seen=new Set(),players=[];
 for(const p of bootstrap.elements){if(!int(p.id)||seen.has(p.id)||!int(p.code)||!int(p.team)||![1,2,3,4].includes(p.element_type)||!["a","d","i","s","u","n"].includes(p.status))fail("Invalid player");seen.add(p.id);
  let n=0,pts=0,mins=0,starts=0,skipped=0;const join=Date.parse(p.team_join_date??"");
  for(const g of gws){const fs=byTeam.get(p.team+":"+g)??[],r=samples.get(g).get(p.id),event=bootstrap.events.find(e=>e.id===g);
   // Missing rows, uncertain prior-club identities, or joins after that deadline are excluded, not zeroed.
   if(!fs.length||!r||(finite(join)&&join>Date.parse(event.deadline_time))||r.explain.some(e=>!fs.includes(e.fixture))||r.stats.minutes>90*fs.length||r.stats.starts>fs.length){skipped++;continue;}
   n+=fs.length;pts+=r.stats.total_points;mins+=r.stats.minutes;starts+=r.stats.starts;
  }
  // Fixed two-match priors: 1.5 points, 25 minutes, 25% starting probability per match.
  const rate=(pts+3)/(n+2),minutes=(mins+50)/(n+2),start=(starts+.5)/(n+2);
  const chance=p.chance_of_playing_next_round;
  const availability=p.status==="a"?1:p.status==="d"?(finite(chance)&&chance>=0&&chance<=100?chance/100:.5):0;
  const xp=future.map((g,i)=>({gw:g,xp:rate*(byTeam.get(p.team+":"+g)?.length??0)*(i===0?availability:1)}));
  players.push({id:p.id,code:p.code,position:["GKP","DEF","MID","FWD"][p.element_type-1],xp,historyFixtures:n,skippedWeeks:skipped,nextExpectedMinutes:minutes*(byTeam.get(p.team+":"+gw)?.length??0)*availability,startPerFixtureProxy:start*availability,minutesPerFixture:minutes,availabilityFactor:availability,evidenceGrade:"HISTORICAL_PROXY_NOT_EXECUTION_GRADE"});
 }
 return {model:"OR1_HISTORY6_FIXED_PRIOR_V1",season:manifest.season,gameweek:gw,asOf,deadline,horizons:future,trainingGWs:gws,players,decisionAuthorized:false,limitations:["Simple unconditional historical points per fixture; no opponent, role or xG adjustment","Current status factor applied once only to GW1 forecast; future recovery not modeled","Missing/inconsistent history excluded; priors are fixed heuristics","Start probability is per-fixture proxy, not calibrated probability; expected minutes not gate-grade","Historical ID stability assumed within season; prior-club explain and join date checked"]};
}
export function compareHistory(model,external,bootstrap,post,live){
 const fail=x=>{throw Error(x)},g=model.gameweek,settled=post.events.find(e=>e.id===g);
 if(!settled?.finished||!settled.data_checked||external.gameweek!==g)fail("Unsettled/mismatched outcome");
 const p=new Map(post.elements.map(x=>[x.id,x])),a=new Map(live.elements.map(x=>[x.id,x.stats])),b=new Map(model.players.map(x=>[x.id,x])),rows=[];
 for(const x of bootstrap.elements){const y=b.get(x.id),z=external.players.get(x.id),v=a.get(x.id);if(!y||!z||!v||p.get(x.id)?.code!==x.code||y.code!==x.code||z.code!==x.code||![y.xp[0].xp,z.xp[0].xp,v.total_points,v.minutes].every(Number.isFinite))continue;
 const official=x.ep_next===null||x.ep_next===undefined||String(x.ep_next).trim()===""?NaN:Number(x.ep_next);if(!Number.isFinite(official))continue;
 rows.push({id:x.id,actual:v.total_points,minutes:v.minutes,history:y.xp[0].xp,forecast:z.xp[0].xp,official});
 }
 if(rows.length/bootstrap.elements.length<.95)fail("Insufficient matched coverage");
 const metrics=(rs,k)=>({n:rs.length,rmse:Math.sqrt(rs.reduce((s,r)=>s+(r[k]-r.actual)**2,0)/rs.length),mae:rs.reduce((s,r)=>s+Math.abs(r[k]-r.actual),0)/rs.length,bias:rs.reduce((s,r)=>s+r[k]-r.actual,0)/rs.length,top20Actual:[...rs].sort((a,b)=>b[k]-a[k]||a.id-b.id).slice(0,20).reduce((s,r)=>s+r.actual,0)/Math.min(20,rs.length)});
 return {gw:g,matched:rows.length,officialCount:bootstrap.elements.length,models:Object.fromEntries(["history","forecast","official"].map(k=>[k,{all:metrics(rows,k),played60:metrics(rows.filter(r=>r.minutes>=60),k)}])),autoPromote:false,decisionAuthorized:false};
}
