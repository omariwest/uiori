# OR1 v5 — Task 5 competitive validation checkpoint
26 Dec 2026 Manila. Research only. Canonical v4.5 and actual account unchanged. No paid/freemium dependencies, no deployment. Task5 is an initial competitive smoke-test and prospective test launch, NOT proof of superiority or a completed seasonal validation.

## Protocol and implementation
Protocol committed before policy scoring: fpl/docs/research/V5_TASK5_PROTOCOL_2026-12-26.md, commit 23bae4dd0328c2b8a1d1ec0e8363e06442129784. Two artificial £100m starts per policy, 2 FTs, no chips available. A: public forecast GW15 squad repriced to official snapshot (£99.5m, £0.5m bank); B: deterministic official-ep_next greedy seed (£82.5m, £17.5m bank, 15 upgrades); not neutral samples of typical managers. Both starts shared by all five policies. B uses the common eligible acquisition pool, which excludes forecast/official price-status mismatches. No user account state used.
- ROLL: no transfers.
- ONE_GW: exact 0/1 transfer maximum next-GW XI+captain xP; any positive gain.
- FIVE_GW: exact 0/1 transfer maximum 5GW XI+captain xP; any positive gain.
- FIVE_GW_HURDLE3: same but >=3 projected points. Sensitivity proxy, NOT the legacy eight gates.
- STRATEGY: Task4 depth3 catalog, terminal FT credit=1, no chips, 0–5 FT subject to inventory; commit first action, replan next deadline. Catalog-limited and more transfer capacity than 0/1 policies; not a single-factor causal test. All policies use same forecast and XI rules, no hits. Exact buy basis carried across price changes; sale value rounded-down half profit or full loss per official rules. Actual scorer uses keeper and legal outfield autosubs (bench priority), captain fallback. All decisions research-only, no action authorization.
- competitive-replay.mjs blob 16946a72951ed4b946308e9d958be19f2fc70178, 7/7 tests passed on exact committed code (after correcting test expectation when both captain and vice absent). Node ESM runner run-competitive.mjs added, commit d821943e464f887602e782a2ee5482ba6b631b96. It verifies local source Git blob hashes, separates decide/score inputs, and writes no-overwrite output. CLI itself not executed in a local Node runtime in this turn; functions exercised via JS tool. No direct live transport.
- Archive rule: official current-at-capture price/status authoritative for research; 17 conflicts GW15 and 27 GW16 excluded from acquisitions but their original forecasts retained for held players. All other identity/fixture/coverage checks pass. No weakening of live readiness gate. Archive captures precede deadlines, not necessarily last-minute team news. Exact source commits/blob hashes embedded in decisions and outcomes.

## Actual settled results
Decision freezes made in this turn before scoring, but GW15/16 are RETROSPECTIVE and some results already known from prior research. Not a sealed prospective holdout.
| Policy | A GW15 | A GW16 | A total | A FT end | B GW15 | B GW16 | B total | B FT end | Mean total |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ROLL |50|94|144|4|39|80|119|4|131.5|
| ONE_GW |50|97|147|3|45|96|141|2|144|
| FIVE_GW |50|105|155|2|45|95|140|2|147.5|
| FIVE_GW_HURDLE3 |50|102|152|3|45|95|140|2|146|
| STRATEGY |50|111|161|1|46|95|141|1|151|
Actual points after substitutions and captaincy, no hits, no terminal FT credit included. STRATEGY made three transfers in each start; FIVE_GW made two in each; ROLL none. STRATEGY vs ROLL +17/+22, mean +19.5; vs FIVE_GW +6/+1, mean +3.5; vs ONE_GW +14/0, mean +7. Hurdle3 vs FIVE_GW -3/0, preserved one extra FT on A. This does not establish a best hurdle or long-horizon policy. Starting states and player outcomes correlated; two GW observations, not four independent weeks, no inference of season alpha or rank. No claim that all extra points are free. End of GW16 FT inventories are for next deadline.
- GW15 decision commit 5b9062b003a14ab180d9299d854c9ccc76ce3525; results 2af905be39e188c8c9342437e76d5b554abeaf57.
- GW16 decision commit 2d1c39fb1caea1c7b0edce93665b923b1debc6b5; results 6d09311c047332e58f5531a563f9c6343be2687b.
- JSONs under fpl/docs/research/v5-task5-gw{15,16}-{decisions,results}.json. Decision records contain team sheets, transfer moves, state, diagnostics, source blobs. Outcome records contain actual points, subs, C, FT and bank. Full 679/683 player markets. Data source is pinned free TopMarx official archives and FPL Forecast. Exact archive sources see Task3 checkpoint.

## Prospective evaluation — started now
GW17 research holdout frozen at verified local clock 26 Dec 04:42:15 Manila (25 Dec 20:42:15Z), before official 26 Dec 11:00Z deadline. 686/686 market rows, zero conflicts. Same ten artificial policy accounts carried from GW16, no chips, no retuning. File fpl/docs/research/v5-task5-gw17-holdout-decisions.json commit 144771b93c881fef2d464d1ebff81149db63d9fb. Input snapshot archive and forecast are pinned, not real-time source calls. No actual GW17 scores used; settle only after official finished/data_checked. Treat commit as frozen, no rewriting. This is not the user's GW17 decision. Continue the five frozen policies on these starts, separately from any upgraded model; commit weekly decisions before deadline then score later. If data fails or no timely freeze, label missing, not reconstructed prospective evidence. Assess at >=8 settled prospective weeks as preliminary only, and continue through GW38 if practical; report paired weekly deltas and uncertainty (block by GW, not player or squad). Keep terminal FT stock/cash and chip inventory separate from actual points; no posthoc tuning or winner selection. A second new independent holdout required if policy changes.

## Four CCs — authority and evidence status (v5 research)
No CC5. Do not discard guardrails just because alpha is unproven, and do not claim validated seasonal advantage.
| CC | Evidence status | Required controlled comparison |
|---|---|---|
|1 Mispricing before consensus|Hypothesis/research signal; no direct v5 alpha test|Freeze an elite cohort selected from prior seasons with verified entry identity across seasons. Timestamp elite-global ownership and acceleration before deadlines. Compare EV-only vs same candidate set and policy plus CC1 signal, controlling for price, role, minutes and xP; assess actual net returns.|
|2 Market timing/chase risk|Prior descriptive regression evidence; no incremental v5 policy proof|Same forecast and candidate set; predeclared surge flag vs no flag, matched on role/minutes/xP, compare 1/3/5GW points and FT costs; don't count CC1 and CC2 twice.|
|3 Information optionality|Freshness and provenance engineering guardrail; net timing gain not established here|Archive genuinely early and late snapshots, compare commit-early vs wait with price/affordability/injury outcomes and realistic execution constraints. Preserve hard availability/provenance checks.|
|4 Expiry congestion|Legal expiry/FT state transitions validated in Task4; chip alpha not demonstrated|Compare isolated threshold policy, fixed calendar and sequence optimization over complete chip windows on identical squads/forecast and actual points; equal inventory and terminal state reporting.|
Full legacy replay impossible with currently available frozen evidence (role, repeatability, falsifier, exact minutes, source timestamps and all candidate inputs). +3 hurdle proxy is not v4.5. Fixed successful-manager cohort and top100k/10k benchmarking remain pending; do not compare artificial two-week points to real manager season rank. No production config changes. No arbitrary reclassification of active cheatcodes.json.

## Next steps
Task6 research UI/shadow integration only. Still OPEN: live API transport, model calibration/independent second forecast, current availability gates and no direct expected-minutes source, full-market HiGHS chip-squad test and integration, global strategy optimality, complete legacy and CC ablations, prospective season performance. Preserve canonical Machine and frozen outputs. Do not promote v5 on two weeks of points. Use the new holdout to track real evidence; prioritize actual GW17 decision separately (deadline today). Total expenditure ₱0.
