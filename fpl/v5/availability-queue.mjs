// Separate post-RC1 orchestration; no locked engine modification.
import {prepareAvailability,attachAvailability} from "./current-availability-evidence.mjs";
import {evidenceQueue} from "./evidence-queue.mjs";
export function availabilityQueue(market,account,{observations=[],pairs=[],now,...policy}={}){
 const availability=prepareAvailability({market,observations,now});
 const enrichedPairs=attachAvailability(availability,pairs);
 const queue=evidenceQueue(market,account,{...policy,pairs:enrichedPairs,now});
 return {mode:"ACQUISITION_AVAILABILITY_REVIEW",availability,queue,decisionAuthorized:false};
}
export function availabilityQueueTests(){
 const now="2026-12-26T08:00:00Z",horizons=[17,18,19,20,21],players=[],owned=[];
 for(const [position,count] of [["GKP",2],["DEF",5],["MID",5],["FWD",3]])for(let k=0;k<count+1;k++){const id=players.length+1;players.push({id,code:1000+id,name:"Synthetic "+id,position,teamId:id%8+1,buyPriceTenths:50,status:"a",projection:{buyable:true,startProbability:.85,xp:horizons.map(gw=>({gw,xp:k===count?5:2}))}});if(k<count)owned.push({id,sellPriceTenths:50});}
 const market={gameweek:17,horizons,players,marketReady:true,blockers:[],decisionAuthorized:false,mode:"ARCHIVE",season:2026,retrievedAt:now,deadline:"2026-12-26T11:00:00Z"};
 const account={owned,bankTenths:0,freeTransfers:2,unusedChips:["FH","WC"]};
 const p={in:3,out:1,inGateStartPct:90,outGateStartPct:90,inRepeatable:true,outRepeatable:true,outStructureProblem:false,repeatabilityNote:"Synthetic repeatability",falsifier:"Synthetic falsifier",or1Review:true,opportunityNote:"Synthetic review"};
 const obs=id=>({id,code:1000+id,teamId:id%8+1,season:2026,gameweek:17,source:"synthetic model",family:"test A",url:"https://example.org/test",publishedAt:"2026-12-26T07:00:00Z",retrievedAt:now,kind:"INDEPENDENT_CURRENT_MODEL",availability:"playable",note:"Synthetic explicit model fixture",reviewed:true,independenceReviewed:true,independentOfPrimary:true,startMetric:"P_START",minutesMetric:"UNCONDITIONAL_EXPECTED_MINUTES",startProbabilityPct:90,expectedMinutes:78});
 const run=(observations,pairs=[p])=>availabilityQueue(market,account,{observations,pairs,now});
 const pair=r=>r.queue.pairIndex.find(x=>x.in===3&&x.out===1);
 const checks=[["complete explicit evidence reaches review",()=>pair(run([obs(1),obs(3)])).researchStatus==="READY_FOR_QUALIFIED_SEARCH_REVIEW"],["missing outgoing stays unresolved",()=>pair(run([obs(3)])).researchStatus==="UNRESOLVED"],["missing role review not auto-filled",()=>pair(run([obs(1),obs(3)],[{...p,inRepeatable:null}])).researchStatus==="UNRESOLVED"],["qualitative news conflict blocks",()=>pair(run([obs(1),obs(3),{...obs(3),family:"club",kind:"CLUB_PRESSER",availability:"ruled_out"}])).researchStatus==="UNRESOLVED"],["gate reference drift blocks",()=>pair(run([obs(1),obs(3)],[{...p,inGateStartPct:65}])).researchStatus==="UNRESOLVED"],["empty input unresolved, never authorized",()=>{const r=run([],[]);return r.decisionAuthorized===false&&r.queue.unresolvedPairs===15&&r.availability.unobserved===19}],["stale evidence cannot attach",()=>pair(run([obs(1),{...obs(3),publishedAt:"2026-12-25T06:00:00Z"}])).researchStatus==="UNRESOLVED"]];
 return checks.map(([name,f])=>{try{return{name,pass:!!f()}}catch(e){return{name,pass:false,error:e.message}}});
}
