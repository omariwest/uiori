// Task 3 research prototype; exact 0/1/2 FT enumeration unless limit reached.
export function searchMarket(market,options){
 const err=x=>{throw Error(x)},pos=["GKP","DEF","MID","FWD"],need=[2,5,5,3],formations=[[3,4,3],[3,5,2],[4,3,3],[4,4,2],[4,5,1],[5,2,3],[5,3,2],[5,4,1]],finite=Number.isFinite;
 const {owned,bankTenths,freeTransfers,maxTransfers=2,topK=10,nodeLimit=3000000,horizonWeights=market.horizons?.map(()=>1)}=options;
 if(!market.marketReady||market.blockers?.length||!Array.isArray(market.players)||!Array.isArray(market.horizons)||!market.horizons.length||market.horizons.length>5||market.horizons.some((g,i)=>g!==market.gameweek+i))err("Market snapshot not ready");
 if(!Array.isArray(owned)||owned.length!==15||!Number.isInteger(bankTenths)||bankTenths<0||!Number.isInteger(freeTransfers)||freeTransfers<0||freeTransfers>5||!Number.isInteger(maxTransfers)||maxTransfers<0||maxTransfers>2||!Number.isInteger(topK)||topK<1||topK>100||!Number.isInteger(nodeLimit)||nodeLimit<1||!Array.isArray(horizonWeights)||horizonWeights.length!==market.horizons.length||horizonWeights.some(w=>!finite(w)||w<0)||!horizonWeights.some(w=>w>0))err("Invalid search inputs");
 const cap=Math.min(maxTransfers,freeTransfers),map=new Map();
 for(const r of market.players){
  const j=pos.indexOf(r.position),xp=r.projection?.xp;
  if(!Number.isInteger(r.id)||r.id<=0||map.has(r.id)||j<0||!Number.isInteger(r.teamId)||!Number.isInteger(r.buyPriceTenths)||r.buyPriceTenths<=0||!Array.isArray(xp)||xp.length!==market.horizons.length||xp.some((x,i)=>x.gw!==market.horizons[i]||!finite(x.xp)))err("Invalid player or incomplete horizon "+r.id);
  map.set(r.id,{id:r.id,name:r.name,pos:j,team:r.teamId,price:r.buyPriceTenths,x:xp.map(x=>x.xp),buyable:r.projection.buyable===true,status:r.status});
 }
 const ownedMap=new Map(),counts=[0,0,0,0],clubs=new Map(),squad=[];
 for(const o of owned){const p=map.get(o.id);if(!p||ownedMap.has(o.id)||!Number.isInteger(o.sellPriceTenths)||o.sellPriceTenths<=0||o.sellPriceTenths>p.price)err("Missing/invalid exact sell price or owned ID "+o.id);ownedMap.set(o.id,o.sellPriceTenths);squad.push(p);counts[p.pos]++;clubs.set(p.team,(clubs.get(p.team)||0)+1);}
 if(counts.some((n,i)=>n!==need[i])||[...clubs.values()].some(n=>n>3))err("Illegal owned 15");
 const pool=pos.map(()=>[]),excluded={owned:0,notBuyable:0};
 for(const p of map.values()){if(ownedMap.has(p.id))excluded.owned++;else if(!p.buyable)excluded.notBuyable++;else pool[p.pos].push(p);}
 for(const p of pool)p.sort((a,b)=>a.price-b.price||a.id-b.id);
 function evaluate(players,detail=false){
  let value=0;const weeks=[];
  for(let g=0;g<market.horizons.length;g++){
   if(!horizonWeights[g]&&!detail)continue;
   const groups=pos.map(()=>[]);for(const p of players)groups[p.pos].push(p);
   for(const group of groups)group.sort((a,b)=>b.x[g]-a.x[g]||a.id-b.id);
   const sums=groups.map(a=>{const s=[0];for(const p of a)s.push(s[s.length-1]+p.x[g]);return s});
   let best=-Infinity,bf=null;
   for(const f of formations){const ns=[1,...f],s=ns.reduce((a,n,i)=>a+sums[i][n],0),c=Math.max(...groups.map((a,i)=>ns[i]?a[0].x[g]:-Infinity));if(s+c>best+1e-9){best=s+c;bf=ns;}}
   value+=best*horizonWeights[g];
   if(detail){const xi=groups.flatMap((a,i)=>a.slice(0,bf[i])),ranked=[...xi].sort((a,b)=>b.x[g]-a.x[g]||a.id-b.id);weeks.push({gw:market.horizons[g],formation:bf.slice(1).join("-"),xp:best,xi:xi.map(p=>p.id),captain:ranked[0].id,vice:ranked[1].id,bench:groups.flatMap((a,i)=>a.slice(bf[i])).map(p=>p.id)});}
  }
  return {value,weeks};
 }
 const base=evaluate(squad,true),top={0:[{out:[],in:[],cost:0,score:base.value}],1:[],2:[]};
 const stats={0:{feasible:1,examined:1},1:{feasible:0,examined:0},2:{feasible:0,examined:0}},complete={0:true,1:cap<1,2:cap<2};
 let nodes=0,limit=false;
 const cmp=(a,b)=>b.score-a.score||a.cost-b.cost||a.out.join(",").localeCompare(b.out.join(","))||a.in.join(",").localeCompare(b.in.join(","));
 function consider(out,ins,cost,baseClubs,remaining){
  if(nodes>=nodeLimit){limit=true;return false;}
  const k=out.length;stats[k].examined++;nodes++;
  if(cost>bankTenths)return true;
  const add=new Map();for(const p of ins){const n=(add.get(p.team)||0)+1;add.set(p.team,n);if((baseClubs.get(p.team)||0)+n>3)return true;}
  stats[k].feasible++;
  const score=evaluate([...remaining,...ins]).value,r={out:out.map(p=>p.id).sort((a,b)=>a-b),in:ins.map(p=>p.id).sort((a,b)=>a-b),cost,score};
  const list=top[k];if(list.length<topK||cmp(r,list[list.length-1])<0){list.push(r);list.sort(cmp);if(list.length>topK)list.pop();}
  return true;
 }
 function remove(out){const ids=new Set(out.map(p=>p.id)),remaining=squad.filter(p=>!ids.has(p.id)),c=new Map(clubs);for(const p of out)c.set(p.team,c.get(p.team)-1);return {remaining,c,sale:out.reduce((s,p)=>s+ownedMap.get(p.id),0)};}
 if(cap>=1){outer:for(const a of squad){const {remaining,c,sale}=remove([a]);for(const x of pool[a.pos])if(!consider([a],[x],x.price-sale,c,remaining))break outer;}complete[1]=!limit;}
 if(cap>=2&&!limit){outer:for(let i=0;i<squad.length;i++)for(let j=i+1;j<squad.length;j++){
   const a=squad[i],b=squad[j],{remaining,c,sale}=remove([a,b]),xs=pool[a.pos],ys=pool[b.pos];
   for(let u=0;u<xs.length;u++)for(let v=a.pos===b.pos?u+1:0;v<ys.length;v++){const x=xs[u],y=ys[v];if(!consider([a,b],[x,y],x.price+y.price-sale,c,remaining))break outer;}
  }complete[2]=!limit;}
 for(const [k,list] of Object.entries(top))for(const r of list){const gone=new Set(r.out),players=[...squad.filter(p=>!gone.has(p.id)),...r.in.map(id=>map.get(id))];r.delta=r.score-base.value;r.bankAfterTenths=bankTenths-r.cost;r.weeks=evaluate(players,true).weeks;r.transfers=Number(k);}
 return {mode:"RESEARCH_ONLY",marketGameweek:market.gameweek,marketSize:map.size,eligibleIncoming:pool.reduce((s,a)=>s+a.length,0),excluded,requestedTransfers:cap,complete,searchComplete:Object.values(complete).every(Boolean),nodes,nodeLimit,stats,baseline:top[0][0],rankings:top,objective:"Weighted sum of best legal captain-inclusive XI xPts per GW; no autosub, FT future option value, gate/route thresholds, chips or tail layer",decisionAuthorized:false,limitations:["Exact sale prices supplied externally; no account action","No future squad changes, no hits, no affordability from market squad value","Hard player acquisition and freshness gates not evaluated; rankings are hypotheses","All buyable incoming candidates including injuries assessed, not a preselected shortlist","Any node-limited search is incomplete and not a global optimum"]};
}

export function searchTests(search){
 const pos=["GKP","DEF","MID","FWD"],need=[2,5,5,3],players=[],owned=[];
 for(let j=0;j<4;j++){for(let n=0;n<need[j]+2;n++){const id=players.length+1,p={id,name:"P"+id,position:pos[j],teamId:(id-1)%12+1,buyPriceTenths:50,status:"a",projection:{buyable:true,xp:[{gw:17,xp:n+1},{gw:18,xp:n+1}]}};players.push(p);if(n<need[j])owned.push({id,sellPriceTenths:50});}}
 const m={marketReady:true,blockers:[],gameweek:17,horizons:[17,18],players},o={owned,bankTenths:0,freeTransfers:2,maxTransfers:2},run=(a=m,b=o)=>search(a,b),t=[],test=(name,f)=>{try{if(!f())throw Error("false");t.push({name,pass:true})}catch(e){t.push({name,pass:false,error:String(e)})}},throws=f=>{try{f();return false}catch{return true}};
 test("all 8 incoming candidates considered, 0/1/2 exact",()=>{const r=run();return r.searchComplete&&r.eligibleIncoming===8&&r.stats[1].examined===30&&r.stats[2].examined===348&&!r.decisionAuthorized;});
 test("two moves beat one in test universe",()=>{const r=run();return r.rankings[2][0].score>r.rankings[1][0].score&&r.rankings[1][0].delta>0;});
 test("FT stock enforced",()=>run(m,{...o,freeTransfers:1}).rankings[2].length===0);
 test("zero FT yields baseline only",()=>run(m,{...o,freeTransfers:0}).searchComplete&&run(m,{...o,freeTransfers:0}).nodes===0);
 test("node limit cannot claim exhaustive",()=>!run(m,{...o,nodeLimit:4}).searchComplete);
 test("blocked market refused",()=>throws(()=>run({...m,marketReady:false})));
 test("missing sell price refused",()=>throws(()=>run(m,{...o,owned:owned.map((p,i)=>i?p:{id:p.id})})));
 test("invalid horizon refused",()=>throws(()=>run(m,{...o,horizonWeights:[1,-1]})));
 test("unaffordable incoming never selected",()=>{let x=JSON.parse(JSON.stringify(m));for(const p of x.players)if(!owned.some(o=>o.id===p.id))p.buyPriceTenths=100;const r=run(x);return !r.rankings[1].length&&!r.rankings[2].length;});
 test("captain-inclusive legal XI verified",()=>{const r=run();return r.rankings[2][0].weeks.every(w=>w.xi.length===11&&w.xi.includes(w.captain)&&w.bench.length===4&&w.xp===w.xi.reduce((s,id)=>s+m.players.find(p=>p.id===id).projection.xp[0].xp,0)+m.players.find(p=>p.id===w.captain).projection.xp[0].xp);});
 return t;
}
