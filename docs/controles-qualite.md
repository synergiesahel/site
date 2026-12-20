# Contrôles qualité automatiques

Chaque demande de fusion (pull request) vers `main` déclenche deux flux GitHub Actions, sans aucune action de la personne qui l'ouvre :

- « Pages du site » (`.github/workflows/generer-pages.yml`) : ESLint, Prettier, génération des pages et vérification des contenus (`npm run controle`) ;
- « Contrôle qualité » (`.github/workflows/controle-qualite.yml`) : les trois travaux décrits ci-dessous.

Les deux flux tournent sur les machines gratuites de GitHub Actions. Ils n'utilisent aucun service extérieur, aucun compte et aucun secret. Pendant les contrôles dans le navigateur, seul le serveur local est joignable. La police est hébergée avec le site depuis le 20 décembre 2026 ; une copie de `main` antérieure s'affiche avec la police de secours.

## Principe : comparer la demande à main

Chaque contrôle est lancé deux fois, sur les pages de la demande et sur celles de `main` (copie placée dans `.reference-main`). Un défaut absent de `main` fait échouer le contrôle. Un défaut déjà présent sur `main` est listé dans le résumé de l'exécution, dans un bloc replié, sans bloquer : la demande qui le corrige le fait disparaître de la liste, et aucune demande ne peut en ajouter un nouveau.

Les résultats s'affichent dans l'onglet « Checks » de la demande, puis dans le résumé de chaque exécution. Les captures d'écran et les rapports Lighthouse sont joints à l'exécution (fichiers « rapport-qualite-navigateur » et « rapport-qualite-lighthouse », gardés 14 jours).

## Les contrôles

| Travail | Contrôle | Ce qui bloque |
| --- | --- | --- |
| HTML et liens internes | Validation HTML des 24 pages générées (22 pages du plan du site, `/admin/`, page 404) avec html-validate, règles `html-validate:standard` et `html-validate:a11y` (`.htmlvalidate.json`) | Une erreur de plus que sur `main` pour la même page et la même règle |
| HTML et liens internes | Liens internes (linkinator, `npm run liens`) | Un lien interne cassé |
| Navigateur | Erreurs JavaScript et erreurs de console, dont les blocages de Content-Security-Policy, sur ordinateur (1440 px) et mobile (390 px) | Une erreur absente de `main` |
| Navigateur | Débordement horizontal : page plus large que l'écran | Un débordement absent de `main`, ou plus large |
| Navigateur | Accessibilité WCAG 2.2 niveau AA avec axe-core, contraste des couleurs compris | Une règle non respectée sur plus d'éléments que sur `main` |
| Navigateur | Comparaison visuelle pleine page avec `main` (pixelmatch) | Plus de 1 % de pixels différents sur une page, sauf étiquette « apparence-modifiee » |
| Lighthouse | Lighthouse CI, profil mobile, 3 mesures par page sur `/`, `/projets/`, `/impact/`, `/cartographie/`, `/contact/` ; la mesure médiane compte | Performance sous 75, ou accessibilité, bonnes pratiques ou référencement sous 90 |

Les seuils se règlent à deux endroits : `outils/qualite/lighthouserc.json` pour Lighthouse, option `--seuil` de `outils/qualite/navigateur.mjs` pour la comparaison visuelle (1 % par défaut).

## Changement visuel voulu

Une demande qui change l'apparence du site (couleurs, mise en page, transitions) dépasse le seuil de la comparaison visuelle. Il suffit de poser l'étiquette « apparence-modifiee » sur la demande : les contrôles repartent seuls, l'écart avec `main` reste affiché avec ses captures, mais il ne bloque plus. Les autres contrôles (accessibilité, contraste, débordement, erreurs, Lighthouse) restent bloquants.

Pour la comparaison, les animations sont arrêtées (préférence « réduire les animations », fonds animés SVG figés) et chaque page est parcourue jusqu'en bas avant la capture, pour que les éléments qui apparaissent au défilement soient visibles.

## Lancer les contrôles sur son poste

Après `npm ci` et `npm run generer` :

```
npx playwright install chromium                         # une seule fois
git worktree add ../site-main main                      # copie de main pour la comparaison
npm run qualite:html -- --reference ../site-main
npm run qualite:navigateur -- --reference ../site-main  # captures et rapport dans rapport-qualite/
npm run qualite:lighthouse                              # demande Google Chrome ou Chromium installé
```

Sans `--reference`, chaque défaut trouvé compte comme nouveau. La variable `CHROMIUM_CHEMIN` permet d'utiliser un Chromium déjà installé à la place de celui de Playwright.

## Contrôles obligatoires

Depuis le 20 décembre 2026, l'ensemble de règles « Contrôles obligatoires avant fusion dans main » (Settings, Rules) exige quatre contrôles réussis avant toute mise à jour de `main` : « verifier », « HTML et liens internes », « Navigateur (erreurs, débordement, accessibilité, visuel) » et « Lighthouse (performance, accessibilité, bonnes pratiques, référencement) ». Il interdit aussi de supprimer `main` ou d'en réécrire l'historique.

Les administrateurs du dépôt sont exemptés : leurs publications depuis la page `/admin/` passent, et ils peuvent fusionner une demande en échec en cochant la case de contournement proposée par GitHub. Les autres contributeurs, et les sessions Claude, ne peuvent fusionner qu'une demande dont les quatre contrôles sont au vert.

Le robot de GitHub Actions n'est pas exempté : il ne peut plus enregistrer sur `main` les pages régénérées après une fusion. Le travail « verifier » refuse donc toute demande dont les pages générées ne sont pas à jour : lancer `npm run generer` et enregistrer les fichiers produits avant d'envoyer la branche.
