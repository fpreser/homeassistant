"""Journal des dérogations Evohome (qui change une consigne, quand).

Contexte (2026-12-06) : Fabien veut savoir quand quelqu'un modifie une consigne
ou une tête de radiateur. Ce que le contrôleur Evohome remonte (vérifié sur
l'historique Prometheus : la Salle à manger est passée en « temporary » à
20 °C le 27/11 de 22:30 à 23:00, vue dans HA en moins de 10 min) :
  - une dérogation posée depuis l'appli, le contrôleur ou la molette d'une tête
    HR92 (en général) apparaît dans climate.<zone>.status.setpoint_status :
    setpoint_mode = TemporaryOverride / PermanentOverride (+ until) ;
  - elle tient jusqu'au prochain point de planning (ou l'heure « until »).
Ce que le contrôleur NE remonte PAS : une pression sur la tige / le pointeau de
la vanne, une tête dévissée, une vanne bloquée → voir
sensor.evohome_vanne_suspecte (alerte « radiateur qui ne ferme pas »).

Événements enregistrés (une ligne JSON par événement) dans
/config/evohome_derogations.jsonl — fichier PERSONNEL (heures et présences du
foyer), ignoré par git :
  derogation_debut   zone passée en dérogation (consigne, attendue, until)
  derogation_modif   consigne ou until modifiés pendant une dérogation
  derogation_fin     retour au planning (durée en minutes)
  ecart_consigne     FollowSchedule mais consigne <> planning > 60 min après le
                     dernier point de planning (planning changé, cloud, etc.)
  mode_systeme       mode système Evohome <> Auto (DayOff, Away...) et retour
Chaque événement note qui était à la maison (sensor.home_distance_<prénom> = 0)
et la T extérieure : l'appli Honeywell ne dit pas QUI a modifié, la présence
aide à le deviner.
Push iPhone de Fabien (notify.mobile_app_iphone_16_pro_de_fabien) pour derogation_debut, derogation_modif et
mode_systeme ; pas pour ecart_consigne ni derogation_fin (journal seulement).
Expose sensor.evohome_derogations (nombre d'événements sur 24 h, zones en
dérogation, derniers événements) et écrit dans le journal HA (logbook).
"""

import json
from datetime import datetime
from homeassistant.util import dt as dt_util

FICHIER = "/config/evohome_derogations.jsonl"
PERSONNES = ["fabien", "gillian", "emma", "louis"]
TOLERANCE_MIN = 60      # après un point de planning : le cloud affiche la nouvelle consigne 25-50 min plus tard (mesuré 12/12)
GARDER = 200            # événements gardés en mémoire (relus depuis le fichier)
NOTIFY = "mobile_app_iphone_16_pro_de_fabien"
NOTIFIER = ("derogation_debut", "derogation_modif", "mode_systeme")  # push iPhone

_prev = {}      # zone -> (mode, consigne, until)
_debut = {}     # zone -> datetime de début de dérogation
_ecart = {}     # zone -> True si un écart de consigne a déjà été journalisé
_sys_prev = [None]
_events = []


@pyscript_executor
def _ajouter(chemin, ligne):
    with open(chemin, "a", encoding="utf-8") as f:
        f.write(ligne + "\n")


@pyscript_executor
def _lire_fin(chemin, n):
    try:
        with open(chemin, "r", encoding="utf-8") as f:
            return f.read().splitlines()[-n:]
    except FileNotFoundError:
        return []


def _zones():
    out = []
    for eid in state.names(domain="climate"):
        attrs = state.getattr(eid) or {}
        st = attrs.get("status")
        if isinstance(st, dict) and st.get("zone_id") and "setpoint_status" in st:
            out.append(eid)
    return out


def _presents():
    res = []
    for p in PERSONNES:
        try:
            if float(state.get(f"sensor.home_distance_{p}")) == 0:
                res.append(p)
        except Exception:
            pass
    return res


def _snap(eid):
    attrs = state.getattr(eid) or {}
    st = attrs.get("status") or {}
    sp = st.get("setpoint_status") or {}
    sps = st.get("setpoints") or {}
    return {
        "mode": sp.get("setpoint_mode"),
        "consigne": sp.get("target_heat_temperature"),
        "until": str(sp.get("until")) if sp.get("until") else None,
        "attendue": sps.get("this_sp_temp"),
        "depuis": sps.get("this_sp_from"),
        "T": (st.get("temperature_status") or {}).get("temperature"),
        "nom": attrs.get("friendly_name", eid),
    }


def _maj_capteur():
    now = dt_util.now()
    recents = []
    for e in _events:
        try:
            if (now - datetime.fromisoformat(e["ts"])).total_seconds() < 86400 \
                    and e["type"] != "derogation_fin":
                recents.append(e)
        except Exception:
            pass
    actives = sorted(_debut)
    state.set("sensor.evohome_derogations", value=len(recents),
              new_attributes={
                  "friendly_name": "Evohome dérogations (24 h)",
                  "icon": "mdi:hand-back-left",
                  "zones_en_derogation": actives,
                  "derniers": [
                      {k: e.get(k) for k in ("ts", "type", "zone", "consigne", "attendue", "presents")}
                      for e in _events[-10:]
                  ],
              })


def _noter(eid, type_, s, **extra):
    ev = {
        "ts": dt_util.now().isoformat(timespec="seconds"),
        "type": type_,
        "zone": s["nom"],
        "entity": eid,
        "mode": s["mode"],
        "consigne": s["consigne"],
        "attendue": s["attendue"],
        "T": s["T"],
        "until": s["until"],
        "presents": _presents(),
    }
    try:
        ev["ext"] = float(state.get("sensor.vicare_outside_temperature"))
    except Exception:
        pass
    ev.update(extra)
    _events.append(ev)
    del _events[:-GARDER]
    _ajouter(FICHIER, json.dumps(ev, ensure_ascii=False))
    msg = f"{type_} — consigne {s['consigne']} (planning {s['attendue']}), T {s['T']}"
    if extra.get("duree_min") is not None:
        msg += f", durée {extra['duree_min']} min"
    log.info(f"evohome_derogations: {s['nom']}: {msg} ; présents {ev['presents']}")
    try:
        logbook.log(name=f"Evohome {s['nom']}", message=msg, entity_id=eid)
    except Exception:
        pass
    if type_ in NOTIFIER:
        _pousser(eid, type_, s, ev)


def _pousser(eid, type_, s, ev):
    """Notification push : qui a touché à quoi, jusqu'à quand, qui est présent."""
    qui = ", ".join(p.capitalize() for p in ev["presents"]) or "personne"
    if type_ == "mode_systeme":
        titre = "Evohome : mode système modifié"
        corps = f"Le mode système est passé de {ev.get('ancien')} à {ev.get('mode_systeme')}."
    else:
        fin = ""
        try:
            if s["until"]:
                fin = " jusqu'à " + datetime.fromisoformat(s["until"]).strftime("%H:%M")
            else:
                fin = " (permanent)"
        except Exception:
            pass
        verbe = "modifiée" if type_ == "derogation_modif" else "forcée"
        titre = f"Evohome : consigne {verbe} — {s['nom']}"
        corps = (f"{s['consigne']} °C au lieu de {s['attendue']} °C{fin} "
                 f"(température {s['T']} °C).")
    corps += f" À la maison : {qui}."
    try:
        service.call("notify", NOTIFY, title=titre, message=corps,
                     data={"tag": "evohome_derogation_" + eid.split(".", 1)[1]})
    except Exception as err:
        log.warning(f"evohome_derogations: notification impossible : {err}")


def _examiner(eid, premier):
    s = _snap(eid)
    cle = (s["mode"], s["consigne"], s["until"])
    ancien = _prev.get(eid)
    _prev[eid] = cle
    en_derog = s["mode"] not in (None, "FollowSchedule")

    if en_derog:
        if eid not in _debut:
            _debut[eid] = dt_util.now()
            _noter(eid, "etat_initial" if premier else "derogation_debut", s)
        elif ancien is not None and ancien != cle:
            _noter(eid, "derogation_modif", s)
        _ecart.pop(eid, None)
        return

    if eid in _debut:
        duree = round((dt_util.now() - _debut.pop(eid)).total_seconds() / 60)
        _noter(eid, "derogation_fin", s, duree_min=duree)

    # FollowSchedule mais la consigne ne correspond pas au planning
    try:
        ecart = s["consigne"] is not None and s["attendue"] is not None \
            and abs(float(s["consigne"]) - float(s["attendue"])) > 0.01
        age = (dt_util.now() - s["depuis"]).total_seconds() / 60 \
            if s["depuis"] else 9999
    except Exception:
        ecart, age = False, 0
    if ecart and age > TOLERANCE_MIN:
        if not _ecart.get(eid):
            _ecart[eid] = True
            _noter(eid, "ecart_consigne", s)
    else:
        _ecart.pop(eid, None)


def _examiner_systeme():
    attrs = state.getattr("climate.home") or {}
    mode = ((attrs.get("status") or {}).get("system_mode_status") or {}).get("mode")
    if mode is None:
        return
    if _sys_prev[0] is not None and mode != _sys_prev[0]:
        s = {"nom": "Système", "mode": mode, "consigne": None, "attendue": None,
             "until": None, "T": None}
        _noter("climate.home", "mode_systeme", s, mode_systeme=mode, ancien=_sys_prev[0])
    _sys_prev[0] = mode


@time_trigger("startup")
def evohome_derogations_demarrage():
    # attend que l'intégration Evohome ait ses premiers états (2 min max)
    for _ in range(24):
        if _zones():
            break
        task.sleep(5)
    for ligne in _lire_fin(FICHIER, GARDER):
        try:
            _events.append(json.loads(ligne))
        except Exception:
            pass
    for eid in _zones():
        _examiner(eid, True)
    _examiner_systeme()
    _maj_capteur()


@state_trigger("climate.salon.*", "climate.cuisine.*", "climate.salle_a_manger.*",
               "climate.salle_de_bain.*", "climate.hall_entree.*", "climate.wc_bas.*",
               "climate.hall_nuit.*", "climate.polyvalent.*", "climate.ch_emma.*",
               "climate.ch_louis.*", "climate.bureau_fabien.*", "climate.chambre_amis.*",
               "climate.home.*")
def evohome_derogations_changement(var_name=None):
    if not _prev:
        return      # démarrage pas encore terminé
    for eid in _zones():
        _examiner(eid, False)
    _examiner_systeme()
    _maj_capteur()


@time_trigger("cron(*/10 * * * *)")
def evohome_derogations_controle():
    """Filet de sécurité : rattrape un écart de planning devenu vieux de 15 min."""
    if not _prev:
        return
    for eid in _zones():
        _examiner(eid, False)
    _maj_capteur()
