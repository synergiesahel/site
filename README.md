# Synergie Sahel : site vitrine

Site statique publié sur https://www.synergiesahel.org par GitHub Pages (branche `main`, dossier racine), sans dépendance de build.

## Où modifier quoi

- Contenu (projets, équipe, chiffres, bailleurs, expertises) : objet `DATA` dans `assets/site.js`.
- Titre et description de chaque page pour les moteurs de recherche : objet `PAGES` dans `assets/site.js`, et champs `h1`, `st`, `sd` de chaque expertise dans `DATA.expertises`.
- Plateformes : tableau `PLATS` dans `assets/site.js`.
- Carte : contours des 23 provinces dans la constante `MAP` de `assets/site.js`.
- Mise en forme : `assets/site.css`.
- En-tête, pied de page et balises communes : `index.html`, qui sert de gabarit à toutes les pages.

## Génération des pages

Chaque rubrique a sa propre adresse (`/expertises/`, `/projets/`, `/expertises/suivi-evaluation/`, etc.) et son fichier `index.html`, avec le contenu déjà écrit en HTML pour que Google puisse le lire. Ces fichiers, ainsi que `404.html`, `sitemap.xml` et `robots.txt`, sont produits par :

```
node outils/generer.mjs
```

Le workflow `.github/workflows/generer-pages.yml` lance cette commande à chaque modification de `index.html`, de `assets/` ou de `outils/` sur `main`, puis enregistre les fichiers produits. Si le workflow est désactivé, lancer la commande à la main avant de publier.

Les anciennes adresses en `#/rubrique` sont converties automatiquement vers `/rubrique/`.

## Charte graphique

- Logo : or `#B18403` (couleur du fichier officiel), utilisé tel quel dans l'en-tête, le favicon et l'image de partage.
- Accent du site : marron `#7A3B17`, survol `#5E2C10`, teinte de fond `#F8F4F1`.
- Texte : `#1E1916` ; texte secondaire : `#6A615B` ; fond : blanc.
- Pictogrammes au trait d'une seule couleur : objet `ICO` dans `assets/site.js`.

Logos sans mention de province dans `assets/` : `logo-horizontal.svg`, `logo-vertical.svg`, `symbole.svg`. Favicon : `favicon.svg`, `favicon.ico`, `apple-touch-icon.png`. Image de partage : `assets/partage.png`.

## Synex

Synex dispose de son propre site, https://www.synex.synergiesahel.org (dépôt `synergiesahel/synex`). Le dossier `synex/` de ce dépôt ne contient plus qu'une redirection vers cette adresse, pour les anciens liens.
