# OR1 Machine v4.4 — Full-System Validation — 4 Dec 2026

**Status:** STABLE / VALIDATED  
**Previous stable version:** v4.3  
**Promotion decision:** **PROMOTE TO v4.4**

## Why v4.4, not v5.0

The post-GW13 build materially improves reliability and execution quality, but it does not replace the core v4 doctrine. The eight Transfer Gates, four Cheat Codes, MAX-EV captaincy philosophy and 3–5GW transfer horizon remain intact.

v4.4 adds missing decision modules and closes information/state-management leaks:
- formal Starting XI + Bench Engine;
- formal Goalkeeper Engine;
- confidence-aware close-call reporting;
- CC #3 timestamped freshness / disagreement gate;
- stale weekly workspace isolation.

That is a substantial minor-version upgrade, not a new generation of the machine.

## Stage 4 regression results

| Module | Regression | Result |
|---|---|---|
| App syntax | JavaScript parses after all Stage 1–3 changes | **PASS** |
| UI wiring | Every live `#id` selector used by `app.js` exists in `index.html` | **PASS** |
| Transfer Engine | Strong candidate qualifies; hard availability/minutes failure cannot be rescued by market/EV inputs | **PASS** |
| Captaincy | 5.7 xPts Haaland remains above 5.1 xPts Wirtz despite opposite rank-leverage settings | **PASS** |
| Chip Slack | GW14, 6 legal slots and WC+FH unused → Slack +4 / COMFORTABLE | **PASS** |
| Goalkeeper | Kinsky 3.3 vs Verbruggen 3.0 → Kinsky, **LOW confidence** | **PASS** |
| XI/Bench | Van Hecke 4.7 remains ahead of De Cuyper 3.6; no hindsight flip | **PASS** |
| Legal formation | Full 15-man synthetic squad produces a legal enumerated XI | **PASS** |
| CC #3 | 92% vs 18% current start probability → 74pp disagreement → manual-review blocker | **PASS** |
| CC #3 stale handling | 25h-old 92% plus current 18% → old source excluded from current disagreement | **PASS** |
| State isolation | Weekly candidate/captain/freshness workspaces are session-scoped; owned squad remains persistent | **PASS** |
| Runtime cleanliness | No hard-coded GW13 player names and no live `state.json` dependency | **PASS** |
| Frozen-history integrity | GW13 frozen audit SHA remains `d3c1e29b7628bcc33dd1b55b4eb767167a88803a` | **PASS** |

## Stage 4 bug found and fixed

The regression pass found that older builds stored the transfer candidate and captain pool in persistent `localStorage`. A user reopening the app in a later Gameweek could therefore silently restore an old weekly decision workspace.

### Fix

- transfer candidate → `sessionStorage`;
- captain pool → `sessionStorage`;
- CC #3 freshness ledger → `sessionStorage`;
- owned 15-man squad → remains in `localStorage`;
- legacy persistent candidate/captain/freshness keys are removed on boot.

This keeps accidental-refresh convenience without letting a closed Gameweek silently become current truth.

## Targeted GW13 replay

The replay is intentionally limited to information actually preserved before/at the audit. Missing historical inputs are not reconstructed with hindsight.

### Transfer horizon
Frozen Hill vs Calafiori:
- 3GW: 13.2 vs 11.3 → **Hill +1.9**
- 5GW: 22.3 vs 19.7 → **Hill +2.6**

The known horizon/EV component still points toward Hill.

A full fresh rerun of all eight Transfer Gates is **not possible from the immutable audit alone** because it does not preserve every required input such as the complete price/structure flags and expected-minutes input. Do not invent them.

### Captaincy
Pre-deadline:
- Haaland: **5.7 xPts**
- Wirtz: **5.1 xPts**

v4.4's captaincy doctrine still ranks Haaland first. The realised 8 vs 10 outcome does not change that ex-ante conclusion.

### Goalkeeper
Pre-deadline:
- Kinsky: **3.3 xPts**
- Verbruggen: **3.0 xPts**

v4.4 returns:
> **Kinsky — +0.3 xPts — LOW confidence**

This is the intended correction to false precision, not a hindsight change to the selection.

### XI / bench known comparison
Pre-deadline:
- Tavernier: **4.9**
- Van Hecke: **4.7**
- De Cuyper: **3.6**

The engine still prefers the starters on the preserved projections. De Cuyper's realised five points do not create a hindsight override.

A complete 15-player GW13 optimiser replay is not possible because the frozen record does not contain a full 15-player model-xPts set.

### CC #3
Retrospective stress case:
- frozen audit reference: ~92% Calafiori start probability;
- timestamped late model: 18%.

v4.4 calculates a **74pp** spread and returns:
> **HIGH MODEL DISAGREEMENT — MANUAL REVIEW REQUIRED**

This closes the information-quality leak found after GW13.

### Chip Slack
- GW13: 7 legal slots − 2 unused chips = **+5**
- GW14: 6 legal slots − 2 unused chips = **+4 / COMFORTABLE**

No chip rule changes are required.

## Stable v4.4 architecture

1. **Transfer Engine** — eight hard/soft gates + 3–5GW ranking.
2. **CC #1** — market mispricing before consensus.
3. **CC #2** — market timing / chase-risk control.
4. **CC #3** — information optionality + final-window freshness/disagreement gate.
5. **CC #4** — expiry congestion / Chip Slack.
6. **Starting XI + Bench Engine** — legal formation enumeration, MAX-EV XI, confidence-aware starter margins.
7. **Goalkeeper Engine** — one-GW MAX-EV choice with edge/confidence.
8. **Captaincy Engine** — separate MAX-EV armband ranking.
9. **Historical integrity layer** — frozen pre-deadline audits never rewritten.
10. **Runtime stale-state control** — transient weekly decisions cannot silently survive into a later browser session.

## Module scorecard protocol

Every completed Gameweek audit must score these separately:

| Module | Minimum post-GW check |
|---|---|
| Transfer | outgoing vs incoming, 1GW result, original 3GW/5GW thesis status |
| Captaincy | captain vs vice/best realistic owned alternative; process vs realised result |
| Starting XI / Bench | closest ex-ante starter/bench margins and realised outcome |
| Goalkeeper | xPts edge, confidence, realised result |
| Chips | Chip Slack, opportunity used/missed, structural vs additive logic |
| CC #1/#2 | whether market/mispricing interpretation remained valid |
| CC #3 | execution timing, source freshness, disagreement state |
| CC #4 | expiry state and sequencing |
| Calibration | distinguish bad information, bad process/model, and correct decision + variance |

Do **not** combine these into a single “machine won/lost” label from one Gameweek.

## Open longitudinal checks

These remain deliberately open rather than overfit after one week:
- Hill transfer thesis: re-audit after the original **GW15 (3GW)** and **GW17 (5GW)** checkpoints.
- XI/GK confidence bands: accumulate multiple Gameweeks before recalibrating thresholds.
- CC #3 24h freshness boundary and >20pp disagreement threshold: operational controls; audit their usefulness over future decisions before claiming independent alpha.
- Module scorecard: build a multi-Gameweek sample before changing weights.

## Final Stage 4 verdict

> **OR1 Machine v4.4 is stable enough for live GW14 use.**

This does **not** mean 100% predictive accuracy. It means the current architecture passed the regression suite, known GW13 weaknesses have explicit controls, historical predictions remain intact, and no known stale weekly runtime state is allowed to masquerade as current truth.
