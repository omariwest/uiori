// OR1 v5 RC1: immutable research release status. A report cannot promote itself.
export const RELEASE_ID="OR1-v5-RC1-research";
const checks=[
 ["market","Full-market ingestion and ordinary raw search","RESEARCH_PASS","Pinned 686-player archive; strict validation; restricted scope explicit."],
 ["solver","Static mathematical squad solver","RESEARCH_PASS","Prior full-market objectives verified; local Node/Python synthetic execution passed."],
 ["strategy","Multiweek chips and FT strategy","RESEARCH_PASS","Exact only within retained candidate catalog; static prices."],
 ["availability","Appearance and substitution calibration","OPEN","Sensitivity implemented; independent event probabilities and expected minutes not calibrated."],
 ["ensemble","Independent forecasting and ensemble validation","OPEN","Retrospective and prospective framework implemented; no qualified prospective weights."],
 ["gates","Acquisition evidence and canonical gate parity","OPEN","Evidence-first search implemented; real ledgers and complete gate parity not established."],
 ["network","Live public feed acceptance","BLOCKED","Prior actual bridge HTTP502; environment DNS restriction, no fallback."],
 ["browser","Full dashboard browser acceptance","BLOCKED","Prior localhost probe blocked by administrator; full browser suite not passed."],
 ["rights","Source terms and operational data usage","OPEN","Personal research source use only where supported; upstream rights unresolved."],
 ["competitive","Prospective policy, elite and Cheat Code validation","OPEN","GW17 freezes preserved; insufficient settled prospective origins."],
 ["coverage","Full strategy and availability-aware market optimality","OPEN","Catalog limits; raw candidate search and exact static solver do not prove global strategy optimum."]
];
export function releaseStatus(){
 return {releaseId:RELEASE_ID,status:"RESEARCH_RELEASE_CANDIDATE",productionReady:false,decisionAuthorized:false,operationalBranch:"fpl/or1-machine-v45-canonical",researchBranch:"fpl/or1-machine-v5-research",checks:checks.map(([id,label,status,evidence])=>({id,label,status,evidence})),releaseBlockers:checks.filter(x=>x[2]!=="RESEARCH_PASS").map(x=>x[0]),note:"Research pass is scoped to recorded tests. No imported evidence, user input, or completed report can change the release status. Promotion requires independent review and a new code release."};
}
// Explicit expiry-window comparison; ordinary future actions after GW19 remain open.
export function expirySchedules(gameweek,horizons,unusedChips){
 const out={};if(![17,18,19].includes(gameweek)||!horizons.includes(19))return out;
 const slots=horizons.filter(g=>g>=gameweek&&g<=19),chips=["FH","WC"].filter(c=>unusedChips.includes(c));
 if(!chips.length)return out;
 // Use both where possible; when fewer slots than chips, compare each legal choice.
 const n=Math.min(slots.length,chips.length);
 function visit(i,used,actions){
  if(i===slots.length){if(used.length!==n)return;out[actions.join(" / ")]=Object.fromEntries(slots.map((g,j)=>[g,actions[j]]));return;}
  visit(i+1,used,[...actions,"ROLL"]);
  for(const c of chips)if(!used.includes(c))visit(i+1,[...used,c],[...actions,c]);
 }
 visit(0,[],[]);return out;
}
