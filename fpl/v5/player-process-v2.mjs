// Bounded one-minute source-discrepancy sensitivity. Original V1 unchanged.
export function playerProcessV2({bootstrap,fixtures,history,playerRows,matchRows,manifest,process,asOf}){
 const fail=s=>{throw Error(s)},finite=Number.isFinite,int=Number.isInteger,num=s=>typeof s==="string"&&s.trim()!==""?Number(s):NaN;
 const g=process.gameweek,now=Date.parse(asOf),stamp=Date.parse(manifest.generated_utc),next=bootstrap.events.find(e=>e.is_next);
 if(process.model!=="OR1_PROCESS6_ATTACK_V1"||process.decisionAuthorized!==false||next?.id!==g||process.asOf!==asOf||!finite(now)||!finite(stamp)||stamp>now||now-stamp>48*3600000||now>=Date.parse(next.deadline_time)||process.coverage!==1)fail("Unverified process/source timing");
 const names=new Map(bootstrap.teams.map(t=>[t.name,t.id]));
 for(const [a,b] of [["Coventry","Coventry City"],["Hull","Hull City"],["Ipswich","Ipswich Town"],["Manchester United","Man Utd"],["Manchester City","Man City"],["Nottingham Forest","Nott'm Forest"],["Leeds United","Leeds"],["Tottenham Hotspur","Spurs"],["Brighton & Hove Albion","Brighton"],["AFC Bournemouth","Bournemouth"],["Newcastle United","Newcastle"]])if(names.has(b))names.set(a,names.get(b));
 const norm=s=>String(s??"").normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim();
 const fullNames=p=>[norm(p.first_name+" "+p.second_name),norm(p.known_name),norm(p.web_name)].filter(s=>s.includes(" "));
 const teamPlayers=new Map();for(const p of bootstrap.elements)for(const n of new Set(fullNames(p))){const k=p.team+":"+n;if(!teamPlayers.has(k))teamPlayers.set(k,[]);teamPlayers.get(k).push(p.id);}
 const closed=new Set(bootstrap.events.filter(e=>e.id<g&&e.finished&&e.data_checked).map(e=>e.id)),official=fixtures.filter(f=>closed.has(f.event)&&f.finished),lookup=new Map(official.map(f=>[f.event+":"+f.team_h+":"+f.team_a,f]));
 const fx=new Map(),totals=new Map();let goals=0,sot=0;
 for(const r of matchRows){const f=lookup.get(num(r.gw)+":"+names.get(r.home)+":"+names.get(r.away));
  if(!f||fx.has(f.id)||r.date!==f.kickoff_time.slice(0,10)||num(r.ft_home)!==f.team_h_score||num(r.ft_away)!==f.team_a_score)fail("Team match mismatch");
  const hs=num(r.home_shots),as=num(r.away_shots),ht=num(r.home_target),at=num(r.away_target);
  if(![hs,as,ht,at].every(v=>int(v)&&v>=0)||ht>hs||at>as)fail("Invalid match shots");
  fx.set(f.id,f);totals.set(f.id+":"+f.team_h,{shots:hs,sot:ht});totals.set(f.id+":"+f.team_a,{shots:as,sot:at});goals+=f.team_h_score+f.team_a_score;sot+=ht+at;
 }
 if(fx.size!==official.length||sot<=0)fail("Incomplete match data");
 const rate=goals/sot,groups=new Map(),rowKeys=new Set(),sum=new Map(),fixturePlayers=new Map();
 for(const r of playerRows){
  const f=lookup.get(num(r.gw)+":"+names.get(r.home)+":"+names.get(r.away)),id=names.get(r.team),ext=r.player_id,k=f?.id+":"+ext;
  if(!f||!fx.has(f.id)||r.date!==f.kickoff_time.slice(0,10)||!((r.side==="H"&&id===f.team_h)||(r.side==="A"&&id===f.team_a))||!ext||rowKeys.has(k))fail("Invalid player fixture/duplicate");
  rowKeys.add(k);const v={ext,id,gw:f.event,fixture:f.id,name:r.name,position:r.position,minutes:num(r.minutes),starts:num(r.starter),goals:num(r.goals),shots:num(r.shots),sot:num(r.sot)};
  if(![v.minutes,v.starts,v.goals,v.shots,v.sot].every(x=>int(x)&&x>=0)||v.minutes>90||v.starts>1||v.sot>v.shots)fail("Invalid player statistics");
  if(!groups.has(ext))groups.set(ext,[]);groups.get(ext).push(v);
  const key=f.id+":"+id,a=sum.get(key)??{shots:0,sot:0};a.shots+=v.shots;a.sot+=v.sot;sum.set(key,a);fixturePlayers.set(key,(fixturePlayers.get(key)??0)+1);
 }
 const teamShotMismatches=[...totals].filter(([k,v])=>!sum.has(k)||sum.get(k).shots!==v.shots||sum.get(k).sot!==v.sot).map(([k,v])=>({key:k,team:v,players:sum.get(k)??null}));
 // Providers can define shots differently. Disputed team-fixtures are excluded
 // rather than normalizing or imputing the individual figures.
 const disputed=new Set(teamShotMismatches.map(x=>x.key));
 const live=new Map(process.trainingGWs.map(w=>[w,new Map(history[w].elements.map(r=>[r.id,r]))])),events=new Map(bootstrap.events.map(e=>[e.id,e])),pmap=new Map(bootstrap.elements.map(p=>[p.id,p]));
 const candidates=[],rejects={};
 function reject(k){rejects[k]=(rejects[k]??0)+1;}
 for(const [ext,rs] of groups){
  const ids=new Set(rs.flatMap(r=>teamPlayers.get(r.id+":"+norm(r.name))??[]));
  if(ids.size!==1){reject(ids.size?"AMBIGUOUS_NAME":"NO_EXACT_NAME");continue;}
  const id=[...ids][0],p=pmap.get(id),recent=rs.filter(r=>r.id===p.team&&process.trainingGWs.includes(r.gw)&&r.minutes>0);
  let confirmed=0,conflict=false;const tolerated=[];for(const r of recent){const a=live.get(r.gw)?.get(id);if(!a||a.explain.length!==1||a.explain[0].fixture!==r.fixture||a.stats.minutes<=0||Math.abs(a.stats.minutes-r.minutes)>1||a.stats.starts!==r.starts||a.stats.goals_scored!==r.goals){conflict=true;break;}if(a.stats.minutes===r.minutes)confirmed++;else tolerated.push({gw:r.gw,fixture:r.fixture,officialMinutes:a.stats.minutes,externalMinutes:r.minutes});}
  if(conflict||confirmed<2){reject(conflict?"OFFICIAL_APPEARANCE_CONFLICT":"FEWER_THAN_TWO_CONFIRMED");continue;}
  candidates.push({id,ext,rs,confirmed,tolerated});
 }
 const counts=new Map();for(const c of candidates)counts.set(c.id,(counts.get(c.id)??0)+1);
 const mapping=new Map(candidates.filter(c=>counts.get(c.id)===1).map(c=>[c.id,c]));rejects.DUPLICATE_OFFICIAL_ID=candidates.length-mapping.size;
 const details=process.players.map(p=>{
  const o=pmap.get(p.id),m=mapping.get(p.id),fallback=reason=>({...p,playerProcessXp:p.xp,playerEvidence:{eligible:false,reason,externalId:m?.ext??null}});
  if(!m)return fallback("IDENTITY_UNVERIFIED");
  if(o.element_type===1)return fallback("GOALKEEPER_NO_GOAL_ADJUSTMENT");
  let minutes=0,shots=0,targets=0,goals=0,n=0,appearances=0;const roles={};
  for(const w of process.trainingGWs){const fs=official.filter(f=>f.event===w&&(f.team_h===o.team||f.team_a===o.team)),a=live.get(w)?.get(p.id),join=Date.parse(o.team_join_date??"");
   if(!fs.length||!a||(finite(join)&&join>Date.parse(events.get(w).deadline_time))||a.explain.some(e=>!fs.some(f=>f.id===e.fixture))||a.stats.minutes>90*fs.length||a.stats.starts>fs.length)continue;
   if(fs.length!==1)return fallback("MULTI_FIXTURE_HISTORY");
   n++;const r=m.rs.find(r=>r.fixture===fs[0].id&&r.id===o.team);
   if(a.stats.minutes===0){if(r&&r.minutes>0)return fallback("NON_APPEARANCE_CONFLICT");continue;}
   if(!r||r.minutes<=0||Math.abs(r.minutes-a.stats.minutes)>1||r.starts!==a.stats.starts||r.goals!==a.stats.goals_scored)return fallback("MISSING_OR_CONFLICTING_APPEARANCE");
   if(disputed.has(r.fixture+":"+o.team))return fallback("DISPUTED_TEAM_SHOT_TOTAL");
   appearances++;minutes+=a.stats.minutes;shots+=r.shots;targets+=r.sot;goals+=r.goals;if(r.starts)roles[r.position]=(roles[r.position]??0)+1;
  }
  if(n!==p.historyFixtures||goals!==p.components.goals||minutes<180)return fallback("INCOMPLETE_HISTORY_OR_LOW_MINUTES");
  const goalValue=[6,6,5,4][o.element_type-1],adjustment=(targets*rate-goals)*.5*goalValue/(n+2);
  const playerProcessXp=p.xp.map(v=>({gw:v.gw,xp:v.xp+p.detail.filter(f=>f.gw===v.gw).reduce((s,f)=>s+adjustment*f.attackMultiplier*f.availability,0)}));
  return {...p,playerProcessXp,playerEvidence:{eligible:true,externalId:m.ext,confirmedAppearances:m.confirmed,toleratedMinuteRows:m.tolerated,appearances,minutes,shots,shotsOnTarget:targets,goals,roles,shotsPer90:90*shots/minutes,sotPer90:90*targets/minutes,goalRateProxy:rate,goalPointsAdjustmentPerFixture:adjustment}};
 });
 return {model:"OR1_PLAYER_PROCESS6_V2_MINUTE_SENSITIVITY",gameweek:g,season:process.season,asOf,deadline:process.deadline,horizons:process.horizons,players:details,sourceCapture:manifest.generated_utc,metrics:{sourceRows:playerRows.length,externalIdentities:groups.size,verifiedIdentities:mapping.size,toleratedIdentityRows:[...mapping.values()].reduce((s,m)=>s+m.tolerated.length,0),eligible:details.filter(p=>p.playerEvidence.eligible).length,officialPlayers:details.length,teamFixtures:totals.size,teamShotMismatches:teamShotMismatches.length,rejects,fallbackReasons:details.filter(p=>!p.playerEvidence.eligible).reduce((m,p)=>(m[p.playerEvidence.reason]=(m[p.playerEvidence.reason]??0)+1,m),{})},teamShotMismatches,decisionAuthorized:false,limitations:["Strict normalized exact names plus two exact official appearances; at most one-minute discrepancy on other positive-minute matches, official minutes used; source convention unverified","Shot totals must reconcile; excluded matches cannot support an adjustment","Shots on target times league goals/SOT is not xG; no player chance quality or expected assists","Fixed 50% blend and fallback to Process6; no active model weight"]};
}
