# Cheat Code #4 — Expiry Congestion

**Research date:** 2 Dec 2026  
**Verdict:** **PROMOTED as Cheat Code #4**  
**Name:** **EXPIRY CONGESTION — Optionality has a deadline.**

> Preserve an option while waiting still has value.  
> Spend it before the remaining execution opportunities become more valuable than the option of waiting.

## Hypothesis

FPL chips are options with finite exercise windows. Waiting is valuable while future information/opportunities can improve the decision, but that value decays as legal execution slots disappear.

The candidate predicts an asymmetry:

- additive chips such as Triple Captain and Bench Boost should receive a lower activation hurdle near expiry;
- structural chips such as Wildcard and Free Hit must not be forced merely because they expire, because a bad structural intervention can destroy more value than expiry itself.

## Out-of-sample additive-chip test

Primary evidence: the 2025/26 replay from the public **fpl-luck-or-skill** engine, using models trained only on earlier seasons.

The transfer policy was held constant.

| Policy | Points | Estimated rank | Transfers | Hits |
|---|---:|---:|---:|---:|
| Patient; strict TC/BB gates | 2,392 | ~13,154 | 36 | 0 |
| Patient + expiry-aware TC/BB | **2,431** | **~2,324** | 36 | 0 |
| Difference | **+39** | material | **0** | **0** |

The extra value came from changing the chip-execution rule rather than changing transfers or hits.

Normal model thresholds were approximately:
- TC captain xPts >= 8;
- BB bench xPts >= 10.

Near the end of each half, the expiry-aware version relaxed to approximately:
- TC captain xPts >= 6.5;
- BB bench xPts >= 7;
- and did not allow an otherwise usable additive chip to expire in the final slot.

This produced the improvement in both halves rather than through one isolated event.

## Structural-chip stress test

The stronger primitive claim — “force every chip before expiry” — failed.

Automated Wildcard/Free-Hit variants scored roughly **2,277–2,420**, below the **2,431** patient TC/BB expiry-aware baseline.

The research therefore rejects:

> “An expiring chip must always be used.”

Instead:

### Additive chips — TC / BB
They mainly amplify an already-selected squad. Their activation hurdle should fall as expiry approaches because the downside of receiving zero value becomes increasingly important.

### Structural chips — WC / FH
They replace a functioning squad or XI. Expiry creates urgency but cannot manufacture edge.

- **Wildcard:** never auto-force. Require a genuine multi-GW structural rebuild advantage.
- **Free Hit:** expiry can trigger manual review, but a weak one-week rebuild is not automatically approved.

## Manager-behaviour corroboration

In the 24,041-manager archive, the share using all eight chips was strongly rank-associated:

| Final-rank cohort | Used all 8 |
|---|---:|
| Top 100 | 96.1% |
| Top 1k | 97.9% |
| Top 10k | 96.7% |
| ~500k | 79.4% |
| ~1m | 79.4% |
| ~2m | 52.6% |
| ~6m | 1.7% |

This is corroboration, not causal proof, because engagement/inactivity is a major confounder.

A separate timing screen did **not** show that earlier chip use is universally better. Strong managers often wait for genuinely superior late opportunities.

Therefore the rule is not “use chips early.”

## Machine variable — Chip Slack

Under the current two-half chip structure:

> **Chip Slack = remaining legal Gameweek execution slots in the half (including the current GW) − unused chips remaining.**

Examples:
- 8 slots / 4 chips = slack 4;
- 5 slots / 4 chips = slack 1;
- 4 slots / 4 chips = slack 0.

At slack 0, every remaining Gameweek is an execution slot. Skipping one means at least one chip cannot be used.

## Permanent operating rule

1. Track unused chips and Chip Slack every Gameweek.
2. With comfortable slack, keep normal activation hurdles and preserve optionality.
3. As slack contracts, pre-plan sequencing so good chip windows do not collide.
4. When slack becomes tight, lower TC/BB activation hurdles.
5. Do not automatically force FH/WC because of expiry.
6. Wildcard still requires a genuine structural edge; losing the chip can be preferable to destroying a good squad.
7. One-chip-per-Gameweek congestion is itself an opportunity cost and must be included in chip timing.

## Relationship to Cheat Code #3

### #3 — Information Optionality
**Why wait?** Valuable information may still arrive.

### #4 — Expiry Congestion
**Why stop waiting?** The option and its legal execution windows are decaying.

The machine should compare the value of further information with the growing cost of delay.

## Final formulation

> **Optionality is valuable only while you still have time to exercise it.**

## Cheat Code board

1. **CONFIRMED — Market mispricing before consensus**
2. **CONFIRMED — The market has a timing problem**
3. **CONFIRMED — Information optionality**
4. **CONFIRMED — Expiry congestion**

The previous Marginal EV Arbitrage candidate remains rejected in its own research note and must not be revived as Cheat Code #4 without new evidence.
