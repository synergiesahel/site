# Synergie Sahel : site vitrine

Site statique publié sur https://www.synergiesahel.org par GitHub Pages (branche `main`, dossier racine), sans dépendance de build.

## Où modifier quoi

- Contenu (projets, équipe, chiffres, bailleurs, expertises) : objet `DATA` dans `assets/site.js`.
- Titre et description de chaque page pour les moteurs de recherche : objet `PAGES` dans `assets/site.js`, et champs `h1`, `st`, `sd` de chaque expertise dans `DATA.expertises`.
- Plateformes : tableau `PLATS` dans `assets/site.js`.
- Cartographie (`/cartographie/`, ancienne adresse `/cordis-entrepreneuriat/` redirigée) : tableau `CORDIS` dans `assets/site.js`, une fiche par projet avec ses sources ; date de mise à jour dans `CORDIS_MAJ`. Ne renseigner un champ que si une source publique le donne.
- Équipe (direction, board consultatif, équipe, consultants associés) : fichier `content/equipe.json`, un profil par bloc ; portraits dans `assets/equipe/`. Le générateur en tire `assets/equipe.js`, à ne pas modifier à la main.
- Photos d'action (deux au plus par page) : objet `PHOTOS` dans `assets/site.js`, fichiers dans `assets/photos/`.
- Formulaire de candidature au vivier : fonction `pageCandidature` dans `assets/site.js`.
- Encart Zottle (lien vers https://zottle.org/) : fonction `pubZottle` dans `assets/site.js`.
- Carte : contours des 23 provinces dans la constante `MAP` de `assets/site.js`.
- Mise en forme : `assets/site.css`.
- Animations de fond : fichiers SVG de `assets/motions/` (sans texte, figés si le visiteur a demandé moins d'animations). Fonction `MOTION` dans `assets/site.js` ; en-têtes des pages intérieures dans `MOTIONS_PAGES` (fichier et variante « sombre » ou « clair ») ; ouverture, transitions, résultats et bandeau final dans `pageHome` et `bande` ; transitions entre sections insérées automatiquement par `transitions()` (une bande animée à chaque changement de fond : blanc, crème, sombre, brun du pied de page ; un séparateur Fil ou Points entre deux sections de même fond).
- Carrousel de l'accueil : liste `DIAPOS` dans `assets/site.js` (photo, rubrique, lien, légende), photos en deux tailles (`-800.jpg`, `-1600.jpg`) dans `assets/photos/`. Défilement toutes les deux secondes, arrêt au survol, au focus clavier, hors écran et avec le bouton pause ; pas de défilement automatique si le visiteur a demandé moins d'animations. Le catalogue complet des 31 designs (dont ceux qui ne sont pas utilisés) est le fichier « synergie-sahel-designs.html » fourni le 9 décembre 2026.
- Récits de la rubrique Impact : fichier `content/impact.json`, modifiable depuis la page d'administration `/admin/` (voir plus bas).
- En-tête, pied de page et balises communes : `index.html`, qui sert de gabarit à toutes les pages.

## Génération des pages

Chaque rubrique a sa propre adresse (`/expertises/`, `/projets/`, `/expertises/suivi-evaluation/`, etc.) et son fichier `index.html`, avec le contenu déjà écrit en HTML pour que Google puisse le lire. Ces fichiers, ainsi que `404.html`, `sitemap.xml` et `robots.txt`, sont produits par :

```
node outils/generer.mjs
```

Le workflow `.github/workflows/generer-pages.yml` lance cette commande à chaque modification de `index.html`, de `assets/`, de `outils/` ou de `content/` sur `main`, puis enregistre les fichiers produits. Si le workflow est désactivé, lancer la commande à la main avant de publier.

Les anciennes adresses en `#/rubrique` sont converties automatiquement vers `/rubrique/`.

## Rubrique Impact et administration

Les récits de la rubrique Impact (`/impact/` et `/impact/<adresse-du-récit>/`) viennent de `content/impact.json`. L'ordre du fichier est l'ordre d'affichage ; les quatre premiers récits fournissent les chiffres affichés en tête de la rubrique et sur l'accueil. Un récit marqué `"publie": false` reste dans le fichier sans apparaître sur le site. Les espaces insécables du français sont ajoutés à l'affichage : le fichier garde des espaces ordinaires.

Le générateur écrit une page HTML par récit publié et supprime celles des récits retirés. Le navigateur relit aussi `content/impact.json` à chaque visite, si bien qu'une modification apparaît dès que GitHub Pages a publié le fichier, avant même la régénération des pages.

La page https://www.synergiesahel.org/admin/ permet aux administrateurs de créer, modifier, réordonner, masquer et supprimer les récits sans toucher au code. Chaque publication enregistre `content/impact.json` sur `main` par l'API GitHub, avec un message de commit ; le workflow régénère ensuite les pages. Toutes les versions restent dans l'historique du dépôt et peuvent être restaurées.

### Accès d'un administrateur

L'administrateur doit avoir le droit d'écriture sur le dépôt `synergiesahel/site`, puis créer un jeton d'accès personnel à granularité fine :

1. Sur GitHub, ouvrir Settings, Developer settings, Personal access tokens, Fine-grained tokens, puis Generate new token.
2. Resource owner : `synergiesahel`. Repository access : Only select repositories, puis `site`.
3. Repository permissions : Contents en Read and write, toutes les autres permissions en No access.
4. Fixer une date d'expiration (90 jours par exemple), générer le jeton et le coller sur la page d'administration.

Si `synergiesahel` est un compte personnel et non une organisation, le jeton doit être créé depuis ce compte. Si l'organisation impose l'approbation des jetons, un propriétaire l'approuve dans les paramètres de l'organisation avant la première connexion.

Le jeton reste dans le navigateur de l'administrateur : dans l'onglet seulement par défaut, ou sur l'ordinateur si la case « Rester connecté » est cochée. Il n'est envoyé qu'à `api.github.com`. En cas de perte ou de départ d'un administrateur, révoquer le jeton dans les réglages GitHub du compte concerné.

Si deux personnes publient en même temps, la seconde publication est refusée et la page demande de recharger avant de refaire les changements. Une modification faite directement dans le dépôt est traitée de la même manière.

## Charte graphique

- Logo : or `#B18403` (couleur du fichier officiel), utilisé tel quel dans l'en-tête, le favicon et l'image de partage.
- Accent du site : marron `#7A3B17`, survol `#5E2C10`, teinte de fond `#F8F4F1`.
- Texte : `#1E1916` ; texte secondaire : `#6A615B` ; fond : blanc.
- Fonds sombres (ouverture de l'accueil, bloc photo, résultats, bandeau final) : brun `#24150C`, trame de points blanche ; pied de page `#3A2416`. Trait d'accent des liens : `#C8622B`.
- Police : Plus Jakarta Sans (titres en graisse 800, chiffres en graisse 300), chargée depuis Google Fonts dans `index.html`.
- Pictogrammes au trait d'une seule couleur : objet `ICO` dans `assets/site.js`.

Logos sans mention de province dans `assets/` : `logo-horizontal.svg`, `logo-vertical.svg`, `symbole.svg`. Favicon : `favicon.svg`, `favicon.ico`, `apple-touch-icon.png`. Image de partage : `assets/partage.png`.

## Chad Conflict and Violence Tracker

Le Chad Conflict and Violence Tracker, anciennement Synex, dispose de son propre site, https://www.synex.synergiesahel.org (dépôt `synergiesahel/synex`). Le dossier `synex/` de ce dépôt ne contient plus qu'une redirection vers cette adresse, pour les anciens liens. Dans le menu, le nom long est abrégé en « Tracker » pour tenir sur une ligne ; le nom complet figure dans l'infobulle du lien.

## Publier une modification

1. Créer une branche à partir de `main` et y faire la modification (un sujet par branche).
2. Ajouter une ligne dans `CHANGELOG.md`, sous la date du jour.
3. Ouvrir une demande de fusion (pull request) vers `main` : GitHub y montre, fichier par fichier, ce qui change.
4. Fusionner : GitHub Pages publie `main`, et le workflow régénère les pages.

Pour annuler une publication, utiliser le bouton Revert de la demande de fusion concernée. Le contenu courant se modifie dans trois fichiers : `content/equipe.json` (équipe), `content/impact.json` (récits) et `assets/site.js` (projets, plateformes, CORDIS).
