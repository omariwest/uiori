# OR1 v5 Task 6 — integrated research dashboard and release gate
26 Dec 2026 Manila. This completes the initial v5 research implementation stage, NOT production promotion. Strict free-only policy, no freemium dependencies or paid API keys; no account action, no deployment, no canonical changes. Read Task5 checkpoint and earlier checkpoints for prior evidence and unresolved work.

## Integrated dashboard
Separate static page fpl/v5/index.html, shadow.css, dashboard.mjs, shadow-worker.mjs, shadow.mjs. Run from repository root with `python -m http.server 8000 --bind 127.0.0.1`, open http://127.0.0.1:8000/fpl/v5/ (localhost needed for browser Web Crypto). No build, framework, subscription or paid service. Do not open file://. No browser persistence, credentials or authenticated FPL access. The actual operational fpl/index.html and app.js remain separate.
- Explicit archived example: five raw GitHub sources pinned to commits and checked against exact Git blob SHA1 before ingestion. Fixed archived as-of 2026-12-25T20:00:00Z, no claim of current data. Example is public £100m forecast squad, hypothetical sale basis, two FT, FH/WC; never the user's account. Current mode uses direct public official FPL and raw FPL Forecast, no credentials, no proxy, network timeout; failed request clears market and does NOT substitute archive. Live actual source transport remains unverified due DNS in local runtime and browser cross-origin may fail. Official current timestamp is retrieval, not provider generation. 
- Import raw JSON mode ARCHIVE only (user-declared source timestamps, not independently authenticated): {mode:"ARCHIVE",asOf,officialCapturedAt,bootstrap,fixtures,csv,meta}. Do not mistake imported or archived input for execution evidence. All inputs strict identity/price/status/fixture/coverage and 24h timing checks; CURRENT rechecked before and after computation. No stale fallback. 
- Searchable complete market incl non-buyable/blocked rows, exact 15 player IDs/sale prices/FT/bank/chips, no transfers already made, full transfer route tables (0–2) with XI/C/VC, scenario comparison with modeled points and terminal credit separate. Isolated module worker; cancelling or editing account terminates work, clears prior result; no localStorage/sessionStorage. Export local research JSON only, explicitly unauthorized; includes private account inputs if entered; do not commit or share it. 
- Optional archive MILP candidates checkbox only for unchanged original verified example, revalidate five source hashes, account sale basis and budget, legal squad, all static objective scores and bank against JS. Extra candidates enrich catalog, do not imply globally optimal chip sequencing. Generic current-account MILP still offline CLI, not browser-automated. 
- Evidence summary computed from existing frozen Task5 JSONs: 151 vs 147.5 five-GW vs 131.5 roll, mean FT remaining 1/2/4, two retrospective weeks only. GW17 holdout frozen (not scored), 10 artificial research accounts. No changes to frozen holdout. 
- Permanent execution blockers: SHADOW_ONLY, SINGLE_UNCALIBRATED_MODEL, EXPECTED_MINUTES_MISSING, TRANSFER_GATES_NOT_COMPLETE, AUTOSUB_EV_NOT_MODELED, COMPETITIVE_VALIDATION_INCOMPLETE, CHIP_SQUAD_GLOBAL_OPTIMALITY_UNPROVEN. Do not promote on engineering or model objective alone.

## Real archive integration and independent mathematical solver
Exact committed market/search/strategy/shadow functions executed in JS against 686/686 matched GW17–21 rows (same pinned source hashes as Task3/4). 15/15 initial integration assertions passed incl 5 source hashes, current freshness/deadline rejection, archive age and next-event validation, exact prices, prior transfer block, no auth. One-FT complete 2,518 examined /565 eligible incoming, roll 281.96, best 283.35. Nine strategy scenarios exact within 22-candidate catalog. Combined transfer/strategy ~3.05s in tool JS runtime, not a browser timing claim.
Independent real full-market solver test: actual 686 numerical rows from validated archive transferred via compact bit-packed text; 8690 chars, FNV1a e435e90f verified on local Python before decoding; all ID/position/team/price/buyable/xP to centipoints preserved. 580 eligible candidates incl owned. Same example £100m, no bank, hypothetical sale price=buy price. Exact local Git blob of squad_milp.py 8821c418ea8aaeef369fba55f2bf82aa78119a52, SciPy 1.17.0/HiGHS. Five solves returned status 0 (optimal), zero MIP gap under modeled constraints. 
| Static objective | xPts | Cost | Local runtime sec |
|---|---:|---:|---:|
| FH17 |58.04|£98.9m|0.05|
| FH18 |57.73|£98.5m|0.64|
| FH19 |61.48|£99.7m|0.37|
| WC19–21 fixed squad |174.28|£100.0m|0.28|
| Fixed squad GW17–21 |286.51|£99.9m|1.37|
All five squads validated independently by JS legality, budget and exact objective recomputation; recorded fpl/docs/research/v5-task6-archive-solver-catalog.json commit d1bb6ce74abf3402ab06d6ba7be5fcebe723c22e. Static solver bounds apply only to fixed prices, unconditional xP, fixed 15 and chosen scoring objective, not actual points, future transfers/uncertainty or global chip sequences. No model-weight changes. This closes the full archived market static-solver smoke test.
Enriched strategy catalog 27 squads, 9/9 scenarios exact within catalog, terminal FT credit 1:
| Scenario GW17–19 | Modeled 5GW xP | Terminal FT | Objective |
|---|---:|---:|---:|
| ROLL/FH/WC |289.95|5|294.95|
| ROLL/WC/FH |289.95|5|294.95|
| FH/ROLL/WC |288.18|5|293.18|
| WC/FH/ROLL |288.06|5|293.06|
| WC/ROLL/FH |288.45|5|293.45|
| FH/WC/ROLL |288.11|5|293.11|
| No chips, optimized transfers |284.47|5|289.47|
| Roll only |281.96|5|286.96|
Before enrichment best objective 290.78, after 294.95 (4.17 higher modeled objective at identical FT credit). A and F tie within numerical tolerance, not a unique optimal sequence. A vs B +1.77 xP on this EXAMPLE, not actual account. No actual GW17 recommendation. 6/6 solver integration assertions passed incl altered account/hash/objective rejection, current-mode rejection, enriched path result. 
Eight additional syntax/structural/evidence assertions passed on committed dashboard, worker, runner code: syntax parse, unique IDs and selectors resolve, disabled initial controls, no storage/external script, no mutating/auth requests, actual evidence aggregation. These are NOT a real browser end-to-end run.

## Reproducible commands and remaining blockers
```sh
# Local network-enabled checkout, no cloud needed:
python -m http.server 8000 --bind 127.0.0.1
# open http://127.0.0.1:8000/fpl/v5/
node fpl/v5/run-shadow-check.mjs
# or node fpl/v5/run-shadow-check.mjs /private/pinned-source-dir
python fpl/v5/squad_milp.py --self-test
python fpl/v5/squad_milp.py MARKET.json ACCOUNT.json WEEKS.json
# Optional development browser test (Playwright + Chromium installed locally):
python fpl/v5/browser-smoke.py --archive-dir /private/pinned-source-dir
# or without --archive-dir if public network available
```
Archive dir filenames fpl-bootstrap_2026.json, fpl-fixtures_2026.json, fetch-manifest.json, predictions.csv, team.json, exact commits/hashes in archiveSpec in shadow.mjs. Browser-smoke.py tests real UI and worker, evidence, exact archive, export, solver, account edits, cancellation, injected live failure, mobile. Authored, NOT run in this environment: Chromium installed but local runtime DNS cannot fetch exact repo/assets/pinned raw files. No Vercel preview created or tested; no deployment attempted. Local verification runner authored and syntax checked, constituent functions/checks run via JS connector, full CLI network path not run. Browser and actual live transport are release blockers, not passing tests.
Outstanding: independent current-season forecast model and multi-GW calibration, exact expected minutes and fresh availability evidence, complete eight-gate/CC3/CC4 integration and availability-aware lineup/autosub EV, general current-data solver catalog generation and global multi-period optimization, complete legacy/CC ablations and fixed elite-manager benchmark, longer prospective results, browser and deployment verification. No production promotion. Keep canonical v4.5 for actual decisions pending independent research validation. GW17 holdout remains frozen. No CC5. Total expenditure ₱0.
