// OR1 v5 Task 4: catalog-limited multi-period research; no account action.
export function strategyModel(market,options){
  const fail=x=>{throw Error(x)},int=Number.isInteger,finite=Number.isFinite;
  const pos=["GKP","DEF","MID","FWD"],need=[2,5,5,3],forms=[[3,4,3],[3,5,2],[4,3,3],[4,4,2],[4,5,1],[5,2,3],[5,3,2],[5,4,1]];
  const chips=["FH","WC","TC","BB"],bit=c=>1<<chips.indexOf(c),validChip=c=>chips.includes(c),mask=a=>{if(!Array.isArray(a)||a.some(c=>!validChip(c))||new Set(a).size!==a.length)fail("Invalid chip inventory");return a.reduce((m,c)=>m|bit(c),0);};
  const {owned,bankTenths,freeTransfers,unusedChips,secondHalfPlayable=[],previousFreeHit=false,alreadyMadeTransfers=0}=options;
  if(!market.marketReady||market.blockers?.length||!int(market.gameweek)||market.gameweek<2||market.gameweek>38||!Array.isArray(market.horizons)||!market.horizons.length||market.horizons.length>5||market.horizons.some((g,i)=>g!==market.gameweek+i||g>38))fail("Market not ready or invalid horizon");
  if(!Array.isArray(owned)||owned.length!==15||!int(bankTenths)||bankTenths<0||!int(freeTransfers)||freeTransfers<1||freeTransfers>5||alreadyMadeTransfers!==0||typeof previousFreeHit!=="boolean")fail("Exact pre-transfer account state required");
  if(market.gameweek>=20&&secondHalfPlayable.length)fail("Specify current half chips in unusedChips");
  const firstMask=mask(unusedChips),nextMask=mask(secondHalfPlayable),map=new Map();
  for(const r of market.players){
    const p=pos.indexOf(r.position),x=r.projection?.xp;
    if(!int(r.id)||r.id<=0||map.has(r.id)||p<0||!int(r.teamId)||r.teamId<=0||!int(r.buyPriceTenths)||r.buyPriceTenths<=0||!Array.isArray(x)||x.length!==market.horizons.length||x.some((v,i)=>v.gw!==market.horizons[i]||!finite(v.xp)))fail("Invalid player "+r.id);
    map.set(r.id,{id:r.id,name:r.name,pos:p,team:r.teamId,buy:r.buyPriceTenths,buyable:r.projection.buyable===true,x:x.map(v=>v.xp)});
  }
  function legal(ids){if(!Array.isArray(ids)||ids.length!==15||new Set(ids).size!==15)return false;const p=[0,0,0,0],c=new Map();for(const id of ids){const r=map.get(id);if(!r)return false;p[r.pos]++;c.set(r.team,(c.get(r.team)||0)+1);}return p.every((v,i)=>v===need[i])&&[...c.values()].every(v=>v<=3);}
  const initialIds=owned.map(o=>o.id).sort((a,b)=>a-b);
  if(!legal(initialIds))fail("Initial squad illegal");
  const initialSell=new Map();for(const o of owned){if(!int(o.sellPriceTenths)||o.sellPriceTenths<=0||o.sellPriceTenths>map.get(o.id).buy)fail("Missing exact sale price");initialSell.set(o.id,o.sellPriceTenths);}
  const key=ids=>ids.join(",");
  function lineup(ids,g,chip="NONE"){
    const groups=pos.map(()=>[]);for(const id of ids)groups[map.get(id).pos].push(map.get(id));
    for(const a of groups)a.sort((p,q)=>q.x[g]-p.x[g]||p.id-q.id);
    const sums=groups.map(a=>{const z=[0];for(const p of a)z.push(z[z.length-1]+p.x[g]);return z;});
    let best=-Infinity,bf=null;
    for(const f of forms){const n=[1,...f],xi=n.reduce((s,k,i)=>s+sums[i][k],0),cap=Math.max(...groups.map(a=>a[0].x[g]));const value=(chip==="BB"?sums.reduce((s,a)=>s+a[a.length-1],0):xi)+cap*(chip==="TC"?2:1);if(value>best+1e-9){best=value;bf=n;}}
    const starters=groups.flatMap((a,i)=>a.slice(0,bf[i])),ranked=[...starters].sort((p,q)=>q.x[g]-p.x[g]||p.id-q.id);
    return {xp:best,xi:starters.map(p=>p.id),captain:ranked[0].id,vice:ranked[1].id,bench:groups.flatMap((a,i)=>a.slice(bf[i])).map(p=>p.id),formation:bf.slice(1).join("-")};
  }
  // Static price scenario: continuously retained original players preserve exact
  // selling price; players bought during the horizon resell at the frozen buy price.
  function transition(state,target){
    const a=new Set(state.ids),b=new Set(target),out=state.ids.filter(id=>!b.has(id)),ins=target.filter(id=>!a.has(id));
    if(ins.some(id=>!map.get(id).buyable))return null;
    const cash=state.cash+out.reduce((s,id)=>s+state.sell.get(id),0)-ins.reduce((s,id)=>s+map.get(id).buy,0);
    if(cash<0)return null;
    return {ids:target,sell:new Map(target.map(id=>[id,a.has(id)?state.sell.get(id):map.get(id).buy])),cash,n:ins.length,out,ins};
  }
  const initial={ids:initialIds,sell:initialSell,cash:bankTenths,ft:freeTransfers,chips:firstMask,prevFH:previousFreeHit,score:0,path:[]};
  return {map,legal,key,lineup,transition,initial,firstMask,nextMask,chips,bit,validChip,positions:pos,horizons:market.horizons};
}

export function buildStrategyCatalog(market,options,{depth=3,maxCatalog=100,extraSquads=[]}={}){
  const m=strategyModel(market,options),{map,initial,horizons,legal,key,transition,lineup}=m;
  if(!Number.isInteger(depth)||depth<0||depth>8||!Number.isInteger(maxCatalog)||maxCatalog<1||maxCatalog>500||!Array.isArray(extraSquads))throw Error("Invalid catalog settings");
  const library=new Map([[key(initial.ids),initial.ids]]),pool=m.positions.map(()=>[]);
  for(const r of map.values())if(r.buyable)pool[r.pos].push(r);
  for(const a of extraSquads){const ids=[...a].sort((x,y)=>x-y);if(!legal(ids))throw Error("Illegal additional squad");library.set(key(ids),ids);}
  if(library.size>maxCatalog)throw Error("Initial catalog exceeds limit");
  const goals=[];for(let g=0;g<horizons.length;g++){goals.push({gs:[g],chip:"NONE",kind:"single"});goals.push({gs:horizons.map((_,i)=>i).slice(g),chip:"NONE",kind:"suffix"});}
  if(options.unusedChips.includes("BB")||options.secondHalfPlayable?.includes("BB"))for(let g=0;g<horizons.length;g++)goals.push({gs:[g],chip:"BB",kind:"bench"});
  if(options.unusedChips.includes("TC")||options.secondHalfPlayable?.includes("TC"))for(let g=0;g<horizons.length;g++)goals.push({gs:[g],chip:"TC",kind:"triple"});
  let examined=0,feasible=0,truncated=false;
  const score=(ids,goal)=>goal.gs.reduce((s,g)=>s+lineup(ids,g,goal.chip).xp,0);
  outer:for(const goal of goals){
    let ids=initial.ids,v=score(ids,goal);
    for(let step=0;step<depth;step++){
      const owns=new Set(ids);let best=null,bs=v;
      for(const out of ids)for(const p of pool[map.get(out).pos]){
        if(owns.has(p.id))continue;examined++;
        const next=ids.filter(id=>id!==out).concat(p.id).sort((a,b)=>a-b);
        // Price every catalog entry relative to the initial account, not market value.
        if(!legal(next)||!transition(initial,next))continue;
        feasible++;const s=score(next,goal);if(s>bs+1e-9){best=next;bs=s;}
      }
      if(!best)break;ids=best;v=bs;
      if(!library.has(key(ids))&&library.size>=maxCatalog){truncated=true;break outer;}
      library.set(key(ids),ids);
    }
  }
  return {squads:[...library.values()],marketSize:map.size,eligibleBuyable:pool.reduce((s,a)=>s+a.length,0),examined,feasible,depth,maxCatalog,truncated,globalOptimal:false,mode:"FULL_MARKET_SINGLE_SWAP_LOCAL_SEARCH",limitations:"Local single-swap improvement, multiple objectives, starting from initial squad; misses joint funding moves and globally optimal chip squads. Extra legal squads may be supplied; never claim complete global search."};
}

export function optimizeStrategy(market,options,catalog,policy={},runtime={}){
  const m=strategyModel(market,options),{initial,map,legal,key,lineup,transition,firstMask,nextMask,chips,bit,horizons}=m;
  const {schedule={},terminalFTValues=[0,1,2],nodeLimit=1000000}=policy;
  if(!Array.isArray(catalog)||!catalog.length||catalog.length>500||!Array.isArray(terminalFTValues)||!terminalFTValues.length||terminalFTValues.some(x=>!Number.isFinite(x)||x<0)||!Number.isInteger(nodeLimit)||nodeLimit<1)throw Error("Invalid strategy search policy");
  const allowed=["ANY","NONE","ROLL","FH","WC","TC","BB"];
  for(const [g,c] of Object.entries(schedule))if(!horizons.includes(Number(g))||!allowed.includes(c))throw Error("Invalid scheduled action");
  const unique=new Map([[key(initial.ids),initial.ids]]);
  for(const a of catalog){if(!legal(a))throw Error("Illegal candidate squad");const ids=[...a].sort((x,y)=>x-y);unique.set(key(ids),ids);}
  const squads=[...unique.values()],lineups=new Map();
  if(runtime.lineupEvaluator!==undefined&&typeof runtime.lineupEvaluator!=="function")throw Error("Invalid research lineup evaluator");
  function cached(ids,g,chip){
    const c=chip==="TC"||chip==="BB"?chip:"NONE",k=key(ids)+":"+g+":"+c;
    if(!lineups.has(k)){
      const v=runtime.lineupEvaluator?runtime.lineupEvaluator(ids,g,c):lineup(ids,g,c);
      if(runtime.lineupEvaluator&&(!v||!Number.isFinite(v.xp)||!Array.isArray(v.xi)||v.xi.length!==11||!Array.isArray(v.bench)||v.bench.length!==4||new Set([...v.xi,...v.bench]).size!==15||[...v.xi,...v.bench].some(id=>!ids.includes(id))||!v.xi.includes(v.captain)||!v.xi.includes(v.vice)||v.captain===v.vice))throw Error("Invalid research lineup result");
      lineups.set(k,v);
    }
    return lineups.get(k);
  }
  // Exact state dominance: future possibilities depend on the permanent squad,
  // exact sell basis, bank, FT balance, chip inventory and previous FH flag.
  function stateKey(s){return [key(s.ids),s.ids.map(id=>s.sell.get(id)).join(","),s.cash,s.ft,s.chips,+s.prevFH].join("|");}
  let front=[initial],nodes=0,complete=true;const layers=[];
  for(let i=0;i<horizons.length;i++){
    const gw=horizons[i],constraint=schedule[gw]??"ANY",next=new Map();
    outer:for(const state of front){
      const available=state.chips,actions=["NONE",...chips.filter(c=>(available&bit(c))&&!(c==="FH"&&state.prevFH))];
      for(const chip of actions){
        if(constraint!=="ANY"&&constraint!=="ROLL"&&constraint!==chip)continue;
        if(constraint==="ROLL"&&chip!=="NONE")continue;
        const structural=chip==="FH"||chip==="WC";
        for(const target of constraint==="ROLL"?[state.ids]:squads){
          if(nodes>=nodeLimit){complete=false;break outer;}nodes++;
          const tr=transition(state,target);if(!tr||(structural&&tr.n===0)||(!structural&&tr.n>state.ft))continue;
          // No point hits. TC and BB may be combined with ordinary free transfers.
          const temporary=chip==="FH",ft=structural?state.ft:Math.min(5,state.ft-tr.n+1);
          let inventory=chip==="NONE"?available:available&~bit(chip);
          const expired=gw===19||gw===38?chips.filter(c=>inventory&bit(c)):[];
          if(gw===19)inventory=nextMask;else if(gw===38)inventory=0;
          const l=cached(target,i,chip),s={ids:temporary?state.ids:tr.ids,sell:temporary?state.sell:tr.sell,cash:temporary?state.cash:tr.cash,ft,chips:inventory,prevFH:temporary,score:state.score+l.xp,path:[...state.path,{gw,action:chip==="NONE"?(tr.n?"TRANSFER":"ROLL"):chip,chip,transfers:tr.n,out:tr.out,in:tr.ins,weekSquad:target,permanentSquad:temporary?state.ids:tr.ids,weekCashTenths:tr.cash,bankAfterTenths:temporary?state.cash:tr.cash,ftBefore:state.ft,ftAfter:ft,expired,unusedPlayableAfter:chips.filter(c=>inventory&bit(c)),...l}]};
          const k=stateKey(s),old=next.get(k);if(!old||s.score>old.score+1e-9)next.set(k,s);
        }
      }
    }
    layers.push({gw,inputStates:front.length,outputStates:next.size,nodes});
    if(!complete){return {status:"LIMIT_REACHED",catalogComplete:false,globalOptimal:false,decisionAuthorized:false,nodes,layers,results:[]};}
    front=[...next.values()];if(!front.length)return {status:"NO_FEASIBLE_PATH",catalogComplete:true,globalOptimal:false,decisionAuthorized:false,nodes,layers,results:[]};
  }
  const end=horizons[horizons.length-1],results=terminalFTValues.map(v=>{
    const value=end===38?0:v;
    const best=front.reduce((a,b)=>!a||b.score+value*b.ft>a.score+value*a.ft+1e-9?b:a,null);
    return {terminalFTValue:value,projectedPoints:best.score,terminalFT:best.ft,terminalCredit:value*best.ft,objective:best.score+value*best.ft,path:best.path,unusedPlayable:chips.filter(c=>best.chips&bit(c))};
  });
  return {status:"EXACT_WITHIN_CATALOG",catalogComplete:true,globalOptimal:false,decisionAuthorized:false,catalogSize:squads.length,nodes,layers,results,policy:{schedule,terminalFTValues,secondHalfPlayable:options.secondHalfPlayable??[],staticPrices:true},limitations:["Catalog-limited, not a global optimum across all squads or price scenarios",runtime.lineupEvaluator?"Research lineup evaluator supplied; inspect per-week scoring mode and probability assumptions":"Future predictions frozen; no information arrival, substitutions or vice-captain expectation","Second-half playable chips explicitly scoped; omitted chips reserved, not used","Terminal FT credit is sensitivity, not realized points; do not add it on top of explicit future transfer gains within horizon","No hits, no automatic chip threshold or Transfer Gate bypass"]};
}
