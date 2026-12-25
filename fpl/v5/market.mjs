// Task 1: read-only player-universe contract. No live squad state or trade authority.
export function buildMarket(bootstrap, fixtures, cat, options) {
  const fail=(x)=>{throw new Error(x)};
  const finite=x=>typeof x==="number"&&Number.isFinite(x);
  const time=x=>typeof x==="string"?Date.parse(x):NaN;
  const id=x=>Number.isInteger(x)&&x>0;
  const unique=(rows,key,label)=>{
    if(!Array.isArray(rows)||!rows.length)fail("Missing "+label);
    const m=new Map();
    for(const r of rows){const k=r[key];if(!id(k)||m.has(k))fail("Invalid/duplicate "+label+" ID "+k);m.set(k,r);}
    return m;
  };
  if(!options||!Number.isInteger(options.gameweek)||options.gameweek<1||options.gameweek>38)fail("Explicit target GW required");
  if(!Number.isInteger(options.season)||options.season<2025)fail("Explicit season start year required");
  const now=time(options.retrievedAt);
  if(!finite(now))fail("Missing retrieval timestamp");
  const gw=options.gameweek, event=bootstrap.events?.find(e=>e.id===gw);
  if(!event||!finite(time(event.deadline_time)))fail("Missing official target deadline");
  const deadline=time(event.deadline_time);
  const d=new Date(deadline), year=d.getUTCFullYear(), month=d.getUTCMonth()+1;
  if((month>=7?year:year-1)!==options.season)fail("Season mismatch");
  if(now>=deadline)fail("Target deadline closed");
  if(cat.gameweek!==gw||time(cat.deadline)!==deadline)fail("Projection GW/deadline mismatch");
  const generated=time(cat.computed_at);
  if(!finite(generated)||generated>now||generated>=deadline)fail("Invalid projection timestamp");
  const ageHours=(now-generated)/3600000;
  const players=unique(bootstrap.elements,"id","official player");
  const teams=unique(bootstrap.teams,"id","club");
  if(teams.size!==20)fail("Expected 20 clubs");
  if(players.size<500)fail("Incomplete official player universe");
  const preds=unique(cat.players,"id","projection");
  const fixtureMap=unique(fixtures,"id","fixture");
  const counts=new Map([...teams.keys()].map(k=>[k,0]));
  for(const f of fixtureMap.values()){
    if(!teams.has(f.team_h)||!teams.has(f.team_a)||f.team_h===f.team_a)fail("Unknown fixture club");
    if(f.event===gw){counts.set(f.team_h,counts.get(f.team_h)+1);counts.set(f.team_a,counts.get(f.team_a)+1);}
  }
  if(![...counts.values()].some(x=>x>0))fail("No target GW fixtures");
  const unknown=[...preds.keys()].filter(k=>!players.has(k));
  const positions={1:"GKP",2:"DEF",3:"MID",4:"FWD"};
  const reasons={},rows=[];
  for(const [key,p] of players){
    const team=teams.get(p.team),pos=positions[p.element_type];
    if(!team||!pos||!Number.isInteger(p.now_cost)||p.now_cost<=0||!["a","d","i","s","u","n"].includes(p.status))fail("Invalid official player "+key);
    const v=preds.get(key), n=counts.get(p.team);
    const problems=[];
    if(!v)problems.push("MISSING_PROJECTION");
    else {
      if(v.team!==team.short_name||({GK:"GKP",GKP:"GKP",DEF:"DEF",MID:"MID",FWD:"FWD"}[v.position])!==pos)problems.push("IDENTITY_CONFLICT");
      if(!finite(v.price)||Math.round(v.price*10)!==p.now_cost||v.status!==p.status)problems.push("PRICE_OR_STATUS_CONFLICT");
      if(!finite(v.xp)||!finite(v.expected_minutes)||v.expected_minutes<0||v.expected_minutes>n*90||![v.play_chance,v.start_chance].every(x=>finite(x)&&x>=0&&x<=1)||v.start_chance>v.play_chance)problems.push("INVALID_PROJECTION");
      if(v.fixtures!==n)problems.push("FIXTURE_MISMATCH");
      if(n===0&&v.xp!==0)problems.push("BLANK_NONZERO");
    }
    for(const x of problems)reasons[x]=(reasons[x]||0)+1;
    rows.push({id:key,code:p.code??null,name:p.web_name,teamId:p.team,team:team.short_name,position:pos,buyPriceTenths:p.now_cost,status:p.status,news:p.news??null,ownershipPct:p.selected_by_percent??null,fixtureCount:n,officialBaselineXp:Number.isFinite(Number(p.ep_next))&&p.ep_next!==null&&p.ep_next!==""?Number(p.ep_next):null,projection:problems.length?null:{source:"FPL Cat",gw,xp:v.xp,expectedMinutes:v.expected_minutes,startProbability:v.start_chance,appearanceProbability:v.play_chance,computedAt:cat.computed_at},issues:problems});
  }
  const covered=rows.filter(r=>r.projection!==null).length;
  const coverage=covered/rows.length;
  const blockers=[];
  if(ageHours>24)blockers.push("STALE_PROJECTION");
  if(unknown.length)blockers.push("UNKNOWN_PROJECTION_IDS");
  if(covered!==rows.length)blockers.push("INCOMPLETE_OR_CONFLICTING_COVERAGE");
  return {schemaVersion:1,season:options.season,gameweek:gw,retrievedAt:options.retrievedAt,deadline:event.deadline_time,projectionComputedAt:cat.computed_at,projectionAgeHours:ageHours,coverage:{official:rows.length,valid:covered,ratio:coverage,unknownProjectionIds:unknown,issues:reasons},blockers,marketReady:blockers.length===0,decisionAuthorized:false,horizons:{oneGw:"FPL_CAT_UNVALIDATED_MODEL",threeGw:null,fiveGw:null},players:rows};
}

export function runTests(build) {
  const now="2026-12-26T02:00:00Z",deadline="2026-12-26T11:00:00Z",opts={season:2026,gameweek:17,retrievedAt:now};
  const teams=Array.from({length:20},(_,i)=>({id:i+1,short_name:"T"+(i+1)}));
  const elements=Array.from({length:670},(_,i)=>({id:i+1,code:1000+i,web_name:"P"+i,team:i%20+1,element_type:i%4+1,now_cost:50,status:"a",ep_next:"2.3"}));
  const bootstrap={events:[{id:17,deadline_time:deadline}],teams,elements};
  const fixtures=Array.from({length:10},(_,i)=>({id:i+1,event:17,team_h:i*2+1,team_a:i*2+2}));
  const cat={gameweek:17,deadline,computed_at:"2026-12-26T00:00:00Z",players:elements.map(p=>({id:p.id,team:"T"+p.team,position:["GKP","DEF","MID","FWD"][p.element_type-1],price:5,status:"a",fixtures:1,xp:3,expected_minutes:75,play_chance:.95,start_chance:.9}))};
  const clone=x=>JSON.parse(JSON.stringify(x)), results=[];
  function test(name,fn){try{if(!fn())throw Error("assertion failed");results.push({name,pass:true});}catch(e){results.push({name,pass:false,error:String(e)});}}
  function throws(fn){try{fn();return false}catch{return true}}
  const run=(c=cat,b=bootstrap,f=fixtures,o=opts)=>build(b,f,c,o);
  test("670/670 coverage, no authorization, no fabricated horizons",()=>{const r=run();return r.marketReady&&r.coverage.valid===670&&r.players.length===670&&!r.decisionAuthorized&&r.horizons.fiveGw===null});
  test("missing player remains in universe and blocks readiness",()=>{let c=clone(cat);c.players.pop();let r=run(c);return !r.marketReady&&r.players.length===670&&r.coverage.valid===669&&r.players[669].projection===null});
  test("duplicate projection ID rejected",()=>{let c=clone(cat);c.players.push(c.players[0]);return throws(()=>run(c))});
  test("duplicate official ID rejected",()=>{let b=clone(bootstrap);b.elements.push(b.elements[0]);return throws(()=>run(cat,b))});
  test("unknown ID blocks",()=>{let c=clone(cat);c.players.push({...c.players[0],id:999});return !run(c).marketReady});
  test("wrong GW rejected",()=>throws(()=>run({...cat,gameweek:18})));
  test("wrong season rejected",()=>throws(()=>run(cat,bootstrap,fixtures,{...opts,season:2025})));
  test("closed deadline rejected",()=>throws(()=>run(cat,bootstrap,fixtures,{...opts,retrievedAt:deadline})));
  test("future source timestamp rejected",()=>throws(()=>run({...cat,computed_at:"2026-12-26T03:00:00Z"})));
  test("stale data blocks",()=>!run({...cat,computed_at:"2026-12-24T00:00:00Z"}).marketReady);
  test("identity mismatch blocks",()=>{let c=clone(cat);c.players[0].team="T2";return !run(c).marketReady});
  test("status/price conflict blocks",()=>{let c=clone(cat);c.players[0].price=5.1;return !run(c).marketReady});
  test("missing xp not converted to zero",()=>{let c=clone(cat);c.players[0].xp=null;return run(c).players[0].projection===null});
  test("probability sanity",()=>{let c=clone(cat);c.players[0].start_chance=1.01;return !run(c).marketReady});
  test("fixture conflict blocks",()=>{let c=clone(cat);c.players[0].fixtures=2;return !run(c).marketReady});
  test("double fixture minutes permitted",()=>{let f=clone(fixtures),c=clone(cat);f.push({id:11,event:17,team_h:1,team_a:2});for(const p of c.players.filter(p=>p.team==="T1"||p.team==="T2")){p.fixtures=2;p.expected_minutes=150}return run(c,bootstrap,f).marketReady});
  test("incomplete universe rejected",()=>throws(()=>run(cat,{...bootstrap,elements:elements.slice(0,40)})));
  return results;
}
