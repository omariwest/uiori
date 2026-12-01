# Cheat Code #4 Candidate Test — Marginal EV Arbitrage

**Research date:** 2 Dec 2026  
**Candidate:** “The market ranks players. OR1 ranks upgrades.” / “Fix the bottleneck, not the headline.”  
**Verdict:** **NOT promoted to Cheat Code #4**  
**Surviving status:** **Permanent transfer-accounting principle: score the pair, not only the incoming player.**

## Hypothesis

The proposed edge was that managers over-focus on the absolute quality/popularity of the player being bought, while OR1 should target the largest team-level marginal improvement:

> incoming EV − outgoing EV − transfer cost ± structural effects.

A stronger version predicted that transfers replacing a weak/bottleneck squad slot should systematically outperform transfers replacing an already-strong slot.

## Data

Primary pairwise archive:
- FPL-Auto 2025/26 final top-manager archive.
- Complete Gameweek squads allowed exact identification of unambiguous **single-transfer** weeks.
- Wildcard and Free Hit weeks were excluded.
- Player-GW history from the 2025/26 archive supplied prior points, transfer popularity and subsequent realised points.

Discovery cohort: final ranks 1–15.  
Holdout cohort: final ranks 16–30.

This is historical realised-points analysis, not a perfect causal or projection backtest.

## Test 1 — recent-form bottleneck

A sold player was labelled a “bottleneck” when his previous-three-GW points were at or below the median among the manager’s owned players at the same position.

### Discovery cohort — top 15

187 unambiguous one-transfer events.

| Type | N | Avg next-4GW gain | Median gain | Positive gain |
|---|---:|---:|---:|---:|
| Bottleneck sale | 136 | **+7.80** | +7.5 | **70.6%** |
| Non-bottleneck sale | 51 | +3.92 | +6.0 | 58.8% |

This looked promising.

### Holdout cohort — ranks 16–30

167 unambiguous one-transfer events.

| Type | N | Avg next-4GW gain | Median gain | Positive gain |
|---|---:|---:|---:|---:|
| Bottleneck sale | 126 | +6.20 | +6.0 | 69.0% |
| Non-bottleneck sale | 41 | **+8.83** | **+9.0** | **80.5%** |

**The effect reversed.**

Therefore “fix the weakest recent scorer” is not a validated rule.

## Test 2 — recent-points delta

We also tested whether:

> incoming previous-3GW points − outgoing previous-3GW points

predicted the realised four-GW transfer gain.

It did not.

### Top 15
- incoming prior-3 vs transfer gain correlation: **+0.013**
- outgoing prior-3 vs gain: **−0.083**
- prior-points delta vs gain: **+0.071**

### Ranks 16–30
- incoming prior-3 vs gain: **−0.055**
- outgoing prior-3 vs gain: **−0.042**
- prior-points delta vs gain: **−0.003**

Recent points are therefore a poor way to identify the “bottleneck”.

## Test 3 — headline / mass-popular incoming players

A “headline” incoming was defined as one of the **top three most-transferred-in players at his position in that Gameweek**.

### Top 15
- headline transfers: N=91, **+8.20 avg four-GW gain**, 71.4% positive
- non-headline transfers: N=96, **+5.36**, 63.5% positive

### Ranks 16–30
- headline transfers: N=91, **+7.89**, 74.7% positive
- non-headline transfers: N=76, **+5.59**, 68.4% positive

This is important.

The evidence does **not** support the idea that “headline” players are structurally inferior transfer targets. Strong elite managers often benefited from buying popular players when the football case was good.

This reinforces our existing doctrine:
- do not oppose consensus for its own sake;
- popularity does not create EV, but it also does not destroy EV.

## What DID survive

Across both samples, realised transfer gain was strongly related to **both sides of the pair**.

### Top 15
- incoming player’s next-four points vs transfer gain: **+0.681**
- outgoing player’s next-four points vs transfer gain: **−0.645**

### Ranks 16–30
- incoming future points vs gain: **+0.646**
- outgoing future points vs gain: **−0.644**

The near-symmetry is expected because transfer gain is mathematically a difference, but it is strategically important:

> A great incoming player can still be a weak transfer when the outgoing player is also excellent.

> A merely good incoming player can be a great transfer when the outgoing alternative is poor.

That is a **decision-accounting truth**, but this research did not establish a separate exploitable market anomaly strong enough for Cheat Code status.

## Final verdict

### Rejected as Cheat Code #4
**“Fix the bottleneck, not the headline.”**

Why:
1. the bottleneck result failed out-of-sample validation;
2. recent-points delta had essentially no predictive relationship with four-GW transfer gain;
3. headline/popular incomings actually performed better in both elite cohorts.

### Retain permanently in the Transfer Gate
**The best player is not automatically the best transfer.**

Every transfer comparison must be:

> **candidate 3–5GW EV − retained player 3–5GW EV − transfer cost + structural value**

and must also compare against the best alternative use of the FT/budget.

This is already conceptually Gate 4/5 and should remain there.

## Cheat Code board after test

1. **CONFIRMED — Market mispricing before consensus**
2. **CONFIRMED — The market has a timing problem**
3. **CONFIRMED — Information optionality**
4. **EMPTY — marginal-EV-arbitrage candidate rejected**

The empty slot should stay empty until a genuinely independent, replicated edge survives testing.
