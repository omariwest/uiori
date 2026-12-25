import {searchMarket,searchTests} from "./search-market.mjs";
import {readFile} from "node:fs/promises";
function bruteCrossCheck(search){
 const positions=["GKP","DEF","MID","FWD"],need=[2,5,5,3],players=[],owned=[];
 for(let j=0;j<4;j++)for(let n=0;n<need[j]+2;n++){const id=players.length+1;const r={id,name:"P"+id,position:positions[j],teamId:(id%8)+1,buyPriceTenths:n<need[j]?50:45+10*(n%2),status:"a",projection:{buyable:true,xp:[{gw:17,xp:(id*7)%13-2},{gw:18,xp:(id*3)%11-1}]}};players.push(r);if(n<need[j])owned.push({id,sellPriceTenths:50});}
 const market={marketReady:true,blockers:[],gameweek:17,horizons:[17,18],players},bank=5;
 const pmap=new Map(players.map(p=>[p.id,p])),ids=owned.map(o=>o.id),idSet=new Set(ids),non=players.filter(p=>!idSet.has(p.id)).map(p=>p.id);
 const best=[-Infinity,-Infinity,-Infinity],count=[0,0,0];
 function subsets(a,k,fn,i=0,v=[]){if(!k){fn(v);return;}for(let j=i;j<=a.length-k;j++)subsets(a,k-1,fn,j+1,[...v,a[j]]);}
 function legalSquad(ps){const c={},p={};for(const x of ps){c[x.teamId]=(c[x.teamId]||0)+1;p[x.position]=(p[x.position]||0)+1;}return Math.max(...Object.values(c))<=3&&positions.every((x,i)=>p[x]===need[i]);}
 function bruteXI(ps,g){let max=-Infinity;subsets(ps,11,xi=>{const n=positions.map(p=>xi.filter(x=>x.position===p).length);if(n[0]!==1||n[1]<3||n[2]<2||n[3]<1)return;const xp=xi.map(x=>x.projection.xp[g].xp);const s=xp.reduce((a,b)=>a+b,0)+Math.max(...xp);if(s>max)max=s;});return max;}
 for(let k=0;k<=2;k++)subsets(ids,k,out=>subsets(non,k,ins=>{const cost=ins.reduce((s,id)=>s+pmap.get(id).buyPriceTenths,0)-out.length*50;if(cost>bank)return;const s=ids.filter(id=>!out.includes(id)).concat(ins).map(id=>pmap.get(id));if(!legalSquad(s))return;count[k]++;const v=bruteXI(s,0)+bruteXI(s,1);best[k]=Math.max(best[k],v);}));
 const actual=search(market,{owned,bankTenths:bank,freeTransfers:2,maxTransfers:2,topK:1});
 const got=[0,1,2].map(k=>actual.rankings[k][0]?.score??-Infinity);
 if(!actual.searchComplete||got.some((s,k)=>s!==best[k])||count.some((n,k)=>n!==actual.stats[k].feasible))throw Error("Independent exhaustive mismatch");
 return {pass:true,independentFeasibleCounts:count,independentBestScores:best,engineScores:got};
}
try{
 if(process.argv[2]==="--self-test"){
  const tests=searchTests(searchMarket),cross=bruteCrossCheck(searchMarket);console.log(JSON.stringify({tests,cross},null,2));if(tests.some(t=>!t.pass))process.exitCode=1;
 }else{
  const [marketPath,optionsPath]=process.argv.slice(2);if(!marketPath||!optionsPath)throw Error("Usage: node fpl/v5/run-search.mjs PRIVATE_MARKET_JSON PRIVATE_OPTIONS_JSON");
  const market=JSON.parse(await readFile(marketPath,"utf8")),options=JSON.parse(await readFile(optionsPath,"utf8"));
  console.log(JSON.stringify(searchMarket(market,options),null,2));
 }
}catch(e){console.error(e.message);process.exitCode=1;}
