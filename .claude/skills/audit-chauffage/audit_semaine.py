"""Bilan chauffage d'une période (défaut 7 jours) comparée à la période précédente, 100 % Prometheus.

Usage : python -I audit_semaine.py [jours] [AAAA-MM-JJTHH:MM fin]   (lecture seule)
Sorties : chaudière (brûleur, cycles, départ, modulation, circulateur, programme), gaz par jour civil et
par degré-jour, zones (T vs consigne, part du brûleur, montées suspectes, T 06:30/19:00), nuits, circulateur vs ext.
Aucune donnée personnelle : seulement des entity_id et l'adresse locale de Prometheus.
"""
import sys; sys.stdout.reconfigure(encoding="utf-8")
import json, time, urllib.parse, urllib.request, statistics as st, datetime as dt
from collections import defaultdict

PROM = "http://192.168.1.10:9090/api/v1/query_range"
DAYS = float(sys.argv[1]) if len(sys.argv) > 1 else 7
NOW = int(dt.datetime.fromisoformat(sys.argv[2]).timestamp()) if len(sys.argv) > 2 else int(time.time()) // 60 * 60
A0, A1 = NOW - int(DAYS * 86400), NOW                       # période analysée
R0, R1 = A0 - int(DAYS * 86400), A0                         # période de comparaison
CLIMATE_SINCE = int(dt.datetime(2026, 11, 22, 13, 0).timestamp())  # consignes climate.* exportées depuis
Z0 = max(A0, CLIMATE_SINCE)
T_CHG = A0
ZONES = ["salon", "cuisine", "salle_a_manger", "salle_de_bain", "hall_entree", "wc_bas",
         "hall_nuit", "polyvalent", "ch_emma", "ch_louis", "bureau_fabien", "chambre_amis"]
TEMP_NAME = {"ch_emma": "chambre_emma", "ch_louis": "chambre_louis"}


def rng(q, t0, t1, step=60):
    out = []
    t = t0
    while t < t1:
        e = min(t + 7 * 86400, t1)
        u = PROM + "?" + urllib.parse.urlencode({"query": q, "start": t, "end": e, "step": step})
        out += json.load(urllib.request.urlopen(u, timeout=180))["data"]["result"]
        t = e
    return out


def ser(q, t0=R0, t1=A1, step=60):
    d = {}
    for r in rng(q, t0, t1, step):
        for ts, v in r["values"]:
            try:
                d[int(float(ts))] = float(v)
            except ValueError:
                pass
    return d


def bs(e):
    return ser('hass_binary_sensor_state{entity="%s"}' % e)


def sens(e, metric="hass_sensor_temperature_celsius", **k):
    return ser('%s{entity="%s"}' % (metric, e), **k)


burner = bs("binary_sensor.vicare_burner_active")
pump = bs("binary_sensor.vicare_circulation_pump_active")
sup = sens("sensor.vicare_supply_temperature")
ext = sens("sensor.vicare_outside_temperature")
modu = sens("sensor.vicare_burner_modulation", "hass_sensor_unit_percent")
starts = sens("sensor.vicare_burner_starts", "hass_sensor_state")
hours = sens("sensor.vicare_burner_hours", "hass_sensor_unit_h")
gas_h = sens("sensor.vicare_heating_gas_consumption_current_day", "hass_sensor_gas_mu0xb3")
gas_e = sens("sensor.vicare_hot_water_gas_consumption_current_day", "hass_sensor_gas_mu0xb3")
tank = sens("sensor.gaz_tank_level", "hass_sensor_battery_percent")
prog = {}
for r in rng('hass_climate_preset_mode{entity="climate.vicare_heating"} == 1', R0, A1):
    for ts, _ in r["values"]:
        prog[int(float(ts))] = r["metric"]["mode"]

on = lambda t: burner.get(t, 0) >= 0.5
ecs = lambda t: on(t) and sup.get(t, 0) >= 60
heat = lambda t: on(t) and sup.get(t, 0) < 60
pon = lambda t: pump.get(t, 0) >= 0.5
dk = lambda t: time.strftime("%d/%m", time.localtime(t))
hr = lambda t: time.localtime(t).tm_hour


def window(t0, t1, name):
    ts = [t for t in range(t0, t1, 60) if t in burner]
    n = len(ts)
    h = sum(heat(t) for t in ts); e = sum(ecs(t) for t in ts)
    c = sum(pon(t) for t in ts); cs = sum(pon(t) and not on(t) for t in ts)
    ex = [ext[t] for t in ts if t in ext]
    dj = sum(max(0, 18 - ext[t]) for t in ts if t in ext) / 1440  # degrés-jours base 18
    runs, cur = [], 0
    for t in ts:
        if heat(t):
            cur += 1
        elif cur:
            runs.append(cur); cur = 0
    sh = [sup[t] for t in ts if heat(t) and t in sup]
    mo = [modu[t] for t in ts if heat(t) and t in modu]
    def delta(d):
        v = [d[t] for t in sorted(d) if t0 <= t < t1]
        return (v[-1] - v[0]) if len(v) > 1 else float("nan")
    pm = defaultdict(int)
    for t in ts:
        pm[prog.get(t, "?")] += 1
    days = n / 1440
    print(f"\n#### {name} : {time.strftime('%d/%m %H:%M', time.localtime(ts[0]))} -> {time.strftime('%d/%m %H:%M', time.localtime(ts[-1]))} ({days:.2f} j)")
    print(f"ext moy {st.mean(ex):.1f} °C (min {min(ex):.1f}, max {max(ex):.1f}) ; degrés-jours base 18 = {dj:.1f} ({dj/days:.1f}/j)")
    print(f"brûleur chauffage {h} min ({h/days:.0f}/j), ECS {e} min ({e/days:.0f}/j) ; compteur heures brûleur +{delta(hours):.1f} h ; démarrages compteur +{delta(starts):.0f} ({delta(starts)/days:.0f}/j)")
    print(f"cycles chauffage {len(runs)} ({len(runs)/days:.0f}/j), médiane {st.median(runs):.0f} min, <=2 min {sum(x<=2 for x in runs)/len(runs):.0%}, >=15 min {sum(x>=15 for x in runs)/len(runs):.0%}")
    print(f"départ chauffage médian {st.median(sh):.1f} °C (p90 {st.quantiles(sh, n=10)[8]:.1f}) ; modulation médiane {st.median(mo):.0f} % ; moyenne {st.mean(mo):.0f} %")
    print(f"circulateur {c} min ({c/n:.0%} du temps), dont sans brûleur {cs} ({cs/days:.0f}/j)")
    print("programme chaudière (preset climate.vicare_heating) : " + ", ".join(f"{k} {v/n:.0%}" for k, v in sorted(pm.items())))
    return dict(h=h, e=e, dj=dj, days=days, ts=ts)


def gas_days(t0, t1):
    rows = []
    d0 = dt.date.fromtimestamp(t0)
    d = d0
    while True:
        s = int(dt.datetime.combine(d, dt.time()).timestamp()); e = s + 86400
        if e > t1 + 1:
            break
        if s >= t0 - 86400:
            gh = max([gas_h[t] for t in gas_h if s + 300 <= t < e] or [float("nan")])
            ge = max([gas_e[t] for t in gas_e if s + 300 <= t < e] or [float("nan")])
            ex = [ext[t] for t in ext if s <= t < e]
            b = sum(heat(t) for t in range(s, e, 60)); be = sum(ecs(t) for t in range(s, e, 60))
            rows.append((d, gh, ge, st.mean(ex) if ex else float("nan"), b, be))
        d += dt.timedelta(days=1)
    return rows


print("=" * 20, "CHAUDIÈRE", "=" * 20)
W = {"REF": window(R0, R1, "PÉRIODE PRÉCÉDENTE"), "ANALYSE": window(A0, A1, "PÉRIODE ANALYSÉE")}

print("\n#### Gaz par jour civil (compteurs ViCare « aujourd'hui », m³ équivalent GN ; 1 m³ ≈ 1,6 L propane ≈ 10 kWh)")
print("jour   ext   chauff m³  ECS m³  brûleur chf min  ECS min  m³ chf / DJ18  min/m³")
rows = gas_days(R0, A1)
for d, gh, ge, ex, b, be in rows:
    dj = max(0, 18 - ex)
    print(f"{d:%d/%m} {ex:5.1f}  {gh:9.1f}  {ge:6.1f}  {b:15d}  {be:7d}  {gh/dj if dj else 0:13.2f}  {b/gh if gh else 0:6.1f}")
ref = [r for r in rows if r[0] < dt.date.fromtimestamp(A0)]
ess = [r for r in rows if r[0] > dt.date.fromtimestamp(A0)]
for lab, rr in (("PRÉCÉDENTE (jours complets)", ref), ("ANALYSÉE (jours complets)", ess)):
    if not rr:
        continue
    gh = sum(r[1] for r in rr); ge = sum(r[2] for r in rr); dj = sum(max(0, 18 - r[3]) for r in rr)
    print(f"{lab}: {len(rr)} j, chauffage {gh:.1f} m³ ({gh/len(rr):.1f}/j), ECS {ge:.1f} m³ ({ge/len(rr):.1f}/j), DJ18 {dj:.1f} -> {gh/dj:.2f} m³/DJ ; ext moy {st.mean(r[3] for r in rr):.1f}")
tv = sorted((t, v) for t, v in tank.items() if v > 0)
if tv:
    print(f"citerne : {tv[0][1]:.0f} % ({dk(tv[0][0])}) -> {tv[-1][1]:.0f} % ({dk(tv[-1][0])})")

# ---------------- Zones ----------------
print("\n" + "=" * 20, f"ZONES ({time.strftime('%d/%m %H:%M', time.localtime(Z0))} -> maintenant)", "=" * 20)
T, C = {}, {}
for z in ZONES:
    C[z] = ser('hass_climate_target_temperature_celsius{entity="climate.%s"}' % z, Z0, A1)
    T[z] = ser('hass_climate_current_temperature_celsius{entity="climate.%s"}' % z, Z0, A1)
    if z in ("ch_emma", "ch_louis") or z != "chambre_amis":
        s2 = sens("sensor.temp_" + TEMP_NAME.get(z, z), t0=Z0, t1=A1)
        if len(s2) > len(T[z]) * 0.8:
            T[z] = s2
zt = [t for t in range(Z0, A1, 60) if t in burner]
PER = [("nuit 22-05", lambda h: h >= 22 or h < 5), ("matin 05-08", lambda h: 5 <= h < 8),
       ("jour 08-17", lambda h: 8 <= h < 17), ("soir 17-22", lambda h: 17 <= h < 22)]
asking = {t: [z for z in ZONES if t in T[z] and t in C[z] and T[z][t] < C[z][t] - 0.2] for t in zt}
hm = [t for t in zt if heat(t)]
share = defaultdict(float); alone = defaultdict(int); none_ = 0
for t in hm:
    a = asking[t]
    if not a:
        none_ += 1
    for z in a:
        share[z] += 1 / len(a)
    if len(a) == 1:
        alone[a[0]] += 1
print(f"minutes de brûleur chauffage : {len(hm)} ; sans aucune zone sous sa consigne -0,2 : {none_} ({none_/len(hm):.0%})")
print("\nzone           T moy  C moy  écart | <C-0,3  >C+1  >C+2 | DH>C+1 | part brûleur  seule | " + " | ".join(p[0] for p in PER))
for z in ZONES:
    pts = [t for t in zt if t in T[z] and t in C[z]]
    if not pts:
        print(z, "pas de données"); continue
    err = [T[z][t] - C[z][t] for t in pts]
    dh = sum(max(0, x - 1) for x in err) / 60
    per = []
    for _, f in PER:
        p = [t for t in pts if f(hr(t))]
        per.append(f"{st.mean(T[z][t] for t in p):4.1f}/{st.mean(C[z][t] for t in p):4.1f}")
    print(f"{z:14s} {st.mean(T[z][t] for t in pts):5.1f}  {st.mean(C[z][t] for t in pts):5.1f}  {st.mean(err):+5.1f} | "
          f"{sum(x < -0.3 for x in err)/len(err):5.0%}  {sum(x > 1 for x in err)/len(err):4.0%}  {sum(x > 2 for x in err)/len(err):4.0%} | {dh:6.0f} | "
          f"{share[z]/len(hm):11.0%}  {alone[z]:5d} | " + " | ".join(per))

# Montées brusques sans hausse de consigne (dérogation locale / appoint)
print("\n#### Montées >= 1,5 °C en <= 75 min sans hausse de consigne")
for z in ZONES:
    pts = sorted(t for t in T[z] if t in C[z])
    i = 0; ev = []
    while i < len(pts):
        t = pts[i]
        for j in range(i + 1, min(i + 76, len(pts))):
            u = pts[j]
            if T[z][u] - T[z][t] >= 1.5 and C[z][u] <= C[z][t]:
                # durée au-dessus de C+1,5 ensuite
                k = j
                while k < len(pts) and T[z][pts[k]] > C[z][pts[k]] + 1.5:
                    k += 1
                ev.append((t, T[z][t], u, T[z][u], C[z][t], (pts[min(k, len(pts)-1)] - u) / 60, max(T[z][pts[m]] for m in range(j, min(k + 1, len(pts))))))
                i = k; break
        i += 1
    for t, a, u, b, c, dur, mx in ev:
        print(f"{z:14s} {time.strftime('%d/%m %H:%M', time.localtime(t))} {a:.1f} -> {time.strftime('%H:%M', time.localtime(u))} {b:.1f} (consigne {c:.1f}), reste > C+1,5 pendant {dur:.0f} min, max {mx:.1f}")

# Matins / soirs : T à des heures clés
print("\n#### T à 06:30 et 19:00 (jours de semaine) et 09:00 (week-end)")
def at(z, t):
    for d in range(0, 600, 60):
        if t + d in T[z]:
            return T[z][t + d]
    return float("nan")
d = dt.date.fromtimestamp(Z0)
while dt.datetime.combine(d, dt.time()).timestamp() < A1:
    base = dt.datetime.combine(d, dt.time())
    wk = d.weekday() < 5
    hs = [(6, 30), (19, 0)] if wk else [(9, 0), (19, 0)]
    for h, m in hs:
        t = int((base + dt.timedelta(hours=h, minutes=m)).timestamp()) // 60 * 60
        if Z0 <= t < A1:
            print(f"{d:%a %d/%m} {h:02d}:{m:02d} ext {ext.get(t, float('nan')):5.1f} | " + " ".join(f"{z[:6]} {at(z, t):4.1f}/{C[z].get(t, float('nan')):4.1f}" for z in ZONES))
    d += dt.timedelta(days=1)

# Nuits
print("\n#### Nuits 22-05 : brûleur, sans zone sous consigne, programme 'home' (contact fermé) continu max")
for k in range(int(DAYS) + 1):
    s = int(dt.datetime.combine(dt.date.fromtimestamp(Z0) + dt.timedelta(days=k), dt.time(22)).timestamp())
    e = s + 7 * 3600
    if e > A1:
        break
    ts = [t for t in range(s, e, 60) if t in burner]
    b = sum(heat(t) for t in ts); nz = sum(heat(t) and not asking.get(t) for t in ts)
    mx = cur = 0
    for t in ts:
        cur = cur + 1 if prog.get(t) == "home" else 0
        mx = max(mx, cur)
    who = defaultdict(int)
    for t in ts:
        if heat(t):
            for z in asking.get(t, []):
                who[z] += 1
    print(f"nuit {dk(s)}: brûleur {b} min, sans zone en demande {nz}, 'home' continu max {mx} min, ext {st.mean(ext[t] for t in ts if t in ext):.1f} ; zones en demande (min brûleur) : " + ", ".join(f"{z} {v}" for z, v in sorted(who.items(), key=lambda x: -x[1])[:4]))

# Circulateur vs ext et hors-gel
frost = bs("binary_sensor.vicare_frost_protection_active")
print("\n#### Circulateur selon T ext (14/11 -> maintenant), et hors-gel")
bins = [(-10, -3), (-3, 0), (0, 3), (3, 6), (6, 10), (10, 20)]
for a, b in bins:
    ts = [t for t in burner if t in ext and a <= ext[t] < b]
    if not ts: continue
    print(f"ext {a:3d}..{b:3d} : {len(ts):5d} min, circulateur {sum(pon(t) for t in ts)/len(ts):4.0%}, sans brûleur {sum(pon(t) and not on(t) for t in ts)/len(ts):4.0%}, hors-gel actif {sum(frost.get(t,0)>=0.5 for t in ts)/len(ts):4.0%}, brûleur {sum(on(t) for t in ts)/len(ts):4.0%}")
fz = sorted(t for t in frost if frost[t] >= 0.5)
print("hors-gel actif minutes :", len(fz), (dk(fz[0]), dk(fz[-1])) if fz else "")
