// Explicit restricted research view; strict market remains unchanged.
export function researchMarketView(market,account,{minCoverage=.98}={}){
 if(!market||!Array.isArray(market.players)||!Array.isArray(market.blockers)||!market.coverage||!Array.isArray(account?.owned)||!Number.isFinite(minCoverage)||minCoverage<.98||minCoverage>1)throw Error("Invalid scoped research input");
 if(market.decisionAuthorized!==false)throw Error("Unexpected authorization");
 const blocked=market.players.filter(p=>!p.projection),valid=market.players.filter(p=>p.projection);
 const hard=market.blockers.filter(x=>x!=="INCOMPLETE_OR_CONFLICTING_COVERAGE");
 if(market.coverage.official!==market.players.length||market.coverage.valid!==valid.length||new Set(market.players.map(p=>p.id)).size!==market.players.length||market.coverage.unknownProjectionIds?.length||hard.length||valid.length/market.players.length<minCoverage)throw Error("Market-wide integrity or coverage failure");
 if(blocked.some(p=>!p.issues?.length||p.issues.some(x=>x!=="PRICE_OR_STATUS_CONFLICT"&&x!=="MISSING_PROJECTION")))throw Error("Identity or fixture conflict cannot be scoped away");
 const owned=new Set(account.owned.map(p=>p.id));
 if(blocked.some(p=>owned.has(p.id)))throw Error("Owned-player projection conflict; resolve before comparing squad strategies");
 return {...market,players:valid,blockers:[],marketReady:true,decisionAuthorized:false,scope:{kind:blocked.length?"QUARANTINED_RESEARCH_SUBSET":"COMPLETE_RESEARCH_MARKET",officialCount:market.players.length,eligibleProjectionCount:valid.length,quarantined:blocked.map(p=>({id:p.id,name:p.name,status:p.status,issues:p.issues})),originalBlockers:[...market.blockers],minCoverage,globalOptimal:false,originalMarketReady:market.marketReady}};
}
export function scopeTests(fn){
 const players=Array.from({length:600},(_,i)=>({id:i+1,name:"P"+(i+1),projection:i<595?{xp:[]}:null,issues:i<595?[]:["PRICE_OR_STATUS_CONFLICT"]}));
 const m={players,blockers:["INCOMPLETE_OR_CONFLICTING_COVERAGE"],coverage:{official:600,valid:595,unknownProjectionIds:[]},marketReady:false,decisionAuthorized:false},a={owned:Array.from({length:15},(_,i)=>({id:i+1}))};
 const t=[],test=(name,f)=>{try{if(!f())throw Error("false");t.push({name,pass:true})}catch(e){t.push({name,pass:false,error:e.message})}},throws=f=>{try{f();return false}catch{return true}};
 test("quarantine only, no original mutation",()=>{const v=fn(m,a);return v.players.length===595&&v.scope.quarantined.length===5&&!v.decisionAuthorized&&!m.marketReady&&m.players.length===600});
 test("conflicted owned player blocks",()=>throws(()=>fn(m,{owned:[{id:600}]})));
 test("stale feed blocks",()=>throws(()=>fn({...m,blockers:[...m.blockers,"STALE_PROJECTION"]},a)));
 test("identity mismatch blocks",()=>throws(()=>fn({...m,players:players.map(p=>p.id===600?{...p,issues:["IDENTITY_CONFLICT"]}:p)},a)));
 test("fixture mismatch blocks",()=>throws(()=>fn({...m,players:players.map(p=>p.id===600?{...p,issues:["FIXTURE_CONFLICT"]}:p)},a)));
 test("unknown IDs block",()=>throws(()=>fn({...m,coverage:{...m.coverage,unknownProjectionIds:[999]}},a)));
 test("low coverage blocks",()=>throws(()=>fn(m,a,{minCoverage:1})));
 return t;
}
