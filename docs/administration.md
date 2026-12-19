# Administration des récits Impact

## Fonctionnement

Les récits de la rubrique Impact (`/impact/` et `/impact/<adresse-du-récit>/`) viennent de `src/data/impact.json` (champs décrits dans `docs/contenu.md`). L'ordre du fichier est l'ordre d'affichage ; les quatre premiers récits fournissent les chiffres affichés en tête de la rubrique et sur l'accueil. Un récit marqué `"publie": false` reste dans le fichier sans apparaître sur le site.

Le générateur écrit une page HTML par récit publié et supprime celles des récits retirés. Le navigateur relit aussi `src/data/impact.json` à chaque visite (`chargerImpact()` dans `assets/js/pages/impact.js`) : une modification apparaît dès que GitHub Pages a publié le fichier, avant même la régénération des pages. Si cette lecture échoue, les récits de la dernière génération restent affichés.

La page https://www.synergiesahel.org/admin/ (`admin/index.html`, indépendante du reste du code) permet aux administrateurs de créer, modifier, réordonner, masquer et supprimer les récits sans toucher au code. Chaque publication enregistre `src/data/impact.json` sur `main` par l'API GitHub, avec un message de commit ; le workflow régénère ensuite les pages. Toutes les versions restent dans l'historique du dépôt et peuvent être restaurées.

## Accès d'un administrateur

L'administrateur doit avoir le droit d'écriture sur le dépôt `synergiesahel/site`, puis créer un jeton d'accès personnel à granularité fine :

1. Sur GitHub, ouvrir Settings, Developer settings, Personal access tokens, Fine-grained tokens, puis Generate new token.
2. Resource owner : `synergiesahel`. Repository access : Only select repositories, puis `site`.
3. Repository permissions : Contents en Read and write, toutes les autres permissions en No access.
4. Fixer une date d'expiration (90 jours par exemple), générer le jeton et le coller sur la page d'administration.

Si `synergiesahel` est un compte personnel et non une organisation, le jeton doit être créé depuis ce compte. Si l'organisation impose l'approbation des jetons, un propriétaire l'approuve dans les paramètres de l'organisation avant la première connexion.

Le jeton reste dans le navigateur de l'administrateur : dans l'onglet seulement par défaut, ou sur l'ordinateur si la case « Rester connecté » est cochée. Il n'est envoyé qu'à `api.github.com`. En cas de perte ou de départ d'un administrateur, révoquer le jeton dans les réglages GitHub du compte concerné.

## Publications simultanées

Si deux personnes publient en même temps, la seconde publication est refusée et la page demande de recharger avant de refaire les changements. Une modification faite directement dans le dépôt est traitée de la même manière.
