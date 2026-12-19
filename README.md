# Site de Synergie Sahel

Code source de https://www.synergiesahel.org. Le site est statique et publié par GitHub Pages depuis la branche `main`. Chaque page est écrite en HTML à l'avance par un script Node, à partir du contenu rangé dans `src/data/` ; un module JavaScript ajoute ensuite dans le navigateur la navigation sans rechargement, les filtres et les cartes. Aucun framework, aucune dépendance à installer : Node 18 ou plus suffit.

## Démarrage rapide

```
npm run generer    # écrit les pages à partir de src/data/ et assets/js/
npm run verifier   # contrôle le contenu, les titres, les descriptions et les liens internes
npm run serveur    # sert le site sur http://localhost:8000/
```

Le site doit être ouvert par le serveur local et non en double-cliquant sur un fichier : les adresses commencent par `/` et les modules JavaScript ne se chargent pas depuis `file://`.

## Organisation du dépôt

```
src/data/              contenu modifiable, en JSON (voir docs/contenu.md)
assets/
  js/                 code du site, un module par rôle (voir docs/architecture.md)
    main.js           point d'entrée dans le navigateur
    routeur.js        navigation sans rechargement
    pages.js          table des pages : adresse, titre, description, rendu
    pages/            un fichier par rubrique (accueil.js, projets.js, cartographie.js…)
    composants.js     blocs HTML partagés (en-tête de page, bandeau, ligne de projet, logos)
    habillage.js      transitions entre sections, en-têtes animés, bloc « Voir aussi »
    animations.js     carrousel, bande de logos, apparitions au défilement
    carte.js          cartes du Tchad ; carte-tchad.js contient les contours des provinces
    donnees.js        accès au contenu ; contenu.js est généré, à ne pas modifier
    outils.js         échappement HTML, typographie française, constantes
    icones.js         pictogrammes au trait
  site.css            feuille de style unique
  equipe/, photos/    portraits et photos d'action
  logo-*.svg, …       logos et image de partage
admin/                page d'administration des récits Impact (voir docs/administration.md)
outils/               generer.mjs, verifier.mjs, serveur.mjs
docs/                 documentation pour les développeurs
index.html            page d'accueil générée, qui sert aussi de gabarit à toutes les pages
<rubrique>/index.html pages générées : ne pas les modifier à la main
```

## Où modifier quoi

| Ce qui change | Fichier |
| --- | --- |
| Références de Synergie Sahel (page Projets, cartes, accueil) | `src/data/projets.json` |
| Expertises, avec le titre et la description de leur page | `src/data/expertises.json` |
| Bureaux, bailleurs de référence (avec leur logo dans `assets/logos/`), méthode | `src/data/organisation.json` |
| Plateformes (Chad Conflict and Violence Tracker, Zottle, HUB JEUNE) | `src/data/plateformes.json` |
| Cartographie de l'appui à l'entrepreneuriat | `src/data/cartographie.json` |
| Page « Notre histoire » | `src/data/histoire.json` |
| Équipe et consultants associés | `src/data/equipe.json`, portraits dans `assets/equipe/` |
| Récits Impact | `src/data/impact.json`, ou la page `/admin/` |
| Photos d'action (deux au plus par page) | `src/data/photos.json`, fichiers dans `assets/photos/` |
| Groupes de provinces (les 17 provinces du SWEDD+) | `src/data/provinces.json` |
| Titre et description d'une rubrique pour les moteurs de recherche | `assets/js/pages.js` |
| Textes fixes d'une rubrique (titres, paragraphes, formulaires) | `assets/js/pages/<rubrique>.js` |
| En-tête, menu, pied de page | `index.html` (gabarit) |
| Carrousel de photos de l'accueil | liste `DIAPOS` de `assets/js/pages/accueil.js`, photos dans `assets/photos/` |
| Transitions animées entre sections, en-têtes animés, bloc « Voir aussi » | `assets/js/habillage.js`, fichiers SVG dans `assets/motions/` |
| Animations au défilement, carrousel, bande de logos, filtres repliés sur mobile | `assets/js/animations.js` |
| Mise en forme | `assets/site.css` |

Après chaque modification, lancer `npm run generer` puis `npm run verifier`, et regarder le résultat avec `npm run serveur`.

## Animations et habillage

- Animations de fond : fichiers SVG de `assets/motions/`, sans texte, figés si le visiteur a demandé moins d'animations. Fonction `MOTION` dans `assets/js/composants.js`.
- En-têtes animés des pages intérieures : table `MOTIONS_PAGES` de `assets/js/habillage.js` (fichier et variante « sombre » ou « clair »).
- Transitions entre sections : insérées automatiquement par `transitions()` dans `assets/js/habillage.js`, une bande animée à chaque changement de fond (blanc, crème, sombre, brun du pied de page), un séparateur Fil ou Points entre deux sections de même fond.
- Bloc « Voir aussi » : tables `VERS` et `SUITES` de `assets/js/habillage.js`, trois pages proposées avant le bandeau final.
- Carrousel de l'accueil : liste `DIAPOS` de `assets/js/pages/accueil.js` (photo, rubrique, lien, légende), photos en deux tailles (`-800.jpg`, `-1600.jpg`) dans `assets/photos/`. Défilement toutes les deux secondes, arrêt au survol, au focus clavier, hors écran et avec le bouton pause ; pas de défilement automatique si le visiteur a demandé moins d'animations.
- Blocs de couleur de la page Expertises : ils montent et prennent leur teinte au fil du défilement (`defilerBlocs` dans `assets/js/animations.js`).

## Charte graphique

- Logo : or `#B18403` (couleur du fichier officiel), utilisé tel quel dans l'en-tête, le favicon et l'image de partage.
- Accent du site : marron `#7A3B17`, survol `#5E2C10`, teinte de fond `#F8F4F1`.
- Texte : `#1E1916` ; texte secondaire : `#6A615B` ; fond : blanc.
- Fonds sombres (ouverture de l'accueil, résultats, bandeau final) : brun `#24150C` ; pied de page `#3A2416`. Trait d'accent des liens : `#C8622B`.
- Police : Plus Jakarta Sans (titres en graisse 800, chiffres en graisse 300), chargée depuis Google Fonts dans `index.html`.
- Pictogrammes au trait d'une seule couleur : `assets/js/icones.js`.

Logos sans mention de province dans `assets/` : `logo-horizontal.svg`, `logo-vertical.svg`, `symbole.svg`. Favicon : `favicon.svg`, `favicon.ico`, `apple-touch-icon.png`. Image de partage : `assets/partage.png`.

## Chad Conflict and Violence Tracker

Le Chad Conflict and Violence Tracker, anciennement Synex, dispose de son propre site, https://www.cvit.synergiesahel.org (constante `SYNEX` de `assets/js/outils.js`). Le dossier `synex/` de ce dépôt ne contient plus qu'une redirection, pour les anciens liens.

## Publier une modification

1. Créer une branche à partir de `main` et y faire la modification (un sujet par branche).
2. Lancer `npm run generer` et `npm run verifier`, puis enregistrer les fichiers modifiés et les pages régénérées.
3. Ajouter une ligne dans `CHANGELOG.md`, sous la date du jour.
4. Ouvrir une demande de fusion (pull request) vers `main`. Le workflow « Pages du site » génère et vérifie le site : une erreur de contenu ou un lien cassé s'affiche dans la demande.
5. Fusionner. GitHub Pages publie `main` et le workflow régénère les pages si besoin.

Pour annuler une publication, utiliser le bouton Revert de la demande de fusion concernée.

## Documentation

- `docs/architecture.md` : fonctionnement du site, rôle de chaque module, ajout d'une page, conventions de code.
- `docs/contenu.md` : description de chaque fichier de `src/data/`, champ par champ.
- `docs/administration.md` : page d'administration des récits Impact et accès des administrateurs.
- `CHANGELOG.md` : journal des modifications visibles sur le site.

