"""
Planification Evohome — synchronisation API Honeywell → HA
===========================================================

Récupère les planifications hebdomadaires de chaque zone Evohome
et les stocke dans /config/evohome_schedules.json.

Services exposés :
  pyscript.evohome_fetch_schedules  — synchronisation manuelle ou via dashboard
  pyscript.evohome_reset_zone       — annule l'override d'une zone (entity_id requis)
  pyscript.evohome_set_zone_schedule — remplace le planning d'une zone (zone_name, schedule) ;
                                       7 jours requis, jours FR (min./capitalisés, accents tolérés)
                                       ou EN minuscules ; erreur → log + notification + exception

Sensor mis à jour :
  sensor.evohome_schedule_status   — "ok" / "error" + attributs (zones, fetched_at)

Déclenchements automatiques :
  - 90s après le démarrage HA
  - Chaque nuit à 4h00

Config requise dans configuration.yaml :
  pyscript:
    allow_all_imports: true
    apps:
      evohome_schedule:
        username: !secret evohome_username
        password: !secret evohome_password
"""

import json
import re
import unicodedata
from datetime import datetime

SCHEDULE_FILE = "/config/evohome_schedules.json"
STATUS_SENSOR = "sensor.evohome_schedule_status"

_DAYS_EN_FR = {
    "Monday": "Lundi", "Tuesday": "Mardi", "Wednesday": "Mercredi",
    "Thursday": "Jeudi", "Friday": "Vendredi",
    "Saturday": "Samedi", "Sunday": "Dimanche",
}
_DAYS_NUM_FR = {
    0: "Lundi", 1: "Mardi", 2: "Mercredi", 3: "Jeudi",
    4: "Vendredi", 5: "Samedi", 6: "Dimanche",
}
_DAYS_FR_NUM = {v: k for k, v in _DAYS_NUM_FR.items()}

# Valeurs attendues par evohomeasync2 (enum DayOfWeek, snake_case) dans l'ordre lundi→dimanche
_DAYS_API = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"]
_DAYS_FR_BY_API = dict(zip(_DAYS_API, ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"]))
# Alias acceptés en entrée (après mise en minuscules et suppression des accents)
_DAY_ALIASES = {
    "lundi": "monday", "mardi": "tuesday", "mercredi": "wednesday", "jeudi": "thursday",
    "vendredi": "friday", "samedi": "saturday", "dimanche": "sunday",
    "monday": "monday", "tuesday": "tuesday", "wednesday": "wednesday", "thursday": "thursday",
    "friday": "friday", "saturday": "saturday", "sunday": "sunday",
}
_TIME_RE = re.compile(r"^(\d{1,2}):(\d{2})(?::00)?$")
_MAX_SWITCHPOINTS = 6          # limite Honeywell par jour
_TEMP_MIN, _TEMP_MAX = 5.0, 35.0


def _normalise_schedule(raw) -> dict:
    """Convertit le schedule Honeywell en {jour_fr: [{time: HH:MM, temp: float}]}.

    Supporte les deux formats :
    - evohomeasync2 2.x : list directe, clés snake_case (day_of_week, heat_setpoint, time_of_day)
    - evohomeasync2 0.x/1.x : dict avec dailySchedules, clés camelCase
    """
    result = {}
    # Nouveau format 2.x : liste directe ; ancien format : dict avec dailySchedules
    if isinstance(raw, list):
        daily = raw
    else:
        daily = raw.get("dailySchedules") or raw.get("DailySchedules") or []

    for day_entry in daily:
        day_raw = (
            day_entry.get("day_of_week")
            or day_entry.get("dayOfWeek")
            or day_entry.get("DayOfWeek", 0)
        )
        if isinstance(day_raw, int):
            day_fr = _DAYS_NUM_FR.get(day_raw, str(day_raw))
        else:
            day_fr = _DAYS_EN_FR.get(str(day_raw), str(day_raw))

        switchpoints = day_entry.get("switchpoints") or day_entry.get("Switchpoints") or []
        slots = []
        for sp in switchpoints:
            t = (
                sp.get("time_of_day")
                or sp.get("timeOfDay")
                or sp.get("TimeOfDay", "00:00:00")
            )
            temp = (
                sp.get("heat_setpoint")
                or sp.get("heatSetpoint")
                or sp.get("HeatSetpoint")
                or sp.get("temperature", 0.0)
            )
            slots.append({"time": str(t)[:5], "temp": float(temp)})

        result[day_fr] = sorted(slots, key=lambda s: s["time"])
    return result


async def _get_zone(zone_name: str):
    """Trouve l'objet zone evohomeasync2 par son nom.

    Essaie d'abord le broker HA (session existante), puis crée un nouveau client
    en fallback. Supporte evohomeasync2 0.x (cancel_temp_override) et 1.x+ (reset_mode).
    """
    # Broker HA — réutilise la session authentifiée de l'intégration evohome
    broker = hass.data.get("evohome")
    if broker:
        try:
            tcs = broker.tcs
            zones_iter = tcs.zones.values() if isinstance(tcs.zones, dict) else iter(tcs.zones)
            for zone in zones_iter:
                name = getattr(zone, "name", "") or getattr(zone, "Name", "")
                if name == zone_name:
                    log.info(f"evohome: zone '{name}' trouvée via broker HA")
                    return zone
        except Exception as e:
            raise RuntimeError(f"evohome: broker inaccessible ({e})")

    raise ValueError(f"Zone '{zone_name}' introuvable — broker evohome non disponible")


async def _iter_zones():
    """Retourne la liste des zones via le broker HA (session existante).

    pyscript ne supporte pas yield dans les async generators — on retourne une liste.
    evohomeasync2 2.x requiert un AbstractTokenManager pour créer un nouveau client,
    donc le fallback direct n'est plus possible : on s'appuie exclusivement sur le broker HA.
    """
    broker = hass.data.get("evohome")
    if broker:
        try:
            tcs = broker.tcs
            zones = tcs.zones.values() if isinstance(tcs.zones, dict) else list(tcs.zones)
            return list(zones)
        except Exception as e:
            log.warning(f"evohome_schedule: broker inaccessible ({e})")

    raise RuntimeError(
        "Broker evohome HA non disponible — intégration evohome démarrée ?"
    )


async def _do_fetch() -> int:
    """Cœur du fetch — retourne le nombre de zones récupérées."""
    zones_data = {}

    for zone in await _iter_zones():
        name = getattr(zone, "name", None) or getattr(zone, "Name", str(zone))
        zone_id = str(
            getattr(zone, "id", None)
            or getattr(zone, "zoneId", None)
            or getattr(zone, "zone_id", "?")
        )
        try:
            getter = getattr(zone, "get_schedule", None)
            raw = await getter() if callable(getter) else getattr(zone, "schedule", {})
            parsed = _normalise_schedule(raw)
            zones_data[name] = {"zone_id": zone_id, "name": name, "schedule": parsed}
            log.info(f"evohome_schedule: '{name}' — {len(parsed)} jours")
        except Exception as e:
            log.warning(f"evohome_schedule: zone '{name}' — {e}")

    payload = {
        "fetched_at": datetime.now().isoformat(),
        "zones_count": len(zones_data),
        "zones": zones_data,
    }
    # pyscript ≥ 3.0 n'expose plus open() : l'écriture se fait en Python natif
    # dans le pool d'exécution (fonction @pyscript_executor).
    _write_json(SCHEDULE_FILE, payload)

    _create_schedule_sensors(zones_data)
    return len(zones_data)


@pyscript_executor
def _write_json(path, payload):
    """Écrit payload en JSON (UTF-8) — exécuté hors boucle d'événements."""
    import json as _json
    with open(path, "w", encoding="utf-8") as f:
        _json.dump(payload, f, indent=2, ensure_ascii=False)


def _zone_slug(name: str) -> str:
    """Convertit un nom de zone Honeywell en slug HA (ex: 'Salle à manger' → 'salle_a_manger')."""
    import re
    import unicodedata
    n = unicodedata.normalize("NFKD", name)
    n = "".join([c for c in n if not unicodedata.combining(c)])
    return re.sub(r"[^a-z0-9]+", "_", n.lower()).strip("_")


def _create_schedule_sensors(zones_data: dict) -> None:
    """Crée un sensor HA par zone avec le planning hebdomadaire en attribut."""
    ts = datetime.now().isoformat()
    for name, zone_data in zones_data.items():
        sensor_id = f"sensor.evohome_sched_{_zone_slug(name)}"
        state.set(
            sensor_id,
            value="ok",
            new_attributes={
                "schedule": zone_data["schedule"],
                "zone_name": name,
                "fetched_at": ts,
                "friendly_name": f"Planning {name}",
                "icon": "mdi:calendar-week",
            },
        )


@service
async def evohome_fetch_schedules():
    """Synchronise les planifications Evohome depuis l'API Honeywell."""
    try:
        n = await _do_fetch()
        state.set(
            STATUS_SENSOR,
            value="ok",
            new_attributes={
                "fetched_at": datetime.now().isoformat(),
                "zones_count": n,
                "friendly_name": "Evohome Planification",
                "icon": "mdi:calendar-check",
            },
        )
        log.info(f"evohome_schedule: {n} zones sauvegardées dans {SCHEDULE_FILE}")
    except Exception as exc:
        log.error(f"evohome_schedule: {exc}")
        state.set(
            STATUS_SENSOR,
            value="error",
            new_attributes={
                "error": str(exc),
                "friendly_name": "Evohome Planification",
                "icon": "mdi:calendar-alert",
            },
        )


@service
async def evohome_reset_zone(entity_id=None):
    """Annule l'override d'une zone Evohome et retourne au planning."""
    if not entity_id:
        raise ValueError("entity_id requis (ex: climate.salon)")

    # Nom de zone depuis l'état HA — gère les décalages entity_id/nom (ex: chambre_amis → Ch Amis)
    attrs = state.getattr(entity_id) or {}
    zone_name = attrs.get("friendly_name") or entity_id.split(".", 1)[-1].replace("_", " ").title()

    try:
        zone = await _get_zone(zone_name)
        # evohomeasync2 2.x : reset() / 1.x : reset_mode() / 0.x : cancel_temp_override()
        reset_fn = (
            getattr(zone, "reset", None)
            or getattr(zone, "reset_mode", None)
            or getattr(zone, "cancel_temp_override", None)
        )
        if not reset_fn:
            raise ValueError(f"Aucune méthode reset sur la zone '{zone_name}' (attrs: {[a for a in dir(zone) if not a.startswith('_')]})")
        await reset_fn()
        log.info(f"evohome: zone '{zone_name}' réinitialisée au planning")
    except Exception as exc:
        log.error(f"evohome_reset_zone: {exc}")
        raise


@time_trigger("startup")
async def _startup_fetch():
    """Récupère les planifications 90s après le démarrage HA."""
    await task.sleep(90)
    await evohome_fetch_schedules()


@time_trigger("cron(0 4 * * *)")
async def _daily_fetch():
    """Mise à jour automatique chaque nuit à 4h."""
    await evohome_fetch_schedules()


def _norm_day_key(key) -> str:
    """'Mércredi ' → 'mercredi' (minuscules, sans accents ni espaces)."""
    decomposed = unicodedata.normalize("NFKD", str(key))
    return "".join([c for c in decomposed if not unicodedata.combining(c)]).strip().lower()


def _schedule_to_api(schedule: dict) -> list:
    """Convertit {jour: [{time, temp}]} → format API evohomeasync2 3.x.

    Jours acceptés : français (minuscules ou capitalisés, accents tolérés) ou anglais minuscules.
    Les 7 jours sont obligatoires. day_of_week est envoyé comme valeur de l'enum DayOfWeek
    ('monday'…'sunday'), que la bibliothèque convertit ensuite en 'Monday'…'Sunday' pour Honeywell.
    Lève ValueError avec un message explicite si le dictionnaire est invalide.
    """
    if not isinstance(schedule, dict):
        raise ValueError("schedule doit être un dictionnaire {jour: [{time, temp}, ...]}")

    by_day = {}
    for key, slots in schedule.items():
        day = _DAY_ALIASES.get(_norm_day_key(key))
        if day is None:
            raise ValueError(
                f"Jour inconnu '{key}' (attendu : lundi…dimanche ou monday…sunday)"
            )
        if day in by_day:
            raise ValueError(f"Jour en double dans le planning : '{key}'")
        by_day[day] = slots

    missing = [_DAYS_FR_BY_API[d] for d in _DAYS_API if d not in by_day]
    if missing:
        raise ValueError(f"Jours manquants dans le planning (les 7 sont requis) : {', '.join(missing)}")

    result = []
    for day in _DAYS_API:
        label = _DAYS_FR_BY_API[day]
        slots = by_day[day]
        if not isinstance(slots, list) or not slots:
            raise ValueError(f"{label} : au moins un créneau requis")
        if len(slots) > _MAX_SWITCHPOINTS:
            raise ValueError(f"{label} : {len(slots)} créneaux, maximum {_MAX_SWITCHPOINTS}")
        switchpoints = []
        seen = set()
        for sp in slots:
            if not isinstance(sp, dict) or "time" not in sp or "temp" not in sp:
                raise ValueError(f"{label} : créneau invalide {sp!r} (attendu {{time: 'HH:MM', temp: °C}})")
            m = _TIME_RE.match(str(sp["time"]).strip())
            if not m:
                raise ValueError(f"{label} : heure invalide '{sp['time']}' (format HH:MM)")
            hh, mm = int(m.group(1)), int(m.group(2))
            if hh > 23 or mm > 59 or mm % 10 != 0:
                raise ValueError(
                    f"{label} : heure '{sp['time']}' refusée (0-23h, minutes par pas de 10)"
                )
            try:
                temp = float(sp["temp"])
            except (TypeError, ValueError):
                raise ValueError(f"{label} : température invalide '{sp['temp']}'")
            if not (_TEMP_MIN <= temp <= _TEMP_MAX):
                raise ValueError(
                    f"{label} : température {temp} hors limites ({_TEMP_MIN}–{_TEMP_MAX} °C)"
                )
            tod = f"{hh:02d}:{mm:02d}:00"
            if tod in seen:
                raise ValueError(f"{label} : deux créneaux à {tod[:5]}")
            seen.add(tod)
            switchpoints.append({"time_of_day": tod, "heat_setpoint": temp})
        switchpoints.sort(key=lambda s: s["time_of_day"])
        result.append({"day_of_week": day, "switchpoints": switchpoints})
    return result


@service
async def evohome_set_zone_schedule(zone_name=None, schedule=None):
    """Met à jour la planification complète d'une zone Evohome.

    zone_name : nom de la zone tel qu'affiché dans l'app Evohome (ex: 'Ch Amis')
    schedule  : dict {jour: [{time: 'HH:MM', temp: float}]} — les 7 jours sont requis
                (jours en français minuscules/capitalisés, accents tolérés, ou anglais minuscules)

    Échec (planning invalide, API refusée ou tâche Honeywell en échec) : log d'erreur,
    notification persistante et exception propagée — jamais de « succès » silencieux.
    """
    if not zone_name or schedule is None:
        raise ValueError("zone_name et schedule requis")

    try:
        api_schedule = _schedule_to_api(schedule)
        zone = await _get_zone(zone_name)

        set_fn = getattr(zone, "set_schedule", None)
        if not set_fn:
            raise ValueError(
                f"Pas de méthode set_schedule sur '{zone_name}' "
                f"(attrs: {[a for a in dir(zone) if not a.startswith('_')]})"
            )

        comm_task = await set_fn(api_schedule)
        # Honeywell accepte le PUT puis exécute une « comm task » vers la passerelle :
        # on attend son succès (le PUT seul ne prouve pas que le planning est appliqué).
        # Interrogation explicite (max ~90 s) : pyscript ne se prête pas à asyncio.wait_for.
        if comm_task is not None and hasattr(comm_task, "get_state"):
            final_state = None
            for _ in range(30):
                ct_state = str(await comm_task.get_state()).lower()
                if ct_state == "succeeded":
                    final_state = ct_state
                    break
                if ct_state == "failed":
                    raise RuntimeError("la tâche Honeywell (comm task) a échoué")
                await task.sleep(3)
            if final_state != "succeeded":
                raise TimeoutError("la tâche Honeywell n'a pas abouti en 90 s")
    except Exception as err:
        msg = f"Planning Evohome '{zone_name}' NON appliqué : {type(err).__name__}: {err}"
        log.error(f"evohome: {msg}")
        persistent_notification.create(
            title="Evohome — échec de mise à jour du planning",
            message=msg,
            notification_id=f"evohome_set_schedule_{_zone_slug(str(zone_name))}",
        )
        raise

    log.info(f"evohome: schedule '{zone_name}' mis à jour ({len(api_schedule)} jours)")
    await evohome_fetch_schedules()


@service
async def evohome_update_heat_demand():
    """Crée/met à jour sensor.evohome_deficit_<zone> + classement temps réel.

    heat_demand non exposé par evohomeasync2 2.x → proxy déficit (consigne − réel).
    Valeur positive = zone en retard sur sa consigne. 0 = satisfaite ou système éteint.
    """
    ts = datetime.now().isoformat()
    zones = await _iter_zones()
    n_active = 0
    deficits = {}  # {name: deficit}

    for zone in zones:
        name = getattr(zone, "name", None) or getattr(zone, "Name", str(zone))
        slug = _zone_slug(name)
        sensor_id = f"sensor.evohome_deficit_{slug}"

        try:
            status_dict = zone.status if isinstance(zone.status, dict) else {}
            t_real = (status_dict.get("temperature_status") or {}).get("temperature")
            t_set = (status_dict.get("setpoint_status") or {}).get("target_heat_temperature")

            if t_real is not None and t_set is not None:
                deficit = round(max(0.0, float(t_set) - float(t_real)), 1)
                calling = deficit > 0.3
                deficits[name] = deficit
                if calling:
                    n_active += 1
                state.set(
                    sensor_id,
                    value=deficit,
                    new_attributes={
                        "unit_of_measurement": "°C",
                        "state_class": "measurement",
                        "zone_name": name,
                        "friendly_name": f"Déficit {name}",
                        "icon": "mdi:thermometer-alert" if calling else "mdi:thermometer-check",
                        "calling_for_heat": calling,
                        "current_temperature": t_real,
                        "target_temperature": t_set,
                        "updated_at": ts,
                    },
                )
            else:
                deficits[name] = 0.0
                state.set(sensor_id, value="unavailable",
                          new_attributes={"zone_name": name,
                                          "friendly_name": f"Déficit {name}"})
        except Exception as e:
            log.warning(f"evohome_deficit: zone '{name}' — {e}")

    # Classement temps réel — zones triées par déficit décroissant
    ranked = sorted(deficits.items(), key=lambda x: x[1], reverse=True)
    top_name = ranked[0][0] if ranked else "—"
    top_val = ranked[0][1] if ranked else 0.0
    ranked_str = ", ".join([f"{n}:{v}°C" for n, v in ranked if v > 0.3])

    state.set(
        "sensor.evohome_deficit_ranking",
        value=round(top_val, 1),
        new_attributes={
            "unit_of_measurement": "°C",
            "top_zone": top_name,
            "zones_in_deficit": n_active,
            "ranking": ranked_str or "Aucune zone en déficit",
            "friendly_name": "Déficit max Evohome",
            "icon": "mdi:thermometer-alert" if top_val > 0.3 else "mdi:thermometer-check",
            "updated_at": ts,
        },
    )

    log.info(f"evohome_deficit: {n_active}/{len(zones)} zones en déficit — max: {top_name} ({top_val}°C)")


@service
async def evohome_deficit_history_stats(hours=None):
    """Analyse l'historique des déficits sur les N dernières heures.

    Calcule par zone :
    - déficit moyen (proxy intensité)
    - heures passées en déficit (proxy durée)
    - déficit max enregistré

    Résultat dans sensor.evohome_deficit_history.
    Appeler après une période de chauffe significative (minimum 24h).
    """
    if hours is None:
        hours = 168  # 1 semaine par défaut

    slugs = [
        ("Hall Entree", "hall_entree"), ("WC Bas", "wc_bas"), ("Salon", "salon"),
        ("Salle a manger", "salle_a_manger"), ("Cuisine", "cuisine"),
        ("Hall Nuit", "hall_nuit"), ("Polyvalent", "polyvalent"),
        ("Ch Emma", "ch_emma"), ("Ch Louis", "ch_louis"),
        ("Bureau Fabien", "bureau_fabien"), ("Ch Amis", "ch_amis"),
        ("Salle de Bain", "salle_de_bain"),
    ]

    stats = {}
    INTERVAL_H = 3 / 60  # poll toutes les 3 min = 0.05h par mesure

    for name, slug in slugs:
        sensor_id = f"sensor.evohome_deficit_{slug}"
        try:
            history = hass.states.async_all(sensor_id)
        except Exception:
            history = []

        values = []
        try:
            # Récupère l'historique via recorder
            from homeassistant.components.recorder import get_instance
            from homeassistant.components.recorder.history import get_significant_states
            from datetime import timedelta
            start = datetime.now() - timedelta(hours=int(hours))
            recorder = get_instance(hass)
            hist = await recorder.async_add_executor_job(
                get_significant_states,
                hass, start, None, [sensor_id], None, True, False, False
            )
            entries = hist.get(sensor_id, [])
            for entry in entries:
                try:
                    values.append(float(entry.state))
                except (ValueError, TypeError):
                    pass
        except Exception as e:
            log.warning(f"evohome_deficit_stats: {name} history error — {e}")

        if values:
            nonzero = [v for v in values if v > 0.3]
            stats[name] = {
                "avg_deficit": round(sum(values) / len(values), 2),
                "max_deficit": round(max(values), 1),
                "hours_in_deficit": round(len(nonzero) * INTERVAL_H, 1),
                "pct_time_in_deficit": round(len(nonzero) / len(values) * 100),
            }
        else:
            stats[name] = {"avg_deficit": 0, "max_deficit": 0, "hours_in_deficit": 0, "pct_time_in_deficit": 0}

    # Classement par heures en déficit (durée) et par déficit moyen (intensité)
    by_duration = sorted(stats.items(), key=lambda x: x[1]["hours_in_deficit"], reverse=True)
    by_intensity = sorted(stats.items(), key=lambda x: x[1]["avg_deficit"], reverse=True)

    ranking_duration = ", ".join([f"{n}:{v['hours_in_deficit']}h" for n, v in by_duration[:5] if v["hours_in_deficit"] > 0])
    ranking_intensity = ", ".join([f"{n}:{v['avg_deficit']}°C" for n, v in by_intensity[:5] if v["avg_deficit"] > 0])

    state.set(
        "sensor.evohome_deficit_history",
        value=by_duration[0][0] if by_duration and by_duration[0][1]["hours_in_deficit"] > 0 else "—",
        new_attributes={
            "period_hours": hours,
            "top_duration": ranking_duration or "Pas encore de données",
            "top_intensity": ranking_intensity or "Pas encore de données",
            "full_stats": str(stats),
            "friendly_name": "Analyse déficits Evohome",
            "icon": "mdi:chart-bar",
            "updated_at": datetime.now().isoformat(),
        },
    )
    log.info(f"evohome_deficit_stats: analyse {hours}h — top durée: {ranking_duration}")


@time_trigger("period(now, 3min)")
async def _demand_poll():
    """Rafraîchit les déficits thermiques toutes les 3 minutes."""
    await evohome_update_heat_demand()


