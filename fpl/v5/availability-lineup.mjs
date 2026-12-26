// Exact independent-appearance lineup research; no availability inference.
export function optimizeAvailabilityLineup(players,{chip="NONE"}={}){
 const fail=x=>{throw Error(x)},pos=["GKP","DEF","MID","FWD"],need=[2,5,5,3],finite=Number.isFinite;
 if(!Array.isArray(players)||players.length!==15||new Set(players.map(p=>p.id)).size!==15||!["NONE","TC","BB"].includes(chip))fail("Invalid lineup input");
 const groups=pos.map(p=>players.filter(x=>x.position===p));
 if(groups.some((a,i)=>a.length!==need[i])||players.some(p=>!Number.isInteger(p.id)||!finite(p.xp)||!finite(p.pAny)||p.pAny<0||p.pAny>1||(p.pAny===0&&p.xp!==0)))fail("Explicit unconditional xP and appearance probability required for every player");
 const sorted=[...players].sort((a,b)=>a.id-b.id),conditional=p=>p.pAny?p.xp/p.pAny:0;
 function* combinations(a,n,start=0,sofar=[]){if(n===0){yield sofar;return;}for(let i=start;i<=a.length-n;i++)yield* combinations(a,n-1,i+1,[...sofar,a[i]]);}
 function perms(a){if(a.length===0)return [[]];return a.flatMap((p,i)=>perms(a.filter((_,j)=>i!==j)).map(x=>[p,...x]));}
 function absenceDist(a){let d=[1];for(const p of a){const x=Array(d.length+1).fill(0);for(let i=0;i<d.length;i++){x[i]+=d[i]*p.pAny;x[i+1]+=d[i]*(1-p.pAny);}d=x;}return d;}
 const formLegal=f=>f[0]>=3&&f[0]<=5&&f[1]>=2&&f[1]<=5&&f[2]>=1&&f[2]<=3&&f.reduce((a,b)=>a+b,0)===10;
 // Lexicographically maximize bench priority, subject to an assignment of the
 // selected bench players to absent starting slots leaving a legal formation.
 function bestMask(available,bench,counts,abs){
  for(let mask=7;mask>=0;mask--){
   if((mask&available)!==mask)continue;
   const inc=[0,0,0];let k=0;for(let i=0;i<3;i++)if(mask&(4>>i)){inc[pos.indexOf(bench[i].position)-1]++;k++;}
   if(k>abs.reduce((s,x)=>s+x,0))continue;
   for(let d=0;d<=Math.min(abs[0],k);d++)for(let m=0;m<=Math.min(abs[1],k-d);m++){const f=k-d-m;if(f<=abs[2]&&formLegal(counts.map((v,i)=>v+inc[i]-[d,m,f][i])))return mask;}
  }
  return 0;
 }
 // Structural tables depend only on positions and absence counts, not player IDs.
 // Cache across every XI and the two goalkeeper choices inside this squad.
 const maskTables=new Map(),benchCache=new Map();
 function benchEV(xi,bench){
  const outfield=xi.filter(p=>p.position!=="GKP"),cacheKey=outfield.map(p=>p.id).sort((a,b)=>a-b).join(",")+"|"+bench.map(p=>p.id).join(",");
  if(benchCache.has(cacheKey))return benchCache.get(cacheKey);
  const groups=pos.slice(1).map(p=>outfield.filter(x=>x.position===p)),counts=groups.map(a=>a.length),d=groups.map(absenceDist);
  const structure=counts.join(",")+"|"+bench.map(p=>p.position).join(",");
  let table=maskTables.get(structure);
  if(!table){
   table=new Uint8Array(d[0].length*d[1].length*d[2].length*8);
   for(let a=0;a<d[0].length;a++)for(let b=0;b<d[1].length;b++)for(let c=0;c<d[2].length;c++)for(let mask=0;mask<8;mask++){
    const offset=((a*d[1].length+b)*d[2].length+c)*8;
    table[offset+mask]=bestMask(mask,bench,counts,[a,b,c]);
   }
   maskTables.set(structure,table);
  }
  const masks=[],points=Array(8).fill(0),cp=bench.map(conditional);
  for(let mask=0;mask<8;mask++){let prob=1;for(let i=0;i<3;i++){const on=Boolean(mask&(4>>i));prob*=on?bench[i].pAny:1-bench[i].pAny;if(on)points[mask]+=cp[i];}if(prob)masks.push({mask,prob});}
  let ev=0;
  for(let a=0;a<d[0].length;a++)for(let b=0;b<d[1].length;b++)for(let c=0;c<d[2].length;c++){
   const prob=d[0][a]*d[1][b]*d[2][c];if(!prob||a+b+c===0)continue;
   const offset=((a*d[1].length+b)*d[2].length+c)*8;
   for(const q of masks)ev+=prob*q.prob*points[table[offset+q.mask]];
  }
  benchCache.set(cacheKey,ev);return ev;
 }
 let best=null,xiCount=0,orderCount=0;
 for(let nd=3;nd<=5;nd++)for(let nm=2;nm<=5;nm++){const nf=10-nd-nm;if(nf<1||nf>3)continue;
  for(const gk of groups[0])for(const d of combinations(groups[1],nd))for(const m of combinations(groups[2],nm))for(const f of combinations(groups[3],nf)){
   const xi=[gk,...d,...m,...f],ids=new Set(xi.map(p=>p.id)),reserve=groups[0].find(p=>p.id!==gk.id),out=sorted.filter(p=>p.position!=="GKP"&&!ids.has(p.id));xiCount++;
   let cv=null;for(const c of xi)for(const v of xi){if(c.id===v.id)continue;const bonus=c.xp+(1-c.pAny)*v.xp;if(!cv||bonus>cv.bonus+1e-10)cv={c:c.id,v:v.id,bonus};}
   const raw=xi.reduce((s,p)=>s+p.xp,0),keeperEV=chip==="BB"?0:(1-gk.pAny)*reserve.xp;
   const orders=chip==="BB"?[out]:perms(out);
   for(const bench of orders){orderCount++;const subs=chip==="BB"?0:benchEV(xi,bench),base=chip==="BB"?sorted.reduce((s,p)=>s+p.xp,0):raw+keeperEV+subs,capBonus=cv.bonus*(chip==="TC"?2:1),value=base+capBonus;
    if(!best||value>best.expectedPoints+1e-9){best={expectedPoints:value,rawXI:raw,keeperSubEV:keeperEV,outfieldSubEV:subs,captainBonusEV:capBonus,xi:xi.map(p=>p.id),bench:[reserve.id,...bench.map(p=>p.id)],captain:cv.c,vice:cv.v,formation:[nd,nm,nf].join("-")};}
   }
  }
 }
 return {...best,xiCount,orderCount,chip,model:"EXACT_INDEPENDENT_APPEARANCE_SCENARIO",decisionAuthorized:false,limitations:["Exact only under independent player appearance events and supplied unconditional xP","Conditional points assumed independent of other players' absences; no correlated team news or conditional roles","Probability inputs require independent calibration; no transfer or chip authorization"]};
}
export function availabilityTests(optimize){
 const p=[];for(const [position,n] of [["GKP",2],["DEF",5],["MID",5],["FWD",3]])for(let i=0;i<n;i++)p.push({id:p.length+1,position,xp:2+i,pAny:1});
 const t=[],test=(name,f)=>{try{if(!f())throw Error("false");t.push({name,pass:true})}catch(e){t.push({name,pass:false,error:e.message})}},throws=f=>{try{f();return false}catch{return true}};
 const r=optimize(p);
 test("all appear means zero autosub EV",()=>r.keeperSubEV===0&&r.outfieldSubEV===0&&r.expectedPoints===r.rawXI+r.captainBonusEV);
 test("all legal XIs and bench permutations searched",()=>r.xiCount===550&&r.orderCount===3300);
 test("TC exactly doubles bonus",()=>{const x=optimize(p,{chip:"TC"});return x.expectedPoints===r.expectedPoints+r.captainBonusEV});
 test("BB includes 15 only once",()=>{const x=optimize(p,{chip:"BB"});return x.expectedPoints===p.reduce((s,v)=>s+v.xp,0)+x.captainBonusEV&&x.keeperSubEV===0&&x.outfieldSubEV===0;});
 test("vice fallback increases captain bonus without multiplying xP again",()=>{const x=p.map(v=>({...v,pAny:v.id===12?.5:1,xp:v.id===12?10:v.xp})),z=optimize(x);return z.captain===12&&Math.abs(z.captainBonusEV-(10+.5*x.find(v=>v.id===z.vice).xp))<1e-9;});
 test("uncertain keeper gives positive autosub expectation when selected",()=>{const x=p.map(v=>v.id===2?{...v,xp:8,pAny:.5}:v);const z=optimize(x);return z.xi.includes(2)&&Math.abs(z.keeperSubEV-1)<1e-9;});
 test("missing probability fails rather than infer from xP",()=>throws(()=>optimize(p.map((x,i)=>i?x:{id:x.id,position:x.position,xp:x.xp}))));
 test("zero appearance with nonzero xP fails",()=>throws(()=>optimize(p.map((x,i)=>i?x:{...x,pAny:0}))));
 test("zero-point certainty of absence handled",()=>{const x=p.map(v=>v.id===3?{...v,xp:0,pAny:0}:v);return Number.isFinite(optimize(x).expectedPoints)});
 return t;
}
