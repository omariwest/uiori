# OR1 Machine v4.5 — Task 4/6
## Season Regime Engine — canonical RC

**Canonical implementation:** `fpl/or1-machine-v45-canonical`.

> **Season regime is a state variable, not a player picker.**

The Machine can classify budget-value abundance, premium-midfield scarcity/dominance, defensive concentration, positional mix, cheap bench depth and—when a consistent recent series exists—captaincy concentration.

### Task 5 maturity guardrail

The original architecture could classify from any Gameweek. Task 5 rejected that as vulnerable to early-season noise.

RC1 rule:
> **Before GW8, structural regime classifications are UNRESOLVED / SAMPLE IMMATURE.**

After GW8, missing individual inputs remain UNRESOLVED rather than being guessed.

### Current stored GW15 snapshot

Inputs:
- 80% of current top-10 scorers priced <=£8m
- 3 top-10 scorers under £6m
- best premium MID points 71
- best <=£8m MID points 92
- league clean-sheet rate ~28%
- top-three teams mean clean-sheet rate ~50%
- 4 DEF/GKP in current top 10
- recent top-two captain xPts-gap series not stored

Classification:
- **VALUE_ABUNDANT**
- **PREMIUM_SCARCE**
- **CONCENTRATED defence**
- **DEFENSIVE_HEAVY**
- **CASH_LOOSE_SLOT_SCARCE**
- **CHEAP_DEPTH_AVAILABLE**
- captaincy **UNRESOLVED**

### Contrast regression

A synthetic mature season with only 25% of top scorers <=£8m, no sub-£6m top scorers, premium MID 300 vs cheaper MID 210, broad clean sheets and only one DEF/GKP in the top 10 correctly flips to:
- VALUE_SCARCE
- PREMIUM_DOMINANT
- BROAD defence
- ATTACK_HEAVY
- CASH_TIGHT_PREMIUM_PRESSURE

The same GW15-like data fed at GW5 now returns **UNRESOLVED**, proving the maturity gate works.

### Guardrails

Regime may alter strategic attention—what resource is scarce—but cannot:
- rescue a failed Transfer Gate;
- bypass BUY/HOLD/SELL;
- justify a hit;
- create captain EV;
- turn ownership into points.

### Status

**SURVIVES TASK 5 WITH MATURITY GUARDRAIL.** Current-season classification remains useful context; causal/predictive alpha of the thresholds remains to be calibrated across more season snapshots.
