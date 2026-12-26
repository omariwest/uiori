// RC1 integrated report regression. Synthetic inputs only; no account/network use.
import assert from "node:assert/strict";
import {releaseStatus,expirySchedules} from "./release-status.mjs";
import {runShadow} from "./shadow.mjs";
import {strategyModel} from "./strategy.mjs";
import {solverSignature} from "./solver-bundle.mjs";
export function rcTests(){
 const tests=[],test=(name,f)=>{try{f();tests.push({name,pass:true});}catch(e){tests.push({name,pass:false,error:String(e.message??e)});}};
 const now="2026-12-26T08:00:00Z",horizons=[17,18,19,20,21],players=[],owned=[];
 for(const [position,count] of [["GKP",2],["DEF",5],["MID",5],["FWD",3]])for(let k=0;k<count+1;k++){
  const id=players.length+1;players.push({id,code:1000+id,name:"Synthetic "+id,position,teamId:id%8+1,buyPriceTenths:50,status:"a",projection:{buyable:true,startProbability:.85,xp:horizons.map((gw,i)=>({gw,xp:2+(id+i)%4}))}});
  if(k<count)owned.push({id,sellPriceTenths:50});
 }
 const market={gameweek:17,horizons,players,marketReady:true,blockers:[],decisionAuthorized:false,mode:"ARCHIVE",season:2026,retrievedAt:now,deadline:"2026-12-26T11:00:00Z",nextFixtureCounts:Object.fromEntries(Array.from({length:8},(_,i)=>[i+1,1]))};
 const account={owned,bankTenths:0,freeTransfers:2,unusedChips:["FH","WC"],secondHalfPlayable:[],previousFreeHit:false,alreadyMadeTransfers:0};
 const req={kind:"integrated",maxTransfers:1,credit:1},r=runShadow(market,account,req,now);
 test("one report runs four calculation stages",()=>{assert.equal(r.kind,"integrated");assert.equal(r.calculationComplete,true);assert.deepEqual(Object.keys(r.stages),["rawTransfers","qualifiedTransfers","lineup","strategy"]);assert(Object.values(r.stages).every(x=>x.status==="CALCULATED"&&x.output.decisionAuthorized===false));});
 test("empty evidence does not authorize roll or acquisition",()=>{assert.equal(r.acquisitionEvidenceStatus,"UNRESOLVED");assert.equal(r.stages.qualifiedTransfers.output.result.status,"NO_EVIDENCE_SUPPLIED");assert.equal(r.stages.qualifiedTransfers.output.result.best,null);});
 test("raw search equals standalone engine",()=>assert.deepEqual(r.stages.rawTransfers.output,runShadow(market,account,{kind:"transfer",maxTransfers:1},now)));
 test("strategy equals standalone engine",()=>assert.deepEqual(r.stages.strategy.output,runShadow(market,account,{kind:"strategy",credit:1},now)));
 test("lineup equals standalone engine",()=>assert.deepEqual(r.stages.lineup.output,runShadow(market,account,{kind:"lineup"},now)));
 test("report remains blocked for production",()=>{assert.equal(r.decisionAuthorized,false);assert.equal(r.productionReady,false);assert(r.release.releaseBlockers.includes("network"));assert(r.release.releaseBlockers.includes("browser"));});
 test("status copy cannot promote release",()=>{const x=releaseStatus();x.productionReady=true;x.checks[0].status="fake";assert.equal(releaseStatus().productionReady,false);assert.equal(releaseStatus().checks[0].status,"RESEARCH_PASS");});
 test("GW17 six sequences preserved",()=>assert.equal(Object.keys(expirySchedules(17,horizons,["FH","WC"])).length,6));
 test("GW18 both chip orders evaluated",()=>assert.deepEqual(expirySchedules(18,[18,19,20,21,22],["FH","WC"]),{"FH / WC":{18:"FH",19:"WC"},"WC / FH":{18:"WC",19:"FH"}}));
 test("GW19 competing chips compared separately",()=>assert.deepEqual(expirySchedules(19,[19,20,21,22,23],["FH","WC"]),{FH:{19:"FH"},WC:{19:"WC"}}));
 test("one remaining chip evaluates each available slot",()=>assert.equal(Object.keys(expirySchedules(17,horizons,["WC"])).length,3));
 test("second half not treated as first half",()=>assert.deepEqual(expirySchedules(20,[20,21,22,23,24],["FH","WC"]),{}));
 test("partial stage failure is explicit",()=>{const x=runShadow({...market,nextFixtureCounts:{}},account,{...req,maxTransfers:0},now);assert.equal(x.stages.lineup.status,"BLOCKED");assert.equal(x.calculationComplete,false);assert.equal(x.status,"RESEARCH_CALCULATIONS_INCOMPLETE");assert.equal(x.decisionAuthorized,false);});
 test("stale current snapshot stops integrated report",()=>assert.throws(()=>runShadow({...market,mode:"CURRENT",forecastSnapshotAt:"2026-12-24T07:00:00Z",officialCapturedAt:now},account,req,now),/stale|deadline/));
 test("invalid account stops entire report",()=>assert.throws(()=>runShadow(market,{...account,owned:owned.slice(1)},req,now)));
 test("availability strategy and verified solver seed share report snapshot",()=>{
  const m=strategyModel(market,account),squad=m.initial.ids,l=m.lineup(squad,0),bundle={mode:"STATIC_SOLVER_CANDIDATES_RESEARCH",signature:solverSignature(market,account),solver:{name:"SciPy/HiGHS",codeBlob:"a".repeat(40)},entries:[{label:"SYNTHETIC_TEST_ONLY",weeks:[{gw:17}],result:{status:0,optimal:true,decisionAuthorized:false,squad,objective:l.xp,upperBound:l.xp,mipGap:0,bankAfterTenths:0}}],decisionAuthorized:false};
  const x=runShadow(market,account,{...req,maxTransfers:0,availabilitySensitivity:true,solverBundle:bundle},now);
  assert.equal(x.stages.strategy.status,"CALCULATED");assert.equal(x.stages.strategy.output.solverVerification.entries.length,1);assert.equal(x.stages.strategy.output.assumption.calibrated,false);assert.equal(x.productionReady,false);
 });
 test("bad solver bundle blocks only strategy and is never silently ignored",()=>{const x=runShadow(market,account,{...req,maxTransfers:0,solverBundle:{mode:"INVALID"}},now);assert.equal(x.stages.strategy.status,"BLOCKED");assert.equal(x.calculationComplete,false);assert.equal(x.stages.rawTransfers.status,"CALCULATED");});
 return tests;
}
const tests=rcTests();console.log(JSON.stringify({tests,passed:tests.filter(t=>t.pass).length,total:tests.length,decisionAuthorized:false},null,2));
if(tests.some(t=>!t.pass))process.exitCode=1;
