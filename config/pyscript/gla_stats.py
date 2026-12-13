"""Statistiques de la Mercedes GLA 200 d (km, carburant, pleins) pour Jarvis.

Source : Prometheus (jamais la base recorder). Bilans par jour dans /config/gla_stats.json.
Le carburant vient du niveau du réservoir (%), bruité au jour le jour : la moyenne L/100 km
n'a de sens que sur plusieurs centaines de kilomètres. Une hausse d'au moins 8 points = plein.
Les jours du 05/07 au 05/11/2026 (est=1) ont été importés depuis les statistiques longues de HA.
"""

PROM = "http://192.168.1.10:9090"
STORE = "/config/gla_stats.json"
FIRST_DAY = "2026-11-06"
TANK_L = 50                      # réservoir de série du GLA X156 200 d
VIN = "wdc1569081j634452"


@pyscript_executor
def gla_compute(prom, store_path, todo, tank):
    import json
    import os
    import urllib.parse
    import urllib.request

    vin = "wdc1569081j634452"

    def series(q, a, b):
        url = prom + "/api/v1/query_range?" + urllib.parse.urlencode({"query": q, "start": a, "end": b, "step": 300})
        with urllib.request.urlopen(url, timeout=60) as r:
            res = json.load(r)["data"]["result"]
        return {int(float(t)): float(v) for s in res for t, v in s["values"]}

    try:
        with open(store_path, encoding="utf-8") as f:
            store = json.load(f)
    except (OSError, ValueError):
        store = {}

    for day, start, end in todo:
        odo = series('hass_sensor_distance_km{entity="sensor.%s_odometer"}' % vin, start - 600, end)
        lvl = series('hass_sensor_power_factor_percent{entity="sensor.%s_fuel_level"}' % vin, start - 600, end)
        ts = [t for t in sorted(odo) if t in lvl]
        if len(ts) < 2:
            continue
        km = used = fill = 0.0
        fills = 0
        for a, b in zip(ts, ts[1:]):
            if b <= start:
                continue
            km += max(0.0, odo[b] - odo[a])
            delta = lvl[b] - lvl[a]
            if delta >= 8:
                fill += delta
                fills += 1
            else:
                used -= delta
        store[day] = {"km": round(km, 1), "l": round(used * tank / 100, 2),
                      "fill": round(fill * tank / 100, 1), "fills": fills}

    if todo:
        tmp = store_path + ".tmp"
        with open(tmp, "w", encoding="utf-8") as f:
            json.dump(store, f, sort_keys=True)
        os.replace(tmp, store_path)
    return store


def _gsum(rows, key):
    total = 0.0
    for r in rows:
        total += r[key] or 0
    return total


def _l100(rows):
    km, litres = _gsum(rows, "km"), _gsum(rows, "l")
    return round(litres / km * 100, 1) if km >= 300 and litres > 0 else None


def _gla_tips(days):
    tips = []
    bars = []
    for wheel in ("front_left", "front_right", "rear_left", "rear_right"):
        try:
            bars.append(float(state.get(f"sensor.{VIN}_tire_pressure_{wheel}")) / 100)
        except (TypeError, ValueError, NameError):
            pass
    if len(bars) == 4:
        low, high = f"{min(bars):.2f}".replace(".", ","), f"{max(bars):.2f}".replace(".", ",")
        if max(bars) - min(bars) >= 0.15 or min(bars) < 2.2:
            tips.append(f"Pression des pneus inégale ou basse ({low} à {high} bar) : comparer à l'étiquette de portière, à froid.")
        else:
            tips.append(f"Pression des pneus homogène ({low} à {high} bar).")
    for suffix, text in (("low_wash_water_warning", "Lave-glace à compléter."),
                         ("low_coolant_level_warning", "Niveau de liquide de refroidissement bas."),
                         ("low_brake_fluid_warning", "Niveau de liquide de frein bas."),
                         ("tire_warning", "Alerte pneus active.")):
        try:
            if state.get(f"binary_sensor.{VIN}_{suffix}") == "on":
                tips.append(text)
        except NameError:
            pass
    recent = _l100(days[-30:])
    older = _l100(days[-90:-30])
    if recent and older:
        tips.append(f"Consommation des 30 derniers jours : {recent} L/100 km, contre {older} sur les 60 jours précédents.".replace(".", ",", 2))
    return tips


def _gla_publish(store):
    days = [dict(store[d], d=d) for d in sorted(store)]
    if not days:
        return
    base = {"state_class": "measurement"}
    state.set("sensor.gla_jour_km", days[-1]["km"], dict(base, unit_of_measurement="km", friendly_name="GLA distance du jour", icon="mdi:map-marker-distance"))
    avg = _l100(days[-30:])
    if avg is not None:
        state.set("sensor.gla_conso_30_jours", avg, dict(base, unit_of_measurement="L/100km", friendly_name="GLA consommation 30 jours", icon="mdi:gas-station"))
    months, years = {}, {}
    for r in days:
        months.setdefault(r["d"][:7], []).append(r)
        years.setdefault(r["d"][:4], []).append(r)

    def group(rows):
        return {"n": len(rows), "from": rows[0]["d"], "km": round(_gsum(rows, "km")), "l": round(_gsum(rows, "l")),
                "fill": round(_gsum(rows, "fill")), "fills": round(_gsum(rows, "fills")), "l100": _l100(rows)}

    monthly, yearly = [], []
    for m in sorted(months):
        monthly.append(dict(group(months[m]), m=m))
    for y in sorted(years):
        yearly.append(dict(group(years[y]), y=y))
    fills = []
    for r in days:
        if r["fills"]:
            fills.append({"d": r["d"], "l": r["fill"]})
    state.set("sensor.gla_statistiques", len(days), {
        "friendly_name": "GLA statistiques", "icon": "mdi:chart-bar",
        "days": days[-60:], "months": monthly[-36:], "years": yearly, "fills": fills[-10:], "tips": _gla_tips(days),
        "maj": datetime.datetime.now().isoformat(timespec="minutes"),
    })


@service
def gla_stats_update(full=False):
    now = dt_util.now()
    today = now.date()
    store = gla_compute(PROM, STORE, [], TANK_L)
    day, todo = datetime.date.fromisoformat(FIRST_DAY), []
    while day <= today:
        if full or day.isoformat() not in store or (today - day).days < 2:
            start = dt_util.start_of_local_day(day)
            end = dt_util.start_of_local_day(day + datetime.timedelta(days=1))
            todo.append((day.isoformat(), int(start.timestamp()), int(min(end, now).timestamp())))
        day += datetime.timedelta(days=1)
    _gla_publish(gla_compute(PROM, STORE, todo, TANK_L))


@time_trigger("startup", "cron(7,22,37,52 * * * *)")
def gla_stats_timer():
    try:
        gla_stats_update()
    except Exception as err:
        log.error(f"gla_stats : {err}")


import datetime
from homeassistant.util import dt as dt_util
