# Contenu du site : fichiers de `src/data/`

Tout le contenu modifiable du site se trouve dans `src/data/`, au format JSON. Après une modification, lancer `npm run generer` puis `npm run verifier` : la vérification signale un champ manquant, une valeur non prévue ou une province mal orthographiée, avec le fichier et la fiche concernés.

Règles communes :

- Les textes s'écrivent avec des espaces ordinaires. Les espaces insécables du français (avant « : ; ? ! % », dans « 2 405 », à l'intérieur des guillemets) sont ajoutés à l'affichage.
- Les provinces s'écrivent exactement comme sur la carte : Barh El Gazel, Batha, Borkou, Chari-Baguirmi, Ennedi-Est, Ennedi-Ouest, Guéra, Hadjer-Lamis, Kanem, Lac, Logone Occidental, Logone Oriental, Mandoul, Mayo-Kebbi Est, Mayo-Kebbi Ouest, Moyen-Chari, N'Djaména, Ouaddaï, Salamat, Sila, Tandjilé, Tibesti, Wadi Fira.
- Un champ `prov` contient soit une liste de provinces, soit le nom d'un groupe défini dans `provinces.json` (par exemple `"prov": "SWEDD+"`).
- L'ordre des fiches dans un fichier est l'ordre d'affichage.

Les champs hérités de la première version ont des noms courts ; leur signification est donnée ci-dessous.

## projets.json

Références de Synergie Sahel : page Projets, cartes, pages des expertises, accueil.

| Champ | Contenu |
| --- | --- |
| `t` | Titre du mandat |
| `th` | Domaine ; doit être égal au champ `th` d'une expertise (lien avec la page de l'expertise et filtres de la page Projets) |
| `an` | Année ou période (« 2025-2026 ») |
| `cl` | Client et bailleur (« SWEDD+ · Banque mondiale ») |
| `zo` | Zone, en texte libre |
| `prov` | Provinces à colorer sur la carte (liste ou groupe) ; liste vide si la source ne les nomme pas |
| `nat` | `true` pour un mandat de portée nationale (la page Projets allume alors tout le pays en demi-teinte) |
| `d` | Description du mandat |
| `re` | Résultat livré |
| `feat` | `true` pour figurer parmi les quatre références de l'accueil (les quatre premières fiches marquées) |
| `produit` | `true` pour une plateforme de Synergie Sahel : rangée et comptée à part des mandats |
| `u` | Facultatif : lien vers une source externe, `[libellé, adresse]`, affiché sous le résultat sur la page Projets ; libellé de deux mots au plus |
| `recit` | Facultatif : adresse du récit d'impact de ce mandat, `/impact/.../`, quand `u` sert déjà ou manque ; lien « Le récit » sur la page Projets |

## expertises.json

Les six expertises : rubrique Expertises, une page par expertise (`/expertises/<s>/`), menu du pied de page. Le titre de chaque expertise sur la page Expertises est dans `assets/js/pages/expertises.js`, son dessin en points dans `assets/js/formes.js`.

| Champ | Contenu |
| --- | --- |
| `k` | Nom de l'expertise |
| `s` | Adresse de la page (minuscules, chiffres et tirets) |
| `th` | Domaine des références rattachées (voir `projets.json`) |
| `h1` | Titre de la page de l'expertise |
| `st` | Titre de la page pour les moteurs de recherche (balise title) |
| `sd` | Description pour les moteurs de recherche (160 caractères conseillés) |
| `t` | Accroche courte (accueil, liste « Autres expertises ») |
| `d` | Description (rubrique Expertises, chapô de la page de l'expertise) |
| `tags` | Liste de savoir-faire affichés sous la description |

Le pictogramme de chaque expertise dépend de sa position dans le fichier (voir `pages/expertises.js`).

## organisation.json

| Champ | Contenu |
| --- | --- |
| `offices` | Bureaux : `c` ville, `p` libellé affiché (« Siège » ou province), `prov` province où placer le point sur la carte |
| `funders` | Bailleurs de référence de l'accueil : paires `[nom, précision]` |
| `how` | Méthode, rubrique Expertises : `b` chiffre ou symbole, `t` titre, `d` description (quatre entrées, une par pictogramme) |

## plateformes.json

Rubrique Plateformes et section Plateformes de l'accueil. L'ordre compte : C-VIT, Zottle, HUB JEUNE. Le titre de chaque chapitre de la page est dans `assets/js/pages/plateformes.js`. Pour HUB JEUNE, les deux derniers chiffres (participantes, attestations) donnent aussi la figure en points ; celle du C-VIT vient du tableau par province de son récit d'impact.

| Champ | Contenu |
| --- | --- |
| `ic` | Nom du pictogramme dans `assets/js/icones.js` (contrôlé, non affiché) |
| `k` | « Nom · sous-titre » ; la partie avant « · » sert de nom sur l'accueil |
| `t` | Accroche, sur l'accueil |
| `d` | Description |
| `pts` | Liste de points forts |
| `ctx` | Contexte des chiffres (« Enquête vaccinale, Salamat et Sila ») |
| `kpi` | Chiffres : paires `[chiffre, libellé]` |
| `l` | Bouton : `[libellé, adresse, 1]` pour un site externe, `[libellé, adresse, 0]` pour une page du site ; libellé de deux mots au plus |

La première plateforme (Synex) a une présentation propre sur l'accueil, écrite dans `assets/js/pages/accueil.js`.

## cartographie.json

Cartographie de l'appui à l'entrepreneuriat et au secteur privé (`/cartographie/`), appelée CORDIS dans le code. Chaque fiche repose sur une source publique ; un champ vide signifie que la source ne donne pas l'information.

| Champ | Contenu |
| --- | --- |
| `mise_a_jour` | Date de la dernière mise à jour du registre, affichée sur la page et dans les exports |
| `domaines` | Liste des domaines possibles (filtre « Domaine ») |
| `projets` | Fiches, champs ci-dessous |

| Champ d'une fiche | Contenu |
| --- | --- |
| `s` | Sigle (vide s'il n'y en a pas) |
| `t` | Intitulé complet |
| `b` | Bailleurs (liste) |
| `op` | Mise en œuvre |
| `m` | Montant publié, dans la devise de la source |
| `an` | Période |
| `st` | Statut : « En cours », « Achevé », « En préparation » ou « Statut non publié » |
| `ty` | Type d'appui (filtre « Type d'appui ») |
| `dm` | Domaines, pris dans la liste `domaines` |
| `nat` | `true` pour une couverture nationale ou régionale |
| `prov` | Provinces nommées par la source (liste ou groupe) |
| `zo` | Zone telle que la source la décrit |
| `c` | Cibles |
| `d` | Objet du projet |
| `src` | Sources : liste de paires `[titre, adresse]` |
| `ct` | Facultatif : contact publié, `[texte, adresse de la page qui le donne]` |
| `ss` | Facultatif : `true` si Synergie Sahel a, ou a eu, un mandat dans ce projet, présent dans `projets.json` |

## histoire.json

Étapes de la page « Notre histoire ». Chaque chiffre vient d'une référence de `projets.json`. Le tableau en haut de la page est dessiné à partir de `projets.json`, sans les fiches marquées `"produit": true`.

| Champ | Contenu |
| --- | --- |
| `an` | Années des mandats de l'étape : `2024-2026` |
| `t` | Titre de l'étape : l'idée à retenir |
| `lieu` | Lieux, écrits au-dessus de la carte |
| `prov` ou `nat` | Provinces allumées sur la carte, ou `true` pour une portée nationale |
| `reunies` | Facultatif : `true` pour marquer chaque province d'un disque |
| `refs` | Titres exacts des mandats dans `projets.json` ; partenaires et années y sont lus |
| `ch` | Chiffre mis en avant : `[chiffre, libellé]` |
| `tx` | Récit de l'étape |
| `photo` | Facultatif : fichier décrit dans `photos.json` |
| `u` | Facultatif : lien vers une source externe, `[libellé, adresse]` ; libellé de deux mots au plus |

## photos.json

Photos d'action, deux au plus par page. La clé est l'adresse de la page sans barres obliques : `""` pour l'accueil, `"expertises/entrepreneuriat-et-incubation"` pour une expertise, `"impact/renfort-salamat"` pour un récit Impact.

| Champ | Contenu |
| --- | --- |
| `f` | Fichier dans `assets/photos/` |
| `alt` | Texte alternatif : ce que montre la photo |
| `l` | Légende |
| `c` | Crédit |
| `w`, `h` | Largeur et hauteur du fichier en pixels |

Après l'ajout d'une photo (page, récit ou carrousel) ou d'un portrait, `npm run images` crée ses variantes WebP dans `assets/photos/webp/` ou `assets/equipe/webp/` (480, 800 et 1 600 px de large pour les photos, 96 et 240 px pour les portraits, sans dépasser la largeur d'origine). Les pages les proposent aux navigateurs, qui chargent la plus petite qui suffit ; `npm run verifier` refuse une photo sans ses variantes.

## provinces.json

`groupes` : listes de provinces nommées, utilisables dans tous les champs `prov`. Exemple : `"SWEDD+"`, les 17 provinces d'intervention du SWEDD+.

## equipe.json

Rubrique Équipe. Le champ `_aide` du fichier rappelle ces règles.

- `sections` : blocs Direction, Board consultatif, Équipe. Chaque profil : `fonction`, `nom`, `parcours` (texte ; une ligne vide, `\n\n` dans le JSON, sépare les paragraphes), `linkedin` (adresse, facultatif), `photo` (fichier dans `assets/equipe/`, facultatif ; à défaut, les initiales s'affichent). L'entrée « Équipe provinciale » n'est pas une personne : elle remplit la section sur les équipes de terrain, avec les villes dans `fonction`.
- `consultants` : consultants associés par `domaine`. Chaque profil : `nom`, `specialite`, `mission` (facultatif).

À l'ouverture de la page, un point est dessiné par personne, et la recherche porte sur la fonction, la spécialité et le parcours : une compétence absente de la fiche ne sera pas trouvée.

## impact.json

Récits de la rubrique Impact, modifiables depuis `/admin/` (voir `docs/administration.md`).

| Champ | Contenu |
| --- | --- |
| `slug` | Adresse du récit (`/impact/<slug>/`), fixée à la création |
| `publie` | `false` pour garder le récit en brouillon |
| `titre`, `chapo` | Titre et chapô |
| `programme`, `partenaires`, `zone`, `periode` | Fiche du récit |
| `une` | Chiffre à la une : `n` valeur, `l` libellé, `p` période du chiffre si elle diffère de celle du récit ; les six premiers récits fournissent les chiffres de l'accueil |
| `points` | Facultatif : figure en points du chiffre à la une. `n` la même valeur que `une.n`, `u` ce que vaut un point, `g` groupes `[nombre, libellé, valeur affichée]` (la troisième case seulement si la valeur n'est pas le nombre) ; sans ce champ, le récit s'affiche sans figure |
| `chiffres` | Chiffres clés : `n` valeur, `l` libellé, `d` précision |
| `sections` | Corps du récit : `h` titre, `p` liste de paragraphes, `table` facultatif (`head` titres de colonnes, `rows` lignes), `lien` facultatif vers un autre site `[libellé, adresse, nom lu par un lecteur d'écran]`, ouvert dans un nouvel onglet |
| `source` | Document d'où viennent les chiffres |
