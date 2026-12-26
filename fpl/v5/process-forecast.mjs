// Process6: independent historical component forecast with pre-deadline team context.
import {historyBaseline} from "./history-baseline.mjs";
import {attackContext} from "./attack-context.mjs";
const finite=Number.isFinite,fail=s=>{throw Error(s)},clip=(v,a,b)=>Math.max(a,Math.min(b,v));
export function processForecast(input,matchData){
 const {bootstrap,fixtures,history,manifest,asOf}=input;
 const base=historyBaseline(input),context=attackContext({bootstrap,fixtures,rows:matchData.rows,manifest:matchData.manifest,asOf});
 if(context.gameweek!==base.gameweek||context.shotCoverage!==1)fail("Complete matched shot evidence required");
 const g=base.gameweek,closed=new Set(bootstrap.events.filter(e=>e.finished&&e.data_checked&&e.id<g).map(e=>e.id));
 const past=fixtures.filter(f=>closed.has(f.event)&&f.finished),mean=past.reduce((s,f)=>s+f.team_h_score+f.team_a_score,0)/(2*past.length);
 const venue={home:past.reduce((s,f)=>s+f.team_h_score,0)/past.length/mean,away:past.reduce((s,f)=>s+f.team_a_score,0)/past.length/mean};
 if(!finite(mean)||mean<=0||Object.values(venue).some(v=>!finite(v)||v<=0))fail("Invalid league rate");
 const teams=new Map(context.teams.map(t=>{
  const a=t.season,n=a.matches,shrink=v=>(n*v+4*mean)/(n+4);
  return [t.id,{...t,attack:shrink(.5*a.goals/n+.5*a.sotPerMatch*context.leagueGoalRate),defence:shrink(.5*a.conceded/n+.5*a.sotAgainstPerMatch*context.leagueGoalRate),recent:(t.last6.goals+2*mean)/(t.last6.matches+2)}];
 }));
 const intensity=(a,b,home)=>teams.get(a).attack*teams.get(b).defence/mean*(home?venue.home:venue.away);
 const baseMap=new Map(base.players.map(p=>[p.id,p])),samples=new Map(base.trainingGWs.map(w=>[w,new Map(history[w].elements.map(p=>[p.id,p]))])),events=new Map(bootstrap.events.map(e=>[e.id,e]));
 const fixturesByTeam=new Map();
 for(const f of fixtures)for(const id of [f.team_h,f.team_a]){const k=id+":"+f.event;if(!fixturesByTeam.has(k))fixturesByTeam.set(k,[]);fixturesByTeam.get(k).push(f);}
 const by=(id,w)=>fixturesByTeam.get(id+":"+w)??[];
 const rows=bootstrap.elements.map(p=>{
  const b=baseMap.get(p.id),join=Date.parse(p.team_join_date??"");let n=0,pts=0,att=0,cs=0,sixty=0,single=true,goals=0,assists=0,teamGoals=0;
  for(const w of base.trainingGWs){const fs=by(p.team,w),r=samples.get(w).get(p.id);
   if(!fs.length||!r||(finite(join)&&join>Date.parse(events.get(w).deadline_time))||r.explain.some(e=>!fs.some(f=>f.id===e.fixture))||r.stats.minutes>90*fs.length||r.stats.starts>fs.length)continue;
   if(![r.stats.goals_scored,r.stats.assists].every(v=>Number.isInteger(v)&&v>=0))fail("Missing goal/assist stats");
   let observed=0;for(const e of r.explain){if(!Array.isArray(e.stats))fail("Missing point explanation");for(const x of e.stats){if(!finite(x.points))fail("Invalid explained points");observed+=x.points;if(["goals_scored","assists"].includes(x.identifier))att+=x.points;if(x.identifier==="clean_sheets")cs+=x.points;}}
   if(observed!==r.stats.total_points)fail("Point explanation mismatch player "+p.id+" GW"+w);
   n+=fs.length;pts+=r.stats.total_points;goals+=r.stats.goals_scored;assists+=r.stats.assists;teamGoals+=fs.reduce((s,f)=>s+(f.team_h===p.team?f.team_h_score:f.team_a_score),0);if(fs.length!==1)single=false;else sixty+=Number(r.stats.minutes>=60);
  }
  if(n!==b.historyFixtures||att<0||cs<0)fail("Historical component mismatch");
  const denominator=n+2,rate=(pts+3)/denominator,attack=att/denominator,clean=cs/denominator,p60=(sixty+.5)/denominator,csValue=[4,4,1,0][p.element_type-1];
  const detail=[],xp=[],xpCS=[];
  for(const w of base.horizons){let a=0,c=0;const availability=w===g?b.availabilityFactor:1;
   for(const f of by(p.team,w)){const home=f.team_h===p.team,opp=home?f.team_a:f.team_h,lambda=intensity(p.team,opp,home),against=intensity(opp,p.team,!home),factor=clip(lambda/teams.get(p.team).recent,.5,1.5);
    const forecast=rate+attack*(factor-1),cleanPred=single?p60*csValue*Math.exp(-against):clean;
    a+=forecast;c+=forecast-clean+cleanPred;
    detail.push({gw:w,fixture:f.id,opp,home,teamGoalIntensity:lambda,opponentGoalIntensity:against,attackMultiplier:factor,attackPoints:attack*factor,cleanSheetPoints:cleanPred,availability});
   }
   xp.push({gw:w,xp:a*availability});xpCS.push({gw:w,xp:c*availability});
  }
  return {...b,xp,xpCS,baseXp:b.xp,components:{historicalAttackPoints:attack,historicalCleanSheetPoints:clean,otherPoints:rate-attack-clean,p60Proxy:single?p60:null,goals,assists,teamGoals,goalInvolvementPerTeamGoal:teamGoals?(goals+assists)/teamGoals:null,penaltyOrder:p.penalties_order??null,cornerOrder:p.corners_and_indirect_freekicks_order??null,freeKickOrder:p.direct_freekicks_order??null},detail};
 });
 return {model:"OR1_PROCESS6_ATTACK_V1",secondary:"OR1_PROCESS6_CS_V1",season:base.season,gameweek:g,asOf,deadline:base.deadline,horizons:base.horizons,trainingGWs:base.trainingGWs,players:rows,leagueGoalMean:mean,venue,coverage:context.shotCoverage,xgCoverage:context.xgCoverage,teamRates:[...teams.values()].map(t=>({id:t.id,name:t.name,attack:t.attack,defence:t.defence,recent:t.recent})),decisionAuthorized:false,limitations:["Fixed heuristic coefficients, not fitted or calibrated","Team goal intensity is a shots/goals proxy, not xG","Historical attacking involvement and minutes; set-piece roles displayed only","No player-level chance quality, correlated appearances or future role changes","Do not promote or combine with external forecast without held-out evidence"]};
}
export function scoreProcess(model,external,bootstrap,post,live){
 const g=model.gameweek,e=post.events.find(e=>e.id===g);
 if(!e?.finished||!e.data_checked||external.gameweek!==g)fail("Unsettled/mismatched outcome");
 const by=new Map(model.players.map(p=>[p.id,p])),pmap=new Map(post.elements.map(p=>[p.id,p])),actual=new Map(live.elements.map(p=>[p.id,p.stats])),rows=[];
 for(const p of bootstrap.elements){const m=by.get(p.id),f=external.players.get(p.id),r=actual.get(p.id);
  if(!m||!f||!r||m.code!==p.code||f.code!==p.code||pmap.get(p.id)?.code!==p.code)continue;
  const official=p.ep_next===null||p.ep_next===undefined||String(p.ep_next).trim()===""?NaN:Number(p.ep_next);
  const row={id:p.id,actual:r.total_points,minutes:r.minutes,history:m.baseXp[0].xp,attack:m.xp[0].xp,attackCS:m.xpCS[0].xp,external:f.xp[0].xp,official};
  if(Object.values(row).every(finite))rows.push(row);
 }
 if(rows.length/bootstrap.elements.length<.95)fail("Insufficient matched outcomes");
 function metrics(rs,k){if(!rs.length)fail("Empty cohort");return {n:rs.length,rmse:Math.sqrt(rs.reduce((s,r)=>s+(r[k]-r.actual)**2,0)/rs.length),mae:rs.reduce((s,r)=>s+Math.abs(r[k]-r.actual),0)/rs.length,bias:rs.reduce((s,r)=>s+r[k]-r.actual,0)/rs.length,top20Actual:[...rs].sort((a,b)=>b[k]-a[k]||a.id-b.id).slice(0,20).reduce((s,r)=>s+r.actual,0)/Math.min(20,rs.length)};}
 return {gw:g,matched:rows.length,models:Object.fromEntries(["history","attack","attackCS","external","official"].map(k=>[k,{all:metrics(rows,k),played60:metrics(rows.filter(r=>r.minutes>=60),k)}])),decisionAuthorized:false,autoPromote:false};
}
