# Jarvis : onglet « Plus » et correspondance avec Habergy

## Principe

L'onglet « Plus » reprend les vues de Habergy qui n'avaient pas d'équivalent dans Jarvis.
Il est décrit entièrement dans `config/dashboards/jarvis.yaml`, clé `more_page`
(`views[].blocks[]`). Ajouter une entité ou une vue ne demande pas de reconstruire `jarvis.js`.

| Élément | Fichier |
|---|---|
| Contenu des vues | `config/dashboards/jarvis.yaml` (`more_page`) |
| Rendu et actions | `jarvis_src/gx_page.js` |
| Styles | `jarvis_src/gx.css` |

## Sous-vues

Aperçu, Électricité, Solaire, Gaz, Média, Électroménager, Chambre, Santé, Planification,
Volets auto, Tesla, Caméra et présence, NAS, Onduleur, Awtrix, Tondeuse, Poubelles.

Le reste de Habergy se trouve dans les onglets existants de Jarvis (Pièces, Ouvertures,
Chauffage, Voitures, Réseau, etc.).

## Types de blocs

`rows`, `actions`, `gauges`, `persons`, `climsum`, `picture`, `bins`, `schedules`,
`media`, `tts`, `chart`, `attrs`. Un clic sur le nom d'une ligne ouvre la fiche HA de l'entité.

## Différences avec Habergy

- Les graphiques sont redessinés à partir des statistiques HA (cache de 5 min) ; ce ne sont
  pas les cartes du tableau Énergie.
- Les raccourcis de playlists Spotify ne sont pas repris : ils appellent `spotcast.start`
  et l'intégration spotcast n'est pas installée. Les lecteurs Spotify ont à la place les
  commandes et le choix de la source.

## Après une modification du code

Reconstruire, incrémenter `?v=` dans `configuration.yaml`, puis redémarrer HA :

```bash
cd jarvis_src
python -X utf8 -I build_jarvis.py aura-domu-0.12.1.js ../config/www/jarvis/jarvis.js
node --check ../config/www/jarvis/jarvis.js
```

## Langue

Le fichier livré ne contient pas de polonais. La carte d'origine écrit ses textes en polonais ;
la dernière étape de construction (`jarvis_src/depol.py`) les traduit, retire les commentaires
d'origine et échoue s'il reste un caractère polonais. Les sources d'origine
(`aura-domu-0.12.1.js`, `pairs.json`, `fr_list.py`) restent nécessaires à la construction.
Les adresses de page sont en français (`#pieces`, `#climat`, `#poubelles`, etc.).
