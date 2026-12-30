"""Pre-recommendation checks: CLOSE CALL flags and a recent-form check.

Run on every proposed squad before recommending it. Research only, no account writes.

Usage: python fpl/v5/decision_checks.py MARKET.json ACCOUNT.json WEEKS.json SQUAD.json [CACHE_DIR]
MARKET/ACCOUNT/WEEKS are the squad_milp.py inputs. SQUAD is a list of 15 ids, or a squad_milp.py result.
Form comes from the free official FPL API. With CACHE_DIR, files already there are reused, so use a
new directory for every run that must be fresh.

Close call: the best alternative costs no more than CLOSE_CALL_POINTS raw projected points over the
whole horizon (captain counted twice, best legal XI each week). Alternatives are one swap, or two swaps
where one needs the other for money, club or position room. Form never changes a projection; it is
shown next to it.
"""
import json
import os
import sys
import urllib.request
from collections import Counter
from itertools import combinations

CLOSE_CALL_POINTS = 2.0
FORM_MATCHES = 6
LEAKY_CONCEDED = 10  # goals in the last 6
ALTERNATIVES_SHOWN = 3
API = "https://fantasy.premierleague.com/api/"
QUOTAS = {"GKP": 2, "DEF": 5, "MID": 5, "FWD": 3}
FORMATIONS = [(d, m, 10 - d - m) for d in range(3, 6) for m in range(2, 6) if 1 <= 10 - d - m <= 3]


def _tops(values):
    out = [0.0]
    for v in sorted(values, reverse=True):
        out.append(out[-1] + v)
    return out


def squad_points(ids, pos, xp):
    """Raw points over the horizon with the best legal XI and captain each week."""
    total = 0.0
    for k in range(len(next(iter(xp.values())))):
        by = {p: [] for p in QUOTAS}
        for i in ids:
            by[pos[i]].append(xp[i][k])
        d, m, f = _tops(by["DEF"]), _tops(by["MID"]), _tops(by["FWD"])
        # The top scorer always fits a legal XI, except a second keeper, who is never the maximum captain here.
        cap = max(max(by[p]) for p in QUOTAS)
        total += max(by["GKP"]) + max(d[a] + m[b] + f[c] for a, b, c in FORMATIONS) + cap
    return total


def starters(ids, pos, xp, k):
    by = {p: sorted((i for i in ids if pos[i] == p), key=lambda i: -xp[i][k]) for p in QUOTAS}
    a, b, c = max(FORMATIONS, key=lambda s: sum(xp[i][k] for p, n in zip(("DEF", "MID", "FWD"), s) for i in by[p][:n]))
    return by["GKP"][:1] + by["DEF"][:a] + by["MID"][:b] + by["FWD"][:c]


def close_calls(market, account, weeks, squad, threshold=CLOSE_CALL_POINTS):
    if any(w.get("chip", "NONE") != "NONE" for w in weeks):
        raise ValueError("Close-call check supports normal weeks only")
    players = {p["id"]: p for p in market["players"]}
    pos = {i: p["position"] for i, p in players.items()}
    club = {i: p["teamId"] for i, p in players.items()}
    sales = {o["id"]: o["sellPriceTenths"] for o in account["owned"]}
    cost = {i: sales.get(i, p["buyPriceTenths"]) for i, p in players.items()}
    budget = sum(sales.values()) + account["bankTenths"]
    xp = {}
    for i, p in players.items():
        by_gw = {a["gw"]: a["xp"] for a in p["projection"]["xp"]}
        xp[i] = [by_gw[w["gw"]] for w in weeks]
    if len(set(squad)) != 15 or Counter(pos[i] for i in squad) != QUOTAS:
        raise ValueError("Need a legal 15-man squad")

    def legal(ids):
        return sum(cost[i] for i in ids) <= budget and max(Counter(club[i] for i in ids).values()) <= 3

    if not legal(squad):
        raise ValueError("Squad breaks the budget or the club limit")
    inside = set(squad)
    pool = {p: [i for i in players if pos[i] == p and i not in inside and players[i]["projection"]["buyable"]] for p in QUOTAS}
    base = squad_points(squad, pos, xp)
    used = {i for k in range(len(weeks)) for i in starters(squad, pos, xp, k)}
    best = {i: {} for i in squad}  # out -> in -> (points lost, linked swap or None)

    def note(out, new, loss, linked):
        old = best[out].get(new)
        if old is None or loss < old[0] - 1e-9:
            best[out][new] = (loss, linked)

    single = {}
    for out in squad:
        rest = [i for i in squad if i != out]
        for new in pool[pos[out]]:
            single[out, new] = legal(rest + [new])
            if single[out, new]:
                note(out, new, base - squad_points(rest + [new], pos, xp), None)
    spare = budget - sum(cost[i] for i in squad)
    for a, b in combinations(squad, 2):
        rest = [i for i in squad if i not in (a, b)]
        clubs = Counter(club[i] for i in rest)
        room = spare + cost[a] + cost[b]
        for x in pool[pos[a]]:
            for y in pool[pos[b]]:
                # Two independent swaps are two separate decisions.
                if x == y or cost[x] + cost[y] > room or (single[a, x] and single[b, y]):
                    continue
                if clubs[club[x]] + 1 + (club[x] == club[y]) > 3 or clubs[club[y]] + 1 + (club[x] == club[y]) > 3:
                    continue
                loss = base - squad_points(rest + [x, y], pos, xp)
                note(a, x, loss, (b, y))
                note(b, y, loss, (a, x))
    picks = []
    for i in squad:
        ranked = sorted(((loss, new, linked) for new, (loss, linked) in best[i].items()), key=lambda r: r[0])
        near = [r for r in ranked if r[0] <= threshold + 1e-9]
        picks.append({
            "id": i,
            "benchOnly": i not in used,
            "closeCall": i in used and any(abs(r[0]) <= threshold + 1e-9 for r in near),
            "beaten": i in used and bool(near) and near[0][0] < -threshold - 1e-9,
            "pointsLostToBestAlternative": round(ranked[0][0], 2) if ranked else None,
            "withinThreshold": len(near),
            "alternatives": [{"id": new, "pointsLost": round(loss, 2), "alsoOut": linked and linked[0], "alsoIn": linked and linked[1]} for loss, new, linked in (near or ranked)[:ALTERNATIVES_SHOWN]],
        })
    captains = []
    for k, w in enumerate(weeks):
        r = sorted(starters(squad, pos, xp, k), key=lambda i: -xp[i][k])
        near = [i for i in r[1:] if xp[r[0]][k] - xp[i][k] <= threshold]
        captains.append({"gw": w["gw"], "id": r[0], "closeCall": bool(near), "alternatives": [{"id": i, "pointsLost": round(xp[r[0]][k] - xp[i][k], 2)} for i in (near or r[1:])[:ALTERNATIVES_SHOWN]]})
    return {"horizon": [w["gw"] for w in weeks], "threshold": threshold, "squadPoints": round(base, 2), "picks": picks, "captains": captains}


def fetch(path, cache=None):
    file = cache and os.path.join(cache, path.strip("/").replace("/", "-") + ".json")
    if file and os.path.exists(file):
        with open(file, encoding="utf-8") as f:
            return json.load(f)
    with urllib.request.urlopen(urllib.request.Request(API + path, headers={"User-Agent": "Mozilla/5.0"}), timeout=30) as r:
        data = json.load(r)
    if file:
        os.makedirs(cache, exist_ok=True)
        with open(file, "w", encoding="utf-8") as f:
            json.dump(data, f)
    return data


def team_form(fixtures, team):
    """Goals conceded by a club in its last matches, oldest first."""
    done = sorted((f for f in fixtures if (f["finished"] or f["finished_provisional"]) and team in (f["team_h"], f["team_a"])), key=lambda f: f["kickoff_time"])
    return [f["team_a_score"] if f["team_h"] == team else f["team_h_score"] for f in done[-FORM_MATCHES:]]


def player_form(element, history, fixtures):
    conceded = team_form(fixtures, element["team"])
    rows = sorted(history, key=lambda h: h["kickoff_time"])[-FORM_MATCHES:]
    minutes = [h["minutes"] for h in rows]
    starts = sum(h["starts"] for h in rows)
    flags = []
    if element["status"] != "a" or element["news"]:
        flags.append("AVAILABILITY: " + (element["news"] or "status " + element["status"]))
    if len(rows) < FORM_MATCHES:
        flags.append("SHORT RECORD: only %d matches" % len(rows))
    if rows and (starts < len(rows) - 1 or not rows[-1]["starts"]):
        flags.append("MINUTES: started %d of last %d%s" % (starts, len(rows), "" if rows[-1]["starts"] else ", not the latest"))
    if element["element_type"] in (1, 2):
        if len(conceded) < FORM_MATCHES:
            flags.append("SHORT RECORD: team has only %d matches" % len(conceded))
        elif 0 not in conceded or sum(conceded) >= LEAKY_CONCEDED:
            flags.append("LEAKY: team conceded %d in last %d, %d clean sheets" % (sum(conceded), len(conceded), conceded.count(0)))
    return {"teamConceded": conceded, "minutes": minutes, "starts": starts, "points": [h["total_points"] for h in rows], "flags": flags}


def report(checks, form, name):
    """Plain-text lines. A pick is never printed without its form."""
    def alt(a):
        s = "%s (%+.1f)" % (name(a["id"]), -a["pointsLost"])
        if a.get("alsoOut"):
            s += " with %s for %s" % (name(a["alsoIn"]), name(a["alsoOut"]))
        f = form[a["id"]]["flags"]
        return s + (" [%s]" % "; ".join(f) if f else "")
    lines = ["GW%d-%d, %.1f projected points. Close call = %.1f points or less." % (checks["horizon"][0], checks["horizon"][-1], checks["squadPoints"], checks["threshold"])]
    for p in checks["picks"]:
        f = form[p["id"]]
        tag = "BENCH" if p["benchOnly"] else "FORECAST CLEARLY PREFERS ANOTHER" if p["beaten"] else "CLOSE CALL" if p["closeCall"] else "CLEAR"
        lines.append("%s: %s (%d within range)" % (name(p["id"]), tag, p["withinThreshold"]))
        if not p["benchOnly"]:
            lines.append("  next best: " + "; ".join(map(alt, p["alternatives"])))
        lines.append("  form: conceded %s, minutes %s, points %s" % (f["teamConceded"], f["minutes"], f["points"]))
        lines.extend("  WARNING " + x for x in f["flags"])
    for c in checks["captains"]:
        lines.append("GW%d captain %s: %s. Next: %s" % (c["gw"], name(c["id"]), "CLOSE CALL" if c["closeCall"] else "CLEAR", "; ".join("%s (%+.1f)" % (name(a["id"]), -a["pointsLost"]) for a in c["alternatives"])))
    return "\n".join(lines)


def run(market, account, weeks, squad, cache=None):
    checks = close_calls(market, account, weeks, squad)
    boot, fixtures = fetch("bootstrap-static/", cache), fetch("fixtures/", cache)
    elements = {e["id"]: e for e in boot["elements"]}
    teams = {t["id"]: t["short_name"] for t in boot["teams"]}
    need = set(squad) | {a["id"] for p in checks["picks"] for a in p["alternatives"]}
    # A failed download raises: missing form must never look like clean form.
    form = {i: player_form(elements[i], fetch("element-summary/%d/" % i, cache)["history"], fixtures) for i in sorted(need)}
    return checks, form, report(checks, form, lambda i: "%s %s" % (elements[i]["web_name"], teams[elements[i]["team"]]))


def self_test():
    # Three clubs' worth of simple players; ids 1-15 are the squad, 16+ the market.
    import random
    from squad_milp import solve
    rng = random.Random(7)
    kinds = ["GKP"] * 2 + ["DEF"] * 5 + ["MID"] * 5 + ["FWD"] * 3
    kinds += ["GKP"] * 2 + ["DEF"] * 4 + ["MID"] * 4 + ["FWD"] * 3
    players = [{"id": n, "position": k, "teamId": n % 9 + 1, "buyPriceTenths": rng.randint(45, 60), "projection": {"buyable": True, "xp": [{"gw": g, "xp": round(rng.uniform(1, 7), 2)} for g in (19, 20)]}} for n, k in enumerate(kinds, 1)]
    market = {"marketReady": True, "blockers": [], "horizons": [19, 20], "players": players}
    account = {"owned": [{"id": n, "sellPriceTenths": players[n - 1]["buyPriceTenths"]} for n in range(1, 16)], "bankTenths": 3}
    weeks = [{"gw": 19}, {"gw": 20}]
    pos = {p["id"]: p["position"] for p in players}
    xp = {p["id"]: [a["xp"] for a in p["projection"]["xp"]] for p in players}
    best = solve(market, account, weeks)
    # Scoring agrees with the exact solver, and nothing beats a proven optimum.
    assert best["optimal"] and abs(squad_points(best["squad"], pos, xp) - best["objective"]) < 1e-6
    top = close_calls(market, account, weeks, best["squad"])
    assert all(p["pointsLostToBestAlternative"] is None or p["pointsLostToBestAlternative"] >= 0 for p in top["picks"])
    # Every reported alternative, rebuilt by hand, is legal and loses exactly what is reported.
    cost = {p["id"]: p["buyPriceTenths"] for p in players}
    linked = 0
    for squad in (best["squad"], list(range(1, 16))):
        got = close_calls(market, account, weeks, squad, threshold=3)
        for p in got["picks"]:
            loss = p["pointsLostToBestAlternative"]
            if p["benchOnly"] or loss is None or loss > 3:
                assert not p["closeCall"] and not p["beaten"]
            else:
                assert p["beaten"] == (loss < -3) and (p["closeCall"] or p["beaten"])
            for a in p["alternatives"]:
                new = [i for i in squad if i not in (p["id"], a["alsoOut"])] + [a["id"]] + ([a["alsoIn"]] if a["alsoIn"] else [])
                linked += bool(a["alsoIn"])
                assert len(set(new)) == 15 and sum(cost[i] for i in new) <= sum(cost[i] for i in range(1, 16)) + 3
                assert abs(got["squadPoints"] - squad_points(new, pos, xp) - a["pointsLost"]) < 0.011
    assert linked
    # Form: the leaky, minutes and availability warnings fire, and a clean player has none.
    fx = [{"finished": False, "finished_provisional": True, "team_h": 1, "team_a": 2, "team_h_score": 0, "team_a_score": s, "kickoff_time": "2026-12-%02d" % d} for d, s in enumerate((9, 1, 1, 1, 1, 1, 1), 1)]
    rows = lambda starts: [{"kickoff_time": "2026-12-%02d" % d, "minutes": 90 * s, "starts": s, "total_points": 2 * s} for d, s in enumerate(starts, 1)]
    el = lambda team, status="a", news="": {"team": team, "element_type": 2, "status": status, "news": news}
    leaky = player_form(el(1), rows([1] * 6), fx)
    assert leaky["teamConceded"] == [1] * 6 and [f[:5] for f in leaky["flags"]] == ["LEAKY"]
    assert player_form(el(2), rows([1] * 6), fx)["flags"] == []
    assert [f.split(":")[0] for f in player_form(el(2, "d", "Knock"), rows([1, 1, 1, 1, 1, 0]), fx)["flags"]] == ["AVAILABILITY", "MINUTES"]
    print(json.dumps({"pass": True}))


if __name__ == "__main__":
    if sys.argv[1:] == ["--self-test"]:
        self_test()
        sys.exit()
    if len(sys.argv) not in (5, 6):
        raise SystemExit(__doc__)
    market, account, weeks, squad = [json.load(open(p, encoding="utf-8")) for p in sys.argv[1:5]]
    print(run(market, account, weeks, squad["squad"] if isinstance(squad, dict) else squad, *sys.argv[5:])[2])
