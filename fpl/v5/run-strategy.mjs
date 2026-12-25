import {strategyModel,buildStrategyCatalog,optimizeStrategy} from "./strategy.mjs";
import {readFile} from "node:fs/promises";
function strategyTests(model,generate,solve){
 const pos=["GKP","DEF","MID","FWD"],need=[2,5,5,3],players=[],owned=[],horizons=[17,18,19,20,21];
 for(let j=0;j<4;j++)for(let k=0;k<need[j]+1;k++){const id=players.length+1;players.push({id,name:"P"+id,position:pos[j],teamId:id%9+1,buyPriceTenths:50,status:"a",projection:{buyable:true,xp:horizons.map((gw,g)=>({gw,xp:k===need[j]?4+((j+g)%3):2+(k%3)}))}});if(k<need[j])owned.push({id,sellPriceTenths:50});}
 const market={marketReady:true,blockers:[],gameweek:17,horizons,players},opt={owned,bankTenths:0,freeTransfers:2,unusedChips:["FH","WC"],secondHalfPlayable:[]},a=owned.map(o=>o.id),b=a.filter(id=>id!==1).concat(3),c=a.filter(id=>id!==4).concat(9),catalog=[a,b,c],pol={schedule:{17:"ROLL",18:"FH",19:"WC",20:"ROLL",21:"ROLL"},terminalFTValues:[0,1,2]};
 const run=(o=opt,ca=catalog,p=pol)=>solve(market,o,ca,p),res=run(),r=res.results[0],p=r.path;
 const tests=[],test=(name,f)=>{try{if(!f())throw Error("false");tests.push({name,pass:true});}catch(e){tests.push({name,pass:false,error:String(e)})}},throws=f=>{try{f();return false}catch{return true}};
 test("roll / FH / WC preserves three FT entering GW20",()=>p.slice(0,3).map(x=>x.ftAfter).join(",")==="3,3,3");
 test("FH restores permanent squad, cash and basis",()=>p[1].permanentSquad.join(",")===p[0].permanentSquad.join(",")&&p[1].bankAfterTenths===p[0].bankAfterTenths&&p[1].weekSquad.join(",")!==p[1].permanentSquad.join(","));
 test("WC changes permanent squad",()=>p[2].permanentSquad.join(",")===p[2].weekSquad.join(",")&&p[2].transfers>0);
 test("FH / roll / WC same FT inventory",()=>run(opt,catalog,{...pol,schedule:{17:"FH",18:"ROLL",19:"WC",20:"ROLL",21:"ROLL"}}).results[0].path[2].ftAfter===3);
 test("unused first-half chip expires, not transferred into second",()=>run(opt,catalog,{...pol,schedule:Object.fromEntries(horizons.map(g=>[g,"ROLL"]))}).results[0].path[2].expired.length===2);
 test("consecutive FH across reset forbidden",()=>run({...opt,secondHalfPlayable:["FH"]},catalog,{...pol,schedule:{17:"ROLL",18:"ROLL",19:"FH",20:"FH",21:"ROLL"}}).status==="NO_FEASIBLE_PATH");
 test("second-half FH allowed after gap",()=>run({...opt,secondHalfPlayable:["FH"]},catalog,{...pol,schedule:{17:"ROLL",18:"ROLL",19:"FH",20:"ROLL",21:"FH"}}).status==="EXACT_WITHIN_CATALOG");
 test("TC doubles captain bonus, BB includes all 15",()=>{const m=model(market,opt),normal=m.lineup(a,0),tc=m.lineup(a,0,"TC"),bb=m.lineup(a,0,"BB"),cap=m.map.get(normal.captain).x[0];return tc.xp===normal.xp+cap&&bb.xp===a.reduce((s,id)=>s+m.map.get(id).x[0],0)+cap;});
 test("bank cap 5",()=>run({...opt,freeTransfers:5},catalog,{...pol,schedule:Object.fromEntries(horizons.map(g=>[g,"ROLL"]))}).results[0].terminalFT===5);
 test("invalid sell values refused",()=>throws(()=>run({...opt,owned:owned.map((x,i)=>i?x:{id:x.id,sellPriceTenths:51})})));
 test("made transfers blocked (predeadline state only)",()=>throws(()=>run({...opt,alreadyMadeTransfers:1})));
 test("budget uses exact sale price not market value",()=>{const o={...opt,owned:owned.map(x=>({...x,sellPriceTenths:49}))};return run(o,catalog,pol).status==="NO_FEASIBLE_PATH";});
 test("node limit cannot claim optimal",()=>run(opt,catalog,{...pol,nodeLimit:1}).status==="LIMIT_REACHED");
 test("invalid second chip same half not reused",()=>run(opt,catalog,{...pol,schedule:{17:"FH",18:"FH"}}).status==="NO_FEASIBLE_PATH");
 test("terminal value separate from xP",()=>res.results.every(v=>v.objective===v.projectedPoints+v.terminalFT*v.terminalFTValue));
 test("catalog generator searches full pool, no global claim",()=>{const g=generate(market,opt,{depth:1});return g.examined>0&&g.marketSize===players.length&&!g.globalOptimal&&g.squads.every(x=>model(market,opt).legal(x));});
 // Independent DFS, no state merging, fixed prices all equal, enumerate all
 // actions and targets. Independently enumerate 11-player subsets once per GW.
 const cache=new Map(),m=model(market,opt);
 function bruteLine(ids,g,chip){const k=ids.join(",")+":"+g+":"+chip;if(cache.has(k))return cache.get(k);let best=-Infinity;
 function rec(i,xi){if(xi.length===11){const ps=xi.map(id=>m.map.get(id)),n=pos.map((_,j)=>ps.filter(x=>x.pos===j).length);if(n[0]!==1||n[1]<3||n[2]<2||n[3]<1)return;const sum=(chip==="BB"?ids:xi).reduce((s,id)=>s+m.map.get(id).x[g],0),c=Math.max(...ps.map(x=>x.x[g]));best=Math.max(best,sum+(chip==="TC"?2:1)*c);return;}if(ids.length-i<11-xi.length)return;for(let j=i;j<ids.length;j++)rec(j+1,[...xi,ids[j]]);}
 rec(0,[]);cache.set(k,best);return best;}
 let best=[-Infinity,-Infinity,-Infinity],paths=0;
 function dfs(g,ids,ft,available,score){
 if(g===horizons.length){paths++;for(let v=0;v<3;v++)best[v]=Math.max(best[v],score+v*ft);return;}
 for(const chip of ["NONE",...available])for(const target of catalog){
 const n=target.filter(id=>!ids.includes(id)).length,structural=chip==="FH"||chip==="WC";
 if(structural?!n:n>ft)continue;
 const nxt=chip==="FH"?ids:target, nf=structural?ft:Math.min(5,ft-n+1), left=horizons[g]===19?[]:available.filter(c=>c!==chip);
 dfs(g+1,nxt,nf,left,score+bruteLine(target,g,chip));
 }}
 dfs(0,a,2,["FH","WC"],0);
 const actual=run(opt,catalog,{terminalFTValues:[0,1,2]});
 test("independent exhaustive DFS scores all match",()=>actual.results.every((v,i)=>v.objective===best[i])&&actual.catalogComplete);
 return {tests,crossCheck:{paths,reference:best,engine:actual.results.map(x=>x.objective)}};
}
try{
 if(process.argv[2]==="--self-test"){
  const result=strategyTests(strategyModel,buildStrategyCatalog,optimizeStrategy);console.log(JSON.stringify(result,null,2));if(result.tests.some(t=>!t.pass))process.exitCode=1;
 }else{
  const [marketPath,optionsPath,policyPath]=process.argv.slice(2);if(!marketPath||!optionsPath||!policyPath)throw Error("Usage: node fpl/v5/run-strategy.mjs PRIVATE_MARKET_JSON PRIVATE_ACCOUNT_JSON PRIVATE_POLICY_JSON");
  const market=JSON.parse(await readFile(marketPath,"utf8")),options=JSON.parse(await readFile(optionsPath,"utf8")),policy=JSON.parse(await readFile(policyPath,"utf8"));
  const catalog=buildStrategyCatalog(market,options,policy.catalogOptions??{});
  const results=Object.fromEntries(Object.entries(policy.scenarios??{unrestricted:{}}).map(([name,schedule])=>[name,optimizeStrategy(market,options,catalog.squads,{schedule,terminalFTValues:policy.terminalFTValues??[0,1,2],nodeLimit:policy.nodeLimit??1000000})]));
  console.log(JSON.stringify({catalog,results},null,2));
 }
}catch(e){console.error(e.message);process.exitCode=1;}
