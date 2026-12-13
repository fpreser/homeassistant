# Voiture — statistiques et onglet Jarvis

Ajouté le 13/12/2026.

## Calcul

- Script : `config/pyscript/tesla_stats.py`, au démarrage puis toutes les 15 min. Service manuel : `pyscript.tesla_stats_update` (`full: true` recalcule tout ce que Prometheus contient encore).
- Source : Prometheus (`http://192.168.1.10:9090`). Jamais la base de HA.
- Stockage : `config/tesla_stats.json` (un bilan par jour, conservé au-delà des 2 ans de Prometheus ; non versionné car il reflète les trajets du foyer).
- Capteurs (repris par Prometheus) : `sensor.tesla_jour_km`, `_conduite`, `_prechauffage`, `_pertes`, `_recharge`, `_duree_recharge`, `sensor.tesla_conso_7_jours`, `sensor.tesla_statistiques` (60 jours, 24 mois et conseils en attributs).

## Définitions et limites

| Mesure | Calcul |
|---|---|
| Conduite | baisse de l'énergie restante pendant les trajets (chauffage en roulant compris) |
| Préchauffage | du démarrage de la climatisation (4 h – 11 h) au départ, 45 min max : batterie + prise. Disponible depuis le 22/11/2026 |
| À l'arrêt | autres baisses hors recharge (sentinelle, veille, froid) |
| Recharge | puissance à la prise (`sensor.power_tesla`), pertes de charge comprises |
| Part solaire | puissance de charge non couverte par un soutirage au compteur P1 au même instant |

- Quand la voiture dort, les valeurs Tesla restent figées : la climatisation peut paraître allumée toute la journée. Le script n'utilise que le passage arrêtée → allumée.
- Ces valeurs sont des estimations : l'énergie restante est recalée par la voiture selon la température.

## Historique

- Depuis le 05/07/2026. Du 05/07 au 05/11 : import unique depuis les statistiques longues de HA (base écartée le 15/11/2026), consommation estimée (`recharge × 0,92 − variation de l'énergie restante`), sans préchauffage ni part solaire.
- Années antérieures : aucune donnée dans HA. Elles se saisissent dans `car_page.history`.

## Mercedes GLA 200 d

Seconde vue de l'onglet Voitures (`car_page.gla`). Calcul : `config/pyscript/gla_stats.py` → `config/gla_stats.json` (non versionné), `sensor.gla_jour_km`, `sensor.gla_conso_30_jours`, `sensor.gla_statistiques`. Carburant estimé d'après le niveau du réservoir (50 L supposés), plein = hausse d'au moins 8 points ; historique depuis le 05/07/2026.

## Boutons d'action

`car_page.actions` : préchauffage, dégivrage, verrouillage, charge, sentinelle, coffres, appel de phares, réveil, recalcul des statistiques. Déverrouillage et coffres demandent un second appui. Ne pas nommer les clés `on:`/`off:` (lues comme booléens en YAML).

## Dashboard

Onglet « Voitures » de Jarvis (`car_page` dans `config/dashboards/jarvis.yaml`). Sources : `jarvis_src/car_page.js`, `car_helpers.js` (dessin du Model Y Performance, teinte réglable par `color:`), `car.css`. Reconstruction : `python -I build_jarvis.py aura-domu-0.12.1.js ../config/www/jarvis/jarvis.js`, puis changer `?v=` dans `configuration.yaml`.

Sur Prometheus, les évolutions selon la température se suivent avec `hass_sensor_unit_wh_per_km` (consommation 7 jours) face à `hass_sensor_temperature_celsius{entity="sensor.vicare_outside_temperature"}`.
