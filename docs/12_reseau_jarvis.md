# Réseau — onglet Jarvis

Ajouté le 13/12/2026.

## Données

- `config/pyscript/netgear_reseau.py` : toutes les 2 min (service manuel `pyscript.netgear_reseau_update`), lit la mémoire de l'intégration Netgear. Aucun capteur par appareil à activer, aucun appel en plus au routeur.
- `sensor.reseau_netgear` : état = appareils connectés ; attributs = borne, liaison (câble, 2,4 / 5 / 6 GHz), signal, débit et pièce de chaque appareil, plus les absents depuis moins de 7 jours.
- La borne est déduite de l'adresse radio du point d'accès (`BORNES` dans le script). Après remplacement d'une borne, l'attribut `bornes_inconnues` liste les nouvelles adresses à ajouter.
- Le script s'appuie sur la structure interne de l'intégration Netgear : à vérifier si l'onglet se vide après une mise à jour de HA.

## Onglet

`network_page` dans `config/dashboards/jarvis.yaml` : bornes, états (`binary_sensor.satellite_*`), noms affichés (`names`). Sources : `jarvis_src/net_page.js`, `net_helpers.js` (dessin des bornes), `net.css`.

## Redémarrages

Boutons à double appui, via `script.restart_wifi` :

| Borne | Effet |
|---|---|
| Routeur | `button.routeur_redemarrer` |
| Satellite bureau | coupe 1 min la prise `switch.bureau_fabien_pc` (le PC du bureau est sur la même prise d'après son nom) |
| Satellite grenier | coupe 1 min la prise `switch.prise_satellite_wifi_grenier` |
| Tout | routeur, puis bureau, puis grenier |

## Liaison des satellites

Le schéma relie chaque satellite au routeur : trait plein = câble, tirets = Wi-Fi,
pointillé gris = liaison inconnue ou satellite hors ligne. La source est `get_satellites`
(champ `BHConnType`), lue toutes les 2 minutes et publiée dans l'attribut `satellites`.
Le 13/12/2026, les deux satellites étaient câblés.

## Adresses MAC par réseau

Tableau en bas de l'onglet, rempli depuis `network_page.nodes[].macs` dans `jarvis.yaml`.
Sources : le routeur lui-même (base, 2,4 et 5 GHz du routeur), `get_satellites` (base des
satellites) et le capteur « Connexion iPhone Fabien » (autres bandes). Le 2,4 GHz du
satellite bureau n'est pas connu.
