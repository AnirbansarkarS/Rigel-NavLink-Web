#!/usr/bin/env python3
"""
SC-PCLR handover model and Monte Carlo simulation.

Compares four ways of handing a ground optical link from one LEO satellite to the next:
  1. reactive      wait for the link to fail, then search for the next satellite
  2. scheduled     orbit-only prediction, no live telemetry
  3. sc_pclr_2     SC-PCLR with one prepared satellite (next only)
  4. sc_pclr_3     SC-PCLR with two prepared satellites (next + reserve)  <- the "3 satellites" twist

The twist: with three satellites (the current one plus a prepared next and a prepared reserve),
a failed first handover attempt is retried on the reserve in about a second, instead of
falling back to a full cold search of 10 s or more.

Every timing below is an ASSUMPTION unless marked DOCUMENTED. No StarConnectNet hardware has
been measured. Replace the numbers in PARAMS with measured values as they become available.

Usage:
    python3 sc_pclr_sim.py                      # base scenario, 3 satellites
    python3 sc_pclr_sim.py --scenario conservative --runs 5000
    python3 sc_pclr_sim.py --pmiss 0.2 --rho 0.5 --terminals 2
    python3 sc_pclr_sim.py --csv out.csv --plot out.png
"""
import argparse
import math
import random
from dataclasses import dataclass, replace

RE = 6371.0           # Earth radius, km
MU = 398600.4418      # Earth gravitational parameter, km^3/s^2
C = 299792.458        # speed of light, km/s


@dataclass(frozen=True)
class Params:
    h: float = 550.0          # orbit altitude, km (DOCUMENTED: 550-600 km in the deck)
    emin: float = 25.0        # minimum elevation for a usable link, deg
    passfrac: float = 0.7     # typical pass as a fraction of an overhead pass
    spacing: float = 60.0     # time between consecutive satellites over the station, s
    terminals: int = 1        # ground optical terminals (DOCUMENTED: one link at a time)
    telem: float = 1.0        # link telemetry rate, Hz (DOCUMENTED for Taara: 1 Hz)
    nconf: int = 3            # samples needed to confirm degradation
    tproc: float = 0.05       # processing per decision, s
    tacq: float = 10.0        # cold acquisition, s (NASA LCRD cites < 60 s)
    ttrack: float = 0.5       # tracking settle, s
    tsync: float = 0.2        # synchronisation, s
    troute: float = 1.0       # route discovery (reactive), s
    tmargin: float = 0.5      # safety margin in the Thandover budget, s
    guard: float = 3.0        # extra guard before predicted expiry, s
    tswitch: float = 0.05     # switch time with a ready second terminal, s
    tslew: float = 0.3        # slew to the next satellite, one terminal, s
    tacqpre: float = 0.5      # acquisition with pre-aimed pointing, s
    pmiss: float = 0.10       # SC-PCLR chance the prepared satellite fails
    pmissorb: float = 0.20    # orbit-only chance the scheduled satellite fails
    rho: float = 0.30         # chance the reserve also fails, given the first failed
    session: float = 3600.0   # simulated session, s


SCENARIOS = {
    "optimistic": dict(emin=20, passfrac=0.9, telem=10, nconf=2, tproc=0.01, tacq=2, ttrack=0.2,
                       tsync=0.05, troute=0.1, tmargin=0.2, guard=1, tswitch=0.01, tslew=0.05,
                       tacqpre=0.1, pmiss=0.02, pmissorb=0.05, rho=0.2),
    "base": {},
    "conservative": dict(emin=40, passfrac=0.5, telem=1, nconf=5, tproc=0.2, tacq=60, ttrack=2,
                         tsync=1, troute=5, tmargin=2, guard=10, tswitch=0.2, tslew=1,
                         tacqpre=3, pmiss=0.30, pmissorb=0.40, rho=0.5),
}


# ----------------------------------------------------------------------------- geometry
def pass_window(p: Params):
    """Usable pass length from orbit geometry (seconds)."""
    a = RE + p.h
    period = 2 * math.pi * math.sqrt(a ** 3 / MU)
    n = 2 * math.pi / period
    e = math.radians(p.emin)
    lam = math.acos(RE * math.cos(e) / a) - e        # Earth central angle at the elevation mask
    full = 2 * lam / n
    return full * p.passfrac, full, period


def satellites_in_view(window, spacing):
    """How many satellites are visible together at the moment one link expires."""
    return int(window // spacing) + 1


# ----------------------------------------------------------------------------- timings
def timings(p: Params):
    detect = p.nconf / p.telem + p.tproc
    reactive = detect + p.troute + p.tacq + p.ttrack + p.tsync      # dead time of a reactive handover
    prepared = p.tswitch if p.terminals >= 2 else p.tslew + p.tacqpre + p.tsync
    failed_try = p.tswitch if p.terminals >= 2 else p.tslew + p.tacqpre   # time wasted on a bad attempt
    budget = p.tacq + p.ttrack + p.tsync + p.troute + p.tmargin     # Thandover (deck formula)
    return dict(detect=detect, reactive=reactive, prepared=prepared, failed_try=failed_try,
                budget=budget, lead=budget + p.guard)


# ----------------------------------------------------------------------------- one handover
def handover(kind, p, t, rng, n_in_view, fits):
    """Dead time (s) of a single handover for the given protocol."""
    if kind == "reactive" or not fits:
        return t["reactive"]
    if kind == "scheduled":
        return t["prepared"] if rng.random() >= p.pmissorb else t["reactive"]
    if kind == "sc_pclr_2":
        return t["prepared"] if rng.random() >= p.pmiss else t["reactive"]
    if kind == "sc_pclr_3":
        if rng.random() >= p.pmiss:
            return t["prepared"]
        if n_in_view < 3:                                   # no reserve in view: same as 2 satellites
            return t["reactive"]
        q2 = p.rho + (1 - p.rho) * p.pmiss                  # reserve also fails
        if rng.random() < q2:
            return t["reactive"]
        return t["failed_try"] + t["prepared"]              # wasted attempt, then the reserve takes over
    raise ValueError(kind)


KINDS = ["reactive", "scheduled", "sc_pclr_2", "sc_pclr_3"]


def simulate_hour(p, seed):
    window, _, _ = pass_window(p)
    t = timings(p)
    fits = window >= t["lead"]
    inview = satellites_in_view(window, p.spacing)
    n = int(p.session // window)
    out = {}
    for k in KINDS:
        rng = random.Random(f"{seed}-{k}")
        ev = [handover(k, p, t, rng, inview, fits) for _ in range(n)]
        out[k] = ev
    return out, dict(window=window, handovers=n, fits=fits, inview=inview, **t)


def stats(events, session):
    tot = sum(events)
    return dict(dead=tot, avail=max(0.0, 1 - tot / session),
                delay_ms=sum(d * d for d in events) / (2 * session) * 1000,
                worst=max(events) if events else 0.0)


def formula(p):
    """Closed-form expected values, the same maths as the spreadsheet."""
    window, _, _ = pass_window(p)
    t = timings(p)
    fits = window >= t["lead"]
    inview = satellites_in_view(window, p.spacing)
    ev = p.session / window
    Ir, Ih, Tf = t["reactive"], t["prepared"], t["failed_try"]

    def two(pm):
        q = pm if fits else 1
        return (1 - q) * Ih + q * Ir, (1 - q) * Ih ** 2 + q * Ir ** 2

    def three(pm):
        if not fits:
            return Ir, Ir ** 2
        if inview < 3:
            return two(pm)
        q2 = p.rho + (1 - p.rho) * pm
        retry = Tf + Ih
        return ((1 - pm) * Ih + pm * ((1 - q2) * retry + q2 * Ir),
                (1 - pm) * Ih ** 2 + pm * ((1 - q2) * retry ** 2 + q2 * Ir ** 2))

    res = {"reactive": (Ir, Ir ** 2), "scheduled": two(p.pmissorb),
           "sc_pclr_2": two(p.pmiss), "sc_pclr_3": three(p.pmiss)}
    return {k: dict(EI=v[0], dead=ev * v[0], avail=max(0, 1 - ev * v[0] / p.session),
                    delay_ms=ev * v[1] / (2 * p.session) * 1000) for k, v in res.items()}


# ----------------------------------------------------------------------------- routing
def choose_paths(paths, req, w=None, procms=0.1):
    """SC-PCLR route selection: filter by lifetime, score, return P0, P1, P2.
    A route lives as long as its shortest-lived hop, so T is the minimum over the path."""
    w = w or dict(C=0.20, T=0.35, R=0.20, L=0.15, Q=0.10)
    for q in paths:
        q["lat"] = q["dist_km"] / C * 1000 + q["hops"] * procms
    ok = [q for q in paths if q["T"] >= req]
    if not ok:
        return []
    mC = max(q["cap"] for q in ok); mT = max(q["T"] for q in ok)
    mM = max(max(q["margin"] for q in ok), 1e-6); mL = max(q["lat"] for q in ok)
    for q in ok:
        q["U"] = (w["C"] * q["cap"] / mC + w["T"] * q["T"] / mT + w["R"] * max(q["margin"], 0) / mM
                  - w["L"] * q["lat"] / mL - w["Q"] * q["load"])
    return sorted(ok, key=lambda q: -q["U"])[:3]


# ----------------------------------------------------------------------------- main
def run(p, runs):
    acc = {k: [0.0, 0.0, 0.0, 0.0] for k in KINDS}
    for i in range(runs):
        hour, info = simulate_hour(p, i)
        for k in KINDS:
            s = stats(hour[k], p.session)
            acc[k][0] += s["dead"]; acc[k][1] += s["avail"]; acc[k][2] += s["delay_ms"]; acc[k][3] = max(acc[k][3], s["worst"])
    return {k: dict(dead=v[0] / runs, avail=v[1] / runs, delay_ms=v[2] / runs, worst=v[3]) for k, v in acc.items()}, info


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--scenario", choices=SCENARIOS, default="base")
    ap.add_argument("--runs", type=int, default=2000, help="random hours to simulate")
    ap.add_argument("--csv", help="write the comparison table to this CSV file")
    ap.add_argument("--plot", help="write a bar chart PNG (needs matplotlib)")
    for f in Params.__dataclass_fields__:
        ap.add_argument("--" + f, type=type(getattr(Params(), f)), default=None)
    a = ap.parse_args()
    p = Params(**SCENARIOS[a.scenario])
    p = replace(p, **{f: getattr(a, f) for f in Params.__dataclass_fields__ if getattr(a, f) is not None})

    mc, info = run(p, a.runs)
    fm = formula(p)
    print(f"Scenario: {a.scenario}   altitude {p.h:.0f} km   terminals {p.terminals}")
    print(f"Pass window {info['window']:.0f} s, satellites in view at handover {info['inview']}, "
          f"handovers per hour {info['handovers']}")
    print(f"Reactive dead time {info['reactive']:.2f} s, prepared handover {info['prepared']:.2f} s, "
          f"Thandover budget {info['budget']:.1f} s, lead needed {info['lead']:.1f} s "
          f"({'fits' if info['fits'] else 'DOES NOT FIT: every protocol falls back to reactive'})")
    if info["inview"] < 3:
        print("Note: fewer than 3 satellites are in view at handover, so a reserve is not available. "
              "Reduce --spacing or raise the pass window.")
    print()
    hdr = f"{'protocol':<14}{'dead s/h formula':>18}{'dead s/h sim':>14}{'avail %':>10}{'delay ms':>10}{'worst s':>9}"
    print(hdr); print("-" * len(hdr))
    rows = []
    for k in KINDS:
        print(f"{k:<14}{fm[k]['dead']:>18.1f}{mc[k]['dead']:>14.1f}{mc[k]['avail']*100:>10.2f}"
              f"{mc[k]['delay_ms']:>10.1f}{mc[k]['worst']:>9.1f}")
        rows.append([k, fm[k]["dead"], mc[k]["dead"], mc[k]["avail"], mc[k]["delay_ms"], mc[k]["worst"]])
    gain = 1 - mc["sc_pclr_3"]["dead"] / mc["sc_pclr_2"]["dead"] if mc["sc_pclr_2"]["dead"] else 0
    print(f"\nThird satellite cuts SC-PCLR dead time by {gain*100:.0f}% versus two satellites, "
          f"and by {(1-mc['sc_pclr_3']['dead']/mc['reactive']['dead'])*100:.0f}% versus reactive.")
    if a.csv:
        import csv
        with open(a.csv, "w", newline="") as f:
            w = csv.writer(f); w.writerow(["protocol", "dead_formula_s", "dead_sim_s", "availability", "delay_ms", "worst_s"]); w.writerows(rows)
        print("wrote", a.csv)
    if a.plot:
        import matplotlib; matplotlib.use("Agg")
        import matplotlib.pyplot as plt
        fig, ax = plt.subplots(figsize=(7, 4))
        ax.bar([r[0] for r in rows], [r[2] for r in rows], color=["#D2690A", "#6B7C93", "#6444D0", "#1C8F4E"])
        ax.set_ylabel("dead service per hour (s)"); ax.set_title("Dead time per hour by protocol")
        fig.tight_layout(); fig.savefig(a.plot, dpi=150); print("wrote", a.plot)


if __name__ == "__main__":
    main()
