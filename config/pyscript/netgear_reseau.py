"""Appareils du réseau Netgear (Orbi) pour l'onglet Réseau de Jarvis.

Lit la mémoire de l'intégration Netgear (rien à activer, aucun appel en plus au routeur)
et publie sensor.reseau_netgear : état = nombre d'appareils connectés, attributs =
les 3 bornes, la liaison (câble ou Wi-Fi) des satellites et, par appareil, borne, liaison, signal et débit.
"""
from datetime import timedelta

from homeassistant.helpers import area_registry as ar
from homeassistant.helpers import device_registry as dr
from homeassistant.util import dt as dt_util

# Octets 4-5 des adresses radio de chaque borne (voir sensor.connexion_iphone_fabien)
BORNES = {"da:09": "routeur", "3a:22": "routeur", "d9:c9": "bureau", "45:db": "grenier"}
# au-delà, un appareil absent n'est plus listé
JOURS_ABSENT = 7


def _borne(mac):
    return BORNES.get((mac or "").lower()[9:14])


def _routeur():
    for entry in hass.config_entries.async_entries("netgear"):
        data = getattr(entry, "runtime_data", None)
        router = getattr(data, "router", None)
        if router is None:
            router = hass.data.get("netgear", {}).get(entry.entry_id, {}).get("router")
        if router is not None:
            return router
    return None


async def _satellites(router):
    """Liaison de chaque satellite vers le routeur (une requête au routeur). None si indisponible."""
    try:
        async with router.api_lock:
            sats = await hass.async_add_executor_job(router.api.get_satellites)
    except Exception as err:
        log.warning(f"netgear_reseau : liaison des satellites indisponible ({err!r})")
        return None
    if sats is None:
        return None
    out = []
    for s in sats:
        s = s if isinstance(s, dict) else s._asdict()
        out.append({"k": _borne(s.get("MAC")), "bh": s.get("BHConnType"), "m": s.get("MAC"), "ip": s.get("IP")})
    return out


@service("pyscript.netgear_reseau_update")
@time_trigger("startup", "cron(*/2 * * * *)")
def netgear_reseau():
    router = _routeur()
    if router is None:
        log.warning("netgear_reseau : intégration Netgear non chargée")
        return
    satellites = _satellites(router)
    devices = dr.async_get(hass)
    areas = ar.async_get(hass)
    limite = dt_util.utcnow() - timedelta(days=JOURS_ABSENT)
    liste, inconnues, absents, radios = [], set(), 0, {}
    for mac, d in router.devices.items():
        actif = bool(d.get("active"))
        vu = d.get("last_seen")
        if not actif and (vu is None or vu < limite):
            absents += 1
            continue
        entry = devices.async_get_device(connections={(dr.CONNECTION_NETWORK_MAC, dr.format_mac(mac))})
        nom, piece = d.get("name"), None
        if entry is not None:
            nom = entry.name_by_user or nom or entry.name
            area = areas.async_get_area(entry.area_id) if entry.area_id else None
            piece = area.name if area else None
        ap = d.get("conn_ap_mac")
        borne = _borne(ap)
        if actif and ap and borne:
            # adresses réellement utilisées par les appareils connectés, par borne et par liaison
            cle = (borne, ap.upper(), d.get("type") or "")
            radios[cle] = radios.get(cle, 0) + 1
        if actif and ap and borne is None:
            inconnues.add(ap)
        signal, debit = d.get("signal"), d.get("link_rate")
        liste.append({
            "n": nom or mac,
            "ip": d.get("ip"),
            "m": mac,
            "a": actif,
            "b": borne,
            "l": d.get("type"),
            # arrondis : évite d'écrire un nouvel état pour chaque variation
            "s": None if signal is None else int(round(float(signal) / 5) * 5),
            "r": None if debit is None else int(round(float(debit) / 10) * 10),
            "p": piece,
            "x": d.get("allow_or_block") == "Block",
            "v": None if actif or vu is None else dt_util.as_local(vu).strftime("%d/%m %H:%M"),
        })
    liste.sort(key=lambda x: (not x["a"], str(x["n"]).lower()))
    connectes = len([x for x in liste if x["a"]])
    state.set(
        "sensor.reseau_netgear",
        value=connectes,
        new_attributes={
            "friendly_name": "Réseau Netgear",
            "icon": "mdi:router-wireless",
            "unit_of_measurement": "appareils",
            "devices": liste,
            "satellites": satellites,
            "radios": [{"b": k[0], "m": k[1], "l": k[2], "n": radios[k]} for k in sorted(radios)],
            "absents_anciens": absents,
            "bornes_inconnues": sorted(inconnues),
        },
    )
