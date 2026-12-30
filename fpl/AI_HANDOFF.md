# AI Handoff — FPL OR1 System

## 31 Dec 2026 — two standing rules before any recommendation (requested by the manager)
Run `python fpl/v5/decision_checks.py MARKET.json ACCOUNT.json WEEKS.json SQUAD.json NEW_CACHE_DIR` on every proposed squad (same inputs as `squad_milp.py`; needs only Python; free FPL API).
1. **Close call:** a pick whose best alternative is within 2.0 raw points over the planning horizon must be presented as a CLOSE CALL with its alternatives, never as a clear win. A `+` alternative means the forecast slightly prefers it.
2. **Recent form:** show the last 6 games (team goals conceded, minutes, points) and availability for every pick before recommending it. Warnings are LEAKY (no clean sheet, or 10+ conceded, in 6), MINUTES and AVAILABILITY. Form does not change the projection; it is evidence for deciding close calls.
Self-test: `python fpl/v5/decision_checks.py --self-test` (needs SciPy). This is a separate step after the solver; the dashboard does not run it.

## 28 Dec 2026 — latest strategic, account and engineering handoff (supersedes earlier current-status statements)
2026/27 primary target **top 100,000**, stretch top 10,000, exceptional top 1,000. OR1 long-term ambition/name. Global average secondary. No overengineering, no CC5 pursuit until CC1–4 incremental value evaluated, strictly free/open-source, no paid/freemium dependencies.
Read first `docs/current/OR1_V5_CURRENT_AVAILABILITY_2026-12-28.md`, including the consolidated Recorded Concerns dispositions and GW17 verified account confirmation. GW17 actual 63, total1040, OR1,143,327, 0 GW transfers, £102.5m displayed value, £0.1m bank. GW18 screenshots verify 3 FTs, FH/WC available, deadline 30 Dec 02:00 Manila, chip slack0; complete individual sale prices and full current player state still require verification. Do not infer final GW18 decision from draft. GW17 settled archive scored, all six prospective freezes preserved. GW18 forecast feed still stale GW17 at last check.
Research build, qualification review and concern triage complete. **Only remaining planned delivery task: complete operational acceptance and production approval.** Essential live/feed freshness, full browser/regression tests, source rights, current account and genuine numerical availability evidence for actionable decisions remain open; no release promotion until qualified. Deferred policy/calibration/competitive concerns in existing checkpoint, no unnecessary new architecture. V4.5 operational authority unchanged, V5 RC1 research only. No account action, no deployment, no cost.


Before making any FPL recommendation:

**CURRENT BUILD STATUS:** OR1 v4.5 RC1, canonical branch `fpl/or1-machine-v45-canonical`. GW16 completed and frozen record preserved. GW17 INITIAL / NOT FROZEN. Deadline 26 Dec 19:00 Manila. First task: complete GW17 vs GW18 FH sequence optimization, then final decision if deadline open.

- Completed GW13 audit: `docs/archive/GW13_COMPLETED_AUDIT_2026-12-04.md`
- Immutable GW13 pre-deadline baseline: `docs/archive/GW13_FROZEN_AUDIT_2026-12-02.md`
- Canonical master: `docs/current/FPL_Dream_Season_Master_Log_v4_MISPRICING.md`
- v4.4 validation: `docs/current/OR1_MACHINE_VALIDATION_v4.4_2026-12-04.md`
- v4.5 Task 5 kill-test: `docs/research/OR1_v4.5_TASK5_INTEGRATION_REGRESSION_2026-12-15.md`
- v4.5 Task 6 deployment/browser validation: `docs/research/OR1_v4.5_TASK6_DEPLOYMENT_VALIDATION_2026-12-15.md`
- **Next assistant must read first:** `docs/current/NEXT_ASSISTANT_START_HERE_2026-12-26.md`
- v4.5 config overlay: `data/v45.json`
- GW14/GW15 records are historical inputs; do not infer a current next-Gameweek state until a fresh live cycle is run.


1. Read `docs/current/NEXT_ASSISTANT_START_HERE_2026-12-26.md`.
2. Read `docs/current/FPL_Dream_Season_Master_Log_v4_MISPRICING.md`.
3. Read any genuinely active current Gameweek audit if one exists; do not assume an archived audit is current.
4. Read `data/gates.json`, `data/captaincy.json`, `data/cheatcodes.json`, `data/lineup.json`, `data/goalkeeper.json` **and `data/v45.json`**.
5. Preserve frozen historical predictions. Never rewrite them after results.
6. Research current injuries, minutes, underlying data, fixtures, market context, price information and verified elite-manager signals.
7. Apply all eight player-entry gates before recommending a transfer.
8. Treat a gate pass as **eligibility for ranking**, not automatic authorization to buy.
9. Compare passing candidates on 3–5GW incremental EV and the whole-squad opportunity cost of price, club slots, formation, bench and future moves.
10. Use price-rise/fall risk only to time a move that already has football/EV justification.
11. Track current-half unused chips and calculate Chip Slack before every deadline: remaining legal execution slots (including the current GW) minus unused chips.
12. Apply Cheat Code #4: lower TC/BB activation hurdles as Chip Slack contracts; never force WC/FH merely because they expire.
13. Captaincy defaults to MAX-EV for the OR1 objective; ownership describes volatility, not expected points.
14. The manager confirms and executes; the assistant never claims an account action it did not perform.
15. After each Gameweek, update the master tracker and archive any completed/frozen audit.

There is intentionally no repository `state.json` containing a supposedly current squad or Gameweek. The active machine must not inherit stale player, transfer, captain or rank placeholders from an old week.

Permanent doctrine:

> **Don't target differentials. Target mispricing.**
>
> **Find market mispricing before consensus.**
>
> **Be early versus consensus, late versus uncertainty, and never let useful optionality die unused.**

Mandatory weekly question:

> **Which player is the market most likely to call template in 1–3 Gameweeks, and do we already have enough evidence to move first?**

## Transfer protocol

1. Verify availability and expected minutes.
2. Verify a repeatable points engine.
3. Evaluate both 3GW and 5GW horizons; a single next fixture cannot decide an ordinary transfer.
4. Compare incremental EV with the current player and other realistic candidates.
5. Check affordability and whole-squad opportunity cost.
6. Evaluate market mispricing / consensus lag without allowing ownership or price movement to manufacture EV.
7. Write a falsifier before buying.
8. Apply the OR1 opportunity test.
9. Rank all passing candidates before execution.
10. Apply Cheat Code #3 after ranking: preserve optionality by default; normally commit inside the final ~24h. Before any execution path is approved, use the timestamped freshness ledger: require at least one credible source updated within 24h; exclude stale sources from current disagreement; if current credible start probabilities span >20pp, flag HIGH MODEL DISAGREEMENT and require manual review. Execute earlier only if a qualified move faces material price/structure damage, no major information event is pending, and the same freshness gate passes.
11. Apply Cheat Code #4 separately to chips: calculate Chip Slack, sequence remaining chip windows, lower additive-chip hurdles as slack contracts, and never let expiry manufacture a structural WC/FH edge.

## Captaincy protocol

Captaincy is a separate edge decision from transfers.

After the XI is selected:
1. Load every credible captain candidate from the owned starting XI.
2. Verify availability and role integrity.
3. Record multiple current xPts models where available.
4. Let consensus xPts dominate the ranking.
5. Apply only small adjustments for ceiling, multiple scoring routes, fixture and model robustness.
6. Treat ownership/EO as rank leverage only; it must never manufacture expected value.
7. Captain the top MAX-EV score.
8. Vice-captain the next robust option, preferring independent availability risk when scores are close.
9. Freeze the ranking before deadline and audit it after the Gameweek.

Never assume the newest transfer should be captain. Never default to a highly owned player for protection when another owned player has the stronger MAX-EV case.


## v4.5 RC1 protocol — mandatory

### Season Regime
- Do not classify structural regime before **GW8**; output SAMPLE IMMATURE / UNRESOLVED.
- Regime is strategic context only. It cannot rescue a failed transfer gate, justify a hit, create captain EV or turn ownership into points.

### Transfer transaction state
- **BUY ≠ HOLD ≠ SELL.**
- HOLDABLE current player: >=70% start and >=55 expected minutes with repeatability/structure intact; replacement hurdle +3 next-five xPts.
- FRAGILE HOLD: hurdle +2.
- BROKEN / SELL candidate: <60% start, <45 expected minutes, broken repeatability or structural failure; hurdle 0, but incoming still must pass acquisition gates.
- A football-valid target with no feasible route is **FOOTBALL QUALIFIED · ROUTE REQUIRED**, not automatically REJECT BUY.

### Route search / hits
- Search direct 1FT, funded 2FT and bank-and-build routes.
- Stress-test the extra-FT flexibility cost over 0.25 / 0.75 / 1.25 next-five xPts.
- Auto-execute a funded route only if it survives the worst-case 1.25 assumption; central-only pass = ROUTE SENSITIVE / MANUAL REVIEW.
- **NO UPSIDE HITS.** A -4 may enter only for emergency squad rescue: fewer than 11 expected starters/no legal XI, route restores XI, every incoming passes, at most one hit, explicit immediate EV after -4 non-negative, and medium-term route hurdle cleared.

### CC #3 freshness hardening
- Final execution needs current timestamped evidence for **candidate AND outgoing player**.
- >20pp current credible start-probability spread on either side blocks for manual review.
- If the Transfer Gate start-probability input differs by >20pp from the current ledger mean, output **RERUN GATE**. Fresh data must actually feed the transaction state.

### Captaincy / Tail Upside
- Run the XI engine first.
- Load captain evidence for **every selected starter**; missing one starter = CAPTAIN POOL INCOMPLETE / no final armband.
- Existing MAX-EV captain formula remains primary and rank leverage remains tiny.
- Tail P(10+)/P(15+)/P(20+) is explicit evidence only; never derive it from mean xPts.
- Tail activates only within **0.20** of the leader and is capped at **±0.10**. Missing tail evidence = Tail OFF.

### Historical calibration warning
- GW13–GW15 did not preserve tail distributions, so Tail Upside safety is regression-tested but its alpha is **not proven**.
- Do not claim Jackson's later haul proves the tail layer would have selected/captained him.

## Confirmed Cheat Codes

### #1 — Market mispricing before consensus
Use evidence-market gaps to find candidates before mass consensus. Low ownership alone is not an edge.

### #2 — The market has a timing problem
Track elite-vs-global consensus lag, transfer acceleration and chase risk. Do not pay a transfer for points that already happened.

### #3 — Information optionality
**Research early. Commit late.** Keep the decision reversible while valuable information is still arriving. The default execution window is approximately the final 24 hours, not a rigid law. Early execution requires a move that already passes the gates, a material structural price risk, and no major intervening information event.

### #4 — Expiry congestion
**Optionality has a deadline.** Track Chip Slack = remaining legal execution slots in the half (including the current GW) minus unused chips. Keep normal hurdles when slack is comfortable; lower TC/BB activation hurdles as slack contracts. Free Hit requires a real positive one-week edge and Wildcard must never be forced by expiry alone.

Combined doctrine: **Be early versus consensus, late versus uncertainty, and never let useful optionality die unused.**

## Chip expiry protocol

1. Identify the current half-end (GW19 or GW38) and every unused chip in that half.
2. Calculate remaining legal execution slots including the current GW and subtract unused chips to get **Chip Slack**.
3. Slack >=3: normal thresholds; preserve optionality.
4. Slack 2: pre-plan sequencing and likely chip windows.
5. Slack 1: waiting value is decaying; TC/BB may use the validated relaxed hurdles (TC captain xPts ~6.5; BB bench xPts ~7) instead of the normal ~8/~10 bars.
6. Slack 0: every remaining Gameweek is an execution slot; skipping one guarantees at least one unused chip will expire.
7. TC/BB are additive: if the final legal slot arrives, use an available chip rather than accept zero expiry value.
8. FH/WC are structural: expiry triggers review, not automatic approval. WC still requires a genuine rebuild advantage (baseline honest gain ~6 over 3–5GW and roughly 4+ real swaps); FH still requires a positive one-week rebuild case.



## Controlled post-GW13 build state

The upgrade is intentionally split into checkpoints. Current roadmap: `docs/current/OR1_UPGRADE_ROADMAP_2026-12-04.md`.

**Stage 1 COMPLETE:** formal specifications exist for:
- `data/lineup.json` — Starting XI + Bench Engine.
- `data/goalkeeper.json` — Goalkeeper Engine.

**Stage 2 COMPLETE:** both engines are integrated into the web app.
- Current 15-man squad is entered manually; nothing is pre-seeded.
- Every legal FPL formation is enumerated.
- Consensus xPts selects the XI.
- Bench order respects viability before near-tie xPts ordering.
- Goalkeeper selection reports xPts edge and LOW/MEDIUM/HIGH confidence.
- Starter-versus-bench legal replacement margins are displayed.
- GW13 regression checks passed: Van Hecke remains ahead of De Cuyper on the frozen xPts evidence, while Kinsky over Verbruggen is explicitly LOW confidence at a +0.3 xPts edge.

Locked design rule: consensus xPts chooses the lineup; confidence communicates closeness. Do not alter selection logic merely because a benched player outscored a starter in one realised Gameweek.

**Stage 3 COMPLETE:** Cheat Code #3 now has a live Final-Window Freshness / model-disagreement gate.
- Every execution evidence item is tied to candidate + source + source-update timestamp.
- Sources older than 24h are STALE for execution and cannot satisfy the current-evidence requirement.
- Current credible start-probability range >20pp triggers **HIGH MODEL DISAGREEMENT** and blocks automatic execution pending review.
- Direct current ruled-out/playable conflict also blocks.
- Expected-minutes spread is shown but is not yet a standalone blocker.
- Early execution for genuinely plan-breaking price/structure risk remains valid only after the football gates pass, no major information event is pending, and current evidence passes this gate.
- The 92% vs 18% GW13 stress test correctly blocks with a 74pp disagreement.

**Stage 4 COMPLETE:** full-system regression validation passed and the machine is promoted to **v4.4**.
- Transfer, Captaincy, Chip Slack, XI/Bench, Goalkeeper and CC #3 freshness regression tests passed.
- GW13 targeted replay passed every check supported by preserved historical inputs.
- The immutable GW13 frozen audit SHA remains unchanged.
- A stale-browser-state bug was found and fixed: weekly candidate/captain/freshness workspaces are now session-scoped; the owned squad alone remains persistent.
- Runtime contains no hard-coded GW13 player state and no live `state.json`.
- `README.md` and the Master Log reflect the final architecture.

**HISTORICAL v4.4 NOTE:** at that stage the next live task was GW14. This line is retained only as development history; the current build status is the v4.5 RC1 statement at the top of this handoff.

## GW13 live-test calibration

GW13 is the first completed live test of the four-code machine.

- Core transfer result: Calafiori→Hill = **+8 immediate realised points**, no hit.
- Captaincy: process retained; Haaland was the higher pre-deadline xPts choice even though Wirtz scored 2 more.
- Goalkeeper and bench outcomes were poor in hindsight, but the pre-deadline xPts edges supported the selected starters. Add confidence and projection-overlap reporting instead of changing weights from one result.
- **CC #3 calibration implemented:** the live app now timestamps execution evidence, rejects stale-only execution evidence and blocks >20pp current start-probability disagreement for manual review.
- Formal Starting XI + Bench and Goalkeeper engines are now integrated and tested; keep calibrating confidence over future Gameweeks without hindsight fitting.
- Track each module separately across future Gameweeks using the mandatory scorecard: transfer, captaincy, goalkeeper, XI/bench, chips, CC #1/#2, CC #3, CC #4, and calibration diagnosis.
- Keep Hill's transfer thesis open through the original 3GW and 5GW checkpoints; do not close a multi-GW decision after one good result.


## Cheat Code #5 research status — 4 Dec 2026

**CC #5 remains EMPTY.**

Rejected candidate: **Rank-State Leverage**.

Evidence:
- captain-consensus agreement showed a repeatable interaction with checkpoint score;
- however, the direct top-1k target test contradicted the broad “deviate more when chasing” rule;
- general lower XI ownership also failed holdout;
- the precise near-EV counterfactual is not cleanly testable from the current archive.

Permanent surviving rule:
> **MAX-EV dominates; EO/rank leverage is only a tiny tie-breaker when choices are genuinely close.**

Do not promote rank leverage to a fifth Cheat Code or increase the existing captaincy rank-leverage weight without a new pre-deadline EV+EO counterfactual dataset.

Research file: `docs/research/FPL_Cheat_Code_5_Rank_State_Leverage_Test_2026-12-04.md`.


## Permanent discovery guardrails

> **Careful. Chasing rank is not permission to make worse decisions.**

> **Never manufacture leverage. Earn the right to use leverage by first having near-equal EV.**


## Post-GW14 engineering requirement — 8 Dec 2026

- **Captaincy candidate coverage must auto-include every eligible owned starter.** The live GW14 pool was manually curated and omitted some starters such as Gabriel. This is an engineering coverage fix, not a scoring-weight change.
- Keep transfer auditing at both levels: incoming-vs-outgoing pair and whole-team marginal vs the best no-transfer XI.
- GW14 result: 55 vs 48 average; OR 768,403; Verbruggen selection +6 vs Kinsky; Muharemović 4 vs Van Hecke 2; entering GW15 Chip Slack +3 COMFORTABLE.


## v5 research branch only — 26 Dec 2026
The operational v4.5 system described above is unchanged. The six-stage v5 initial research implementation is integrated separately at `fpl/v5/index.html`. **Do not use v5 as an operational decision authority.** Start with `fpl/docs/current/OR1_V5_TASK6_CHECKPOINT_2026-12-26.md` (paths relative to repository root), then Task5 prospective holdout and existing actual-account handoff. Run local static server from repository root and open `/fpl/v5/`. Full archived integration, static MILP and catalog-enriched tests passed; browser E2E, direct live transport, model calibration, availability/transfer gate and competitive release criteria remain open. No deployment or production promotion. Strict zero subscription/freemium dependencies. Do not alter the frozen GW17 research holdout or canonical v4.5 branch.
