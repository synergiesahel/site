# Site de Synergie Sahel

Code source de https://www.synergiesahel.org. Le site est statique et publié par GitHub Pages depuis la branche `main`. Chaque page est écrite en HTML à l'avance par `outils/generer.mjs`, à partir du gabarit de `src/gabarit/`, des composants de `src/composants/` et des contenus de `src/data/`. Dans le navigateur, un module JavaScript ajoute ensuite la navigation sans rechargement, les filtres et les cartes.

Le site lui-même n'utilise aucune bibliothèque. Les outils de contrôle (ESLint, Prettier, linkinator) sont des dépendances de développement, avec des versions fixées par `package-lock.json`.

## Installation

Prérequis : Git et Node.js 22 (version indiquée dans `.nvmrc` ; avec nvm, `nvm use` la sélectionne).

```
git clone https://github.com/synergiesahel/site.git
cd site
npm ci              # installe les outils de contrôle aux versions de package-lock.json
npm run generer     # écrit les pages à partir de src/ et assets/js/
npm run verifier    # contrôle les contenus, les titres, les descriptions et les liens internes
npm run serveur     # sert le site sur http://localhost:8000/
```

Le site s'ouvre par le serveur local et non en double-cliquant sur un fichier : les adresses commencent par `/` et les modules JavaScript ne se chargent pas depuis `file://`.

## Commandes

| Commande | Rôle |
| --- | --- |
| `npm run generer` | Écrit toutes les pages, `404.html`, `sitemap.xml` et `robots.txt`. Deux générations successives donnent les mêmes fichiers. |
| `npm run anglais` | Génère la seule version anglaise (`/en/`) et liste les textes français sans traduction. `npm run generer` le fait aussi. |
| `npm run verifier` | Contrôle les fichiers de `src/data/` (champs obligatoires, valeurs autorisées, provinces, images) et les pages générées. |
| `npm run serveur` | Sert le site en local, comme GitHub Pages (port 8000, ou celui donné après `--`). |
| `npm run lint` | ESLint sur `assets/js/` et `outils/`. |
| `npm run format` | Remet en forme le code avec Prettier ; `npm run format:verifier` contrôle sans rien modifier. |
| `npm run liens` | Parcourt le site local et signale les liens internes cassés ; `npm run liens -- --externes` vérifie aussi les liens vers les autres sites. |
| `npm run controle` | ESLint, Prettier, génération et vérification à la suite : la commande à lancer avant d'ouvrir une demande de fusion. |
| `npm run qualite:html`, `qualite:navigateur`, `qualite:lighthouse` | Contrôles qualité lancés aussi sur chaque demande de fusion : validation HTML, erreurs, débordement mobile, accessibilité et comparaison visuelle dans le navigateur, scores Lighthouse (voir `docs/controles-qualite.md`). |

Pour fixer la date écrite dans `sitemap.xml` (par exemple pour comparer deux générations), donner la variable `SOURCE_DATE_EPOCH` en secondes : `SOURCE_DATE_EPOCH=1797638400 npm run generer`.

## Organisation du dépôt

```
src/
  data/               contenus, en JSON (voir docs/contenu.md)
  anglais/            traductions de la version anglaise (voir docs/architecture.md)
  gabarit/page.html   squelette commun à toutes les pages (balises <head>, repères de génération)
  composants/         en-tête (entete.html) et pied de page (pied-de-page.html) de toutes les pages
assets/
  js/                 code exécuté dans le navigateur et par le générateur (voir docs/architecture.md)
    main.js           point d'entrée dans le navigateur
    routeur.js        navigation sans rechargement
    pages.js          table des pages : adresse, titre, description, rendu
    pages/            un fichier par rubrique (accueil.js, projets.js, cartographie.js…)
    composants.js     blocs HTML partagés : en-tête de page et de section, tuile, ligne de liste,
                      ligne de référence, lien fléché, bandeau, photos
    habillage.js      jointures entre sections, en-têtes à colonnes de couleur, bloc « Voir aussi »
    animations.js     apparitions au défilement, filtres repliés sur mobile
    scene.js          ouverture animée de l'accueil (points, carte, tableau, graphique, rapport)
    carte-points.js   carte de points de « Notre histoire » (parcours.js), de Projets (references.js) et de la
                      Cartographie (registre.js) ; carte-tchad.js contient les contours des provinces
    recits.js         figure en points de la page Impact ; lecture.js suit l'étape lue
    relais.js         ouverture de la page Expertises : six photos se relaient avec les six dessins
    engagements.js    scènes en points de la méthode (page Expertises)
    reseau.js         réseau que l'on coupe et rétablit, à l'ouverture de la page Plateformes
    mouvement.js      animations des autres sections de l'accueil
    carte-voisins.js  bande du Sahel et pays voisins du Tchad, pour l'ouverture de l'accueil
    donnees.js        accès aux contenus ; contenu.js est généré, à ne pas modifier
    outils.js         échappement HTML, typographie française, constantes
    icones.js         pictogrammes au trait
  site.css            feuille de style unique
  equipe/, photos/    portraits et photos d'action
  logo-*.svg, …       logos et image de partage
admin/                page d'administration des récits Impact (voir docs/administration.md)
outils/               generer.mjs, verifier.mjs, serveur.mjs, liens.mjs
  qualite/            contrôles qualité des demandes de fusion (HTML, navigateur, Lighthouse)
docs/                 documentation pour les développeurs
index.html, <rubrique>/index.html, 404.html, sitemap.xml, robots.txt
                      fichiers générés, publiés tels quels : ne pas les modifier à la main
```

## Où modifier quoi

| Ce qui change | Fichier |
| --- | --- |
| Références de Synergie Sahel (page Projets, cartes, accueil) | `src/data/projets.json` |
| Expertises, avec le titre et la description de leur page | `src/data/expertises.json` |
| Bureaux, bailleurs de référence (avec leur logo dans `assets/logos/`), méthode | `src/data/organisation.json` |
| Plateformes (Chad Conflict and Violence Tracker, Zottle, HUB JEUNE) | `src/data/plateformes.json` |
| Cartographie de l'appui à l'entrepreneuriat | `src/data/cartographie.json` |
| Page « Notre histoire » | `src/data/histoire.json` |
| Équipe et consultants associés | `src/data/equipe.json`, portraits dans `assets/equipe/` |
| Récits Impact | `src/data/impact.json`, ou la page `/admin/` |
| Photos d'action (deux au plus par page) | `src/data/photos.json`, fichiers dans `assets/photos/` |
| Groupes de provinces (les 17 provinces du SWEDD+) | `src/data/provinces.json` |
| Titre et description d'une rubrique pour les moteurs de recherche | `assets/js/pages.js` |
| Textes fixes d'une rubrique (titres, paragraphes, formulaires) | `assets/js/pages/<rubrique>.js` |
| Liens rapides, logo et menu principal | `src/composants/entete.html` |
| Pied de page | `src/composants/pied-de-page.html` (la liste des expertises et des bureaux est remplie à la génération) |
| Balises communes du `<head>` (police, icônes, feuille de style) | `src/gabarit/page.html` |
| Blocs répétés (tuile, ligne de liste, en-tête de section, lien fléché) | `assets/js/composants.js` |
| Photos plein écran de l'accueil | liste `DIAPOS` de `assets/js/pages/accueil.js`, photos dans `assets/photos/` |
| Jointures entre sections, en-têtes à colonnes de couleur, bloc « Voir aussi » | `assets/js/habillage.js`, styles « Transitions mécaniques » à la fin de `assets/site.css` |
| Animations de l'accueil | `assets/js/scene.js` (ouverture) et `assets/js/mouvement.js` (autres sections) |
| Animations au défilement des autres pages, filtres repliés sur mobile | `assets/js/animations.js` |
| Mise en forme | `assets/site.css` |

Après chaque modification, lancer `npm run generer` puis `npm run verifier`, et regarder le résultat avec `npm run serveur`.

## Ajouter un projet à la Cartographie

La Cartographie (`/cartographie/`) lit le fichier `src/data/cartographie.json`. Chaque projet y est une fiche de la liste `projets`, dans l'ordre d'affichage. Le sens de chaque champ est donné dans `docs/contenu.md`, section cartographie.json.

1. Créer une branche : `git switch -c cartographie-<sigle du projet>`.
2. Ouvrir `src/data/cartographie.json` et ajouter la fiche à la place voulue dans `projets`. Exemple, la fiche du projet JED telle qu'elle figure dans le fichier :

   ```json
   {
     "dm": ["Formation et emploi", "Jeunes et femmes"],
     "s": "JED",
     "t": "Projet Jeunesse vers l'emploi durable",
     "b": ["AFD"],
     "op": "ESSOR et Bet Al Nadjah",
     "m": "8 000 000 EUR",
     "an": "2022-2026",
     "st": "Achevé",
     "ty": "Incubation et accompagnement",
     "prov": ["N'Djaména"],
     "zo": "N'Djaména et principales villes secondaires",
     "c": "17 000 jeunes à accompagner, 8 OSC appuyées",
     "d": "Formation et insertion dans cinq villes, chèques services et prêts d'honneur de Bet Al Nadjah pour l'auto-emploi et la création d'entreprise.",
     "src": [["Fiche projet de l'AFD", "https://www.afd.fr/fr/projets/projet-jeunesse-vers-emploi-durable"]],
     "ct": ["Hervé Pizeube Gabdoulbe, directeur pays de l'ONG ESSOR", "https://tchadinfos.com/?p=368929"]
   }
   ```

   Chaque fiche repose sur une source publique, citée dans `src`. Sont obligatoires : l'intitulé `t`, le statut `st`, le type d'appui `ty`, l'objet `d`, au moins un bailleur `b`, un domaine `dm` et une source `src`. Un autre champ dont la source ne donne pas l'information reste vide (`""` ou `[]`) ; le contact `ct` est omis quand aucun contact n'est publié. Les domaines `dm` sont pris dans la liste `domaines` du même fichier, le statut `st` parmi « En cours », « Achevé », « En préparation » et « Statut non publié », les provinces `prov` avec l'orthographe de la carte (liste dans `docs/contenu.md`).
3. Mettre à jour la date `mise_a_jour` en tête du fichier.
4. Lancer `npm run generer`, puis `npm run verifier` : une province mal orthographiée, un statut ou un domaine inconnu, un champ obligatoire manquant sont signalés avec le nom de la fiche.
5. Lancer `npm run serveur` et vérifier la fiche sur http://localhost:8000/cartographie/ : liste, filtres, carte et export.
6. Publier comme indiqué ci-dessous.

## Animations et habillage

- L'accueil et les autres pages n'ont pas le même mouvement. L'accueil suit le défilement, sans jointure entre les sections ; les autres pages gardent la famille dite mécanique décrite plus bas. La règle `prefers-reduced-motion` coupe toutes les animations et rien n'est caché dans ce cas.
- Ouverture de l'accueil (`assets/js/scene.js`) : un point représente un relevé de terrain. Les mêmes points, dessinés sur un canevas fixe pendant que la page défile, forment la carte du Tchad parmi ses voisins, puis un tableau de données, les mandats de terrain par province et enfin un rapport. Sous 600 px, ou sous 900 px en portrait, le texte passe sous la carte : la condition est écrite dans `scene.js` (`ETROIT`) et dans `site.css`, à changer ensemble. Les nombres du graphique sont comptés dans `src/data/projets.json` ; les textes et les photos sont dans `assets/js/pages/accueil.js` ; les villes et les frontières dans `assets/js/carte-voisins.js` (Natural Earth, domaine public).
- Autres sections de l'accueil (`assets/js/mouvement.js` et la partie « Accueil » de `assets/site.css`) : titres qui montent mot à mot, photo qui suit la ligne d'expertise survolée, récits à faire glisser, frise des mandats par année. Pour les résultats, le nombre de points dessinés est exact : modifier `RESULTATS` dans `accueil.js` change le chiffre et la trame.
- Scènes dessinées de l'accueil, dans `assets/motions/`. Le marché (`marche.svg`, version téléphone `-mobile`, version sans mouvement `-fixe`) se joue une fois à l'entrée dans l'écran. La piste, au-dessus du pied de page, est découpée en plans (`piste-ciel`, `piste-loin`, `piste-villages`, `piste-points`) que la feuille de style fait glisser, pour rester fluide sur un petit téléphone ; seule la moto est une image animée. Les deux ont un bouton pause et s'arrêtent hors écran.
- Autres pages : des aplats de couleur montent, descendent ou glissent une seule fois, à l'entrée dans l'écran (`--meca` dans `assets/site.css`), sans jamais tourner en boucle.
- En-têtes des pages intérieures : table `MOTIONS_PAGES` de `assets/js/habillage.js` (« sombre » ou « clair ») ; six colonnes de couleur descendent du haut au chargement, selon un des trois motifs de hauteur choisis d'après le nom de la page.
- Jointures entre sections : insérées par `transitions()` dans `assets/js/habillage.js`. Entre deux fonds différents, huit dents de la couleur suivante montent l'une après l'autre ; entre deux sections blanches ou crème, un pignon et sa roue tournent d'un tiers de tour sur une crémaillère ; deux sections sombres restent jointives. Les jointures s'animent quand elles entrent dans l'écran (`engrener()` dans `assets/js/animations.js`).
- Apparition au défilement : les blocs d'une section située sous l'écran se découvrent de haut en bas, l'un après l'autre, puis les éléments des tuiles, listes et chiffres glissent en piston.
- Survols : un aplat orange glisse sous les tuiles, une barre orange descend le long des lignes de liste, les flèches avancent par crans.
- Changement de page : fondu court de l'ancienne page vers la nouvelle (`document.startViewTransition` dans `assets/js/routeur.js`, « Changement de page » dans `assets/site.css`) ; l'en-tête reste en place. Un navigateur qui ne connaît pas cette fonction affiche la page directement.
- Bloc « Voir aussi » : tables `VERS` et `SUITES` de `assets/js/habillage.js`, trois pages proposées avant le bandeau final.
- Photos plein écran de l'accueil : liste `DIAPOS` de `assets/js/pages/accueil.js` (photo, lien, titre, légende), photos en deux tailles (`-800.jpg`, `-1600.jpg`) dans `assets/photos/`. Une photo toutes les sept secondes ; le défilement s'arrête au survol, au focus clavier, hors écran, avec le bouton pause et dès que le visiteur choisit une photo ; il ne démarre pas si le visiteur a demandé moins d'animations.
- Carrousel de la page Impact : une photo toutes les deux secondes, avec les mêmes arrêts au survol, au focus et au bouton pause.
- Expertises (`assets/js/savoirs.js`, dessins dans `assets/js/formes.js`) : à côté du texte, les mêmes points se déplacent d'un dessin à l'autre, un par expertise. Pour une nouvelle expertise, ajouter son dessin dans `formes.js` et son entrée dans `ETAPES` (`assets/js/pages/expertises.js`) : titre, photos, composition et, s'il existe, le récit d'impact dont vient son chiffre. Le chiffre, ses points et son mandat sont lus dans `src/data/` ; une expertise sans chiffre sourcé n'en montre pas.
- Plateformes (`assets/js/reseau.js`) : une démonstration de cinq secondes au premier affichage, puis le bouton coupe et rétablit le réseau. Un point représente une fiche ; la scène est un schéma, sans donnée réelle.
- Blocs de couleur de la page Cartographie : ils montent et prennent leur teinte au fil du défilement (`defilerBlocs` dans `assets/js/animations.js`).

## Charte graphique

- Logo : or `#B18403` (couleur du fichier officiel), utilisé tel quel dans l'en-tête, le favicon et l'image de partage.
- Aplats de couleur (variables de `assets/site.css`) : noir brun `#1E1916`, bruns `#3B2215`, `#5E2C10`, `#7A3B17`, orange `#B5541F`, sable `#E9D6C7`, crème `#F6EEE8`, pêche `#F3C9A8`, orange clair `#F0A26F`. L'orange `#B5541F` est le seul orange qui porte un texte blanc courant (contraste 4,94) : chiffres clés, tuiles, boutons d'appel, provinces à mandat.
- Accent du texte : marron `#7A3B17`, survol `#5E2C10` ; texte `#1E1916`, texte secondaire `#6A615B`, fond blanc ; pied de page `#5E2C10`.
- Angles nets partout ; seuls les champs de formulaire sont arrondis (4 px).
- Police : Plus Jakarta Sans (titres en graisse 800, texte en 400 et 600, chiffres en 300), hébergée dans `assets/polices/` (licence SIL OFL 1.1). Tailles de texte : variables `--t-…` de `assets/site.css`.
- Pictogrammes au trait d'une seule couleur : `assets/js/icones.js`.

Logos sans mention de province dans `assets/` : `logo-horizontal.svg`, `logo-vertical.svg`, `symbole.svg`. Favicon : `favicon.svg`, `favicon.ico`, `apple-touch-icon.png`. Images de partage : une par page dans `assets/partage/`, reliées aux pages par `src/partage.json`, en français et en anglais.

## Chad Conflict and Violence Tracker

Le Chad Conflict and Violence Tracker, anciennement Synex, dispose de son propre site, https://www.cvit.synergiesahel.org (constante `SYNEX` de `assets/js/outils.js`). Le dossier `synex/` de ce dépôt ne contient plus qu'une redirection, pour les anciens liens.

## Publication

GitHub Pages publie le contenu de la branche `main`. Toute modification passe par une branche et une demande de fusion (pull request) relue avant publication.

1. Créer une branche à partir de `main` (un sujet par branche) et y faire la modification.
2. Lancer `npm run controle` (ESLint, Prettier, génération, vérification), puis `npm run liens`. Enregistrer les fichiers modifiés et les pages régénérées : une demande dont les pages ne sont pas à jour est refusée.
3. Ajouter une ligne dans `CHANGELOG.md`, sous la date du jour, pour tout changement visible sur le site.
4. Envoyer la branche et ouvrir une demande de fusion vers `main`. Le workflow « Pages du site » (`.github/workflows/generer-pages.yml`) refait les contrôles : une erreur de code, de contenu ou un lien interne cassé s'affiche dans la demande. Le workflow « Contrôle qualité » (`.github/workflows/controle-qualite.yml`) compare ensuite la demande à `main` : HTML, liens, erreurs de console, débordement mobile, accessibilité et contraste, apparence et scores Lighthouse. Si la demande change l'apparence du site volontairement, poser l'étiquette « apparence-modifiee » (voir `docs/controles-qualite.md`).
5. Après relecture et accord, fusionner. GitHub Pages publie `main` en quelques minutes, et le workflow régénère les pages si besoin.
6. Vérifier le site en ligne sur les pages modifiées.

Pour annuler une publication, utiliser le bouton Revert de la demande de fusion concernée.

## Documentation

- `docs/architecture.md` : fonctionnement du site, rôle de chaque module, ajout d'une page, conventions de code.
- `docs/contenu.md` : description de chaque fichier de `src/data/`, champ par champ.
- `docs/administration.md` : page d'administration des récits Impact et accès des administrateurs.
- `CHANGELOG.md` : journal des modifications visibles sur le site.

