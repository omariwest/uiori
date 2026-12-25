"""Free local research solver: SciPy/HiGHS. Static prices, no account writes."""
import json
import math
import sys
from itertools import combinations
import numpy as np
from scipy.optimize import Bounds, LinearConstraint, milp
from scipy.sparse import coo_matrix

POSITIONS = ("GKP", "DEF", "MID", "FWD")
QUOTAS = (2, 5, 5, 3)


def solve(market, account, weeks, time_limit=60):
    if not market.get("marketReady") or market.get("blockers"):
        raise ValueError("Market not ready")
    if not weeks or not math.isfinite(time_limit) or time_limit <= 0:
        raise ValueError("Invalid horizon/time limit")
    horizon = market["horizons"]
    if len(set(w["gw"] for w in weeks)) != len(weeks):
        raise ValueError("Duplicate objective GW")
    for w in weeks:
        if w["gw"] not in horizon or w.get("chip", "NONE") not in ("NONE", "TC", "BB") or not math.isfinite(w.get("weight", 1)) or w.get("weight", 1) <= 0:
            raise ValueError("Invalid objective week")
    players = market["players"]
    all_ids = {p["id"]: p for p in players}
    if len(all_ids) != len(players) or any(type(p["id"]) is not int or p["id"] <= 0 or p["position"] not in POSITIONS or type(p["teamId"]) is not int or type(p["buyPriceTenths"]) is not int or p["buyPriceTenths"] <= 0 for p in players):
        raise ValueError("Invalid market identity")
    owned = account["owned"]
    sales = {p["id"]: p["sellPriceTenths"] for p in owned}
    bank = account["bankTenths"]
    if len(owned) != 15 or len(sales) != 15 or type(bank) is not int or bank < 0 or any(i not in all_ids or type(v) is not int or not 0 < v <= all_ids[i]["buyPriceTenths"] for i, v in sales.items()):
        raise ValueError("Exact selling prices and bank required")
    if any(sum(all_ids[i]["position"] == p for i in sales) != q for p, q in zip(POSITIONS, QUOTAS)) or any(sum(all_ids[i]["teamId"] == t for i in sales) > 3 for t in {all_ids[i]["teamId"] for i in sales}):
        raise ValueError("Illegal initial squad")
    p = [v for v in players if v["id"] in sales or v["projection"]["buyable"] is True]
    n, k = len(p), len(weeks)
    if n < 15:
        raise ValueError("Insufficient candidates")
    cost = [sales.get(v["id"], v["buyPriceTenths"]) for v in p]
    budget = sum(sales.values()) + bank
    xp = np.array([[next(a["xp"] for a in v["projection"]["xp"] if a["gw"] == w["gw"]) for v in p] for w in weeks], dtype=float)
    if not np.isfinite(xp).all():
        raise ValueError("Invalid forecast")
    size = n * (1 + 2 * k)
    objective = np.zeros(size)
    rr, cc, vv, lower, upper = [], [], [], [], []
    def row(terms, lo, hi):
        j = len(lower)
        for col, val in terms:
            rr.append(j); cc.append(col); vv.append(val)
        lower.append(lo); upper.append(hi)
    for pos, quota in zip(POSITIONS, QUOTAS):
        row(((i, 1) for i, v in enumerate(p) if v["position"] == pos), quota, quota)
    for club in {v["teamId"] for v in p}:
        row(((i, 1) for i, v in enumerate(p) if v["teamId"] == club), 0, 3)
    row(enumerate(cost), 0, budget)
    for g, w in enumerate(weeks):
        y, c = n * (1 + 2 * g), n * (2 + 2 * g)
        chip, weight = w.get("chip", "NONE"), w.get("weight", 1)
        if chip == "BB":
            objective[:n] -= weight * xp[g]
        else:
            objective[y:y+n] -= weight * xp[g]
        objective[c:c+n] -= weight * xp[g] * (2 if chip == "TC" else 1)
        row(((y+i, 1) for i in range(n)), 11, 11)
        row(((c+i, 1) for i in range(n)), 1, 1)
        for pos, minimum in zip(POSITIONS, (1, 3, 2, 1)):
            row(((y+i, 1) for i, v in enumerate(p) if v["position"] == pos), minimum, 1 if pos == "GKP" else 11)
        for i in range(n):
            row(((y+i, 1), (i, -1)), -np.inf, 0)
            row(((c+i, 1), (y+i, -1)), -np.inf, 0)
    matrix = coo_matrix((vv, (rr, cc)), shape=(len(lower), size)).tocsc()
    result = milp(objective, integrality=np.ones(size), bounds=Bounds(0, 1), constraints=LinearConstraint(matrix, lower, upper), options={"time_limit": time_limit, "mip_rel_gap": 0.0})
    if result.x is None:
        return {"status": int(result.status), "message": result.message, "optimal": False, "decisionAuthorized": False, "squad": None}
    bits = np.rint(result.x).astype(int)
    if np.max(np.abs(bits - result.x)) > 1e-5 or np.any(matrix @ bits < np.array(lower) - 1e-6) or np.any(matrix @ bits > np.array(upper) + 1e-6):
        raise RuntimeError("Invalid integer incumbent")
    squad = [p[i]["id"] for i in range(n) if bits[i]]
    actual_cost = sum(cost[i] for i in range(n) if bits[i])
    lines = []
    for g, w in enumerate(weeks):
        y, c = n * (1 + 2 * g), n * (2 + 2 * g)
        xi = [p[i]["id"] for i in range(n) if bits[y+i]]
        cap = next(p[i]["id"] for i in range(n) if bits[c+i])
        pts = sum(xp[g, i] for i in range(n) if bits[i if w.get("chip") == "BB" else y+i]) + next(xp[g, i] for i in range(n) if bits[c+i]) * (2 if w.get("chip") == "TC" else 1)
        lines.append({"gw": w["gw"], "xi": xi, "captain": cap, "xp": float(pts)})
    return {"status": int(result.status), "message": result.message, "optimal": bool(result.status == 0), "decisionAuthorized": False, "squad": squad, "budgetTenths": budget, "costTenths": actual_cost, "bankAfterTenths": budget-actual_cost, "marketSize": len(players), "candidateCount": n, "objective": float(-objective @ bits), "upperBound": float(-result.mip_dual_bound) if getattr(result, "mip_dual_bound", None) is not None else None, "mipGap": float(result.mip_gap) if getattr(result, "mip_gap", None) is not None else None, "weeks": lines}


def self_test():
    players, owned = [], []
    for j, (pos, count) in enumerate(zip(POSITIONS, QUOTAS)):
        for k in range(count + 1):
            i = len(players) + 1
            players.append({"id": i, "position": pos, "teamId": i % 8 + 1, "buyPriceTenths": 50 if k < count else 51, "projection": {"buyable": True, "xp": [{"gw": 17, "xp": (i * 7) % 13 - 2}, {"gw": 18, "xp": (i * 3) % 11 - 1}]}})
            if k < count:
                owned.append({"id": i, "sellPriceTenths": 50})
    market = {"marketReady": True, "blockers": [], "horizons": [17, 18], "players": players}
    account = {"owned": owned, "bankTenths": 2}
    weeks = [{"gw": 17}, {"gw": 18}]
    best = -math.inf
    for ids in combinations(players, 15):
        if sum(x["buyPriceTenths"] for x in ids) > 752 or any(sum(x["position"] == p for x in ids) != q for p, q in zip(POSITIONS, QUOTAS)) or any(sum(x["teamId"] == t for x in ids) > 3 for t in {x["teamId"] for x in ids}):
            continue
        total = 0
        for g in range(2):
            v = -math.inf
            for xi in combinations(ids, 11):
                ns = [sum(x["position"] == p for x in xi) for p in POSITIONS]
                if ns[0] != 1 or ns[1] < 3 or ns[2] < 2 or ns[3] < 1:
                    continue
                pts = [x["projection"]["xp"][g]["xp"] for x in xi]
                v = max(v, sum(pts) + max(pts))
            total += v
        best = max(best, total)
    result = solve(market, account, weeks)
    assert result["optimal"] and abs(result["objective"] - best) < 1e-7
    for chip in ("BB", "TC"):
        other = solve(market, account, [{"gw": 17, "chip": chip}])
        assert other["optimal"] and not other["decisionAuthorized"]
    print(json.dumps({"pass": True, "bruteForceObjective": best, "milpObjective": result["objective"], "candidateCount": result["candidateCount"], "mipGap": result["mipGap"]}))


if __name__ == "__main__":
    if sys.argv[1:] == ["--self-test"]:
        self_test()
    else:
        if len(sys.argv) != 4:
            raise SystemExit("Usage: python squad_milp.py MARKET_JSON ACCOUNT_JSON WEEKS_JSON")
        args = [json.load(open(path, encoding="utf-8")) for path in sys.argv[1:]]
        print(json.dumps(solve(*args), indent=2))
