# AI Handoff — FPL OR1 System

Before making any FPL recommendation:

1. Read `docs/current/FPL_Dream_Season_Master_Log_v4_MISPRICING.md`.
2. Read any genuinely active current Gameweek audit if one exists; do not assume an archived audit is current.
3. Read `data/gates.json`, `data/captaincy.json` and `data/cheatcodes.json`.
4. Preserve frozen historical predictions. Never rewrite them after results.
5. Research current injuries, minutes, underlying data, fixtures, market context, price information and verified elite-manager signals.
6. Apply all eight player-entry gates before recommending a transfer.
7. Treat a gate pass as **eligibility for ranking**, not automatic authorization to buy.
8. Compare passing candidates on 3–5GW incremental EV and the whole-squad opportunity cost of price, club slots, formation, bench and future moves.
9. Use price-rise/fall risk only to time a move that already has football/EV justification.
10. Captaincy defaults to MAX-EV for the OR1 objective; ownership describes volatility, not expected points.
11. The manager confirms and executes; the assistant never claims an account action it did not perform.
12. After each Gameweek, update the master tracker and archive any completed/frozen audit.

There is intentionally no repository `state.json` containing a supposedly current squad or Gameweek. The active machine must not inherit stale player, transfer, captain or rank placeholders from an old week.

Permanent doctrine:

> **Don't target differentials. Target mispricing.**
>
> **Find market mispricing before consensus.**
>
> **Be early versus consensus, but late versus uncertainty.**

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
10. Apply Cheat Code #3 after ranking: preserve optionality by default; normally commit inside the final ~24h after refreshing team news. Execute earlier only if a qualified move faces material price/structure damage and no major information event is pending.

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


## Confirmed Cheat Codes

### #1 — Market mispricing before consensus
Use evidence-market gaps to find candidates before mass consensus. Low ownership alone is not an edge.

### #2 — The market has a timing problem
Track elite-vs-global consensus lag, transfer acceleration and chase risk. Do not pay a transfer for points that already happened.

### #3 — Information optionality
**Research early. Commit late.** Keep the decision reversible while valuable information is still arriving. The default execution window is approximately the final 24 hours, not a rigid law. Early execution requires a move that already passes the gates, a material structural price risk, and no major intervening information event.

Combined doctrine: **Be early versus consensus, but late versus uncertainty.**
