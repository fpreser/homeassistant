# Fibaro — Entités Home Assistant par pièce

> Généré le 2026-05-17 depuis Fibaro HC3 (192.168.1.12) et registre HA  
> Nettoyage 2026-05-17 : 55 entités supprimées (fantômes + doublons) + 70 renames (IDs techniques retirés)  
> Mise à jour 2026-05-28 : remplacement module Z-Wave Node 57 (HC3 232/233 → 271/272/273) + nettoyage fantômes 142/143  
> Vérifié le 2026-07-05 : correction Cuisine Évier (86/88 n'ont pas d'entité `light.*`) et Fer à repasser (plus de `light.guirlande_escalier`) ; ajout Node 57.0 (270, non affecté) et nouveau module Node 58 (275, non affecté)  
> Mise à jour 2026-12-21 : nouveaux modules Noël — guirlandes de l'escalier (Node 60 → 284, Node 61 → 286) et buis du jardin (Node 62 → 288, remplace l'ancien Node 54 → 260, indisponible) ; utilisés par l'automatisation « XMAS Lights »


## Salon

| HC3 ID | HC3 Nom | Type | Entité HA |
|--------|---------|------|-----------|
| 71 | 16.0 Heat Detector | 🔥 | `—` |
| 72 | 16.0 FGD 212 | 💡 | `—` |
| 74 | Heat Detector - Table Salon | 🔥 | `binary_sensor.salon_table_heat_detector` |
| 75 | Table Salon | 💡 | `light.salon_table` |
| 76 | 16.2 FGD 212 | 💡 | `—` |
| 182 | 32.0 Heat Detector | 🔥 | `—` |
| 183 | 32.0 FGD 212 | 💡 | `—` |
| 185 | Heat Detector - Prises salon | 🔥 | `binary_sensor.salon_prises_heat_detector` |
| 186 | Prises salon | 💡 | `light.salon_prises` |
| 187 | 32.2 FGD 212 | 💡 | `—` |
| 203 | Prise TV | 📡 | `switch.salon_prise_tv` |
| 225 | 45.0 FGD 212 | 💡 | `—` |
| 227 | Extérieur Salon | 💡 | `light.salon_exterieur` |
| 228 | 45.2 FGD 212 | 💡 | `—` |

## Salle à Manger

| HC3 ID | HC3 Nom | Type | Entité HA |
|--------|---------|------|-----------|
| 50 | 13.0 Heat Detector | 🔥 | `—` |
| 51 | 13.0 FGD 212 | 💡 | `—` |
| 53 | Heat Detector - Salle à manger Extérieur | 🔥 | `binary_sensor.salle_a_manger_exterieur_heat_detector` |
| 54 | Salle à manger Extérieur | 💡 | `light.salle_a_manger_exterieur` |
| 55 | 13.2 FGD 212 | 💡 | `—` |
| 279 | 59.0 FGD 212 | 💡 | `light.default_room_59_0_fgd_212_279` |
| 281 | Table Salle à Manger | 💡 | `light.salle_a_manger_table` |
| 282 | 59.2 FGD 212 | 💡 | `light.default_room_59_2_fgd_212_282` |

## Cuisine

| HC3 ID | HC3 Nom | Type | Entité HA |
|--------|---------|------|-----------|
| 85 | Heat Detector - Evier | 🔥 | `binary_sensor.cuisine_evier_heat_detector` |
| 86 | Evier | 💡 | `—` (uniquement `sensor.cuisine_evier_86_energy/power`) |
| 87 | Evier | 💡 | `light.cuisine_evier` |
| 88 | Binary Switch - Evier | 💡 | `—` (uniquement `sensor.cuisine_binary_switch_evier_88_energy/power`, unavailable) |
| 91 | Heat Detector - Ilôt | 🔥 | `binary_sensor.cuisine_ilot_heat_detector` |
| 92 | 19.0 Binary Switch | 💡 | `—` |
| 93 | Ilôt | 💡 | `light.cuisine_ilot` |
| 94 | Binary Switch - Ilôt | 💡 | `light.cuisine_binary_switch_ilot_94` |
| 158 | Heat Detector - Passage | 🔥 | `binary_sensor.cuisine_passage_heat_detector` |
| 159 | 28.0 Binary Switch | 💡 | `—` |
| 160 | Passage | 💡 | `light.cuisine_passage` |
| 161 | 28.2 Binary Switch | 💡 | `—` |
| 189 | Bouton Ilot | 📡 | `event.cuisine_bouton_ilot_bouton` |
| 252 | Machine à Café | 📡 | `switch.cuisine_machine_a_cafe` |
| 254 | Bouilloire | 📡 | `switch.cuisine_bouilloire` |
| 256 | Grille-pain | 📡 | `switch.cuisine_grille_pain` |

## Terasse

| HC3 ID | HC3 Nom | Type | Entité HA |
|--------|---------|------|-----------|
| 43 | 12.0 Heat Detector | 🔥 | `—` |
| 44 | 12.0 FGD 212 | 💡 | `—` |
| 46 | Heat Detector - Terasse | 🔥 | `binary_sensor.terasse_heat_detector` |
| 47 | Terasse | 💡 | `light.terasse` |
| 48 | 12.2 FGD 212 | 💡 | `—` |
| 177 | Heat Detector - Bois | 🔥 | `binary_sensor.terasse_bois_heat_detector` |
| 178 | 31.0 Binary Switch | 💡 | `—` |
| 179 | Bois | 💡 | `light.terasse_bois` |
| 180 | 31.2 Binary Switch | 💡 | `—` |

## Jardin

| HC3 ID | HC3 Nom | Type | Entité HA |
|--------|---------|------|-----------|
| 22 | 8.0 Heat Detector | 🔥 | `—` |
| 23 | 8.0 FGD 212 | 💡 | `—` |
| 25 | Heat Detector - Extérieur côté Porte Cuisine | 🔥 | `binary_sensor.jardin_heat_detector` |
| 26 | Passage | 💡 | `light.jardin_passage` |
| 27 | 8.2 FGD 212 | 💡 | `—` |
| 197 | Pompe à eau | 📡 | `switch.jardin_pompe_a_eau` |
| 260 | Buis Extérieur (ancien module Node 54, **indisponible**, remplacé par 288) | 📡 | `light.buis_exterieur` |
| 288 | Buis (Node 62) | 💡 | `light.buis` |

## Salle de douche

| HC3 ID | HC3 Nom | Type | Entité HA |
|--------|---------|------|-----------|
| 97 | Heat Detector - Salle de douche | 🔥 | `binary_sensor.salle_de_douche_heat_detector` |
| 98 | 20.0 Binary Switch | 💡 | `—` |
| 99 | Salle de douche | 💡 | `light.salle_de_douche` |
| 100 | 20.2 Binary Switch | 💡 | `—` |
| 110 | Radiateur salle de douche | 📡 | `switch.salle_de_douche_radiateur` |

## Salle de bain

| HC3 ID | HC3 Nom | Type | Entité HA |
|--------|---------|------|-----------|
| 108 | Radiateur salle de bain | 📡 | `switch.salle_de_bain_radiateur` |

## Hall de nuit

| HC3 ID | HC3 Nom | Type | Entité HA |
|--------|---------|------|-----------|
| 134 | Heat Detector - Hall de nuit | 🔥 | `binary_sensor.hall_de_nuit_heat_detector` |
| 135 | 24.0 Binary Switch | 💡 | `—` |
| 136 | Hall de nuit | 💡 | `light.hall_de_nuit` |
| 137 | 24.2 Binary Switch | 💡 | `—` |
| 148 | Veilleuses Escalier | 💡 | `light.escalier_veilleuses` |

## Hall d'entrée

| HC3 ID | HC3 Nom | Type | Entité HA |
|--------|---------|------|-----------|
| 146 | Heat Detector - Veilleuses et Escalier | 🔥 | `binary_sensor.hall_d_entree_heat_detector` |
| 147 | 26.0 Binary Switch | 💡 | `—` |
| 149 | Escalier | 💡 | `light.escalier_principal` |
| 209 | Prise UPS | 📡 | `switch.prise_nas` |
| 231 | 46.0 Binary Switch | 💡 | `—` (désactivé) |
| 271 | Remote Z-Wave Node 57 | 📡 | `event.hall_d_entree_57_0_remote_controller_271_button_1/2` |
| 272 | Lumière | 💡 | `light.hall_d_entree` |
| 273 | Porte extérieure | 💡 | `light.jardin_exterieur_porte` |

## Escalier

| HC3 ID | HC3 Nom | Type | Entité HA |
|--------|---------|------|-----------|
| 152 | Heat Detector - Pallier 2ème | 🔥 | `binary_sensor.escalier_pallier_heat_detector` |
| 153 | 27.0 Binary Switch | 💡 | `—` |
| 154 | Pallier 2ème | 💡 | `light.escalier_pallier_2eme` |
| 155 | 27.2 Binary Switch | 💡 | `—` |
| 237 | Détecteur de présence | 📡 | `binary_sensor.hall_entree_detecteur_de_mouvements` |
| 238 | Température escalier | 📡 | `sensor.hall_entree_temperature_detecteur` |
| 239 | Lumière Escalier | 📡 | `sensor.hall_entree_lumiere` |
| 240 | 47.0 Seismometer | 📡 | `sensor.escalier_seismometer` |
| 241 | 47.0 Accelerometer | 📡 | `binary_sensor.escalier_accelerometer` |
| 284 | Guirlande bas (Node 60) | 💡 | `light.escalier_guirlande_bas` |
| 286 | Guirlande Haut (Node 61) | 💡 | `light.escalier_guirlande_haut` |

## Buanderie

| HC3 ID | HC3 Nom | Type | Entité HA |
|--------|---------|------|-----------|
| 191 | Sèche Linge | 📡 | `switch.buanderie_seche_linge_191` |
| 199 | Tension Machine à Laver | 📡 | `sensor.buanderie_tension_machine_a_laver` |
| 200 | Ampérage Machine à Laver | 📡 | `sensor.buanderie_machine_a_laver_amperage` |
| 201 | Machine à laver | 💡 | `switch.buanderie_machine_a_laver_201` |
| 249 | Frigos buanderie | 📡 | `switch.buanderie_frigos_buanderie_249` |
| 262 | Fer à repasser | 📡 | `switch.buanderie_fer_a_repasser_262` |

## Garage

| HC3 ID | HC3 Nom | Type | Entité HA |
|--------|---------|------|-----------|
| 164 | Heat Detector - Spot côté garage | 🔥 | `binary_sensor.garage_heat_detector` |
| 165 | 29.0 Binary Switch | 💡 | `light.garage_spot_principal` |
| 166 | Spot côté garage | 💡 | `—` |
| 167 | 29.2 Binary Switch | 💡 | `light.garage_spot_secondaire` |

## Chambre Grenier

| HC3 ID | HC3 Nom | Type | Entité HA |
|--------|---------|------|-----------|
| 32 | 10.0 Heat Detector | 🔥 | `binary_sensor.chambre_grenier_heat_detector` |
| 33 | 10.0 Binary Switch | 💡 | `—` |
| 34 | Principal Chambre | 💡 | `light.chambre_grenier_principal` |
| 35 | 10.2 Binary Switch | 💡 | `—` |
| 217 | Bouton rouge | 📡 | `event.chambre_grenier_bouton_rouge_button_1` |
| 247 | Prise Satellite Wifi Grenier | 📡 | `switch.prise_satellite_wifi_grenier` |
| 264 | 56.0 Binary Switch | 💡 | `—` |
| 266 | 56.0 Heat Detector | 🔥 | `binary_sensor.chambre_grenier_entree_heat_detector` |
| 267 | Entrée Chambre | 💡 | `light.chambre_grenier_entree` |
| 268 | 56.2 Binary Switch | 💡 | `—` |

## Bureau Gillian

| HC3 ID | HC3 Nom | Type | Entité HA |
|--------|---------|------|-----------|
| 103 | Heat Detector - Grenier | 🔥 | `binary_sensor.grenier_heat_detector` |
| 104 | 21.0 Binary Switch | 💡 | `—` |
| 105 | Grenier | 💡 | `light.grenier` |
| 106 | 21.2 Binary Switch | 💡 | `—` |

## Bureau Fabien

| HC3 ID | HC3 Nom | Type | Entité HA |
|--------|---------|------|-----------|
| 207 | PC Bureau Fabien | 📡 | `switch.bureau_fabien_pc` |

## Chambre Louis

| HC3 ID | HC3 Nom | Type | Entité HA |
|--------|---------|------|-----------|
| 212 | 42.0 Heat Detector | 🔥 | `binary_sensor.chambre_louis_heat_detector` |
| 213 | 42.0 Binary Switch | 💡 | `—` |
| 214 | Chambre Louis | 💡 | `light.chambre_louis` |
| 215 | 42.2 Binary Switch | 💡 | `—` |
| 258 | PC Louis | 📡 | `switch.chambre_louis_pc_louis_258` |

## Chambre Emma

| HC3 ID | HC3 Nom | Type | Entité HA |
|--------|---------|------|-----------|
| 220 | 44.0 Heat Detector | 🔥 | `binary_sensor.chambre_emma_heat_detector` |
| 221 | 44.0 Binary Switch | 💡 | `—` |
| 222 | Chambre Emma | 💡 | `light.chambre_emma` |
| 223 | 44.2 Binary Switch | 💡 | `—` |
| 234 | 234 | 📡 | `—` |
| 235 | Table de chevet | 📡 | `light.chambre_emma_chevet` |
| 244 | 244 | 📡 | `—` |
| 245 | Lampe Bureau | 📡 | `light.chambre_emma_lampe_bureau` |

## Sans pièce

| HC3 ID | HC3 Nom | Type | Entité HA |
|--------|---------|------|-----------|
| 7 | Nice Engine | 📡 | `—` |
| 8 | zigbee | 📡 | `—` |

## Default Room

Devices/circuits Z-Wave pas encore affectés à une pièce dans HC3.

| HC3 ID | HC3 Nom | Type | Entité HA |
|--------|---------|------|-----------|
| 1 | zwave | 📡 | `switch.default_room_zwave_1` |
| 270 | 57.0 Binary Switch (Node 57, cf. Hall d'entrée 271/272/273) | 💡 | `light.default_room_57_0_binary_switch_270` |
| 275 | 58.0 Binary Switch (Node 58, nouveau module, pièce non définie) | 💡 | `light.default_room_58_0_binary_switch_275` |
