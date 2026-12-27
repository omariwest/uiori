# OR1 v5 research — corrected free-only roadmap / Task 1 + Task 2 checkpoint
26 Dec 2026 Manila. User explicitly rejects freemium even when an endpoint is free. No subscription, API-key paid tier, or commercial free-tier prediction dependency. Use official publicly available data subject to terms, genuinely free published forecasts and locally runnable open-source models. No paid upgrades or account actions authorized. Canonical v4.5 RC1 and frozen audits remain unchanged.

## Roadmap
1. Full-market data foundation: revised implementation committed, actual FPL Forecast CSV+manifest decoded successfully, 686 unique players x five GWs. Official live join pending; synthetic join verified. No FPL Cat dependency.
2. Prediction intelligence: paired prospective benchmark and walk-forward weight evaluation implemented, synthetic tests passed. Real common-cohort validation and second independently runnable model inference outstanding; NO weights promoted.
3. Full-market search: legal incoming/outgoing candidates, 0/1/2+ FT paths, optimized XI marginal EV and opportunity costs, compare small pools against brute force.
4. Multi-period strategy: full roll/FT/FH/WC/TC/BB sequences, exact sale prices, club limits, formations, chips, FT counts and conditional plans. Keep no-upside-hit rule until tested.
5. Competitive validation: fixed prior-season elite cohort, top 100k/10k benchmarks, same starting squad/chips/data vs legacy and independent solver; ablate CC1–4 and thresholds. Test out of sample.
6. Shadow integration and release: UI, real data, browser/regression and live shadow run; only promote after evidence. No CC5 until core edge demonstrated.

## Task 1 corrected source policy
- Official FPL bootstrap-static and fixtures endpoints are identity, buy-price, status, ownership, fixture and deadline sources; official ep_next baseline only. Owned sale prices must be verified separately. Public availability does not override provider terms.
- FPL Forecast https://github.com/zaki2993/fpl-forecast (MIT code/docs), published outputs docs/predictions.csv and docs/team.json. No subscription or signup. Use published outputs with attribution for personal FPL research; upstream data rights remain reserved. Full training pipeline not independently reproducible from repository alone (private historical odds/cup files and FotMob restrictions); do not scrape restricted sources. Not a guaranteed permanent feed.
- Real GitHub CSV blob 20d4c9380940d7e1cca628478740056891569b65, manifest 87d0d097ddf7799716ce5553a413f677e09ae002; run aab6567cb14e, model next_v4, season 2026-27, GW17–21, snapshot 2026-12-25T12:05:23Z, published updated 12:17:38Z, deadline 2026-12-26T11:00:00Z. 686 unique valid player rows, 3430 xP cells. Manifest reports zero of ten fixtures with odds. Start_0 is percent; no expected minutes or appearance probability supplied; leave null.
- FPL Cat, FPL Review Free and all freemium services are excluded as dependencies. FPL Bench is only a reference, not a runtime or required paid/free-tier source. Do not use paid datasets.
- Dastan code + weights MIT: https://github.com/qazybekb/smartplayfpl-dastan ; research independent local model, no SmartPlay hosted service. OpenFPL MIT https://github.com/daniegr/OpenFPL ; Pitchside MIT https://github.com/bjarkiSigur7/fpl-ai-assistant (optional paid-tier odds and Gemini integrations must remain disabled); fpl_mcp MIT https://github.com/GilbertKamau/fpl_mcp (local model candidate only; no hosted database requirement accepted). Verify terms, data availability and exact feature builds before runtime approval.
- PL Catalogue free noncommercial compilation but private build and custom data offering; not adopted. No need to depend on it.

## Task 1 revised runtime
fpl/v5/market.mjs and pull-market.mjs replace earlier FPL Cat implementation. Explicit season/GW, exact official deadline, run ID and per-GW horizon consistency; official element + stable code + team + position + price/status + fixtures checked, missing/unknown rows retained or blocked, stale source >24h blocks. No made-up minutes. 100% official coverage is deliberately conservative; if feeds disagree, diagnose rather than drop rows. No account action, decisionAuthorized=false, no live state in Git.
15 tests executed against exact code in JS: 9 source/CSV and timestamp/coverage tests (actual feed included), 6 synthetic join/coverage/fixture/staleness tests. Live official merge remains unverified due to network constraint; no claim of full official market coverage.
Run from repository root (Node 20+):
```
node fpl/v5/pull-market.mjs 2026 17 /tmp/or1-private-market
```
Example only, current deadline must be open. Snapshots retained outside Git, with hashes and retrieval times. No paid services.

## Task 2 evidence and implementation
FPL Forecast author reports GW1–14 retrospective replay 947 vs official replay 734, but benchmark methods differ, odds/kickoff timing caveats and private pipeline; not a direct proof of alpha. Actual prospective published track.json (blob 89cf77f1be0f2af77ac6bfa04a4480a5d34076cd): GW15 forecast 60.65 / actual 50; GW16 forecast 62.26 / actual 83. Only two live squad outcomes, not player-level head-to-head.
Dastan v1.3.0: author-reported controlled 2025/26 GW1–24 comparison on 18,173 player-GWs: all-player RMSE Dastan 1.921 vs OpenFPL 2.017; MAE .929 vs 1.167. Among actual 60+ minute players MAE Dastan 2.332 vs OpenFPL 2.319; ranking advantage CI crosses zero. Sources upstream README and release methodology. Not our independently reproduced result. Dastan/OpenFPL share feature engineering, so do not count them as independent confirmations. Latest Dastan release training includes 2026/27 GW1–11, sealed prospective test starts GW13 per author; don't use release weights to simulate earlier periods as independent evidence.
Preferred next local candidate Dastan (pretrained weights, expected minutes, p60, p_any, xP) subject to a fresh feature pipeline and verified data rights. P60 is NOT start probability. OpenFPL and Pitchside are alternative codebases; no need to run all. No paid optional integrations. Forecasts remain unvalidated single-source until actual paired evidence exists.

benchmark.mjs + run-benchmark.mjs: compare two approved models on identical player/GW/horizon records, reject retrospective/missing provenance or post-deadline snapshots; use only settled prior outcomes in walk-forward fit; report RMSE/MAE/bias, position errors, actual 60+ subset, predicted top20 realized score and unrestricted captain regret (diagnostic only, NOT legal squad optimizer). Compare both single models, equal mix and grid weights 0/.25/.5/.75/1 selected by prior RMSE. Default minimum 95% matched coverage, 100 players, 8 prior weeks and 8 evaluation weeks; these are conservative research design choices, not validated alpha. No automatic promotion. Evidence fields must be backed by immutable source artifacts; the benchmark checks declared timestamps but cannot independently authenticate them, and the supplied outcome universe must be verified against an official frozen roster. Weight selection is RMSE only for this first experiment; selection metrics, position/horizon calibration, prospective validation, bootstrap uncertainty and legal-squad benchmark required before promotion. 9/9 synthetic tests passed after replacing unsupported structuredClone in the tool runtime. No real player-level benchmark or ensemble weights yet.
```
node fpl/v5/run-benchmark.mjs --self-test
node fpl/v5/run-benchmark.mjs /path/to/private-records.json fpl-forecast official 1
```
Next: close official feed reconciliation, obtain immutable historical/prospective matched data and run Dastan local inference with free lawful sources; complete Task 2 before calling it validated. Do not use future-reconstructed predictions as prospective. Keep GW17 deadline operation separate from v5 development; no new deployment or authorization.


## Latest checkpoint — supersedes pending status above
Read `OR1_V5_TASK3_CHECKPOINT_2026-12-26.md` first. Actual archived GW17 join 686/686 PASS; direct network unresolved. Task2 real prospective GW15–16 paired benchmark 1,362 rows, model promotion/second local model OPEN. Task3 0/1/2 FT exhaustive research engine and independent brute check passed, full market 2,399,111 nodes, performance limitation. Task4 next, preserve all open limitations. No production release.


## Latest checkpoint — Task 4
Read `OR1_V5_TASK4_CHECKPOINT_2026-12-26.md` before continuing. Task4 catalog-limited strategy engine validated 17/17 plus independent exhaustive DFS; nine actual archived-example scenarios completed. Separate free SciPy/HiGHS static squad MILP passed independent small-market brute-force test, but full-market MILP integration and global strategy search remain OPEN. Task5 competitive validation next; preserve all outstanding data/model/gate/live limitations. No production release.


## Latest checkpoint — Task 5
Read `OR1_V5_TASK5_CHECKPOINT_2026-12-26.md` first. Actual two-GW competitive replay scored five policies on two common artificial squads; strategy mean 151 vs five-GW 147.5 and roll 131.5, with higher FT use. Seven evaluator tests passed; not season alpha or full legacy/CC ablation. GW17 prospective research policy decisions frozen before deadline. Task6 research UI/shadow integration only; no production promotion until outstanding evidence and live gate/solver/transport issues addressed. No freemium, no account writes.


## Latest checkpoint — Task 6
Read `OR1_V5_TASK6_CHECKPOINT_2026-12-26.md` first. Research dashboard integrated at fpl/v5/index.html; real archived engine and full-market static MILP validated, solver-enriched catalog replay passed. Browser E2E/current transport and predictive/gate/competitive validation remain OPEN; no deployment or promotion. Initial six-stage research build complete, production release blocked. Continue with release blockers, not new CCs. Preserve prospective holdout and canonical v4.5.


## Latest checkpoint — release validation A–C
Read `OR1_V5_RELEASE_VALIDATION_ABC_2026-12-26.md` first. Local same-origin bridge implemented, live/browser still unverified (CI failed before job creation). Independent History6 tested on 1,362 retrospective observations and GW17 prospective prediction freeze committed. Route gate audit integrated, all missing-evidence routes blocked. Latest current-day archive 681/686 due five conflicts, strict gate blocks. No production release, no model promotion. Keep existing v4.5 operational and actual-account decisions separate.


## Latest checkpoint — scoped market and availability lineup
Read `OR1_V5_SCOPED_MARKET_LINEUP_2026-12-26.md` first. Explicit quarantine permits research on 681 verified rows without weakening original strict market. Seven scope and nine lineup tests passed; independent expected-score outcome checks passed for NONE/TC/BB. Real archived example and integrated shadow tested. Probability sensitivity is not calibrated, no execution authority; browser/live network and remaining gate/strategy/competitive work open. No production promotion.


## Latest checkpoint — decision safeguards and football process
Read `OR1_V5_SAFEGUARDS_TEAM_PROCESS_2026-12-26.md` first. CC3 timing and CC4 first-action review integrated, 18/18 tests; 160/160 official settled fixture match for new free attacking-process diagnostic, 7/7 assertions. No xG imputation or forecast bonus; sparse xG coverage. Current research projection still FPL Forecast, independent History6 and official baseline comparisons only. Remaining model/gate/solver/browser/competitive blockers preserved. No production release.


## Latest checkpoint — Process6 and PlayerProcess6
Read `OR1_V5_PLAYER_PROCESS6_2026-12-26.md` first. Independent team/process model slightly worse RMSE than History6, better top20 descriptive performance; no promotion. Player-level shot model verified 132 identities, only 62 eligible, 624 fallback, 9/9 tests, prospective GW17 freeze verified before deadline. All 209 identity conflicts minutes-only, further reconciliation needed. No historical player-file availability at GW15/16, no fabricated validation. No model weights changed, canonical untouched. Continue release blockers and prospective evaluation.


## Latest checkpoint — player reconciliation and chance quality
Read `OR1_V5_PLAYER_RECONCILIATION_CHANCE_QUALITY_2026-12-26.md` first. Separate V2 minute sensitivity 122 eligible vs62, eight tests, prospective GW17 frozen. Free noncommercial catalogue chance fields 4074/4074 six-week official context match, 1852/1852 played, eight tests. Underlying xG/xA quality/rights unverified, no model adoption. Next independent chance-quality candidate. Existing release blockers remain. Canonical unchanged.


## Latest checkpoint — Chance6
Read `OR1_V5_CHANCE6_2026-12-26.md` first. Two fixed xG/xA attacking variants built and scored on real pinned predeadline GW15–16 inputs. Full variant slightly improves Process6 overall and top20, external still best overall. GW17 253 adjusted/433 fallback, nine tests, prospective freeze verified 17:44 Manila. No promotion. Next model calibration/ensemble framework; prior release blockers remain.


## Latest checkpoint — ensemble calibration
Read `OR1_V5_ENSEMBLE_CALIBRATION_2026-12-26.md` first. Family-aware temporal ensemble and pStart diagnostics implemented; 16/16 synthetic tests and actual GW15/16 retrospective diagnostics. No prospective fit or promotion, active external model unchanged. Next availability-aware transfer/strategy scoring; retain prior release blockers. GW17 underway, all freezes untouched.


## Latest checkpoint — availability-aware strategy
Read `OR1_V5_AVAILABILITY_STRATEGY_2026-12-26.md` first. Candidate reranking and strategy DP now support independent-appearance EV, first-week sensitivity and explicit event probabilities; future raw without inputs. 11 integration +17 prior strategy +9 lineup tests, actual 686-player archived comparison, 35 squads/9 schedules; exact cache regression, opt-in dashboard. No calibration or gate approval. Next evidence-qualified route search and general solver integration. Browser/live and production release still blocked. All previous freezes intact.


## Latest checkpoint — evidence-first gates and general solver (27 Dec)
Read `OR1_V5_QUALIFIED_SOLVER_2026-12-27.md` first. Evidence-qualified 0–2 FT routes now enumerated before ranking, general verified solver bundles and local SciPy/HiGHS runner implemented, same-objective chip review integrated. 20 synthetic integration +37 regressions +12 archive checks passed; five prior actual static solver results reproduced, no real ledger supplied. Actual Node/Python orchestration and browser/live E2E untested; evidence and calibrated availability unresolved. Next local/live/browser validation, then final integration/release qualification. No production promotion, canonical/holdouts unchanged.


## Latest checkpoint — local runtime and connectivity (27 Dec)
Read `OR1_V5_RUNTIME_CONNECTIVITY_2026-12-27.md` first. Actual Node/Python solver CLI 7/7 and actual local HTTP/ingestion 18/18 checks passed on synthetic inputs; known brute-force optimum154 reproduced. Full-market CLI not newly rerun. Direct live DNS blocked, actual bridge HTTP502 no fallback, Chromium localhost navigation blocked by administrator before page load. Full browser harness authored but not run. Move to final integration/qualification with genuine open release gates; canonical and holds unchanged.


## Latest checkpoint — RC1 final integration (27 Dec)
Read `OR1_V5_RC1_FINAL_INTEGRATION_2026-12-27.md` first. Unified four-stage report, generalized GW17–19 expiry scenarios, 17/17 integrated regression checks and real 686-player archive/35-squad/9-scenario run. 66-file lock verified against Git tree, 9 canonical runtime/config files unchanged, 6 GW17 holds locked. Research development milestone complete; production qualification not passed. Next operational live/browser acceptance and current evidence, with longer calibration/competitive qualification separately. v4.5 remains operational. No account action, cost or deployment.


## Latest checkpoint — operational evidence queue (28 Dec)
Read `OR1_V5_OPERATIONAL_EVIDENCE_QUEUE_2026-12-28.md` first. Source metadata GW18 next but stale GW17 forecast, prior GW unsettled in newest retrieved archive; direct DNS still blocked. New separate evidence queue reduces 2518 possible pairs to65 under existing numerical research Gate rules, 16 synthetic checks passed, no fabricated ledger or actual action. All 66 RC1 locked files unchanged. Next real current availability evidence, canonical gate parity, live/browser acceptance and production qualification. No new forecast promotion.

## 28 Dec 2026 — latest strategic and engineering handoff (supersedes earlier current-status statements)
2026/27 primary target **top 100,000**, stretch top 10,000, exceptional top 1,000. OR1 remains long-term ambition and Machine name, not the current-season target. Benchmark strong fixed cohorts and independent solver, not primarily global average. Preserve all existing locked rules until evidence justifies recalibration. No CC5 pursuit until CC1–4 incremental value is evaluated. Strictly free/open-source, no freemium dependencies.
Read `docs/current/OR1_V5_CURRENT_AVAILABILITY_2026-12-28.md` relative to fpl/ (or sibling file if already in docs/current). Post-RC1 availability adapter and 360-case restricted numerical parity audit completed; actual independent current expected-minutes evidence remains unavailable; source archives unchanged and GW18 forecast not verified. Do not infer current account state from GW17 draft. V4.5 remains operational, V5 RC1 research only. Next: complete acquisition evidence and route parity/safeguards, live/browser acceptance, production qualification. No account action, no deployment, no cost.
