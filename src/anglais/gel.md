# Version anglaise figée

Tant que ce fichier existe, `npm run generer` ne touche ni à `en/` ni à `assets/en/` : les pages anglaises restent telles que publiées le 24 décembre 2026, avec leur propre copie de la feuille de style (`assets/en/site.css`). Le français peut ainsi être publié avant sa traduction.

Pour lever le gel : supprimer ce fichier, mettre à jour `code.json` et `contenus.json`, puis lancer `npm run generer`. La génération réécrit `en/` et `assets/en/` en entier : la copie de la feuille de style disparaît d'elle-même.
