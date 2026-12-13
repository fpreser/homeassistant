"""Alerte « radiateur qui ne ferme pas » pour les zones Evohome.

Contexte (audit chauffage du 2026-11-28) : la chambre d'Emma montait de 18,5 a
21-22 °C plusieurs soirs (consigne 18 °C, aucune derogation dans Evohome, aucun
appareil electrique). Signature d'une vanne / tete thermostatique qui ne ferme
pas : la piece MONTE au-dessus de sa consigne alors que la consigne ne change
pas, et elle est seule a monter (pas la cassette a bois ni le soleil, qui font
monter plusieurs pieces en meme temps).

Regle, evaluee toutes les 10 min pour chaque zone Evohome (climate.* avec
status.zone_id), sur une fenetre glissante de 2 h (13 mesures) :
  - T actuelle >= consigne + SURCHAUFFE (2,0 °C)
  - T actuelle - T minimale de la fenetre >= MONTEE (1,5 °C)
  - consigne identique sur toute la fenetre (pas de changement de planning)
  - montee mediane des autres zones < AUTRES (0,7 °C)
  - vrai 2 controles de suite (20 min)
Simulation sur 22-28/11/2026 (Prometheus) : 6 alertes, 4 Ch Emma et 2 WC Bas,
aucune pour la cassette, le soleil ou la baisse de consigne du matin.

Regle B (ajoutee le 2026-12-12) : la nuit du 11 au 12/12 Ch Emma est montee a 22,9 °C
pour 18 °C (de 22:30 a 08:30) sans que la regle A ne parte (la cassette a bois
faisait monter le salon/cuisine/SAM en meme temps, puis la piece ne montait plus).
Regle B : T >= consigne + max(2,0 ; ecart habituel de la zone + 2,0) pendant
90 min (9 controles de suite), quelle que soit l'activite des autres zones, a
condition que la consigne n'ait pas change depuis 2 h et que la temperature ne
baisse pas (sinon c'est le refroidissement normal apres le passage a 16 °C).
Simulation 28/11-12/12 : 4 signaux Ch Emma (28/11, 02/12 et 12/12 = les vraies
nuits, + 30/11 en journee) et 3 autres (WC 28/11, Salon 06/12, Bureau Fabien a
23 °C le 10/12 pour 15 °C). Les
ecarts habituels (mediane T - consigne, 28/11-12/12) evitent de signaler le 1er
etage, chauffe passivement par les tuyaux (Hall Nuit +3,1, Bureau Fabien +3,3,
Louis +1,5). Les consignes lues a 5,0 (episodes « off » du Hall) sont ignorees.

Zones exclues : Salle de Bain (montees normales avec bains/douches).
Notification : persistante + push discret sur l'iPhone de Fabien, une fois par
episode ; supprimee quand la piece revient sous consigne + 1 °C.
Etat expose : sensor.evohome_vanne_suspecte (nombre de zones, attribut zones).
Apres un redemarrage, 2 h de mesures sont necessaires avant la premiere alerte.
"""

SURCHAUFFE = 2.0
MONTEE = 1.5
AUTRES = 0.7
FENETRE = 13  # mesures toutes les 10 min = 2 h
EXCLUES = ["climate.salle_de_bain"]
NOTIFY = "mobile_app_iphone_16_pro_de_fabien"
# Regle B : ecart habituel T - consigne par zone (mediane 28/11-12/12)
BASE = {"climate.salon": 0.4, "climate.cuisine": 0.1, "climate.salle_a_manger": 0.2,
        "climate.hall_entree": 0.0, "climate.wc_bas": 0.3, "climate.hall_nuit": 3.1,
        "climate.polyvalent": 0.9, "climate.ch_emma": 0.5, "climate.ch_louis": 2.5,
        "climate.bureau_fabien": 3.3, "climate.chambre_amis": 0.2}
EXCES = 2.0
EXCES_CHECKS = 9   # 9 controles de 10 min = 90 min

_hist = {}      # entity_id -> [(T, consigne), ...]
_streak = {}    # entity_id -> controles consecutifs positifs
_streak_b = {}  # idem pour la regle B (ecart a l'ecart habituel)
_alerte = {}    # entity_id -> True si notification envoyee


def _zones():
    out = []
    for eid in state.names(domain="climate"):
        if eid in EXCLUES:
            continue
        attrs = state.getattr(eid) or {}
        status = attrs.get("status")
        if isinstance(status, dict) and status.get("zone_id"):
            out.append(eid)
    return out


def _nid(eid):
    return "evohome_vanne_" + eid.split(".", 1)[1]


@time_trigger("cron(*/10 * * * *)")
def evohome_vanne_ouverte_check():
    zones = _zones()
    montees = {}
    for eid in zones:
        attrs = state.getattr(eid) or {}
        try:
            t = float(attrs.get("current_temperature"))
            c = float(attrs.get("temperature"))
        except (TypeError, ValueError):
            continue
        h = _hist.get(eid, []) + [(t, c)]
        _hist[eid] = h[-FENETRE:]
        hh = _hist[eid]
        # consigne inchangee depuis 2 h et temperature qui ne baisse pas (sinon c'est
        # le refroidissement normal apres un abaissement de consigne)
        stable = (len(hh) == FENETRE and len(set(x[1] for x in hh)) == 1
                  and t - hh[-7][0] >= -0.2)
        if c > 5.5 and stable and t - c >= max(SURCHAUFFE, BASE.get(eid, 0.0) + EXCES):
            _streak_b[eid] = _streak_b.get(eid, 0) + 1
        elif c > 5.5:
            _streak_b[eid] = 0   # consigne lue a 5,0 (episode « off ») : on garde le compteur
        if len(_hist[eid]) == FENETRE:
            montees[eid] = t - min(x[0] for x in _hist[eid])

    suspectes = []
    for eid in montees:
        h = _hist[eid]
        t, c = h[-1]
        autres = sorted(montees[o] for o in montees if o != eid)
        med = autres[len(autres) // 2] if autres else 0.0
        ok = (t >= c + SURCHAUFFE and montees[eid] >= MONTEE
              and len(set(x[1] for x in h)) == 1 and med < AUTRES)
        _streak[eid] = _streak.get(eid, 0) + 1 if ok else 0
        nom = (state.getattr(eid) or {}).get("friendly_name", eid)

        regle_b = _streak_b.get(eid, 0) >= EXCES_CHECKS
        if _streak[eid] >= 2 or regle_b:
            suspectes.append(nom)
            if not _alerte.get(eid):
                _alerte[eid] = True
                if _streak[eid] >= 2:
                    msg = (f"{nom} est a {t:.1f} °C pour une consigne de {c:.1f} °C "
                           f"et a pris {montees[eid]:.1f} °C en 2 h sans changement de consigne "
                           f"(autres pieces : +{med:.1f} °C). Radiateur qui ne ferme pas ? "
                           f"Toucher le radiateur, verifier la tete (affichage, piles) et la tige de la vanne.")
                else:
                    msg = (f"{nom} est a {t:.1f} °C pour une consigne de {c:.1f} °C depuis plus de 90 min "
                           f"(+{t - c:.1f} °C, habituellement +{BASE.get(eid, 0.0):.1f} °C). "
                           f"Radiateur qui ne ferme pas ? Toucher le radiateur, verifier la tete et la tige de la vanne.")
                log.warning(f"evohome_vanne_ouverte: {msg}")
                persistent_notification.create(
                    title=f"Radiateur qui ne ferme pas ? {nom}",
                    message=msg, notification_id=_nid(eid))
                service.call("notify", NOTIFY,
                             title=f"Radiateur qui ne ferme pas ? {nom}", message=msg,
                             data={"tag": _nid(eid), "push": {"interruption-level": "passive"}})
        elif _alerte.get(eid) and t < c + 1.0:
            _alerte[eid] = False
            persistent_notification.dismiss(notification_id=_nid(eid))

    state.set("sensor.evohome_vanne_suspecte", value=len(suspectes),
              new_attributes={"zones": suspectes, "friendly_name": "Evohome vannes suspectes",
                              "icon": "mdi:radiator-disabled", "fenetre_pleine": len(montees)})
