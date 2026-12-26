// Team attacking process evidence, never an uncalibrated forecast override.
export function attackContext({bootstrap,fixtures,rows,manifest,asOf}){
 const fail=x=>{throw Error(x)},int=Number.isInteger,finite=Number.isFinite;
 const now=Date.parse(asOf),capture=Date.parse(manifest.generated_utc),next=bootstrap.events.find(e=>e.is_next);
 const summary=manifest.leagues?.find(l=>l.folder==="data/ENG_1_premier-league");
 if(!next||!finite(now)||!finite(capture)||capture>now||now-capture>48*3600000||now>=Date.parse(next.deadline_time)||!summary||summary.errors?.length||summary.results!==rows.length||bootstrap.teams.length!==20)fail("Unverified match archive timing or coverage");
 const team=new Map(bootstrap.teams.map(t=>[t.id,t])),names=new Map(bootstrap.teams.map(t=>[t.name,t.id]));
 for(const [alias,canonical] of [["Coventry","Coventry City"],["Hull","Hull City"],["Ipswich","Ipswich Town"]])if(names.has(canonical))names.set(alias,names.get(canonical));
 const closed=new Set(bootstrap.events.filter(e=>e.finished&&e.data_checked&&e.id<next.id).map(e=>e.id));
 const official=fixtures.filter(f=>closed.has(f.event)&&f.finished&&Date.parse(f.kickoff_time)<now);
 const lookup=new Map(official.map(f=>[f.event+":"+f.team_h+":"+f.team_a,f]));
 if(lookup.size!==official.length)fail("Duplicate official fixture");
 const seen=new Set(),records=[],num=v=>typeof v==="string"&&v.trim()!==""?Number(v):NaN;
 for(const r of rows){
  const g=num(r.gw),h=names.get(r.home),a=names.get(r.away),f=lookup.get(g+":"+h+":"+a);
  if(!f||seen.has(f.id)||r.date!==f.kickoff_time.slice(0,10)||num(r.ft_home)!==f.team_h_score||num(r.ft_away)!==f.team_a_score)fail("Unmatched, duplicate or inconsistent match "+r.home+" / "+r.away+" GW"+r.gw);
  seen.add(f.id);
  const [hs,as,ht,at,hx,ax]=[r.home_shots,r.away_shots,r.home_target,r.away_target,r.home_xg,r.away_xg].map(num);
  const shotValid=[hs,as,ht,at].every(v=>int(v)&&v>=0)&&ht<=hs&&at<=as;
  const xgValid=[hx,ax].every(v=>finite(v)&&v>=0);
  records.push({id:f.id,gw:g,h,a,hg:f.team_h_score,ag:f.team_a_score,hs,as,ht,at,hx,ax,shotValid,xgValid});
 }
 if(seen.size!==official.length||official.length<60)fail("Incomplete settled fixture coverage");
 const shotRows=records.filter(r=>r.shotValid),xgRows=records.filter(r=>r.xgValid);
 if(shotRows.length/records.length<.95)fail("Insufficient shot coverage");
 const leagueGoalRate=shotRows.reduce((s,r)=>s+r.hg+r.ag,0)/shotRows.reduce((s,r)=>s+r.ht+r.at,0);
 if(!finite(leagueGoalRate)||leagueGoalRate<=0)fail("Invalid league scoring rate");
 const allXg=xgRows.length===records.length;
 function summarize(id,rs){
  const rr=rs.filter(r=>r.h===id||r.a===id),shots=rr.filter(r=>r.shotValid),xgs=rr.filter(r=>r.xgValid),goals=rr.reduce((s,r)=>s+(r.h===id?r.hg:r.ag),0),conceded=rr.reduce((s,r)=>s+(r.h===id?r.ag:r.hg),0),points=rr.reduce((s,r)=>{const d=(r.h===id?r.hg-r.ag:r.ag-r.hg);return s+(d>0?3:d===0?1:0)},0);
  const shotGoals=shots.reduce((s,r)=>s+(r.h===id?r.hg:r.ag),0);
  const sh=shots.reduce((s,r)=>s+(r.h===id?r.hs:r.as),0),sot=shots.reduce((s,r)=>s+(r.h===id?r.ht:r.at),0),sota=shots.reduce((s,r)=>s+(r.h===id?r.at:r.ht),0);
  const xg=allXg?xgs.reduce((s,r)=>s+(r.h===id?r.hx:r.ax),0):null;
  return {matches:rr.length,shotMatches:shots.length,goals,conceded,points,shots:sh,shotsOnTarget:sot,shotsOnTargetAgainst:sota,shotsPerMatch:shots.length?sh/shots.length:null,sotPerMatch:shots.length?sot/shots.length:null,sotAgainstPerMatch:shots.length?sota/shots.length:null,goalsPerSOT:sot?shotGoals/sot:null,leagueRateGoalGap:sot*leagueGoalRate-shotGoals,xg,xgMatches:xgs.length};
 }
 const teams=bootstrap.teams.map(t=>({id:t.id,name:t.name,short:t.short_name,season:summarize(t.id,records),last6:summarize(t.id,records.filter(r=>r.gw>=next.id-6))}));
 if(teams.some(t=>t.season.shotMatches/t.season.matches<.95||t.last6.shotMatches<4))fail("Insufficient individual team coverage");
 const rank=(t,metric,window="season",desc=true)=>1+teams.filter(v=>desc?v[window][metric]>t[window][metric]+1e-9:v[window][metric]<t[window][metric]-1e-9).length;
 for(const t of teams){
  t.tableRank=1+teams.filter(v=>v.season.points>t.season.points||v.season.points===t.season.points&&(v.season.goals-v.season.conceded>t.season.goals-t.season.conceded||v.season.goals-v.season.conceded===t.season.goals-t.season.conceded&&v.season.goals>t.season.goals)).length;
  t.shotsRank=rank(t,"shotsPerMatch");t.sotRank=rank(t,"sotPerMatch");t.sotAgainstRank=rank(t,"sotAgainstPerMatch");t.recentSotRank=rank(t,"sotPerMatch","last6");
  t.attackSignal=t.sotRank<=5&&t.season.leagueRateGoalGap>0?"HIGH_SHOT_VOLUME_LOW_REALIZED_GOALS":"NO_TOP5_UNDERCONVERSION_FLAG";
  t.fixtures=fixtures.filter(f=>f.event>=next.id&&f.event<=Math.min(next.id+4,38)&&(f.team_h===t.id||f.team_a===t.id)).map(f=>{const opp=teams.find(v=>v.id===(f.team_h===t.id?f.team_a:f.team_h));return {gw:f.event,opponent:opp.short,home:f.team_h===t.id,opponentSOTAgainstPerMatch:opp.season.sotAgainstPerMatch,opponentRecentSOTAgainstPerMatch:opp.last6.sotAgainstPerMatch};});
 }
 return {gameweek:next.id,asOf,sourceCapture:manifest.generated_utc,matchedFixtures:records.length,shotCoverage:shotRows.length/records.length,xgCoverage:xgRows.length/records.length,leagueGoalRate,teams,model:"TEAM_PROCESS_DIAGNOSTICS_V1",forecastAdjustment:0,decisionAuthorized:false,limitations:["Shot-volume and goals-per-SOT are diagnostic proxies, not xG or a prediction of finishing regression; own goals and shot quality can affect ratios.","No automatic player xP bonus; opponent adjustment and player attacking share require separately calibrated model.","Partial xG coverage not used for league ranking; team table calculated from results, excludes any external deductions."]};
}
export function processTests(fn){
 const t=[],test=(name,f)=>{try{if(!f())throw Error("false");t.push({name,pass:true})}catch(e){t.push({name,pass:false,error:e.message})}};
 test("missing inputs rejected",()=>{try{fn({bootstrap:{events:[]},fixtures:[],rows:[],manifest:{},asOf:"2026-12-26T09:00:00Z"});return false}catch{return true}});
 return t;
}
