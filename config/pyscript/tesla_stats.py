"""Statistiques de la voiture (km, consommation, préchauffage, recharge) pour Jarvis.

Source : Prometheus (séries brutes de HA), jamais la base recorder.
Résultats : /config/tesla_stats.json (un bilan par jour, conservé indéfiniment),
sensor.tesla_jour_* (repris par Prometheus) et sensor.tesla_statistiques (attributs pour Jarvis).

Les jours du 05/07 au 05/11/2026 (marqués est=1) ont été importés une fois depuis les statistiques
longues de HA : km et recharge exacts, consommation estimée, préchauffage et part solaire inconnus.

Les valeurs Tesla restent figées quand la voiture dort : le préchauffage est donc mesuré
du démarrage de la climatisation au départ, jamais d'après la durée affichée « allumée ».
"""

PROM = "http://192.168.1.10:9090"
STORE = "/config/tesla_stats.json"
FIRST_DAY = "2026-11-06"          # première journée complète dans Prometheus
RECOMPUTE_DAYS = 2                # les jours récents sont recalculés, les anciens figés
P1 = "sensor.p1_meter_3c39e7284d28_active_power"


@pyscript_executor
def compute_days(prom, store_path, todo):
    """todo : liste de (date, début, fin, matin_début, matin_fin) en secondes epoch."""
    import json
    import os
    import urllib.parse
    import urllib.request

    STEP = 60
    car = 'entity="sensor.f_r_i_d_a_y_%s"'
    queries = {
        "odo": "hass_sensor_distance_km{%s}" % (car % "odometre"),
        "rem": "hass_sensor_energy_storage_kwh{%s}" % (car % "energy_remaining"),
        "pw": "hass_sensor_power_kw{%s}" % (car % "puissance_du_chargeur"),
        "wall": 'hass_sensor_power_w{entity="sensor.power_tesla"}',
        "grid": 'hass_sensor_power_w{entity="sensor.p1_meter_3c39e7284d28_active_power"}',
        "clim": 'max(hass_climate_mode{entity="climate.f_r_i_d_a_y_climatisation",mode!="off"})',
        "text": "hass_sensor_temperature_celsius{%s}" % (car % "temperature_exterieure"),
        "house": 'hass_sensor_temperature_celsius{entity="sensor.vicare_outside_temperature"}',
    }

    def series(q, a, b):
        url = prom + "/api/v1/query_range?" + urllib.parse.urlencode({"query": q, "start": a, "end": b, "step": STEP})
        with urllib.request.urlopen(url, timeout=60) as r:
            res = json.load(r)["data"]["result"]
        return {int(float(t)): float(v) for s in res for t, v in s["values"]}

    try:
        with open(store_path, encoding="utf-8") as f:
            store = json.load(f)
    except (OSError, ValueError):
        store = {}

    for day, start, end, am_start, am_end in todo:
        S = {k: series(q, start - 600, end) for k, q in queries.items()}
        odo, rem, pw, wall, grid, clim = S["odo"], S["rem"], S["pw"], S["wall"], S["grid"], S["clim"]
        ts = [t for t in sorted(odo) if t in rem]
        if not ts:
            continue
        pairs = list(zip(ts, ts[1:]))

        def charging(t):
            return wall.get(t, 0) > 200 or pw.get(t, 0) > 0

        moving = [i for i, (a, b) in enumerate(pairs) if odo[b] - odo[a] > 0.05]
        trip = set()
        for i in moving:
            trip.update(range(i - 5, i + 6))

        # préchauffage du matin : passage clim arrêtée -> allumée, jusqu'au départ (45 min max)
        pre_idx, pre_bat, pre_wall, sessions = set(), 0.0, 0.0, 0
        moving_set = set(moving)
        i = 1
        while i < len(pairs):
            a, b = pairs[i]
            if am_start <= b < am_end and b >= start and not clim.get(a, 0) and clim.get(b, 0) and i not in moving_set:
                j = i
                while j + 1 < len(pairs) and j - i < 45 and clim.get(pairs[j + 1][1], 0) and (j + 1) not in moving_set:
                    j += 1
                t0, t1 = a, pairs[j][1]
                energy = 0.0
                for k in range(i, j + 1):
                    ka, kb = pairs[k]
                    energy += wall.get(kb, 0) / 1000 * (kb - ka) / 3600
                delta = rem[t1] - rem[t0]
                pre_bat += max(0.0, -delta)
                pre_wall += max(0.0, energy - max(0.0, delta))
                pre_idx.update(range(i, j + 1))
                sessions += 1
                i = j
            i += 1

        km = drive = park = chg = solar = 0.0
        chg_min, temps = 0.0, []
        for i, (a, b) in enumerate(pairs):
            if b <= start:
                continue
            dt_h = (b - a) / 3600
            km += max(0.0, odo[b] - odo[a])
            w = wall.get(b, 0)
            if charging(b):
                chg_min += (b - a) / 60
                chg += w / 1000 * dt_h
                if b in grid:
                    solar += max(0.0, w - max(0.0, grid[b])) / 1000 * dt_h
            if i in moving_set and b in S["text"]:
                temps.append(S["text"][b])
            if i in pre_idx or charging(a) or charging(b):
                continue
            used = rem[a] - rem[b]
            if i in trip:
                drive += used
            else:
                park += used
        house = [v for t, v in S["house"].items() if t > start]
        t_ref = temps or house
        pre = pre_bat + pre_wall
        store[day] = {
            "km": round(km, 1),
            "drive": round(max(0.0, drive), 2),
            "pre": round(pre, 2),
            "pre_bat": round(pre_bat, 2),
            "pre_n": sessions,
            "park": round(max(0.0, park), 2),
            "chg": round(chg, 2),
            "chg_min": round(chg_min),
            "solar": round(min(solar, chg), 2),
            "t": round(sum(t_ref) / len(t_ref), 1) if t_ref else None,
        }

    tmp = store_path + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(store, f, sort_keys=True)
    os.replace(tmp, store_path)
    return store


def _sum(rows, key):
    total = 0.0
    for r in rows:
        total += r[key] or 0
    return total


def _wh_km(rows):
    good = [r for r in rows if r["km"] >= 5 and r["drive"] > 0]
    km = _sum(good, "km")
    return round(_sum(good, "drive") / km * 1000) if km else None


def _tips(days):
    last = days[-30:]
    tips = []
    cold = [r for r in days if not r.get("est") and r["t"] is not None and r["t"] < 3]
    mild = [r for r in days if not r.get("est") and r["t"] is not None and r["t"] >= 7]
    c, m = _wh_km(cold), _wh_km(mild)
    if len(cold) >= 3 and len(mild) >= 3 and c and m and c >= m * 1.05:
        tips.append(f"Sous 3 °C la conduite demande {c} Wh/km contre {m} Wh/km au-dessus de 7 °C (+{round((c / m - 1) * 100)} %).")
    pre = [r for r in last if r["pre_n"]]
    if pre:
        total, bat = _sum(pre, "pre"), _sum(pre, "pre_bat")
        txt = f"Préchauffage du matin : {total / len(pre):.1f} kWh en moyenne sur {len(pre)} matins".replace(".", ",")
        if total > 0 and bat / total > 0.4:
            txt += f", dont {round(bat / total * 100)} % pris sur la batterie. Voiture branchée et départ programmé : il viendrait davantage du secteur."
        else:
            txt += ", surtout depuis la prise : la batterie est préservée."
        tips.append(txt)
    if last:
        park = _sum(last, "park") / len(last)
        if park > 1.0:
            tips.append(f"Pertes à l'arrêt : {park:.1f} kWh par jour. Vérifier la sentinelle, la surchauffe habitacle et les réveils par l'application.".replace(".", ",", 1))
    chg = _sum(last, "chg")
    if chg > 1:
        tips.append(f"Recharge des 30 derniers jours : {round(chg)} kWh, dont environ {round(_sum(last, 'solar') / chg * 100)} % couverts par le solaire au moment de la charge.")
    bars = []
    for wheel in ("avant_gauche", "avant_droit", "arriere_gauche", "arriere_droit"):
        v = state.get(f"sensor.f_r_i_d_a_y_pression_pneu_{wheel}")
        try:
            bars.append(float(v) * 0.0689476)
        except (TypeError, ValueError):
            pass
    if len(bars) == 4:
        if min(bars) < 2.75:
            tips.append(f"Pneu le plus bas à {min(bars):.2f} bar : regonfler (étiquette de portière, environ 2,9 bar à froid).".replace(".", ",", 1))
        else:
            low, high = f"{min(bars):.1f}".replace(".", ","), f"{max(bars):.1f}".replace(".", ",")
            tips.append(f"Pression des pneus correcte ({low} à {high} bar).")
    return tips


def _publish(store):
    days = [dict(store[d], d=d) for d in sorted(store)]
    if not days:
        return
    today = days[-1]
    base = {"state_class": "measurement"}
    for eid, key, unit, name, glyph in (
        ("sensor.tesla_jour_km", "km", "km", "Tesla distance du jour", "mdi:map-marker-distance"),
        ("sensor.tesla_jour_conduite", "drive", "kWh", "Tesla énergie de conduite du jour", "mdi:car-electric"),
        ("sensor.tesla_jour_prechauffage", "pre", "kWh", "Tesla préchauffage du jour", "mdi:car-defrost-front"),
        ("sensor.tesla_jour_pertes", "park", "kWh", "Tesla pertes à l'arrêt du jour", "mdi:sleep"),
        ("sensor.tesla_jour_recharge", "chg", "kWh", "Tesla recharge du jour", "mdi:ev-station"),
        ("sensor.tesla_jour_duree_recharge", "chg_min", "min", "Tesla durée de recharge du jour", "mdi:timer-outline"),
    ):
        state.set(eid, today[key], dict(base, unit_of_measurement=unit, friendly_name=name, icon=glyph))
    week = _wh_km(days[-7:])
    if week is not None:
        state.set("sensor.tesla_conso_7_jours", week,
                  dict(base, unit_of_measurement="Wh/km", friendly_name="Tesla consommation 7 jours", icon="mdi:speedometer"))
    months = {}
    for r in days:
        months.setdefault(r["d"][:7], []).append(r)
    monthly = []
    for m in sorted(months):
        rows = months[m]
        temps = [r["t"] for r in rows if r["t"] is not None]
        measured = [r for r in rows if not r.get("est")]   # mois importés : valeurs inconnues, pas zéro
        monthly.append({"m": m, "n": len(rows), "km": round(_sum(rows, "km")), "drive": round(_sum(rows, "drive")),
                        "pre": round(_sum(measured, "pre"), 1) if measured else None,
                        "park": round(_sum(measured, "park"), 1) if measured else None,
                        "chg": round(_sum(rows, "chg")), "solar": round(_sum(measured, "solar")) if measured else None, "whkm": _wh_km(rows),
                        "t": round(sum(temps) / len(temps), 1) if temps else None})
    years = {}
    for r in days:
        years.setdefault(r["d"][:4], []).append(r)
    yearly = []
    for y in sorted(years):
        rows = years[y]
        yearly.append({"y": y, "n": len(rows), "from": rows[0]["d"], "km": round(_sum(rows, "km")),
                       "used": round(_sum(rows, "drive") + _sum(rows, "pre") + _sum(rows, "park")),
                       "chg": round(_sum(rows, "chg")), "whkm": _wh_km(rows)})
    state.set("sensor.tesla_statistiques", len(days), {
        "friendly_name": "Tesla statistiques", "icon": "mdi:chart-bar",
        "days": days[-60:], "months": monthly[-36:], "years": yearly, "tips": _tips(days),
        "maj": datetime.datetime.now().isoformat(timespec="minutes"),
    })


@service
def tesla_stats_update(full=False):
    """Recalcule les statistiques (full=True : tout l'historique disponible dans Prometheus)."""
    now = dt_util.now()
    today = now.date()
    store = compute_days(PROM, STORE, [])
    day, todo = datetime.date.fromisoformat(FIRST_DAY), []
    while day <= today:
        if full or day.isoformat() not in store or (today - day).days < RECOMPUTE_DAYS:
            start = dt_util.start_of_local_day(day)
            end = dt_util.start_of_local_day(day + datetime.timedelta(days=1))
            todo.append((day.isoformat(), int(start.timestamp()), int(min(end, now).timestamp()),
                         int(start.timestamp()) + 4 * 3600, int(start.timestamp()) + 11 * 3600))
        day += datetime.timedelta(days=1)
    _publish(compute_days(PROM, STORE, todo))


@time_trigger("startup", "cron(*/15 * * * *)")
def tesla_stats_timer():
    try:
        tesla_stats_update()
    except Exception as err:
        log.error(f"tesla_stats : {err}")


import datetime
from homeassistant.util import dt as dt_util
