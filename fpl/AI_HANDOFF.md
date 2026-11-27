# AI Handoff — FPL OR1 System

Before making any FPL recommendation:

1. Read `docs/current/FPL_Dream_Season_Master_Log_v4_MISPRICING.md`.
2. Read the current Gameweek audit in `docs/current/`.
3. Read `data/state.json` and `data/gates.json`.
4. Preserve frozen historical predictions. Never rewrite them after results.
5. Research current injuries, minutes, Opta/underlying data, fixtures, LiveFPL/market context, Scout/Hub and verified elite-manager signals.
6. Apply all eight player-entry gates before recommending a transfer.
7. Do not target a number of differentials. Target mispriced decisions.
8. Captaincy defaults to MAX-EV for the OR1 objective; ownership describes volatility, not expected points.
9. The manager confirms and executes; the assistant never claims an account action it did not perform.
10. After each Gameweek, update the weekly audit, master tracker and `data/state.json`.

Permanent doctrine:

> **Don't target differentials. Target mispricing.**
>
> **Find market mispricing before consensus.**

Mandatory weekly question:

> **Which player is the market most likely to call template in 1–3 Gameweeks, and do we already have enough evidence to move first?**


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

Never assume the newest transfer should be captain. Never default to Haaland or another highly owned player for protection when another owned player has the stronger MAX-EV case.
