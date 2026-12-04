# Cheat Code #5 Investigation — Rank-State Leverage

**Research date:** 4 Dec 2026  
**Candidate:** **RANK-STATE LEVERAGE — Max EV by default; buy variance when the target state demands it.**  
**Final verdict:** **REJECTED AS CHEAT CODE #5**  
**Surviving principle:** Rank leverage / effective ownership may be used only as a small tie-breaker when football EV is genuinely near-equal. Do not sacrifice meaningful EV merely to be different.

## Why this candidate was tested

The existing four Cheat Codes answer:
1. who is mispriced;
2. when consensus is arriving;
3. when we should commit;
4. when optionality/chips are expiring.

The proposed fifth question was:
> **How much variance should the OR1 objective tolerate given current rank, points deficit and Gameweeks remaining?**

The hypothesis was intentionally stronger than ordinary “differential” logic:
- low ownership does not create expected value;
- MAX-EV remains the default;
- only when two paths are close in EV could lower-EO / higher-relative-variance exposure potentially improve the probability of reaching a distant target.

## Pre-registered discovery / holdout design

Before inspecting the result:
- **Discovery:** elite-sample managers with odd FPL entry IDs.
- **Holdout:** elite-sample managers with even FPL entry IDs.
- Primary archive: 2025/26 `gw_points_matrix.csv` + `autopsy_all.csv` from the 24,041-manager FPL luck-or-skill archive.
- Checkpoints: **GW19** and **GW28**.
- Elite analysis cohort: final top-10k sample (roughly 10,000 complete seasons).
- “Behind” = bottom quartile of checkpoint cumulative score within the elite sample.
- “Ahead” = top quartile.
- Candidate behavioural proxies:
  - average XI ownership;
  - captain-consensus agreement.

Prediction:
- if the rank-state theory is real as manager behaviour, lower-consensus / lower-template exposure should become more useful when behind and less useful when ahead;
- the interaction must survive the even-ID holdout;
- a direct target-rank test must not contradict it.

## Test 1 — generic XI ownership

### Result: FAIL

The XI-ownership interaction was weak and inconsistent.

Examples:
- GW19 discovery: behind correlation with future points **+0.071**, ahead **+0.065**.
- GW19 holdout: behind **+0.063**, ahead **+0.098**.
- GW28 results were effectively near zero and inconsistent.

After adding manager-quality controls, the discovery interaction appeared negative but **collapsed in the holdout**:
- GW19 holdout XI interaction t ≈ **−0.18**
- GW28 holdout XI interaction t ≈ **−0.24**

This rejects:
> “When behind, own more differentials.”

That is not a Cheat Code.

## Test 2 — captain-consensus interaction

### Descriptive result: promising

The captain-agreement interaction was much stronger.

At GW19:
- discovery behind: low-consensus group scored about **+4.50** future points vs high-consensus;
- discovery ahead: low-consensus group scored about **−9.30** vs high-consensus;
- holdout behind: **+4.55**;
- holdout ahead: **−10.45**.

At GW28:
- discovery behind: **+1.50**;
- discovery ahead: **−10.72**;
- holdout behind: **+2.60**;
- holdout ahead: **−17.31**.

So the *direction* predicted by rank-state leverage appeared in both discovery and holdout.

## Test 3 — checkpoint-score interaction regression

Future points were regressed on:
- actual cumulative checkpoint score;
- captain-consensus agreement;
- checkpoint score × captain-consensus interaction.

The interaction was positive in every split:

| Checkpoint | Discovery interaction | t-stat | Holdout interaction | t-stat |
|---|---:|---:|---:|---:|
| GW19 | +1.04 | 3.78 | +1.11 | 4.23 |
| GW28 | +0.85 | 3.37 | +1.23 | 5.21 |

Interpretation:
- higher current state made captain consensus more beneficial;
- lower current state made strict consensus less beneficial.

## Test 4 — manager-quality controls

The regression was expanded to control for:
- current checkpoint score;
- XI ownership;
- transfer gain;
- hit cost;
- zero-minute starters;
- transfer timing;
- value gain.

Captain-consensus interaction still survived:

| Checkpoint | Discovery t | Holdout t |
|---|---:|---:|
| GW19 | **4.35** | **3.92** |
| GW28 | **4.78** | **5.05** |

The generic XI-ownership interaction again failed the holdout.

This is evidence of a real **captaincy/rank-state interaction**, not a general differential-player effect.

## Test 5 — direct target-rank test

This is the decisive falsifier.

Target = **final top 1k** within the sampled top-10k cohort.

At each checkpoint:
- managers already near the target but outside the checkpoint top decile formed the “chase” group;
- checkpoint top-decile managers formed the “defend” group;
- managers were stratified by current score;
- within score strata, lower vs higher captain-consensus agreement was compared.

### GW19

Discovery, chase:
- low consensus → **12.16%** final top-1k
- high consensus → **17.33%**

Holdout, chase:
- low consensus → **11.79%**
- high consensus → **18.91%**

### GW28

Discovery, chase:
- low consensus → **11.44%**
- high consensus → **17.96%**

Holdout, chase:
- low consensus → **10.47%**
- high consensus → **17.44%**

Higher-consensus managers were also more likely to **hold** the target when already ahead.

Therefore the key practical claim:
> “Deviation when chasing improves the probability of hitting the target”

is **not supported** by this archive when deviation is measured by actual captain-consensus behaviour.

## External cross-check

Current FPL Review documentation includes a **Risk Position** solver control based on EV × EO. It allows negative settings for higher-risk rank-chasing and positive settings for safety, while **0.00 maximises EV**.

But FPL Review explicitly labels the implementation **experimental** and recommends only small deviations from neutral.

Fantasy Football Scout’s EO guidance gives the same guardrail:
- decide who you believe scores most first;
- use ownership mainly as a tie-breaker between players expected to score similarly;
- lower EO amplifies rank movement but does not manufacture expected points.

This supports the narrow surviving principle, not promotion to a proven Cheat Code.

## Why the candidate is rejected

A real Cheat Code must survive the hard target test.

This candidate produced:
- a repeatable descriptive captaincy interaction;
- but **no evidence that generic lower-consensus captaincy increases target-rank success**;
- and no clean historical test of the more specific “near-equal EV only” counterfactual.

The narrow version is mathematically/game-theoretically plausible, but it is not independently proven alpha.

Promoting it would lower the standard used to reject earlier candidates.

## Surviving machine rule

Keep the existing captaincy architecture:

> **MAX-EV dominates. Rank leverage is a tiny tie-breaker, not a source of points.**

The current captaincy engine already implements this:
`avgModelXPts + ... + 0.02*(rankLeverage-3)`.

Do **not** add a fifth Cheat Code for rank leverage at this stage.

### Late-season exception for future research

If a future dataset provides pre-deadline:
- candidate EV distributions;
- relevant-rank EO;
- actual captain alternatives;
- current rank/deficit;

then test the precise counterfactual:

> among captain choices within a pre-defined EV tolerance, does choosing higher relative variance when trailing increase P(target), and does choosing lower relative variance when leading increase P(target)?

Until that test exists, the idea remains a **research lead**, not CC #5.

## Final decision

> **CC #5 slot remains EMPTY.**

The Machine stays **OR1 v4.4 with four confirmed Cheat Codes**.

This is a successful research result: the system avoided converting an attractive game-theory story into an unproven permanent rule.
