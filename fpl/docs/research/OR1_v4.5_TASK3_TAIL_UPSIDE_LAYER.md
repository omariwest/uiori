# OR1 Machine v4.5 — Task 3/6
## Tail-Upside / Shape-of-Uncertainty Layer — canonical RC

**Canonical implementation:** `fpl/or1-machine-v45-canonical`.

The Machine may ingest explicit:
- P(10+)
- P(15+)
- P(20+)

> **Never derive tail probabilities from one mean xPts number.**

Missing reliable probabilities means **TAIL OFF**, not guessed data and not a missing-data penalty.

### Tail index

`0.50*P10 + 0.30*P15 + 0.20*P20`

### Task 5 recalibration

The original development design allowed ±0.18 inside the full 0.35 captain close-call tier. Task 5 rejected that as too strong: two candidates could receive opposite adjustments and create a 0.36 head-to-head swing, large enough to overturn the whole close-call band.

RC1 is tighter:
- existing broad captain close-call context: **0.35**
- Tail Upside activation: only candidates within **0.20** of the top base captain score
- maximum tail adjustment: **±0.10**
- all candidates in the tail tier need complete P10/P15/P20 evidence

This ensures tail can decide a genuinely near-equal choice but cannot manufacture a captain from a materially inferior EV candidate.

### Regression

- 1.00 base-score gap + extreme tail → tail OFF; higher-EV player stays captain.
- 0.25 gap → tail OFF under the new 0.20 activation window.
- 0.10 gap + complete materially stronger tail → tail may decide the close call.
- Missing tail evidence in the activation tier → tail OFF.
- Transfer tail signal remains confidence/display only; it cannot rescue a failed gate, clear the No-Trade Zone, solve affordability, or justify a hit.

### Historical limitation

GW13–GW15 did **not** preserve pre-deadline P10/P15/P20 distributions. Therefore Task 5 can validate the **safety architecture**, but cannot honestly claim historical predictive alpha or say the layer would have identified Jackson's later 20-point haul.

The realised haul is not allowed to create a pre-deadline probability retroactively.

### Status

**SURVIVES TASK 5 WITH MATERIAL RECALIBRATION.** Safe architecture retained; predictive value remains **UNPROVEN / TO CALIBRATE LIVE**.
