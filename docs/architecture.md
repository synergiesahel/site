# Architecture du site

## Principe

Le site est un ensemble de pages statiques servies par GitHub Pages. Il n'y a ni serveur d'application, ni base de données, ni framework.

1. Le contenu est rangé dans `src/data/*.json`. Le squelette commun des pages est dans `src/gabarit/page.html`, l'en-tête et le pied de page dans `src/composants/`.
2. `outils/generer.mjs` recopie ce contenu dans `assets/js/contenu.js`, exécute les modules de `assets/js/` dans Node et écrit une page HTML complète par adresse (`/projets/index.html`, `/impact/femmes-et-paix/index.html`, etc.), avec le titre, la description, l'adresse canonique et les données structurées pour les moteurs de recherche.
3. Dans le navigateur, `assets/js/main.js` reprend la main : la page affichée est déjà complète, le script ajoute la navigation sans rechargement, les filtres, les cartes interactives et les exports.

Une page reste lisible sans JavaScript, et Google lit le contenu sans exécuter de script.

```
src/data/*.json ──► outils/generer.mjs ──► assets/js/contenu.js
                          │
                          ├─ importe assets/js/pages.js (même code que le navigateur)
                          └─► <adresse>/index.html, 404.html, sitemap.xml, robots.txt

Navigateur : <adresse>/index.html ──► assets/js/main.js ──► chargerImpact() ──► routeur.demarrer()
```

## Modules de `assets/js/`

| Module | Rôle |
| --- | --- |
| `main.js` | Point d'entrée dans le navigateur. Relit les récits Impact en ligne, puis démarre le routeur. |
| `routeur.js` | Associe l'adresse à une entrée de `PAGES`, affiche la page, met à jour le titre, la description, l'adresse canonique et le menu, intercepte les clics sur les liens internes, convertit les anciennes adresses en `#/`. |
| `pages.js` | Table des pages : pour chaque adresse, fonction de rendu, comportements, titre et description. Ajoute une page par expertise et par récit Impact. |
| `pages/*.js` | Une rubrique par fichier. `pageX()` renvoie le HTML de la page ; `lieX()` branche ses comportements une fois la page affichée. |
| `composants.js` | Blocs HTML partagés : en-tête de page (`tete`), bandeau d'appel (`bande`), encart Zottle, photos d'action. |
| `scene.js` | Ouverture animée de l'accueil : points dessinés sur un canevas, pilotés par le défilement. |
| `mouvement.js` | Animations des autres sections de l'accueil : titres, photos, expertises, récits, compteurs. |
| `carte-points.js` | Carte du Tchad en points, sur canevas, commune à « Notre histoire », à « Projets », à la « Cartographie », à « Contact » et au vivier. |
| `parcours.js` | « Notre histoire » : la carte de points suit la lecture. |
| `references.js` | « Projets » : filtres des références, et carte de points de la référence ou du domaine lu. |
| `savoirs.js` | « Expertises » : à côté du texte, une scène fixe avance avec la lecture (dessin, geste, méthodes) ; l'échelle de gauche porte un point d'une expertise à l'autre. |
| `trait.js` | Trait de points entre deux sections, allumé par le défilement ; réutilisable sur toute page (`<div class="tc" data-trait="…">`). |
| `formes.js` | Les six dessins en points des expertises, calculés une fois : figure fixe dans les pages générées, points de départ de `savoirs.js` ; `ordre()` donne le geste qui remplit chaque dessin. |
| `relais.js` | « Expertises » : à l'ouverture, une photo par expertise, six secondes chacune ; le survol ou le clavier choisit la photo, un bouton arrête le relais. |
| `engagements.js` | Les quatre scènes en points de la méthode, calculées une fois dans les pages générées ; la feuille de style les anime à l'entrée dans l'écran. |
| `reseau.js` | « Plateformes » : des fiches attendent dans quatre téléphones, puis rejoignent la base au retour du réseau. |
| `annuaire.js` | « Équipe » : un point par personne, rangé par groupe, et une recherche dans les fonctions, spécialités et parcours. |
| `registre.js` | « Cartographie » : trame de l'ouverture, filtres du registre et carte de points. |
| `formulaires.js` | « Contact » et « Rejoindre le vivier » : la carte de points répond au besoin ou à la province choisis ; le bouton prépare un courriel. |
| `exports-registre.js` | « Cartographie » : carte en PNG ou en SVG, fiches en CSV. |
| `recits.js` | « Impact » : le chiffre du récit lu se décompose en points, qui se redistribuent d'un récit à l'autre. |
| `lecture.js` | Suivi de la lecture, commun à « Notre histoire », à « Expertises » et à « Impact » : dit quelle étape est sous les yeux. |
| `carte-voisins.js` | Frontières du Tchad avec ses voisins, noms des pays et position des villes, pour `scene.js` et `carte-points.js`. |
| `carte-tchad.js` | Contours des 23 provinces et position des étiquettes. Données géographiques, à ne modifier que pour corriger un tracé. |
| `donnees.js` | Accès au contenu (`DATA`, `PLATS`, `CORDIS`, `HISTOIRE`, `PHOTOS`, `RECITS`), sous la forme qu'attendent les pages. |
| `contenu.js` | Généré par `outils/generer.mjs` à partir de `src/data/`. Ne pas le modifier. |
| `outils.js` | Échappement HTML (`esc`), typographie française (`typo`), raccourci de description (`resume`), empreinte, navigation (`aller`), constantes (`SITE`, `SYNEX`, `ARR`). |
| `icones.js` | Pictogrammes au trait, une entrée par pictogramme. |

Les modules s'importent entre eux par des chemins relatifs (`import { esc } from "./outils.js"`). Aucun module ne touche au navigateur au moment de son chargement : c'est ce qui permet à `outils/generer.mjs` de les exécuter dans Node. Les accès à `document`, `window`, `location` ou `history` se trouvent seulement dans les fonctions `lie*()`, dans `scene.js`, `carte-points.js`, `parcours.js`, `references.js`, `registre.js`, `exports-registre.js`, `formulaires.js`, `mouvement.js` et dans `routeur.js`.

## Gabarit et composants des pages

`src/gabarit/page.html` contient ce qui est commun à toutes les pages : la balise `<head>` (police, icônes, feuille de style) et des repères que remplit `outils/generer.mjs` :

| Repère | Contenu inséré |
| --- | --- |
| `<!-- seo:debut -->…<!-- seo:fin -->` | titre, description, adresse canonique, balises de partage, données structurées |
| `<!-- composant:entete -->` | `src/composants/entete.html` : liens rapides, logo et menu principal |
| `<main id="app"></main>` | HTML de la page, produit par les modules de `assets/js/` |
| `<!-- composant:pied-de-page -->` | `src/composants/pied-de-page.html`, avec la liste des expertises et des bureaux tirée de `src/data/` |
| `<!-- modules:debut -->…<!-- modules:fin -->` | table d'import des modules et script d'entrée |

Les commentaires écrits `<!--# … -->` dans ces fichiers sont des notes pour les développeurs : le générateur les retire. Le lien du menu qui correspond à la page reçoit `aria-current="page"` d'après l'attribut `data-nav`.

## Version anglaise (`/en/`)

Le français est la seule source. `outils/anglais.mjs`, appelé par `npm run generer`, copie le site dans un dossier temporaire, y remplace les textes français par leur traduction, lance le même générateur, puis rapporte les pages (`en/`) et les modules traduits (`assets/en/`). Ces deux dossiers sont générés : ne pas les modifier.

| Fichier | Rôle |
| --- | --- |
| `src/anglais/contenus.json` | Traduction des textes de `src/data/` : `{ "texte français": "texte anglais" }`. |
| `src/anglais/code.json` | Traduction des textes écrits dans `assets/js/` et `src/composants/`, fichier par fichier. |
| `src/anglais/pages.js` | Table des pages anglaises. |
| `assets/js/langue.js` | Correspondance entre les adresses françaises et anglaises, utilisée par le lien de langue. |

Quand un texte français change, sa traduction ne correspond plus : la page anglaise affiche alors le nouveau texte en français et `npm run generer` signale « texte(s) sans traduction ». La génération n'est pas bloquée. Pour corriger, ajouter la traduction du nouveau texte dans le fichier concerné, puis relancer `npm run generer` ; `npm run anglais` génère la seule version anglaise et donne la même liste.

## Premier affichage et navigation

Le générateur écrit sur `<main id="app">` deux attributs : `data-route`, l'adresse de la page, et `data-h`, l'empreinte du HTML produit. Au chargement, le routeur calcule à nouveau le HTML de la page ; si l'empreinte est la même, il garde le HTML déjà affiché et se contente de brancher les comportements. Sinon (contenu modifié depuis la dernière génération, par exemple un récit publié depuis `/admin/`), il remplace le contenu.

Un clic sur un lien interne change l'adresse avec `history.pushState` et affiche la nouvelle page sans recharger. Pour changer de page depuis le code, utiliser `aller(url)` (`outils.js`).

## Versions des fichiers et cache

GitHub Pages autorise les navigateurs à garder un fichier dix minutes en cache. Pour qu'un visiteur ne mélange jamais une ancienne et une nouvelle version des modules, le générateur écrit dans chaque page une table d'import (`<script type="importmap">`) qui donne à chaque module une adresse suivie de `?v=<empreinte du fichier>`. La feuille de style reçoit le même traitement. Ces versions sont mises à jour par `npm run generer` : il n'y a rien à faire à la main.

Les navigateurs qui ne connaissent pas les modules JavaScript affichent les pages telles qu'elles ont été générées, sans filtres ni navigation sans rechargement.

## Ajouter une page

1. Créer `assets/js/pages/<nom>.js` avec une fonction `page<Nom>()` qui renvoie le HTML (titre, photo et fin de page viennent de `pages/blocs.js`), et si besoin une fonction `lie<Nom>()` dans `mouvement.js` pour les comportements.
2. Dans `assets/js/pages.js`, importer ces fonctions et ajouter l'entrée : `"<adresse>": { r: page<Nom>, b: lie<Nom>, nav: "<nom>", nom: "<Nom>", t: "<titre>", d: "<description>" }`.
3. Si la page doit figurer dans le menu, ajouter `<a class="nav-link" href="/<adresse>/" data-nav="<nom>">…</a>` dans `src/composants/entete.html`.
4. Lancer `npm run generer`, `npm run verifier` et `npm run serveur`.

Pour une ancienne adresse à conserver, ajouter la correspondance dans `REDIRECTIONS` en tête de `outils/generer.mjs`.

## Ajouter un champ de contenu

1. Ajouter le champ dans le fichier de `src/data/` concerné et le décrire dans `docs/contenu.md`.
2. L'utiliser dans la page (`assets/js/pages/…`), toujours à travers `esc()`, et `typo()` pour un texte en français.
3. S'il est obligatoire ou limité à certaines valeurs, ajouter le contrôle dans `outils/verifier.mjs`.

## Conventions

- Noms en français dans le code, comme dans le contenu.
- Toute valeur insérée dans du HTML passe par `esc()`. Les textes en français passent par `typo()`, qui place les espaces insécables : le contenu garde des espaces ordinaires.
- Les couleurs et les rayons viennent des variables de `:root` dans `assets/site.css`.
- Les pages générées (`index.html` de chaque dossier, y compris celui de la racine, `404.html`, `sitemap.xml`, `robots.txt`) et `assets/js/contenu.js` ne se modifient jamais à la main.
- Un bloc HTML qui se répète d'une page à l'autre devient une fonction de `assets/js/pages/blocs.js` (`titre`, `figure`, `infos`, `finDePage`…), plutôt qu'une copie du HTML dans chaque rubrique.
- Le code suit ESLint (`eslint.config.js`) et Prettier (`.prettierrc.json`) : `npm run lint` et `npm run format` avant chaque demande de fusion.
- Les outils d'`outils/` n'utilisent que Node, sauf `liens.mjs` (linkinator). Le site publié n'a aucune dépendance.
- Accessibilité : un seul `h1` par page (classe `page-title-anchor`, qui reçoit le focus après une navigation), un texte alternatif pour chaque image, `aria-hidden="true"` sur les pictogrammes décoratifs, `aria-live` sur les compteurs qui changent avec les filtres.

## Vérification

`npm run verifier` contrôle les fichiers de `src/data/` (champs obligatoires, statuts et domaines autorisés, provinces orthographiées comme dans `carte-tchad.js`, images présentes) et les pages générées (titre, description, adresse canonique, titres uniques, liens internes). `npm run liens` parcourt le site servi en local avec linkinator et signale les liens cassés (`-- --externes` pour les liens vers d'autres sites). Le workflow `.github/workflows/generer-pages.yml` lance ESLint, Prettier, la génération et la vérification sur chaque demande de fusion et sur `main`.

## Points connus

- Les champs du contenu hérités de la première version ont des noms courts (`t`, `th`, `cl`, `zo`…). Leur signification est donnée dans `docs/contenu.md` ; les renommer demande de modifier en même temps le contenu et les pages qui les lisent.
- Les textes fixes des rubriques (titres, paragraphes d'introduction, formulaires) sont écrits dans `assets/js/pages/*.js`, pas dans `src/data/`.
- Sur l'accueil, la présentation du C-VIT (anciennement Synex) et les trois résultats sont écrits dans `assets/js/pages/accueil.js`.
