# Synergie Sahel : site vitrine

Site en un seul fichier (`index.html`), sans dépendance de build. Le contenu se modifie dans l'objet `DATA` en bas du fichier.

## Mise en ligne

- **GitHub Pages** : Settings > Pages > Source « Deploy from a branch », branche `main`, dossier `/ (root)`.
- **Vercel** : importer le dépôt, framework « Other », aucun build. Le fichier `index.html` est servi tel quel.

## Contenu

- Projets, équipe, chiffres : objet `DATA` dans `index.html`.
- Photos d'équipe : champ `img` de chaque membre (chemin relatif, par exemple `img/kadidja.jpg`).
- Carte : contours des 23 provinces dans la constante `MAP`.
