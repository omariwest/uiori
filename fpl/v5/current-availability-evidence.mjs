// Post-RC1 availability evidence adapter. Never authenticates or authorizes execution.
export function prepareAvailability({market,observations,now}) {
 const finite=Number.isFinite, time=s=>typeof s==="string"&&/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d+)?(?:Z|[+-]\d\d:\d\d)$/.test(s)?Date.parse(s):NaN;
 const t=time(now), at=time(market?.retrievedAt), deadline=time(market?.deadline);
 if(![t,at,deadline].every(finite)||t<at||t>=deadline||t-at>86400000||market?.decisionAuthorized!==false||!["CURRENT","ARCHIVE"].includes(market.mode)||!Number.isInteger(market.season)||!Number.isInteger(market.gameweek)||!Array.isArray(market.players)||!Array.isArray(observations))throw Error("Valid predeadline research snapshot required");
 if(market.mode==="CURRENT"&&[market.officialCapturedAt,market.forecastSnapshotAt].some(s=>!finite(time(s))||time(s)>t||t-time(s)>86400000))throw Error("Current market sources not fresh");
 const ids=new Map(),codes=new Set();
 for(const p of market.players){if(!Number.isInteger(p.id)||!Number.isInteger(p.code)||!Number.isInteger(p.teamId)||ids.has(p.id)||codes.has(p.code))throw Error("Invalid market identity");ids.set(p.id,p);codes.add(p.code);}
 const accepted=new Map(),excluded=[],seen=new Map(),duplicateConflicts=new Set();
 const statuses=["playable","doubtful","ruled_out","unknown"];
 const kinds=["OFFICIAL_TEAM_NEWS","CLUB_PRESSER","INDEPENDENT_CURRENT_MODEL","VERIFIED_MANUAL_ANALYSIS","HISTORICAL_PROXY","OFFICIAL_FLAG_REPUBLICATION"];
 for(const o of observations){
  const p=ids.get(o?.id),s=time(o?.publishedAt),r=time(o?.retrievedAt),reasons=[];
  if(!p||p.code!==o.code||p.teamId!==o.teamId||o.season!==market.season||o.gameweek!==market.gameweek)reasons.push("IDENTITY_OR_EVENT_MISMATCH");
  if(!finite(s)||!finite(r)||s>r||r>t||t-s>86400000)reasons.push("TIMESTAMP_MISSING_STALE_OR_FUTURE");
  if(typeof o?.source!=="string"||!o.source.trim()||typeof o?.family!=="string"||!o.family.trim()||typeof o?.url!=="string"||!/^https:\/\/[^/\s]+(?:\/|$)/.test(o.url)||!kinds.includes(o?.kind)||!statuses.includes(o?.availability)||typeof o?.note!=="string"||o.note.trim().length<8||o?.reviewed!==true)reasons.push("UNREVIEWED_OR_INVALID_PROVENANCE");
  if(reasons.length){excluded.push({id:o?.id??null,source:o?.source??null,reasons});continue;}
  const key=[o.id,o.family.trim().toLowerCase(),o.url,o.publishedAt].join("|");
  if(seen.has(key)){const prev=seen.get(key);const differs=["availability","startProbabilityPct","expectedMinutes","startMetric","minutesMetric","kind","independentOfPrimary","independenceReviewed"].some(k=>prev[k]!==o[k]);if(differs)duplicateConflicts.add(o.id);excluded.push({id:o.id,source:o.source,reasons:[differs?"CONFLICTING_DUPLICATE":"DUPLICATE_OBSERVATION"]});continue;}seen.set(key,o);
  if(!accepted.has(o.id))accepted.set(o.id,[]);accepted.get(o.id).push(o);
 }
 const players=[];
 for(const [id,rows] of accepted){
  const contextual=rows.filter(o=>!["HISTORICAL_PROXY","OFFICIAL_FLAG_REPUBLICATION"].includes(o.kind));
  const conflict=contextual.some(o=>o.availability==="ruled_out")&&contextual.some(o=>o.availability==="playable"||o.availability==="doubtful");
  const numerical=rows.filter(o=>o.kind==="INDEPENDENT_CURRENT_MODEL"&&o.independenceReviewed===true&&o.independentOfPrimary===true&&o.startMetric==="P_START"&&o.minutesMetric==="UNCONDITIONAL_EXPECTED_MINUTES"&&finite(o.startProbabilityPct)&&o.startProbabilityPct>=0&&o.startProbabilityPct<=100&&finite(o.expectedMinutes)&&o.expectedMinutes>=0&&o.expectedMinutes<=90&&o.availability!=="unknown"&&(o.availability!=="ruled_out"||(o.startProbabilityPct===0&&o.expectedMinutes===0)));
  const families=new Map();
  for(const o of numerical){const k=o.family.trim().toLowerCase();if(!families.has(k))families.set(k,[]);families.get(k).push(o);}
  const repeatedFamily=[...families.values()].some(a=>a.length>1);
  const spread=numerical.length?Math.max(...numerical.map(o=>o.startProbabilityPct))-Math.min(...numerical.map(o=>o.startProbabilityPct)):null;
  const ruledConflict=contextual.some(o=>o.availability==="ruled_out")&&numerical.some(o=>o.startProbabilityPct>0||o.expectedMinutes>0);
  const blockers=[];if(duplicateConflicts.has(id))blockers.push("CONFLICTING_DUPLICATE_REVIEW");if(!numerical.length)blockers.push("NO_INDEPENDENT_EXPECTED_MINUTES_AND_PSTART");if(conflict||ruledConflict)blockers.push("AVAILABILITY_CONFLICT");if(repeatedFamily)blockers.push("DUPLICATE_MODEL_FAMILY_REVIEW");if(spread>20)blockers.push("HIGH_START_DISAGREEMENT");
  const ledger=blockers.length?[]:numerical.map(o=>({source:o.family.trim(),kind:o.kind,url:o.url,timestamp:o.publishedAt,credible:true,startProbabilityPct:o.startProbabilityPct,expectedMinutes:o.expectedMinutes,availability:o.availability,evidenceGrade:"REVIEWED_CURRENT_MODEL_CLAIM_NOT_AUTHENTICATED",note:o.note}));
  players.push({id,code:ids.get(id).code,teamId:ids.get(id).teamId,observations:rows.length,context:rows.map(o=>({source:o.source,family:o.family,url:o.url,publishedAt:o.publishedAt,availability:o.availability,kind:o.kind,note:o.note})),blockers,ledger,reviewOnly:true});
 }
 return {season:market.season,gameweek:market.gameweek,mode:market.mode,asOf:now,players,unobserved:market.players.length-players.length,excluded,decisionAuthorized:false,limitations:["Source identity, independence, semantic definitions and review flags are supplied claims, not independently authenticated by this adapter.","Qualitative, historical and appearance probability signals are context only; no imputed start or expected minutes.","Empty ledger is missing evidence, not a rejection or roll recommendation."]};
}

export function availabilityEvidenceTests(){
 const now="2026-12-27T17:30:00Z",market={mode:"ARCHIVE",season:2026,gameweek:18,decisionAuthorized:false,retrievedAt:"2026-12-27T17:00:00Z",deadline:"2026-12-29T18:00:00Z",players:[{id:1,code:101,teamId:2},{id:2,code:102,teamId:3}]};
 const base={id:1,code:101,teamId:2,season:2026,gameweek:18,source:"synthetic model",family:"test A",url:"https://example.org/test",publishedAt:"2026-12-27T16:00:00Z",retrievedAt:"2026-12-27T17:00:00Z",kind:"INDEPENDENT_CURRENT_MODEL",availability:"playable",note:"Synthetic explicit model fixture",reviewed:true,independenceReviewed:true,independentOfPrimary:true,startMetric:"P_START",minutesMetric:"UNCONDITIONAL_EXPECTED_MINUTES",startProbabilityPct:90,expectedMinutes:78};
 const run=(obs,m=market)=>prepareAvailability({market:m,observations:obs,now}),row=obs=>run(obs).players[0],tests=[];
 const test=(name,f)=>{try{if(!f())throw Error("false");tests.push({name,pass:true})}catch(e){tests.push({name,pass:false,error:e.message})}};
 test("explicit numeric input retained",()=>row([base]).ledger[0].expectedMinutes===78);
 test("no decision authority",()=>run([base]).decisionAuthorized===false);
 test("unknown players retained as unobserved",()=>run([base]).unobserved===1);
 test("wrong identity excluded",()=>run([{...base,code:99}]).excluded.length===1);
 test("wrong GW excluded",()=>run([{...base,gameweek:17}]).excluded.length===1);
 test("date only excluded",()=>run([{...base,publishedAt:"2026-12-27"}]).excluded.length===1);
 test("stale excluded",()=>run([{...base,publishedAt:"2026-12-26T17:00:00Z"}]).excluded.length===1);
 test("future retrieval excluded",()=>run([{...base,retrievedAt:"2026-12-27T18:00:00Z"}]).excluded.length===1);
 test("unreviewed provenance excluded",()=>run([{...base,reviewed:false}]).excluded.length===1);
 test("missing minutes stays unresolved",()=>row([{...base,expectedMinutes:null}]).ledger.length===0);
 test("appearance not start",()=>row([{...base,startMetric:"P_ANY"}]).ledger.length===0);
 test("conditional minutes excluded",()=>row([{...base,minutesMetric:"MINUTES_IF_START"}]).ledger.length===0);
 test("primary model republication excluded",()=>row([{...base,independentOfPrimary:false}]).ledger.length===0);
 test("historical proxy contextual only",()=>row([{...base,kind:"HISTORICAL_PROXY"}]).ledger.length===0);
 test("official qualitative conflict blocks numeric",()=>row([base,{...base,family:"club",url:"https://example.org/club",kind:"CLUB_PRESSER",availability:"ruled_out",expectedMinutes:null}]).blockers.includes("AVAILABILITY_CONFLICT"));
 test("duplicate family blocks weighting",()=>row([base,{...base,url:"https://example.org/test2"}]).blockers.includes("DUPLICATE_MODEL_FAMILY_REVIEW"));
 test("identical observation deduplicated",()=>run([base,base]).excluded[0].reasons[0]==="DUPLICATE_OBSERVATION");
 test("contradictory duplicate cannot hide conflict",()=>row([base,{...base,startProbabilityPct:10}]).blockers.includes("CONFLICTING_DUPLICATE_REVIEW"));
 test("21pp disagreement blocked",()=>row([base,{...base,family:"test B",startProbabilityPct:69}]).blockers.includes("HIGH_START_DISAGREEMENT"));
 test("20pp boundary accepted",()=>row([base,{...base,family:"test B",startProbabilityPct:70}]).ledger.length===2);
 test("ruled out nonzero not numeric evidence",()=>row([{...base,availability:"ruled_out"}]).ledger.length===0);
 test("stale current snapshot fails closed",()=>{try{run([base],{...market,mode:"CURRENT",officialCapturedAt:"2026-12-26T16:00:00Z",forecastSnapshotAt:now});return false}catch{return true}});
 return tests;
}

export function attachAvailability(report,pairs){
 if(report?.decisionAuthorized!==false||!Array.isArray(report.players)||!Array.isArray(pairs))throw Error("Invalid review report or pair records");
 const map=new Map(report.players.map(p=>[p.id,p])),seen=new Set();
 if(map.size!==report.players.length)throw Error("Duplicate player report");
 return pairs.map(p=>{
  if(!Number.isInteger(p?.in)||!Number.isInteger(p?.out)||p.in===p.out||seen.has(p.out+":"+p.in))throw Error("Invalid/duplicate pair");seen.add(p.out+":"+p.in);
  const i=map.get(p.in),o=map.get(p.out);
  const ledger=x=>x?.blockers?.length===0&&Array.isArray(x.ledger)?x.ledger.map(e=>({...e})):[];
  const inLedger=ledger(i),outLedger=ledger(o);
  // Only copy explicit gate references; never fill qualitative flags or authorize a move.
  return {...p,inLedger,outLedger,inGateStartPct:p.inGateStartPct??null,outGateStartPct:p.outGateStartPct??null};
 });
}
