# Cheat Code #3 Investigation — Information Optionality

**Research date:** 1 Dec 2026  
**Verdict:** **PROMOTED as Cheat Code #3 — process edge**  
**Name:** **INFORMATION OPTIONALITY — Research early. Commit late.**

> Keep the decision reversible while useful information is still arriving.  
> Execute early only when the cost of waiting is genuinely material.

## Why this candidate was selected

After the rejected “certainty error” hypothesis, the strongest independent patterns in the evidence were:

1. elite managers avoid dead starters;
2. elite transfers happen materially closer to the deadline;
3. transfer quality falls as decision timing moves earlier;
4. paid transfers perform badly in out-of-sample backtests;
5. deadline-day team-news information improves prediction more than further historical-model complexity;
6. current FPL rules let managers bank up to five free transfers, increasing the value of waiting;
7. 2026/27 FPL now exposes an official price-change predictor, so the financial cost of waiting can be monitored rather than guessed.

This is broader than “hits are bad.” Hits become one consequence of destroying optionality too cheaply.

---

## Dataset

Primary historical evidence: Zakariae Boui, **fpl-luck-or-skill**, 2025/26 archive.

- **24,041 complete manager seasons**
- complete squads for all 38 Gameweeks
- transfer timestamps
- hit costs
- final ranks and points
- squad values
- zero-minute starters
- transfer gains over a four-GW window
- chips and captaincy

The archive includes the entire top 100, ~900 top-1k managers, ~9,000 top-10k managers and samples down to rank 6m.

All timing calculations below were reproduced from the shipped `autopsy_all.csv`.

## First descriptive result — deadline timing separates tiers

| Tier | Median manager transfer timing | Median zero-minute starters |
|---|---:|---:|
| Top 100 | **17.0h before deadline** | **0** |
| Top 1k | **19.8h** | **0** |
| Top 10k | **20.5h** | **0** |
| Rank 500k band | 24.2h | 2 |
| Rank 2m band | 32.5h | 3 |
| Rank 3.5m band | 49.9h | 3 |
| Rank 6m band | **50.5h** | **11** |

This does not prove causality: engagement and skill affect both timing and rank. But it identifies a repeatable behavioural difference worth testing directly.

## Elite-only timing test

To reduce inactivity confounding, the next test used only the **10,048 managers in the top-10k/top-1k/top-100 archive**.

Managers were grouped by their median transfer timing.

| Median transfer timing | N | Median 4-GW transfer gain | Median gain / scored transfer | Median hit cost | Median zero-min starters | Median value gain |
|---|---:|---:|---:|---:|---:|---:|
| <=3h | 1,184 | 306 | **5.01** | 4 | 0 | +£5.5m |
| 3–12h | 1,902 | **307** | **4.96** | 4 | 0 | +£5.7m |
| 12–24h | 2,755 | 305 | **4.84** | 4 | 0 | +£6.3m |
| 24–48h | 2,130 | 303 | 4.58 | 4 | 0 | +£6.6m |
| >48h | 2,077 | 299 | **4.24** | **8** | **1** | **+£7.0m** |

### Interpretation

There is a real trade-off.

Managers acting earlier built more team value, but the group acting >48h early had:

- lower transfer efficiency;
- twice the median hit cost;
- more zero-minute starters.

The strongest transfer-efficiency region was inside the final 24 hours.

This is **not** evidence for waiting until the last minute. It is evidence that giving up information early has a cost.

## Active-manager stress test

To reduce dead-team bias further, a second screen kept only managers who:

- used all chips; and
- recorded at least 30 scored transfers.

N = **16,487**.

| Timing | Mean season pts | Median gain / transfer | Median hits | Mean zero-min starters | Median value gain |
|---|---:|---:|---:|---:|---:|
| <=3h | 2,367.0 | **4.69** | 8 | 1.05 | +£5.0m |
| 3–12h | 2,351.4 | 4.57 | 8 | 1.16 | +£5.1m |
| 12–24h | 2,350.7 | 4.43 | 8 | 1.13 | +£5.7m |
| 24–48h | 2,340.0 | 4.14 | 8 | 1.25 | +£6.0m |
| >48h | 2,299.9 | **3.58** | **18** | **1.72** | **+£6.3m** |

This remains observational and confounded, but the direction is consistent: early action buys more squad value while sacrificing transfer quality/information.

## Matched elite check

Within the elite cohort, managers were coarsely matched by:

- team-value gain bucket; and
- transfer-count bucket.

Comparing managers whose median transfer time was **<=24h** with those **>48h** across 106 matched strata (weighted matched sample 1,715):

Late-window managers were approximately:

- **+0.187 points per scored transfer**
- **+1.8 season points**
- **-0.17 hit points**
- **-0.21 zero-minute starters**

This is a modest effect after matching, which is important: timing is not magic. The large raw gap partly reflects manager quality and engagement.

The candidate therefore passes only as an **option-value rule**, not as “late transfers cause elite ranks.”

---

## Out-of-sample model evidence

The same research project replayed 2025/26 using models trained only on earlier seasons.

Key result:

| Policy | Points | Est. rank | Transfers | Hits |
|---|---:|---:|---:|---:|
| aggressive, hits allowed | 2,270 | ~329k | 46 | -36 |
| disciplined, hits allowed | 2,197 | ~930k | 46 | -36 |
| patient, free transfers only | **2,392** | ~13k | 36 | **0** |
| patient + hits if edge >=5 | 2,302 | ~175k | 46 | -36 |
| max two hit events, edge >=8 | 2,367 | ~32k | 41 | -16 |
| patient + forced TC/BB use | **2,431** | **~2,324** | 36 | **0** |

The authors report that hits-allowed policies lost **90–195 points** versus no-hit variants, and even a strict two-hit budget with a claimed edge >=8 lost **64 points**.

Their explanation matters for our system: the largest apparent model edges were also the most overconfident.

The repo also reports that FPL's own deadline xP — which includes late team-news information — beats their historical-features-only model on 2022–2025 MAE. Their conclusion: **deadline-day information is the real moat**, not another layer of historical ML.

---

## Current 2026/27 rules strengthen the option-value case

Official FPL rules now give:

- one free transfer each GW;
- banking up to **five** free transfers;
- **-4 points** for each extra transfer beyond the free allowance;
- confirmed transfers are irreversible.

2026/27 also introduced an official **Price Change Predictor**, showing likely/very-likely rises/falls before the daily 00:00 UK price-change deadline.

That changes the old early-transfer dilemma.

We no longer need to guess blindly between information and price. The machine can explicitly compare them.

---

# Cheat Code #3

## **INFORMATION OPTIONALITY**

> **Research early. Commit late.**

The edge is not lateness itself.

The edge is retaining the right to change the decision while injuries, training, press conferences, European minutes, tactical clues and price information are still arriving.

### Default execution rule

**Do not confirm a non-forced transfer more than ~24 hours before the FPL deadline by default.**

The 24h window is a practical evidence-based default, not a hard law.

### Early-execution exception

An early transfer is allowed only when all of the following are true:

1. the transfer already passes the Player Entry Gate on football/EV evidence;
2. the official Price Change Predictor indicates material imminent risk;
3. waiting would actually block the move or materially damage a multi-transfer structure;
4. there is no major intervening match/team-news event that could invalidate the decision;
5. the benefit is larger than merely “saving £0.1m” in isolation.

### Bank rule

If no transfer clears the hurdle:

> **ROLL.**

A saved FT is an asset because it preserves multiple future paths. Current rules allow up to five.

### Hit rule

Default:

> **No hits for upside.**

A -4 is not “just four points.” It also commits to a forecast at precisely the moments where models and humans tend to become overconfident.

A hit should be considered only for a genuine forced/structural problem — e.g. unavailable starter with inadequate cover, or an unusually robust multi-GW move whose downside has been explicitly stress-tested.

### Deadline recheck

Before execution re-run:

- availability / injury;
- expected minutes;
- role;
- press conference;
- European/cup minutes;
- price-change risk;
- alternative use of the FT;
- bench cover;
- 3–5GW EV.

---

## Relationship to the other Cheat Codes

### #1 — Market mispricing
**What should we buy?**

### #2 — Market timing problem
**When is the wider market likely to catch up?**

### #3 — Information optionality
**When should WE commit the decision?**

They solve different problems.

#1 finds the edge.  
#2 estimates the consensus lag.  
#3 prevents us from destroying that edge by committing before the information set is mature.

---

## What would falsify Cheat Code #3?

We should demote it if future clean multi-season tests show that, after controlling for manager quality and team value:

- early transfers do not reduce transfer efficiency;
- late information does not improve availability/minutes accuracy;
- early price gains consistently create more points than the information benefit;
- or no-hit/banked-transfer policies stop outperforming comparable paid-transfer policies.

The current evidence is strong enough for a **process-edge promotion**, but not for the false claim that every transfer should be made late.

## Sources

- Zakariae Boui, *Is Fantasy Premier League luck or skill?* — 24,041-manager archive, decision metrics and 2025/26 out-of-sample backtest.
- Official Fantasy Premier League 2026/27 transfer rules — five bankable FTs; paid transfers cost four points; transfers are final.
- Official FPL 2026/27 Price Change Predictor.
- Fantasy Football Scout 2026 discussion of early transfers: price risk can justify moving early when it genuinely threatens feasibility, but waiting preserves team/injury information.
