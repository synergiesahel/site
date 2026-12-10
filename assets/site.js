/* Provinces d'intervention du SWEDD+ au Tchad */
const SWEDD17 = ["Barh El Gazel", "Batha", "Borkou", "Chari-Baguirmi", "Ennedi-Est", "Ennedi-Ouest", "Guéra", "Hadjer-Lamis", "Kanem", "Lac", "Mandoul", "Mayo-Kebbi Est", "Mayo-Kebbi Ouest", "Ouaddaï", "Salamat", "Tandjilé", "Wadi Fira"];
const DATA = {
facts: [
{ b: "23/23", s: "provinces couvertes" },
{ b: "36+", s: "mandats depuis 2018" },
{ b: "15 000+", s: "bénéficiaires directs" }
],
expertises: [
{ k: "Études et enquêtes", s: "etudes-et-enquetes", th: "Études et enquêtes",
  h1: "Études et enquêtes de terrain au Tchad",
  st: "Études et enquêtes de terrain au Tchad · Synergie Sahel",
  sd: "Enquêtes de couverture, études de référence, cartographies d'acteurs et analyses de filières au Tchad. Collecte KoboCollect et ODK, analyse Stata, R et SIG.",
  t: "Données de terrain fiables", d: "Enquêtes de couverture, études de référence, cartographies d'acteurs et analyses de filières. Échantillonnage, collecte numérique, contrôle qualité et analyse statistique.", tags: ["KoboCollect", "ODK", "Stata / R", "SIG"] },
{ k: "Entrepreneuriat et incubation", s: "entrepreneuriat-et-incubation", th: "Entrepreneuriat",
  h1: "Incubation et accompagnement d'entrepreneurs au Tchad",
  st: "Incubation d'entreprises au Tchad · Synergie Sahel",
  sd: "Incubation et accélération de jeunes et de femmes entrepreneurs au Tchad, y compris dans l'agropastoral : formalisation, coaching et accès au financement.",
  t: "De l'idée à la première vente", d: "Incubation et accélération de jeunes et de femmes, formalisation d'entreprises, accès au financement et coaching de proximité, en ville comme en zone rurale.", tags: ["Incubation", "Accélération", "Agropastoral", "Financement"] },
{ k: "Assistance technique", s: "assistance-technique", th: "Assistance technique",
  h1: "Assistance technique aux politiques publiques au Tchad",
  st: "Assistance technique et politiques publiques au Tchad · Synergie Sahel",
  sd: "Documents de projet (Prodoc), stratégies et politiques nationales, cadres logiques et ateliers nationaux, menés avec les ministères tchadiens et leurs partenaires.",
  t: "Appui aux politiques publiques", d: "Prodoc, stratégies nationales, cadres logiques et notes de plaidoyer. Facilitation d'ateliers nationaux et co-construction avec les ministères et les partenaires.", tags: ["Prodoc", "Stratégies", "Cadre logique", "Facilitation"] },
{ k: "Suivi-évaluation", s: "suivi-evaluation", th: "Suivi-évaluation",
  h1: "Suivi-évaluation de projets au Tchad",
  st: "Suivi-évaluation de projets au Tchad · Synergie Sahel",
  sd: "Systèmes de suivi-évaluation, revues à mi-parcours, mesure d'impact et tableaux de bord hebdomadaires pour les projets de développement conduits au Tchad.",
  t: "Mesurer ce qui compte", d: "Systèmes de S&E, revues à mi-parcours, tableaux de bord hebdomadaires et mesure d'impact. Des données qui remontent du terrain jusqu'aux comités de pilotage.", tags: ["S&E", "RMP", "Dashboards", "Impact"] },
{ k: "Numérique et formation", s: "numerique-et-formation", th: "Numérique",
  h1: "E-learning et contenus de formation au Tchad",
  st: "E-learning et contenus de formation au Tchad · Synergie Sahel",
  sd: "Plateformes e-learning, modules multimédias et séries de sensibilisation conçus pour les zones à faible connectivité du Tchad, dont HUB JEUNE et la série Karima.",
  t: "Apprendre à grande échelle", d: "Plateformes e-learning, contenus pédagogiques multimédias et séries de sensibilisation. Des dispositifs conçus pour les zones à faible connectivité.", tags: ["E-learning", "Contenus", "Vidéo", "Relais communautaires"] },
{ k: "Genre et cohésion sociale", s: "genre-et-cohesion-sociale", th: "Genre et cohésion sociale",
  h1: "Genre, VBG et cohésion sociale au Tchad",
  st: "Genre, VBG et cohésion sociale au Tchad · Synergie Sahel",
  sd: "Analyses genre, prévention des conflits, protection et sauvegarde EAS/HS au Tchad, avec une veille des conflits et des services de prise en charge des VBG.",
  t: "Le genre dans chaque indicateur", d: "Analyses genre, prévention des conflits, protection et sauvegarde EAS/HS. Une lecture sensible au genre intégrée à chaque diagnostic et à chaque programme.", tags: ["Analyse genre", "Résolution 1325", "Protection", "MGP"] }
],
nums: [
{ n: "36", u: "+", l: "mandats réalisés depuis 2018 pour des bailleurs institutionnels" },
{ n: "1 500", u: "+", l: "jeunes entrepreneurs accompagnés" },
{ n: "8 000", u: "+", l: "femmes formées ou accompagnées" },
{ n: "500", u: "+", l: "entreprises créées ou formalisées" },
{ n: "300", u: "+", l: "organisations cartographiées" },
{ n: "10", u: "+", l: "enquêtes nationales et provinciales" },
{ n: "3", u: " Mds", l: "FCFA de budgets gérés" },
{ n: "4", u: "", l: "bureaux : N'Djaména, Sarh, Abéché, Am-Timan" }
],
funders: [
["FIDA", "RENFORT", "fida.png"],
["Banque mondiale", "SWEDD II et SWEDD+", "banque-mondiale.png"],
["Union européenne", "Coginta", "union-europeenne.png"],
["AFD · Expertise France", "AT EDIFIS", "afd.png"],
["Coopération suisse (DDC)", "", "cooperation-suisse.png"],
["PNUD", "", "pnud.png"],
["AICS", "ACRA, Tanalah", "aics.png"],
["Job Booster (Woord en Daad)", "", "woord-en-daad.png"]
],
how: [
{ b: "70/30", t: "Terrain d'abord", d: "70 % de pratique, 30 % de théorie. Nos formations et nos diagnostics se font là où les choses se passent." },
{ b: "23", t: "Un réseau provincial", d: "Des enquêteurs, coachs et relais communautaires mobilisables dans chacune des 23 provinces, sans passer par N'Djaména." },
{ b: "J+7", t: "Des données en une semaine", d: "Collecte numérique, contrôle qualité et tableau de bord hebdomadaire livré aux décideurs, même depuis les zones reculées." },
{ b: "1:1", t: "Coaching de proximité", d: "Un accompagnement individuel, du plan d'affaires à la formalisation et à la première demande de financement." }
],
/* Équipe et consultants associés : lus dans content/equipe.json (voir README) */
team: ((window.__EQUIPE || {}).sections || []).map(g => ({ g: g.titre, p: (g.profils || []).map(m => ({ r: m.fonction, n: m.nom, bio: m.parcours || "", li: m.linkedin || "", img: m.photo || "" })) })),
assoc: ((window.__EQUIPE || {}).consultants || []).map(g => [g.domaine, (g.profils || []).map(c => [c.nom, c.specialite, c.mission || ""])]),
/* provinces : liste des provinces ; nat : true si couverture nationale */
projets: [
{ t: "Étude des marchés de produits locaux à N'Djaména", th: "Études et enquêtes", an: "2026", cl: "Coopération suisse (DDC)", zo: "N'Djaména et alentours", prov: ["N'Djaména"], d: "Étude diagnostique et prospective des marchés de produits maraîchers frais et agroalimentaires transformés localement : six à huit sites, prix ramenés au kilogramme par pesée, pertes mesurées sur les étals, trois scénarios comparés à trois à cinq ans.", re: "Mission en cours : trois experts pour 65 jours-experts, deux consultants d'appui, collecte sur Zottle" },
{ t: "Chad Conflict and Violence Tracker (C-VIT) : veille des conflits et des VBG", th: "Numérique", an: "2026", cl: "Produit de Synergie Sahel · données du CRASH", zo: "Logone Oriental, Mandoul, Moyen-Chari, puis 23 provinces à partir de 2027", prov: ["Logone Oriental", "Mandoul", "Moyen-Chari"], d: "Plateforme conçue et développée par Synergie Sahel. Les incidents recensés par le CRASH sont géolocalisés au village et qualifiés par leurs acteurs ; les relais de terrain saisissent les nouveaux cas, publiés après validation. Les violences basées sur le genre sont suivies au même rang que les autres conflits, avec la cartographie des services de prise en charge.", re: "378 événements recensés depuis novembre 2021, 135 localités géolocalisées, 3 provinces sous veille continue", u: ["Ouvrir la plateforme", "https://www.cvit.synergiesahel.org/"] },
{ t: "Zottle : collecte, validation et tableaux de bord", th: "Numérique", an: "2026", cl: "Produit de Synergie Sahel", zo: "N'Djaména, étude des marchés de produits locaux", prov: ["N'Djaména"], d: "Plateforme conçue et développée par Synergie Sahel : formulaires utilisables sans réseau, contrôles de cohérence à la saisie, check-in géolocalisé des agents, tableaux de bord hebdomadaires pour les décideurs. Compatible ODK et KoboCollect, interopérable avec DHIS2. Elle reprend les fonctions de l'ancienne Console.", re: "Outil de collecte de l'étude des marchés de N'Djaména pour la Coopération suisse", u: ["Ouvrir zottle.org", "https://zottle.org/"] },
{ t: "RENFORT : entrepreneuriat agropastoral des jeunes et des femmes", th: "Entrepreneuriat", an: "2025-2026", cl: "FIDA · GEF · UE", zo: "Salamat, Chari-Baguirmi, N'Djaména et 6 autres provinces", prov: ["Salamat", "Chari-Baguirmi", "N'Djaména"], d: "Incubation et accélération de 480 agri-preneurs au Salamat, formation de 780 bénéficiaires autour de N'Djaména. Coaching in situ, formalisation et accès au financement.", re: "240 entreprises formalisées, 480 agri-preneurs éligibles au financement", feat: true },
{ t: "HUB JEUNE : plateforme de renforcement thématique", th: "Numérique", an: "2025-2028", cl: "SWEDD+ · Banque mondiale", zo: "17 provinces d'intervention du SWEDD+", prov: SWEDD17, d: "Conception de la plateforme, puis production de 23 modules pédagogiques multimédias : alphabétisation, VBG, formation professionnelle, gestion des AVEC. Réseau de 50 relais communautaires.", re: "40 000 apprenantes actives, 23 modules, 17 provinces", feat: true },
{ t: "Tadrib & Khidmè : accompagnement RSE de 20 entreprises", th: "Entrepreneuriat", an: "2026-2028", cl: "AICS · ACRA · Tanalah", zo: "N'Djaména, Moundou, Sarh", prov: ["N'Djaména", "Logone Occidental", "Moyen-Chari"], d: "Étude de référence et accompagnement de 20 entreprises sur 24 mois vers des pratiques de responsabilité sociale. Mandataire, avec BECK SARL en co-traitance.", re: "Rapport de démarrage et outils de collecte livrés", feat: true },
{ t: "Participation des femmes aux mécanismes de prévention des conflits", th: "Genre et cohésion sociale", an: "2025-2026", cl: "SWEDD+ · Banque mondiale", zo: "17 provinces d'intervention du SWEDD+", prov: SWEDD17, d: "Étude nationale sur les mécanismes locaux de prévention des conflits et la place des femmes. Échantillonnage stratifié, 2 405 répondantes consentantes.", re: "Rapport de 60 pages et cartographie des acteurs" },
{ t: "Série animée Karima", th: "Numérique", an: "2024-2026", cl: "SWEDD II et SWEDD+ · Banque mondiale", zo: "17 provinces d'intervention du SWEDD+", prov: SWEDD17, d: "Quatre saisons d'une série animée de sensibilisation au bien-être féminin, diffusée à la télévision et en ligne. Elle est suivie au-delà des frontières du Tchad, dans le Sahel.", re: "Plus de 1,1 million de vues certifiées", u: ["Lire l'article du bureau régional du SWEDD", "https://www.sweddafrica.org/en/karima-new-animated-series-sparks-dialogue-girls-rights-chad"], feat: true },
{ t: "Opérationnalisation de la SNEF et du CNEF", th: "Assistance technique", an: "2025", cl: "Expertise France · AFD (AT EDIFIS)", zo: "Atelier national, 23 provinces", nat: true, d: "Assistance technique à la stratégie nationale d'entrepreneuriat féminin, atelier national et note conceptuelle du programme PNEF.", re: "Note conceptuelle validée, feuille de route 2026-2030", feat: true },
{ t: "Cartographie de 99 OCB et OSC, projet LAPIA", th: "Études et enquêtes", an: "2025-2026", cl: "Coginta · Union européenne", zo: "Logone Oriental, Mandoul, Moyen-Chari", prov: ["Logone Oriental", "Mandoul", "Moyen-Chari"], d: "Cartographie SIG et diagnostic organisationnel des organisations communautaires engagées dans la cohésion sociale.", re: "99 organisations cartographiées, indice de maturité organisationnelle" },
{ t: "Étude de base GraduJeunes", th: "Études et enquêtes", an: "2025", cl: "BOMA", zo: "Zones d'accueil et de réfugiés", prov: [], d: "Étude de base complémentaire sur les dynamiques économiques, le genre et l'accès aux services.", re: "24 groupes de discussion, 10 entretiens clés, rapport livré" },
{ t: "Renforcement de 216 associations villageoises", th: "Entrepreneuriat", an: "2024-2025", cl: "OLAM · Solidaridad", zo: "Tchad, Côte d'Ivoire, Togo", nat: true, d: "Renforcement des capacités administratives, organisationnelles et financières de 216 associations villageoises.", re: "216 associations renforcées" },
{ t: "Politique nationale d'entrepreneuriat des jeunes", th: "Assistance technique", an: "2024", cl: "SWEDD II · Banque mondiale", zo: "Nationale", nat: true, d: "Coordination de l'équipe d'experts et rédaction du document de politique nationale visant 500 000 entreprises.", re: "Politique validée, plan d'action et note de plaidoyer" },
{ t: "Prodoc transparence climatique, Accord de Paris", th: "Assistance technique", an: "2024", cl: "PNUD", zo: "Nationale", nat: true, d: "Document de projet de renforcement des capacités de transparence climatique, avec analyse genre.", re: "Prodoc validé, théorie du changement, budget" },
{ t: "Transparence du secteur extractif", th: "Études et enquêtes", an: "2023-2024", cl: "CRH-OTFIP", zo: "7 provinces", prov: [], d: "Collecte et analyse de données sur le secteur extractif, formation des OSC et des médias.", re: "Deux analyses sectorielles publiées" },
{ t: "Formation et réinsertion de 20 groupements vulnérables", th: "Genre et cohésion sociale", an: "2024-2025", cl: "Ambassade de France", zo: "Moyen-Chari", prov: ["Moyen-Chari"], d: "Formation technique, accompagnement psychosocial et création d'activités génératrices de revenus.", re: "20 groupements accompagnés" },
{ t: "Accompagnement de 450 producteurs, maraîchage et aviculture", th: "Entrepreneuriat", an: "2021-2025", cl: "Job Booster (Woord en Daad)", zo: "Tandjilé, Logone Occidental", prov: ["Tandjilé", "Logone Occidental"], d: "Coaching de proximité et appui technique aux producteurs.", re: "Chiffre d'affaires en hausse de 15 %" },
{ t: "Formation et insertion de 225 jeunes", th: "Entrepreneuriat", an: "2021-2025", cl: "Job Booster (Woord en Daad)", zo: "Nationale", nat: true, d: "150 jeunes entrepreneurs formés et coachés, 75 jeunes accompagnés vers l'insertion professionnelle.", re: "225 jeunes accompagnés" },
{ t: "Étude économétrique : sensibilité du secteur financier au genre", th: "Études et enquêtes", an: "2022", cl: "PNUD", zo: "Nationale", nat: true, d: "Analyse économétrique de l'accès des femmes aux services financiers et recommandations de politique.", re: "Rapport et plan d'action pour l'équité financière" },
{ t: "Prodoc Initiative 50 000 emplois", th: "Assistance technique", an: "2020-2021", cl: "Ministères du Plan et de la Jeunesse", zo: "Nationale", nat: true, d: "Cadre stratégique et opérationnel pour la création de 50 000 emplois décents pour les jeunes.", re: "Prodoc validé, cadre logique et budget" },
{ t: "Assistance technique au dialogue public-privé", th: "Assistance technique", an: "2019-2020", cl: "Union européenne", zo: "Nationale", nat: true, d: "Appui au développement du secteur privé et à l'institutionnalisation du dialogue public-privé.", re: "Dialogue public-privé renforcé" }
],
offices: [
{ c: "N'Djaména", p: "Siège", prov: "N'Djaména" },
{ c: "Sarh", p: "Moyen-Chari", prov: "Moyen-Chari" },
{ c: "Abéché", p: "Ouaddaï", prov: "Ouaddaï" },
{ c: "Am-Timan", p: "Salamat", prov: "Salamat" }
]
};
const MAP = {"w":600,"h":943,"paths":{"Lac":"M35,611 22,593 9,574 8,571 7,567 7,563 6,559 5,556 4,552 3,548 2,544 1,539 0,534 2,528 5,527 9,526 16,526 18,528 29,529 32,531 35,532 37,534 39,537 42,540 46,544 49,545 51,548 57,550 64,558 66,560 68,562 77,576 80,575 83,576 100,572 110,571 120,600 113,597 111,595 110,592 101,593 106,602 109,603 107,607 104,608 101,607 99,605 96,603 93,602 90,601 88,603 89,606 91,610 90,614 88,616 60,616 56,612 35,611Z","Sila":"M519,735 516,734 512,734 510,736 492,699 490,697 481,694 478,693 445,699 432,695 403,681 389,671 386,670 371,671 370,676 366,676 364,672 363,666 367,655 368,651 370,649 372,647 374,644 376,642 378,640 376,637 380,630 383,628 383,624 373,618 387,614 390,610 396,613 403,613 412,613 412,621 416,622 421,623 421,627 421,632 429,635 435,634 441,634 444,635 452,628 458,625 463,623 470,626 476,628 478,631 480,635 483,637 486,638 490,637 493,636 497,633 499,631 506,636 512,638 510,646 508,648 510,651 514,664 515,667 513,673 518,671 522,670 521,675 518,694 519,699 521,702 523,704 529,706 531,708 537,710 540,715 541,719 540,725 540,729 536,739 533,738 529,737 526,735 522,735Z","Salamat":"M508,736 505,737 503,739 500,740 498,743 495,744 490,743 488,745 487,749 484,750 481,751 479,753 475,753 472,755 470,759 471,764 472,767 471,771 471,775 469,777 467,779 464,780 459,781 455,790 453,792 451,794 446,794 442,798 438,802 436,805 434,807 431,808 430,811 429,814 428,817 426,819 423,822 421,824 420,827 417,828 413,830 410,831 411,834 407,834 404,833 402,835 402,839 400,841 398,844 395,845 389,845 386,844 383,845 380,844 375,845 373,847 370,848 353,797 349,789 351,786 351,782 353,779 352,776 351,772 354,756 355,751 354,741 356,739 354,737 352,735 350,733 347,732 344,731 341,730 338,729 335,728 332,727 330,725 327,724 324,723 322,721 319,720 316,718 313,717 311,715 308,714 307,711 308,694 310,692 316,692 319,697 325,695 332,684 333,681 329,675 338,665 341,666 353,669 363,670 364,675 367,676 370,672 386,670 389,671 403,681 432,695 445,699 477,693 481,694 490,697 492,699 508,736Z","Moyen-Chari":"M369,848 362,849 358,849 354,850 349,850 346,851 341,851 337,852 334,851 331,850 327,850 324,851 320,851 317,853 315,855 312,856 310,858 309,861 311,863 319,867 322,869 321,872 317,878 312,885 311,888 308,891 305,894 303,896 300,897 297,898 294,902 293,908 288,909 269,909 268,906 267,902 266,898 267,895 267,891 265,886 264,883 263,878 260,874 260,870 260,865 259,862 256,861 257,858 257,851 261,850 264,849 266,847 268,843 264,840 259,840 255,838 251,836 248,834 245,829 244,826 238,825 237,821 235,819 233,817 234,814 233,811 227,806 222,804 233,765 249,765 255,770 258,771 261,772 265,772 268,773 270,775 272,777 275,778 278,779 281,781 285,782 287,784 288,787 291,789 293,791 293,798 296,799 298,801 301,800 304,794 313,793 316,792 319,791 321,789 322,786 325,785 327,781 329,779 331,777 333,775 332,772 334,770 336,767 338,765 341,763 344,764 348,761 350,759 353,757 351,772 352,776 353,779 351,782 350,785 349,788 353,797 369,848Z","Mandoul":"M269,909 263,910 258,911 253,913 249,913 241,912 236,914 232,915 229,917 225,918 217,921 207,904 209,902 212,901 214,898 215,895 204,875 205,872 208,867 209,864 209,852 208,848 212,843 207,837 214,829 214,825 215,822 213,819 216,817 219,816 222,815 227,814 230,815 233,817 235,819 237,821 238,825 243,825 245,829 247,832 251,836 255,838 259,840 264,840 267,841 267,845 264,849 262,851 259,852 257,857 256,860 259,862 260,865 260,870 260,874 261,877 264,880 265,886 267,888 267,895 266,898 267,902 268,906 269,909Z","Logone Oriental":"M216,922 214,924 212,926 210,928 208,930 205,929 202,930 198,932 195,933 194,936 191,938 188,935 186,933 183,931 180,930 180,926 178,924 176,922 177,919 173,920 171,922 168,923 167,929 161,931 158,933 155,934 149,935 146,937 144,939 141,941 134,943 129,942 126,939 120,940 116,939 118,936 120,932 120,923 117,922 113,920 111,915 108,903 100,886 104,884 106,886 112,889 115,890 118,892 120,894 123,895 126,894 128,892 133,892 137,889 138,886 144,882 146,880 151,878 154,875 162,873 166,872 168,870 170,868 173,867 179,859 178,855 176,853 173,850 171,846 175,843 178,844 182,845 186,846 198,850 202,849 208,848 209,851 209,864 208,867 205,872 204,875 216,894 215,897 213,899 211,901 208,902 216,922Z","Hadjer-Lamis":"M63,630 62,625 59,623 60,620 59,616 88,616 90,614 91,610 90,606 88,604 89,600 92,602 96,603 99,604 101,606 102,609 105,607 110,605 106,602 101,595 109,592 111,595 113,597 120,600 131,605 137,606 143,609 145,613 159,613 162,612 166,612 169,613 172,612 186,609 189,608 192,606 195,607 200,606 203,605 206,606 210,607 207,611 201,618 199,620 201,623 204,625 207,631 208,635 209,638 211,640 213,642 216,643 217,646 218,653 220,655 222,657 224,659 225,663 228,664 232,664 234,666 232,677 238,692 228,694 217,705 209,700 206,697 202,693 198,693 193,693 190,690 189,682 187,678 184,675 184,668 182,661 175,658 149,647 144,653 138,655 129,654 120,657 117,659 111,658 109,655 103,657 98,658 92,660 88,660 83,660 83,656 82,651 81,648 79,638 75,637 73,635 72,632 69,633 67,631 64,630Z","Chari-Baguirmi":"M86,669 84,667 82,665 83,662 88,660 92,660 98,658 103,657 106,655 111,658 117,659 120,657 129,654 138,655 144,653 149,647 175,658 182,661 184,668 184,675 187,678 189,682 190,690 193,693 198,693 202,693 206,697 209,700 217,705 217,720 219,735 220,749 219,758 233,765 221,804 218,803 215,802 212,800 210,798 207,797 204,796 199,796 197,794 194,793 191,792 188,791 182,788 181,785 180,782 179,779 174,781 170,781 158,781 156,779 154,776 152,774 151,766 153,749 150,747 145,746 142,747 134,746 131,745 127,741 124,740 121,739 119,737 118,734 115,732 113,730 112,726 109,725 105,723 101,723 99,725 97,727 90,729 90,723 90,719 92,716 91,713 92,709 95,704 94,698 92,695 93,691 94,688 93,684 91,682 92,679 93,676 91,674 92,671 95,669 94,666 91,664 89,667 87,669Z","N'Djaména":"M91,672 90,669 90,664 93,665 95,667 94,671 91,672Z","Mayo-Kebbi Est":"M110,797 126,794 125,791 119,788 116,786 113,782 105,774 104,771 103,768 101,765 99,763 96,762 96,758 92,746 93,741 92,738 90,734 90,729 95,728 99,725 101,723 105,723 108,724 111,726 113,730 115,732 118,733 119,737 121,739 124,740 127,741 131,745 134,746 139,747 144,746 148,748 153,749 151,766 152,774 154,776 156,778 158,781 159,784 159,788 157,795 155,801 144,811 140,809 137,808 129,816 127,822 122,827 121,830 119,832 117,835 115,837 114,840 110,839 105,837 101,834 96,830 93,828 92,821 90,817 88,812 85,811 77,813 73,812 73,805 73,797 83,795 88,796 92,796 94,794 101,794 110,797Z","Mayo-Kebbi Ouest":"M56,793 73,797 73,805 73,812 77,813 82,811 88,812 90,814 92,821 93,828 96,830 101,834 105,837 110,839 113,841 114,845 114,849 112,851 110,859 109,862 110,865 106,870 103,881 104,884 101,885 99,882 95,878 92,874 90,872 87,871 85,869 83,866 80,863 64,852 51,842 50,837 33,818 28,814 32,808 36,804 38,801 41,796 43,794 56,793Z","Ennedi-Ouest":"M431,147 438,150 445,154 452,157 459,161 466,164 473,168 476,169 476,440 473,439 467,440 452,443 448,445 440,443 436,440 433,442 429,443 427,445 425,448 421,451 411,454 409,456 405,457 402,456 409,448 404,435 390,394 396,369 397,343 397,323 382,281 373,246 424,143 431,147Z","Ennedi-Est":"M480,172 487,175 494,179 501,182 508,186 515,190 522,193 529,197 537,200 544,204 551,208 558,211 565,215 572,218 579,222 586,226 593,229 600,233 600,247 600,260 600,274 600,288 600,301 600,315 600,329 600,342 600,356 600,370 600,383 600,397 600,411 600,425 600,438 600,452 599,457 591,455 584,454 578,454 574,455 566,457 562,458 553,456 548,452 544,450 540,450 537,451 533,450 531,448 528,449 523,449 520,450 517,449 515,447 514,444 511,443 508,442 505,443 501,442 497,439 494,440 490,439 486,440 483,442 478,441 476,169 480,172Z","Borkou":"M327,93 333,96 340,100 347,103 354,107 361,111 368,114 375,118 382,121 389,125 396,129 403,132 410,136 417,139 424,143 373,246 382,281 397,323 397,343 396,369 390,394 404,435 409,448 401,456 395,457 390,458 383,456 381,453 378,452 373,452 365,451 362,450 353,447 349,446 340,441 338,433 336,430 333,429 330,428 329,435 328,442 324,455 322,458 319,462 312,467 310,469 304,471 293,475 287,475 275,472 271,471 264,467 259,462 254,456 251,452 184,419 116,386 115,383 116,378 116,373 161,292 192,235 223,179 226,163 242,163 249,161 256,154 268,148 289,141 302,136 303,123 302,109 300,94 311,85 318,89 325,93Z","Tibesti":"M144,0 150,3 157,6 164,10 171,13 178,17 185,21 192,24 199,28 206,31 213,35 220,39 227,42 234,46 241,49 248,53 255,57 262,60 269,64 276,67 283,71 290,75 297,78 304,82 311,85 300,94 302,109 303,123 302,136 289,141 268,148 256,154 249,161 242,163 226,163 223,179 192,235 161,292 116,373 117,367 117,362 118,357 118,351 119,346 119,340 119,335 120,332 120,327 121,322 121,316 122,311 122,305 122,300 123,297 123,292 124,287 124,281 125,276 125,270 125,265 126,262 126,257 127,252 127,246 128,241 128,235 128,230 129,227 129,222 130,217 130,211 132,204 135,199 137,194 140,190 142,186 144,183 141,180 138,176 135,172 131,169 128,165 126,163 122,160 120,157 119,153 121,148 121,144 119,141 117,138 115,136 113,133 112,130 110,127 108,124 105,120 102,117 99,115 99,108 98,104 98,99 98,94 98,90 98,86 97,81 96,74 95,71 95,67 94,63 93,60 93,56 92,52 91,49 91,45 90,41 89,38 89,34 88,30 87,26 91,24 95,23 98,21 101,20 105,18 108,17 111,15 114,14 118,12 121,11 124,9 128,7 131,6 134,4 137,3 141,1 144,0Z","Kanem":"M9,526 12,525 12,520 14,516 17,515 18,512 17,508 19,504 20,500 22,497 24,494 27,490 29,487 32,482 34,480 37,475 39,473 41,470 44,466 46,463 49,458 51,456 55,450 59,447 61,444 64,441 67,438 71,434 74,431 77,427 80,424 83,420 87,417 90,413 93,410 96,407 99,403 103,400 106,396 109,393 112,389 114,387 184,419 173,437 160,483 153,509 152,523 148,529 132,548 122,552 123,571 129,571 131,569 134,570 137,571 138,574 136,577 137,580 138,583 140,601 139,605 133,606 120,600 110,571 100,572 84,576 80,575 77,577 68,562 66,560 64,558 59,551 53,549 50,546 46,544 42,540 40,538 39,535 36,532 32,532 29,529 19,529 17,527 9,526Z","Ouaddaï":"M497,562 493,568 491,570 493,572 493,576 495,578 498,582 499,587 500,590 502,592 502,596 500,599 495,604 488,608 485,610 483,612 479,621 477,626 470,626 463,623 458,625 452,628 446,634 441,634 435,634 429,635 421,632 421,627 421,623 416,622 412,621 412,613 403,613 396,613 390,610 390,603 389,592 389,583 387,579 386,576 387,564 373,556 373,548 382,538 385,535 387,533 389,531 392,530 397,531 401,530 404,529 415,533 418,534 421,536 423,539 428,545 434,548 440,551 444,551 449,548 454,548 470,550 489,557 492,558 493,561 496,562Z","Wadi Fira":"M551,456 548,457 544,462 540,465 538,468 540,471 542,474 543,478 542,485 539,491 535,493 529,499 528,502 527,505 524,507 525,512 526,515 513,520 509,523 509,527 511,529 512,535 511,538 512,542 516,543 518,545 518,549 514,550 511,553 501,558 498,561 495,562 492,559 489,557 470,550 455,548 451,548 446,550 443,551 434,548 430,545 424,541 422,537 420,535 417,534 405,529 401,529 398,531 395,530 392,531 389,532 386,534 382,538 373,548 373,452 378,452 381,453 383,456 389,458 393,458 401,456 404,457 409,456 411,454 421,451 424,448 427,445 429,443 432,442 434,440 440,443 447,445 452,444 467,440 470,439 478,441 481,442 485,441 488,440 492,440 496,440 499,441 502,443 506,443 509,442 512,444 515,446 517,448 519,450 523,449 528,449 531,448 533,450 536,451 539,450 542,449 547,451 551,456Z","Barh El Gazel":"M139,605 140,601 139,585 137,582 136,578 137,575 137,571 134,570 131,569 129,571 123,571 122,552 132,548 148,529 152,523 153,509 160,483 173,437 184,419 250,451 254,456 259,462 234,567 216,573 213,586 214,600 210,607 206,606 203,605 200,606 197,607 193,607 189,607 187,609 173,611 171,613 168,612 164,611 161,612 145,613 144,609 139,605Z","Tandjilé":"M170,844 169,841 167,838 163,840 159,841 157,843 155,845 148,845 144,845 136,850 131,850 122,852 118,852 115,850 114,845 114,841 115,838 117,835 118,832 120,830 122,827 127,823 128,818 136,808 140,809 143,811 154,801 157,795 159,791 159,787 159,783 170,781 174,781 177,778 179,780 180,784 181,787 186,790 189,791 192,792 195,793 197,795 202,796 206,797 209,798 211,800 214,802 217,803 220,804 227,806 232,810 234,813 233,817 230,816 228,814 225,815 221,816 217,816 214,818 215,821 214,824 214,828 206,835 212,841 208,848 202,849 199,850 188,847 183,846 180,844 176,843 171,844Z","Logone Occidental":"M166,838 169,841 170,844 172,848 174,852 176,854 179,856 175,866 171,868 168,870 166,872 162,873 154,875 151,878 147,880 144,882 139,885 137,888 135,892 130,892 127,894 124,895 120,895 118,893 116,891 113,890 108,887 104,884 103,881 106,871 110,867 110,863 110,859 112,851 115,850 117,852 121,852 131,850 135,850 144,845 148,845 153,846 156,844 159,841 163,840 165,838Z","Guéra":"M217,705 228,694 238,692 232,680 235,667 233,662 249,648 258,647 262,642 284,630 321,631 326,629 343,619 356,613 373,618 381,624 383,626 382,629 376,635 378,639 376,641 374,644 372,647 370,649 368,651 367,655 363,665 363,670 353,669 341,666 338,665 329,675 333,681 332,684 327,694 320,697 317,693 310,692 308,694 307,711 308,714 311,715 313,717 316,718 318,720 321,721 324,723 327,724 330,725 332,727 335,728 338,729 341,730 344,731 347,732 350,733 352,735 354,737 356,739 354,741 355,751 354,756 351,758 349,761 347,764 343,764 339,764 337,766 335,768 334,771 332,773 331,777 329,779 327,781 326,784 323,786 321,788 319,791 316,792 313,793 305,793 303,799 300,800 297,799 294,798 294,793 292,791 289,787 287,785 285,782 281,781 279,779 275,778 272,777 270,775 268,773 265,772 261,772 258,771 255,770 250,765 233,765 219,758 220,749 219,735 217,720 217,705Z","Batha":"M210,607 213,602 213,586 215,575 234,567 259,462 264,467 271,471 275,472 287,475 291,475 304,471 310,469 312,467 319,462 322,458 324,455 328,442 329,435 328,429 332,429 336,430 338,432 339,439 348,446 353,447 360,449 365,451 373,452 373,548 373,556 386,563 386,576 387,579 389,582 389,592 390,603 390,609 388,613 372,617 356,613 343,619 326,629 323,630 286,629 263,641 259,646 251,647 234,661 234,666 232,664 228,664 225,663 224,660 222,657 220,655 218,653 217,646 216,643 213,642 211,640 209,638 208,635 207,631 204,626 202,624 199,622 201,618 206,613 210,607Z"},"cent":{"Lac":[41,571],"Sila":[457,674],"Salamat":[412,757],"Moyen-Chari":[306,833],"Mandoul":[233,869],"Logone Oriental":[172,893],"Hadjer-Lamis":[115,648],"Chari-Baguirmi":[164,726],"N'Djaména":[92,667],"Mayo-Kebbi Est":[136,782],"Mayo-Kebbi Ouest":[80,839],"Ennedi-Ouest":[433,302],"Ennedi-Est":[538,308],"Borkou":[277,263],"Tibesti":[181,185],"Kanem":[90,496],"Ouaddaï":[444,582],"Wadi Fira":[451,501],"Barh El Gazel":[199,516],"Tandjilé":[176,815],"Logone Occidental":[142,866],"Guéra":[262,708],"Batha":[310,511]}};
const ICO = {"chart": "<svg class=\"ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M4 20V11M10 20V5M16 20v-7M21 20H3\"/></svg>", "sprout": "<svg class=\"ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M12 20v-8M12 12c0-4 3-6.5 7.5-6.5C19.5 9.5 16.5 12 12 12zM12 14.5c0-3-2.4-5-6.5-5 0 3 2.4 5 6.5 5z\"/></svg>", "doc": "<svg class=\"ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6\"/></svg>", "target": "<svg class=\"ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><circle cx=\"12\" cy=\"12\" r=\"8\"/><circle cx=\"12\" cy=\"12\" r=\"3.5\"/><path d=\"M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3\"/></svg>", "screen": "<svg class=\"ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M8 20h8M12 16v4\"/></svg>", "people": "<svg class=\"ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><circle cx=\"9\" cy=\"8\" r=\"3\"/><circle cx=\"17\" cy=\"9\" r=\"2.4\"/><path d=\"M3.5 20c0-3.1 2.5-5.6 5.5-5.6s5.5 2.5 5.5 5.6M15.5 14.6c2.8.2 5 2.4 5 5.4\"/></svg>", "pin": "<svg class=\"ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z\"/><circle cx=\"12\" cy=\"10\" r=\"2.5\"/></svg>", "calendar": "<svg class=\"ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><rect x=\"3.5\" y=\"5\" width=\"17\" height=\"15.5\" rx=\"2\"/><path d=\"M3.5 10h17M8 3v4M16 3v4\"/></svg>", "health": "<svg class=\"ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.3a4.2 4.2 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z\"/><path d=\"M12 10.2v4.6M9.7 12.5h4.6\"/></svg>", "scales": "<svg class=\"ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M12 4v16M7 20h10M5 7h14M5 7l-2.6 6.2a2.6 2.6 0 0 0 5.2 0zM19 7l-2.6 6.2a2.6 2.6 0 0 0 5.2 0z\"/></svg>", "chat": "<svg class=\"ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M4 5h16v11H9.5L4 20z\"/><path d=\"M8.5 9.5h7M8.5 12.5h4\"/></svg>", "house": "<svg class=\"ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M3.5 11 12 4l8.5 7M5.5 9.5V20h13V9.5M10 20v-5h4v5\"/></svg>", "coins": "<svg class=\"ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><ellipse cx=\"12\" cy=\"6.5\" rx=\"7\" ry=\"2.8\"/><path d=\"M5 6.5v5.5c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6.5M5 12v5.5c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V12\"/></svg>", "megaphone": "<svg class=\"ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M3.5 10v4h3.5l6.5 4.5v-13L7 10zM17 9a4 4 0 0 1 0 6M19.5 6.5a7.5 7.5 0 0 1 0 11\"/></svg>", "route": "<svg class=\"ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><circle cx=\"6\" cy=\"18\" r=\"2\"/><circle cx=\"18\" cy=\"6\" r=\"2\"/><path d=\"M8 18h7a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7\"/></svg>", "shield": "<svg class=\"ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M12 3.5l7 2.8v5.6c0 4.3-2.9 7.3-7 8.6-4.1-1.3-7-4.3-7-8.6V6.3z\"/><path d=\"m9 12 2.2 2.2L15.5 10\"/></svg>", "alert": "<svg class=\"ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M12 4 21 19.5H3z\"/><path d=\"M12 10v4.5M12 17.2v.3\"/></svg>", "leaf": "<svg class=\"ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M5 19c0-8.5 6-14 14-14 0 8.5-5.5 14-14 14zM5 19l7.5-7.5\"/></svg>", "grid": "<svg class=\"ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"2\"/><path d=\"M4 12h16M12 4v16\"/></svg>", "person": "<svg class=\"ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><circle cx=\"12\" cy=\"7.5\" r=\"3.5\"/><path d=\"M5.5 20.5v-1.8a6.5 6.5 0 0 1 13 0v1.8\"/></svg>", "gauge": "<svg class=\"ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M4 16.5a8 8 0 1 1 16 0\"/><path d=\"m12 16.5 4-5\"/></svg>", "clock": "<svg class=\"ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M12 7.5V12l3 2\"/></svg>", "lock": "<svg class=\"ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><rect x=\"5\" y=\"10.5\" width=\"14\" height=\"10\" rx=\"2\"/><path d=\"M8 10.5V8a4 4 0 0 1 8 0v2.5\"/></svg>", "list": "<svg class=\"ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M9 6.5h11M9 12h11M9 17.5h11M4.5 6.5h.5M4.5 12h.5M4.5 17.5h.5\"/></svg>", "sliders": "<svg class=\"ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M4 7h10M18 7h2M4 17h4M12 17h8\"/><circle cx=\"16\" cy=\"7\" r=\"2\"/><circle cx=\"10\" cy=\"17\" r=\"2\"/></svg>", "map": "<svg class=\"ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M3.5 6.5 9 4l6 2.5L20.5 4v13.5L15 20l-6-2.5L3.5 20z\"/><path d=\"M9 4v13.5M15 6.5V20\"/></svg>", "trend": "<svg class=\"ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M3.5 17 9 11.5l4 4 7.5-7.5\"/><path d=\"M15.5 8h5v5\"/></svg>", "tag": "<svg class=\"ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M3.5 12V4h8l9 9-8 8z\"/><circle cx=\"7.8\" cy=\"7.8\" r=\"1.4\"/></svg>", "dashboard": "<svg class=\"ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M3 9h18M7.5 13h3M7.5 16.5h6\"/></svg>", "phone": "<svg class=\"ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><rect x=\"7\" y=\"2.5\" width=\"10\" height=\"19\" rx=\"2\"/><path d=\"M11 18.5h2\"/></svg>", "book": "<svg class=\"ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M4.5 5.5a2 2 0 0 1 2-2h12.5v15H6.5a2 2 0 0 0-2 2zM4.5 20.5v-15M8.5 7.5h6\"/></svg>", "mail": "<svg class=\"ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><rect x=\"3.5\" y=\"5.5\" width=\"17\" height=\"13\" rx=\"2\"/><path d=\"m4 7 8 6 8-6\"/></svg>", "building": "<svg class=\"ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M5 20.5V4.5h9v16M14 9.5h5v11M3.5 20.5h17M8 8h3M8 11.5h3M8 15h3\"/></svg>"};
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const ARR = '<span class="arrow" aria-hidden="true">&#8594;</span>';
/* Bande des bailleurs : les logos défilent en continu ; toutes les dix secondes, les noms apparaissent sous chaque logo pendant deux secondes.
   Un bailleur sans fichier dans assets/logos/ est écrit en toutes lettres. */
function bandeLogos() {
  const un = (x, cache) => `<li class="logo"${cache ? ' aria-hidden="true"' : ""}><span class="logo-marque">${x[2] ? `<img src="/assets/logos/${x[2]}" alt="${cache ? "" : esc(x[0])}" height="48" loading="lazy" decoding="async">` : `<span class="logo-texte">${esc(x[0])}</span>`}</span><span class="logo-nom">${x[2] ? `<b>${esc(x[0])}</b>` : ""}${x[1] ? `<span>${esc(x[1])}</span>` : ""}</span></li>`;
  return `<div class="logos" role="region" aria-label="Bailleurs et partenaires"><ul class="logos-piste">${DATA.funders.map(x => un(x)).join("")}${DATA.funders.map(x => un(x, 1)).join("")}</ul></div>`;
}
let logosMinuteur = null, logosFin = null;
function lancerLogos() {
  clearInterval(logosMinuteur); clearTimeout(logosFin);
  const b = $(".logos"); if (!b) return;
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) { b.classList.add("noms-visibles"); return; }
  logosMinuteur = setInterval(() => { if (document.hidden) return; b.classList.add("noms-visibles"); logosFin = setTimeout(() => b.classList.remove("noms-visibles"), 2000); }, 10000);
}
/* Carrousel de l'accueil : une photo toutes les deux secondes, chacune ouvre une rubrique du site. */
const DIAPOS = () => [
  { f: "swedd-entretien-terrain", w: 1600, k: "Études et enquêtes", t: "Des données recueillies auprès des personnes concernées", l: "Les études et enquêtes", h: "/expertises/etudes-et-enquetes/", alt: "Une bénéficiaire du SWEDD Tchad en tenue de chantier répond à un entretien, son casque posé sur les genoux", c: "Entretien avec une bénéficiaire du SWEDD Tchad." },
  { f: "insertion-mecanique", w: 1025, k: "Entrepreneuriat et incubation", t: "De l'idée à la première vente", l: "L'incubation", h: "/expertises/entrepreneuriat-et-incubation/", alt: "Six jeunes femmes en bleu de travail démontent un moteur dans un atelier de mécanique", c: "Atelier de mécanique d'un programme d'insertion professionnelle." },
  { f: "semaine-swedd-salle", w: 1600, k: "Impact", t: "Les chiffres relevés à la fin de nos missions", l: "Les résultats", h: "/impact/", alt: "Participants assis dans une salle de conférence, écharpes de la Semaine d'informations du projet SWEDD", c: "Semaine d'informations sur les résultats du projet SWEDD." },
  { f: "swedd-entretien-chantier", w: 1600, k: "Genre et cohésion sociale", t: "Le genre dans chaque indicateur", l: "Genre et cohésion sociale", h: "/expertises/genre-et-cohesion-sociale/", alt: "Une bénéficiaire du SWEDD Tchad, casque blanc et combinaison de chantier, parle pendant un entretien en plein air", c: "Bénéficiaire du SWEDD Tchad pendant un entretien." },
  { f: "swedd-couture", w: 1600, k: "Références", t: `${DATA.projets.length} références dans les 23 provinces`, l: "Les références", h: "/projets/", alt: "Une jeune couturière assise derrière sa machine à coudre", c: "Couturière à son poste, Semaine d'informations sur les résultats du projet SWEDD." },
  { f: "semaine-swedd-panel", w: 1600, k: "Assistance technique", t: "Appui aux politiques publiques", l: "L'assistance technique", h: "/expertises/assistance-technique/", alt: "Une panéliste prend la parole au micro devant les drapeaux des pays du projet SWEDD", c: "Panel de la Semaine d'informations sur les résultats du projet SWEDD." },
  { f: "insertion-batiment", w: 1080, k: "Cartographie", t: `${CORDIS.length} projets d'appui à l'entrepreneuriat recensés au Tchad`, l: "La cartographie", h: "/cartographie/", alt: "Une trentaine de jeunes femmes en gilet orange posent devant un bâtiment en construction", c: "Jeunes femmes d'un programme d'insertion professionnelle sur un chantier." }
];
function carrousel() {
  const d = DIAPOS(), n = d.length;
  return `<section class="diapo" aria-roledescription="carrousel" aria-label="Photos de terrain et rubriques du site">
<div class="diapo-vues">${d.map((x, i) => `<article class="diapo-vue${i ? "" : " est-active"}" aria-roledescription="diapositive" aria-label="${i + 1} sur ${n}"${i ? ' aria-hidden="true" inert' : ""}>
<img src="/assets/photos/${x.f}-1600.jpg" srcset="/assets/photos/${x.f}-800.jpg 800w, /assets/photos/${x.f}-1600.jpg ${x.w}w" sizes="100vw" alt="${esc(x.alt)}" width="1600" height="900"${i ? ' loading="lazy"' : ' fetchpriority="high"'} decoding="async">
<div class="diapo-carte"><p class="diapo-k">${x.k}</p><h2 class="diapo-t">${esc(typo(x.t))}</h2><a class="lien-souligne" href="${x.h}">${x.l} ${ARR}</a></div>
<p class="diapo-legende">${esc(typo(x.c))}</p></article>`).join("")}</div>
<div class="diapo-barre" aria-hidden="true"><span></span></div>
<div class="diapo-ctrl"><p class="diapo-num" aria-live="polite"><b>1</b> / ${n}</p>
<button type="button" class="diapo-btn" data-diapo="prec" aria-label="Photo précédente"><span aria-hidden="true">&#8592;</span></button>
<button type="button" class="diapo-btn" data-diapo="pause" aria-label="Mettre en pause le défilement" aria-pressed="false"><span class="ico-pause" aria-hidden="true"></span></button>
<button type="button" class="diapo-btn" data-diapo="suiv" aria-label="Photo suivante"><span aria-hidden="true">&#8594;</span></button></div>
</section>`;
}
let diapoMinuteur = null;
function lancerCarrousel() {
  clearInterval(diapoMinuteur);
  const r = $(".diapo"); if (!r) return;
  const vues = [...r.querySelectorAll(".diapo-vue")], num = r.querySelector(".diapo-num b"), btn = r.querySelector('[data-diapo="pause"]');
  const lent = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  let i = 0, arret = lent, survol = false, visible = true;
  const montrer = j => {
    i = (j + vues.length) % vues.length;
    vues.forEach((v, k) => { const a = k === i; v.classList.toggle("est-active", a); if (a) { v.removeAttribute("aria-hidden"); v.removeAttribute("inert"); } else { v.setAttribute("aria-hidden", "true"); v.setAttribute("inert", ""); } });
    num.textContent = i + 1;
    r.classList.remove("en-cours"); void r.offsetWidth; if (!arret && !survol) r.classList.add("en-cours");
  };
  const tic = () => { if (!arret && !survol && visible && !document.hidden) montrer(i + 1); };
  const etat = () => { btn.setAttribute("aria-pressed", String(arret)); btn.setAttribute("aria-label", arret ? "Relancer le défilement" : "Mettre en pause le défilement"); r.classList.toggle("est-arrete", arret); r.classList.toggle("en-cours", !arret && !survol); };
  r.querySelector('[data-diapo="prec"]').onclick = () => montrer(i - 1);
  r.querySelector('[data-diapo="suiv"]').onclick = () => montrer(i + 1);
  btn.onclick = () => { arret = !arret; etat(); };
  r.onmouseenter = () => { survol = true; r.classList.remove("en-cours"); };
  r.onmouseleave = () => { survol = false; montrer(i); };
  r.addEventListener("focusin", () => { survol = true; r.classList.remove("en-cours"); });
  r.addEventListener("focusout", e => { if (!r.contains(e.relatedTarget)) { survol = false; montrer(i); } });
  if ("IntersectionObserver" in window) new IntersectionObserver(l => { visible = l[0].isIntersecting; }).observe(r);
  etat(); montrer(0);
  diapoMinuteur = setInterval(tic, 2000);
}

/* Transitions entre sections : un bloc animé à chaque changement de fond, choisi d'après les deux fonds qu'il relie. */
const TONS = [[/hero--sombre|\bdiapo\b|band--sombre|cta-band|tete-motion--sombre/, "sombre"], [/band--tint|tete-motion--clair/, "creme"]];
const tonDe = cls => { for (const [re, t] of TONS) if (re.test(cls)) return t; return "blanc"; };
const BANDE_T = (f, cls) => `<div class="motion transition${cls ? " " + cls : ""}" aria-hidden="true"><img src="/assets/motions/${f}.svg" alt="" width="1600" height="160" loading="lazy" decoding="async"></div>`;
function liaison(a, b, n) {
  const clair = n % 2 ? "t6-arcs" : "t1-dunes";
  const R = {
    "blanc>creme": BANDE_T(clair), "creme>blanc": BANDE_T(clair, "transition--inverse"),
    "creme>sombre": BANDE_T("t2-vague"), "sombre>creme": BANDE_T(n === 0 ? "t7-lever" : "t2-vague", n === 0 ? "" : "transition--inverse"),
    "blanc>sombre": BANDE_T(clair, "transition--demi") + BANDE_T("t2-vague", "transition--demi"),
    "sombre>blanc": BANDE_T("t2-vague", "transition--inverse transition--demi") + BANDE_T(clair, "transition--inverse transition--demi"),
    "sombre>brun": "", "creme>brun": BANDE_T("t2-vague"),
    "blanc>brun": BANDE_T(clair, "transition--demi") + BANDE_T("t2-vague", "transition--demi"),
    "blanc>blanc": BANDE_T("t3-fil", "transition--fil"), "creme>creme": BANDE_T("t8-points", "transition--fil")
  };
  return R[a + ">" + b] || "";
}
function decouper(h) {
  const blocs = [], re = /<(\/?)(section|article|div)\b[^>]*>/g; let p = 0, d = 0, debut = 0, m;
  while ((m = re.exec(h))) {
    if (m[1]) { d--; if (d === 0) { blocs.push(h.slice(debut, re.lastIndex)); p = re.lastIndex; } }
    else { if (d === 0) { if (h.slice(p, m.index).trim()) blocs.push(h.slice(p, m.index)); debut = m.index; } d++; }
  }
  if (h.slice(p).trim()) blocs.push(h.slice(p));
  return blocs;
}
function transitions(h) {
  const blocs = decouper(h); let out = "", prec = null, n = 0;
  blocs.forEach(b => {
    const m = /^\s*<(section|article|div)\b[^>]*class="([^"]*)"/.exec(b), vide = /^\s*<div class="p[bt]-[a-z]+"><\/div>\s*$/.test(b);
    if (!m || vide) { out += b; return; }
    const t = tonDe(m[2]);
    if (prec) { const l = liaison(prec, t, n); if (l) { out += l; n++; } }
    out += b; prec = t;
  });
  return out + (prec ? liaison(prec, "brun", n) : "");
}
const avecTransitions = r => { if (r.__t) return r; const f = q => transitions(r(q)); f.__t = 1; return f; };
/* Animations de fond : fichiers SVG de assets/motions/, sans texte, figés si le visiteur a demandé moins d'animations. */
const MOTION = (f, cls, eager) => `<div class="motion ${cls || ""}" aria-hidden="true"><img src="/assets/motions/${f}.svg" alt="" width="1600" height="${f[0] === "t" ? 160 : 700}"${eager ? "" : ' loading="lazy"'} decoding="async"></div>`;
const SYNEX = "https://www.cvit.synergiesahel.org/";
const local = n => DATA.projets.filter(p => !p.nat && (p.prov || []).includes(n));
const natN = DATA.projets.filter(p => p.nat).length;

function carte(id) {
  let o = "";
  DATA.offices.forEach(of => {
    const c = MAP.cent[of.prov]; if (!c) return;
    o += `<circle class="office" cx="${c[0]}" cy="${c[1]}" r="7"/><text class="olbl" x="${c[0] + 13}" y="${c[1] + 6}">${esc(of.c)}</text>`;
  });
  let g = "";
  Object.entries(MAP.paths).forEach(([n, d]) => { g += `<path class="pv hot${local(n).length ? " on" : ""}" data-p="${esc(n)}" d="${d}"><title>${esc(n)}</title></path>`; });
  return `<div class="map-fig nat" id="${id}">
<svg viewBox="-10 -10 ${MAP.w + 20} ${MAP.h + 20}" role="img" aria-label="Carte des 23 provinces du Tchad avec les zones d'intervention et les bureaux de Synergie Sahel"><g>${g}</g><g>${o}</g></svg>
<div class="tip" id="${id}-tip" role="status"></div></div>
<div class="map-legend"><span><span class="ld" style="background:rgba(122,59,23,.12);border:1px solid var(--accent)"></span>Mandats provinciaux</span><span><span class="ld" style="background:#F2EEEA;border:1px solid var(--border-strong)"></span>Programmes nationaux</span><span><span class="ld" style="background:var(--accent)"></span>Bureaux</span></div>`;
}
function lieCarte(id, clic, info) {
  const box = document.getElementById(id); if (!box) return;
  const tip = document.getElementById(id + "-tip");
  box.querySelectorAll(".pv").forEach(p => {
    const n = p.dataset.p;
    p.addEventListener("mouseenter", () => {
      const l = local(n), tot = l.length + natN;
      tip.innerHTML = info ? info(n) : `<b>${esc(n)}</b><span class="n">${tot} mandat${tot > 1 ? "s" : ""}</span>` +
        (l.length ? `<ul>${l.slice(0, 4).map(x => `<li>${esc(x.t)}</li>`).join("")}</ul>` : "") +
        `<ul><li>${natN} programmes à couverture nationale</li></ul>`;
      tip.classList.add("on");
    });
    p.addEventListener("mousemove", e => {
      const r = box.getBoundingClientRect();
      let x = e.clientX - r.left + 14; const y = e.clientY - r.top + 14;
      if (x + 260 > r.width) x = e.clientX - r.left - 270;
      tip.style.left = Math.max(0, x) + "px"; tip.style.top = y + "px";
    });
    p.addEventListener("mouseleave", () => tip.classList.remove("on"));
    p.addEventListener("click", () => clic ? clic(n) : aller("/projets/?p=" + encodeURIComponent(n)));
  });
}
function ligneProjet(p, lien, i) {
  const tag = lien ? "a" : "article";
  return `<${tag} class="news-row${lien ? "" : " pr"}"${lien ? ' href="/projets/"' : ""}>
<div class="news-date">${esc(p.an)}</div>
<div><h3 class="news-title">${esc(p.t)}</h3>${lien ? "" : `<p class="news-desc">${esc(p.d)}</p>`}
<p class="news-res">${esc(p.re)}</p>${!lien && p.u ? `<p class="news-ext"><a class="link-arrow" href="${p.u[1]}" target="_blank" rel="noopener">${esc(p.u[0])} ${ARR}</a></p>` : ""}
<div class="news-meta"><b>${esc(p.th)}</b> · ${esc(p.cl)} · ${esc(p.zo)}</div>${i === undefined ? "" : `<button class="row-map" type="button" data-i="${i}">Voir sur la carte</button>`}</div>
${lien ? '<span class="news-arrow" aria-hidden="true">&#8594;</span>' : "<span></span>"}</${tag}>`;
}
const PLATS = [
  { ic: "target", k: "Chad Conflict and Violence Tracker · veille des conflits", t: "Le conflit, lisible avant la crise.", d: "Le Chad Conflict and Violence Tracker cartographie les incidents du Tchad méridional recensés par le Centre de recherches en anthropologie et sciences humaines (CRASH), géolocalisés au village et qualifiés par leurs acteurs. Synergie Sahel a conçu la plateforme, où les relais de terrain saisissent les nouveaux incidents, publiés après validation. Les violences basées sur le genre y sont suivies au même rang que les autres conflits, avec la cartographie des services de prise en charge.",
    pts: ["Logone Oriental, Mandoul et Moyen-Chari sous veille continue", "Neuf modules : tendances, thématiques, carte, foyers de conflit, saisonnalité, escalade, provinces, dyades d'acteurs, journal", "Saisie continue par les relais de terrain, publiée après validation", "Export CSV du journal des événements"],
    ctx: "Veille du Tchad méridional", kpi: [["378", "événements recensés depuis novembre 2021"], ["135", "localités géolocalisées au village"], ["3", "provinces sous veille continue"]], l: ["Ouvrir la plateforme", SYNEX, 1] },
  { ic: "phone", k: "Zottle · collecte, validation et tableaux de bord", t: "Collecter hors ligne, suivre le terrain chaque semaine.", d: "Zottle réunit la collecte et le suivi : les formulaires fonctionnent sans réseau, les soumissions sont validées, et les tableaux de bord hebdomadaires arrivent aux décideurs. La plateforme est compatible ODK et interopérable avec DHIS2. Elle reprend les fonctions de l'ancienne Console.",
    pts: ["Compatible ODK et KoboCollect, interopérable DHIS2", "Contrôles de cohérence à la saisie et alertes sur les anomalies", "Check-in et check-out géolocalisés des agents de terrain", "Tableaux de bord et rapports livrés aux comités de pilotage"],
    ctx: "Étude des marchés de produits locaux, N'Djaména", kpi: [["6 à 8", "sites de marché"], ["3", "experts mobilisés"], ["65", "jours-experts"]], l: ["Ouvrir zottle.org", "https://zottle.org/", 1] },
  { ic: "book", k: "HUB JEUNE · apprentissage à grande échelle", t: "23 modules, 17 provinces, 40 000 apprenantes.", d: "Plateforme de renforcement thématique financée par SWEDD+ et la Banque mondiale. Ses contenus multimédias portent sur l'alphabétisation, les violences basées sur le genre, la formation professionnelle et la gestion des AVEC, relayés par 50 relais communautaires.",
    pts: ["Pédagogie active et apprentissage par les pairs", "Contenus accessibles à faible débit et en langues locales", "Suivi de la progression des apprenantes par province", "Série animée Karima en complément, 1,1 million de vues"],
    ctx: "Plateforme SWEDD+", kpi: [["23", "modules"], ["17", "provinces"], ["50", "relais communautaires"]], l: ["Demander une présentation", "/contact/", 0] }
];

/* Accueil */
function pageHome() {
  const f = DATA.projets.filter(p => p.feat).slice(0, 4);
  return `
<section class="hero hero--sombre">
${MOTION("01-aube", "hero-fond", 1)}
<div class="hero-inner">
<h1 class="hero-title page-title-anchor" tabindex="-1">Des données de terrain aux décisions</h1>
<div class="hero-pied">
<p class="hero-lede">Synergie Sahel conçoit, déploie et évalue des programmes de développement dans les 23 provinces du Tchad : études et enquêtes, incubation, assistance technique et plateformes de données.</p>
<a class="hero-lien" href="/contact/">Confier un mandat ${ARR}</a>
</div></div></section>
${carrousel()}
<section class="sec band band--tint pb-xl">
<div class="head"><div><h2 class="h2">Que venez-vous chercher ?</h2></div></div>
<div class="tiles">${[
    ["Vérifier nos références", `${DATA.projets.length} mandats, avec leurs bailleurs, leurs provinces et leurs résultats.`, "/projets/"],
    ["Explorer la cartographie", `${CORDIS.length} projets d'appui à l'entrepreneuriat au Tchad, filtrables par domaine et par province.`, "/cartographie/"],
    ["Lire les résultats mesurés", "Les chiffres relevés à la fin de nos missions, récit par récit.", "/impact/"],
    ["Rejoindre le vivier", "Enquêteurs, superviseurs, coachs et consultants dans les 23 provinces.", "/candidature/"]
  ].map(([t, d, h]) => `<a class="tile" href="${h}"><span class="tile-t">${t}</span><span class="tile-d">${esc(d)}</span><span class="tile-l" aria-hidden="true">&#8594;</span></a>`).join("")}</div>
</section>
<section class="sec pb-xl map-section"><div class="map-card"><div class="map-grid">
<div>${carte("carte-home")}</div>
<div>
<p class="map-headline">Présents dans les 23 provinces, depuis quatre bureaux</p>
<div class="stats">
<div class="stat"><span class="stat-num">23</span><span class="stat-label">provinces couvertes par nos mandats</span></div>
<div class="stat"><span class="stat-num">36+</span><span class="stat-label">mandats réalisés depuis 2018 pour des bailleurs institutionnels</span></div>
<div class="stat"><span class="stat-num">15 000+</span><span class="stat-label">bénéficiaires directs</span></div>
<div class="stat"><span class="stat-num">4</span><span class="stat-label">bureaux : N'Djaména, Sarh, Abéché, Am-Timan</span></div>
</div>
<p class="note"><a class="link-arrow" href="/projets/">Les mandats par province ${ARR}</a></p>
</div></div></div></section>
<section class="sec pb-xl">
<div class="head"><div><h2 class="h2">Nos expertises</h2></div><a class="link-arrow" href="/expertises/">Le détail des expertises ${ARR}</a></div>
<div class="rows">${DATA.expertises.map((e, i) => `<a class="row row--compact has-ico" href="/expertises/${e.s}/">${ICO[["chart","sprout","doc","target","screen","people"][i]]}<div><div class="row-title">${esc(e.k)}</div><div class="row-desc">${esc(e.t)}</div></div><span class="row-arrow" aria-hidden="true">&#8594;</span></a>`).join("")}</div>
</section>
<section class="sec band band--sombre pb-xl">
${MOTION("i8-reseau", "band-fond")}
<h2 class="h2 h2--sec">Résultats depuis 2018</h2>
<div class="reach">
<div><div class="reach-num reach-num--accent">1 500+</div><div class="reach-title">jeunes entrepreneurs accompagnés</div></div>
<div><div class="reach-num">8 000+</div><div class="reach-title">femmes formées ou accompagnées</div></div>
<div><div class="reach-num">500+</div><div class="reach-title">entreprises créées ou formalisées</div></div>
</div>
<p class="note">Chiffres tirés de nos rapports de fin de mission. <a class="link-arrow link-arrow--sm" href="/impact/">Les récits de mission ${ARR}</a></p>
</section>
${blocImpactAccueil()}
<section class="sec pb-xl">
<div class="head"><div><h2 class="h2">Mandats en cours ou récents</h2></div><a class="link-arrow" href="/projets/">Toutes les références ${ARR}</a></div>
<div class="rows">${f.map(p => ligneProjet(p, true)).join("")}</div>
</section>
<section class="sec band band--tint pb-xl">
<div class="head"><div><h2 class="h2">Nos plateformes</h2></div><a class="link-arrow" href="/plateformes/">Les plateformes ${ARR}</a></div>
<a class="row row--lead has-ico" href="${SYNEX}">${ICO.target}<div><div class="row-title">Chad Conflict and Violence Tracker, la veille des conflits</div><div class="row-desc">Logone Oriental, Mandoul et Moyen-Chari sous veille continue : 378 événements recensés par le CRASH depuis novembre 2021, géolocalisés au village, avec la cartographie des services de prise en charge des VBG.</div></div><span class="row-arrow" aria-hidden="true">&#8594;</span></a>
<div class="rows">${PLATS.slice(1).map(p => `<a class="row row--compact has-ico" href="${p.l[2] ? p.l[1] : "/plateformes/"}">${ICO[p.ic]}<div><div class="row-title">${esc(p.k.split(" · ")[0])}</div><div class="row-desc">${esc(p.t)}</div></div><span class="row-arrow" aria-hidden="true">&#8594;</span></a>`).join("")}</div>
</section>
<section class="sec pb-xxl">
<h2 class="h2 h2--sec">Ils nous font confiance</h2>
${bandeLogos()}
</section>
${bande("Un programme à concevoir, une enquête à conduire, un dispositif à évaluer ?", "Nous contacter", "/contact/")}`;
}
/* Bloc de couleur final : une question et un seul lien, sobre. */
function bande(t, l, h) {
  return `<section class="cta-band">${MOTION("i7-diagonales", "cta-fond")}<div class="cta-band-inner"><p class="cta-band-title">${t}</p><a class="cta-band-link" href="${h}">${l} <span aria-hidden="true">&#8594;</span></a></div></section>`;
}
/* Le chapeau (l) n'est plus affiché : les pages ouvrent sur leur titre seul. */
function tete(t, l, mw) {
  t = String(t).replace(/\.$/, "");
  return `<section class="sec pt-page pb-md"><h1 class="page-title page-title-anchor mw" style="--mw:${mw || 17}ch" tabindex="-1">${t}</h1></section>`;
}

/* Expertises */
function pageExpertises() {
  return tete("Concevoir, mesurer, accompagner.", "Nous réunissons trois savoir-faire : la conduite d'opérations de terrain à grande échelle, l'analyse économique et l'ingénierie des données.") + `
<section class="blocs"><div class="blocs-grille">${DATA.expertises.map((e, i) => `<a class="bloc bloc--${i + 1}" href="/expertises/${e.s}/">${ICO[["chart","sprout","doc","target","screen","people"][i]]}<h2 class="bloc-t">${esc(e.k)}</h2><p class="bloc-d">${esc(e.d)}</p><p class="bloc-tags">${e.tags.map(esc).join(" · ")}</p><span class="bloc-l" aria-hidden="true">&#8594;</span></a>`).join("")}</div></section>
<div class="pt-xl"></div>
<section class="sec pb-xl">
<h2 class="h2 h2--sec">Méthode</h2>
<div class="thresholds">${DATA.how.map((h, i) => `<div class="th th--plain">${ICO[["route","people","clock","person"][i]] || ""}<div class="th-num">${esc(h.b)}</div><div class="th-name">${esc(h.t)}</div><p class="th-desc">${esc(h.d)}</p></div>`).join("")}</div>
</section>
<section class="sec pb-xxl"><div class="split">
<div><h2 class="split-title">Des engagements de protection sur chaque terrain</h2></div>
<div><p class="split-lede">Politique de prévention de l'exploitation, des abus et du harcèlement sexuels (EAS/HS), mécanisme de gestion des plaintes, consentement éclairé et protection des données des répondants. Nos enquêteurs sont formés et signent un code de conduite avant chaque déploiement.</p>
<p class="note"><a class="link-arrow" href="/contact/">Demander nos politiques ${ARR}</a></p></div>
</div></section>` + `
${bande("Une enquête, une évaluation ou un dispositif d'accompagnement à confier ?", "Nous contacter", "/contact/")}`;
}

/* Projets */
function pageProjets() {
  const th = ["Tous", ...new Set(DATA.projets.map(p => p.th))];
  const nb = t => t === "Tous" ? DATA.projets.length : DATA.projets.filter(p => p.th === t).length;
  return tete(`${DATA.projets.length} références, 23 provinces`, "") + `
<section class="sec sec--large pb-xxl"><div class="proj proj--3">
<aside class="filtres" aria-label="Filtres des références"><details class="filtres-box" open><summary>Filtrer les références</summary>
<p class="filtres-t">Domaine</p>
<div class="facets" id="pills">${th.map(t => `<button type="button" class="pill facet${t === "Tous" ? " on" : ""}" data-t="${esc(t)}"><span>${esc(t === "Tous" ? "Tous les domaines" : t)}</span><span class="facet-n">${nb(t)}</span></button>`).join("")}</div>
</details></aside>
<div class="liste"><div class="count" id="count" aria-live="polite">${DATA.projets.length} mandats</div><div class="rows" id="plist">${DATA.projets.map((p, i) => ligneProjet(p, false, i)).join("")}</div>
<p class="note"><a class="link-arrow" href="/cartographie/">Cartographie : les projets d'appui à l'entrepreneuriat au Tchad, tous bailleurs confondus ${ARR}</a></p></div>
<div class="side"><div class="map-card">${choixProjet("psel", DATA.projets, p => p.t)}${carte("carte-proj")}<p class="map-note" id="pnote" aria-live="polite"></p></div>
${pubZottle()}</div>
</div></section>` + `
${bande("Un mandat comparable à confier au Tchad ?", "Nous contacter", "/contact/")}`;
}
function lieProjets(q) {
  const par = new URLSearchParams(q || "");
  let theme = "Tous", prov = par.get("p") || "", sel = "";
  const draw = () => {
    let l = DATA.projets.map((p, i) => [p, i]);
    if (sel !== "") l = l.filter(([, i]) => i === +sel);
    else {
      l = l.filter(([p]) => theme === "Tous" || p.th === theme);
      if (prov) l = l.filter(([p]) => p.nat || (p.prov || []).includes(prov));
    }
    $("#plist").innerHTML = l.map(([p, i]) => ligneProjet(p, false, i)).join("") || '<p class="note">Aucun mandat référencé pour ce filtre.</p>';
    $("#count").innerHTML = `${l.length} mandat${l.length > 1 ? "s" : ""}` + (prov ? ` · ${esc(prov)}<a href="/projets/" data-clr="p">Retirer la province</a>` : "") + (sel !== "" ? `<a href="/projets/" data-clr="s">Revenir à tous les projets</a>` : "");
    document.querySelectorAll("#carte-proj .pv").forEach(p => p.classList.toggle("sel", p.dataset.p === prov));
    peindreProjet("carte-proj", sel === "" ? null : DATA.projets[+sel], "pnote");
  };
  const choisir = i => { sel = String(i); prov = ""; $("#psel").value = sel; draw(); };
  $("#pills").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    document.querySelectorAll("#pills .pill").forEach(x => x.classList.toggle("on", x === b));
    theme = b.dataset.t; sel = ""; $("#psel").value = ""; draw();
  });
  $("#psel").addEventListener("change", e => { sel = e.target.value; prov = ""; draw(); });
  $("#plist").addEventListener("click", e => { const b = e.target.closest(".row-map"); if (!b) return; choisir(b.dataset.i); document.getElementById("carte-proj").scrollIntoView({ block: "nearest", behavior: "smooth" }); });
  $("#count").addEventListener("click", e => { const a = e.target.closest("[data-clr]"); if (!a) return; e.preventDefault(); if (a.dataset.clr === "p") prov = ""; else { sel = ""; $("#psel").value = ""; } history.replaceState(null, "", "/projets/"); draw(); });
  lieCarte("carte-proj", n => { prov = prov === n ? "" : n; sel = ""; $("#psel").value = ""; draw(); });
  replierFiltres();
  const i0 = par.get("projet"); if (i0 !== null && DATA.projets[+i0]) choisir(+i0); else if (prov) draw();
}

/* Plateformes */
function pagePlateformes() {
  return tete("Des outils construits à N'Djaména, pour les provinces.", "Des plateformes conçues à N'Djaména. Zottle et HUB JEUNE ont été développées par notre équipe Données et IA et testées sur nos propres mandats avant d'être proposées à nos partenaires. Le Chad Conflict and Violence Tracker met en forme les données du CRASH sur les conflits et les services de prise en charge des VBG dans le Tchad méridional.", 18) +
  PLATS.map(p => `<section class="sec"><div class="plat split">
<div><div class="plat-head">${ICO[p.ic]}<div class="eyebrow">${esc(p.k)}</div></div><h2 class="split-title" style="max-width:20ch">${esc(p.t)}</h2><p class="split-lede">${esc(p.d)}</p>
<ul class="pts">${p.pts.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
<a class="btn ${p.l[1] === SYNEX ? "btn-primary" : "btn-ghost"}" href="${p.l[1]}"${p.l[2] && p.l[1] !== SYNEX ? ' target="_blank" rel="noopener"' : ""}>${esc(p.l[0])} ${ARR}</a></div>
<div><div class="plat-ctx">${esc(p.ctx)}</div><div class="stats">${p.kpi.map(k => `<div class="stat"><span class="stat-num">${esc(k[0])}</span><span class="stat-label">${esc(k[1])}</span></div>`).join("")}</div></div>
</div></section>`).join("") + '<div class="pb-xl"></div>' + `
${bande("Une collecte de données à déployer dans les provinces ?", "Nous contacter", "/contact/")}`;
}

/* Équipe */
const initiales = n => n.replace(/^Dr /, "").split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join("");
function pageEquipe() {
  const nA = DATA.assoc.reduce((t, g) => t + g[1].length, 0);
  return tete("Des économistes, des data scientists et des gens de terrain.", `Une direction, un board consultatif et une équipe permanente à N'Djaména et dans trois bureaux provinciaux, avec ${nA} consultants associés mobilisés selon les mandats.`, 18) +
  DATA.team.map(g => `<section class="sec pb-lg"><h2 class="h2 h2--sec">${esc(g.g)}</h2><div class="people">${g.p.map(m => `<article class="person">${m.img ? `<img class="person-ph" src="/assets/equipe/${esc(m.img)}" alt="Portrait de ${esc(m.n)}" width="120" height="120" loading="lazy" decoding="async">` : `<div class="person-ph person-ph--i" aria-hidden="true">${m.n === "Équipe provinciale" ? ICO.pin : esc(initiales(m.n))}</div>`}<div class="person-role">${esc(m.r)}</div><h3 class="person-name">${esc(m.n)}</h3>${m.bio ? `<p class="person-bio">${esc(typo(m.bio))}</p>` : ""}${m.li ? `<a class="person-li" href="${esc(m.li)}" target="_blank" rel="noopener" aria-label="Profil LinkedIn de ${esc(m.n)}">LinkedIn <span aria-hidden="true">&#8599;</span></a>` : ""}</article>`).join("")}</div></section>`).join("") +
  `<section class="sec pb-lg"><div class="head"><div><h2 class="h2">Consultants associés</h2><p class="head-sub">${nA} spécialistes, par domaine.</p></div></div>
<div class="assoc">${DATA.assoc.map(g => `<div class="assoc-g"><h3 class="assoc-t">${esc(g[0])}</h3><ul>${g[1].map(c => `<li><b>${esc(c[0])}</b><span>${esc(typo(c[1]))}</span>${c[2] ? `<i>${esc(c[2])}</i>` : ""}</li>`).join("")}</ul></div>`).join("")}</div></section>` +
  '<div class="pb-md"></div>' + bande("Enquêteur, coach ou analyste dans une province du Tchad ?", "Rejoindre le vivier", "/candidature/");
}

/* Contact */
function pageContact() {
  return tete("Parlons de votre prochain mandat.", "Décrivez votre besoin en quelques lignes. Nous revenons vers vous sous 48 heures avec une première lecture et une proposition de cadrage.", 15) + `
<section class="sec pb-xxl"><div class="split">
<div><div class="contacts">
<div class="contact"><div><div class="contact-name">Courriel</div><div class="contact-desc"><a href="mailto:salamat@synergiesahel.org">salamat@synergiesahel.org</a></div></div></div>
<div class="contact"><div><div class="contact-name">Siège</div><div class="contact-desc">N'Djaména, Tchad</div></div></div>
<div class="contact"><div><div class="contact-name">Statut</div><div class="contact-desc">Organisation tchadienne · RCCM TC-MOU-2024/A-0282 · NIF 9052382V</div></div></div>
</div>
<div class="offices">${DATA.offices.map(o => `<div><b>${esc(o.c)}</b><span>${esc(o.p)}</span></div>`).join("")}</div></div>
<div class="form" id="cform">
<div class="two"><label>Nom<input id="c-n" type="text" autocomplete="name"></label><label>Organisation<input id="c-o" type="text" autocomplete="organization"></label></div>
<label>Courriel<input id="c-e" type="email" autocomplete="email"></label>
<label>Type de besoin<select id="c-t"><option>Étude ou enquête</option><option>Incubation et entrepreneuriat</option><option>Assistance technique</option><option>Suivi-évaluation</option><option>Plateforme de données</option><option>Autre</option></select></label>
<label>Votre message<textarea id="c-m" placeholder="Contexte, zone, calendrier, bailleur"></textarea></label>
<div><button class="btn btn-primary" id="c-send" type="button">Préparer le courriel ${ARR}</button></div>
<p class="note">Le bouton ouvre votre messagerie avec le message prérempli. Aucune donnée n'est stockée sur ce site.</p>
</div>
</div></section>` + `
${bande("Enquêteur, superviseur ou consultant dans une province du Tchad ?", "Rejoindre le vivier", "/candidature/")}`;
}
function lieContact() {
  $("#c-send").addEventListener("click", () => {
    const v = id => (document.getElementById(id) || {}).value || "";
    const body = `Nom : ${v("c-n")}\nOrganisation : ${v("c-o")}\nCourriel : ${v("c-e")}\nBesoin : ${v("c-t")}\n\n${v("c-m")}`;
    location.href = `mailto:salamat@synergiesahel.org?subject=${encodeURIComponent("Demande de mandat : " + v("c-t"))}&body=${encodeURIComponent(body)}`;
  });
}

/* Candidature au vivier : même principe que le formulaire de contact, le bouton prépare un courriel */
function pageCandidature() {
  const provs = Object.keys(MAP.paths).sort((a, b) => a.localeCompare(b, "fr"));
  const profils = ["Enquêteur ou enquêtrice", "Superviseur ou superviseuse", "Coach d'entrepreneurs", "Analyste de données", "Consultant thématique"];
  const langues = ["Français", "Arabe tchadien", "Ngambaye", "Sara", "Anglais"];
  return tete("Rejoindre le vivier.", "Enquêteurs, superviseurs, coachs, analystes et consultants : indiquez votre profil et votre province. Nous vous contactons quand un mandat correspond.", 14) + `
<section class="sec pb-xxl"><div class="split">
<div><div class="contacts">
<div class="contact"><div><div class="contact-name">Qui peut candidater</div><div class="contact-desc">Toute personne qui réside dans l'une des 23 provinces et a une expérience de collecte, de supervision, de coaching ou d'analyse.</div></div></div>
<div class="contact"><div><div class="contact-name">Pièce à joindre</div><div class="contact-desc">Votre CV, à ajouter en pièce jointe au courriel avant l'envoi.</div></div></div>
<div class="contact"><div><div class="contact-name">Suite donnée</div><div class="contact-desc">Votre profil est enregistré dans la base des consultants et des enquêteurs. Vous êtes contacté à l'ouverture d'un mandat dans votre province ou votre domaine.</div></div></div>
</div></div>
<div class="form" id="kform">
<div class="two"><label>Nom et prénom<input id="k-n" type="text" autocomplete="name"></label><label>Téléphone<input id="k-tel" type="tel" autocomplete="tel"></label></div>
<div class="two"><label>Courriel<input id="k-e" type="email" autocomplete="email"></label><label>Province de résidence<select id="k-p">${provs.map(x => `<option>${esc(x)}</option>`).join("")}</select></label></div>
<div class="two"><label>Profil<select id="k-pr">${profils.map(x => `<option>${esc(x)}</option>`).join("")}</select></label><label>Années d'expérience<input id="k-a" type="number" min="0" max="50" inputmode="numeric"></label></div>
<label>Diplôme le plus élevé et spécialité<input id="k-d" type="text"></label>
<fieldset class="checks"><legend>Langues parlées</legend>${langues.map(x => `<label><input type="checkbox" name="k-l" value="${esc(x)}">${esc(x)}</label>`).join("")}</fieldset>
<label>Autres langues<input id="k-la" type="text"></label>
<label>Outils maîtrisés<input id="k-o" type="text" placeholder="KoboCollect, ODK, Excel, Stata, QGIS"></label>
<label>Expériences récentes<textarea id="k-m" placeholder="Enquêtes, projets, employeurs, années"></textarea></label>
<div><button class="btn btn-primary" id="k-send" type="button">Préparer ma candidature ${ARR}</button></div>
<p class="note">Le bouton ouvre votre messagerie avec la candidature préremplie ; joignez-y votre CV. Aucune donnée n'est stockée sur ce site.</p>
</div>
</div></section>` + `
${bande("Un mandat à confier plutôt qu'une candidature ?", "Nous contacter", "/contact/")}`;
}
function lieCandidature() {
  $("#k-send").addEventListener("click", () => {
    const v = id => ((document.getElementById(id) || {}).value || "").trim();
    const lg = [...document.querySelectorAll('input[name="k-l"]:checked')].map(x => x.value).concat(v("k-la") ? [v("k-la")] : []).join(", ");
    const body = `Nom et prénom : ${v("k-n")}\nTéléphone : ${v("k-tel")}\nCourriel : ${v("k-e")}\nProvince de résidence : ${v("k-p")}\nProfil : ${v("k-pr")}\nAnnées d'expérience : ${v("k-a")}\nDiplôme : ${v("k-d")}\nLangues : ${lg}\nOutils : ${v("k-o")}\n\nExpériences récentes :\n${v("k-m")}\n\nCV en pièce jointe.`;
    location.href = `mailto:salamat@synergiesahel.org?subject=${encodeURIComponent("Candidature au vivier : " + v("k-pr") + ", " + v("k-p"))}&body=${encodeURIComponent(body)}`;
  });
}

/* Page détaillée d'une expertise */
const projetsDe = e => DATA.projets.filter(p => p.th === e.th);
const icoDe = e => ICO[["chart", "sprout", "doc", "target", "screen", "people"][DATA.expertises.indexOf(e)]] || "";
function pageExpertise(e) {
  const l = projetsDe(e);
  const zones = [...new Set(l.flatMap(p => p.prov || []))].sort((a, b) => a.localeCompare(b, "fr"));
  return tete(esc(e.h1), esc(e.d), 20) + `
<section class="sec pb-xl"><div class="row-tags">${e.tags.map(esc).join(" · ")}</div></section>
${l.length ? `<section class="sec pb-xl">
<div class="head"><div><h2 class="h2">${l.length} mandat${l.length > 1 ? "s" : ""} de référence</h2></div><a class="link-arrow" href="/projets/">Toutes les références ${ARR}</a></div>
<div class="rows">${l.map(p => ligneProjet(p, false)).join("")}</div>
${zones.length ? `<p class="note">Provinces concernées : ${zones.map(esc).join(", ")}.</p>` : ""}
</section>` : ""}
<section class="sec pb-xxl">
<h2 class="h2 h2--sec">Autres expertises</h2>
<div class="rows">${DATA.expertises.filter(x => x !== e).map(x => `<a class="row row--compact has-ico" href="/expertises/${x.s}/">${icoDe(x)}<div><div class="row-title">${esc(x.k)}</div><div class="row-desc">${esc(x.t)}</div></div><span class="row-arrow" aria-hidden="true">&#8594;</span></a>`).join("")}</div>
</section>
${bande(`Un besoin en ${esc(e.k.toLowerCase())} au Tchad ?`, "Nous contacter", "/contact/")}`;
}

/* Impact : récits de mission lus dans /content/impact.json, modifiables depuis /admin/.
   Les espaces insécables du français sont ajoutés ici : le fichier garde des espaces ordinaires. */
let IMPACT = [], impactIndispo = false;
const typo = t => String(t == null ? "" : t)
  .replace(/(\d) (?=\d{3}(?!\d))/g, "$1 ")
  .replace(/ ([:;?!%»])/g, " $1")
  .replace(/« /g, "« ");
const typoTout = x => typeof x === "string" ? typo(x) : Array.isArray(x) ? x.map(typoTout) : (x && typeof x === "object") ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, k === "slug" ? v : typoTout(v)])) : x;
const recitComplet = a => ({ programme: "", partenaires: "", zone: "", periode: "", chapo: "", source: "", ...a,
  une: a.une || { n: "", l: "" }, chiffres: Array.isArray(a.chiffres) ? a.chiffres : [], sections: Array.isArray(a.sections) ? a.sections : [] });
function preparerImpact(d) {
  IMPACT = ((d && d.recits) || []).filter(a => a && a.publie !== false && a.titre && /^[a-z0-9-]+$/.test(a.slug || "")).map(a => typoTout(recitComplet(a)));
}
const resume = t => { t = String(t || ""); if (t.length <= 158) return t; const c = t.slice(0, 156); return c.slice(0, c.lastIndexOf(" ")).replace(/[\s,;:.]+$/, "") + "…"; };
const lecture = a => Math.max(2, Math.round([a.chapo].concat(...a.sections.map(s => s.p || [])).join(" ").split(/\s+/).length / 200));
function chiffresImpact(list, cls) {
  return `<div class="im-figs${cls ? " " + cls : ""}">${(list || []).filter(c => c && c.n).map(c => `<div class="im-fig"><p class="im-num">${esc(c.n)}</p><p class="im-lab">${esc(c.l || "")}</p>${c.d ? `<p class="im-det">${esc(c.d)}</p>` : ""}${c.href ? `<a class="im-more" href="${c.href}">Lire le récit</a>` : ""}</div>`).join("")}</div>`;
}
function listeImpact(list) {
  return `<div class="rows">${list.map(a => `<a class="row" href="/impact/${a.slug}/"><div><div class="im-meta">${[a.programme, a.zone, lecture(a) + " min de lecture"].filter(Boolean).map(esc).join(" · ")}</div><div class="row-title">${esc(a.titre)}</div><div class="row-desc">${esc(a.chapo)}</div></div><span class="row-arrow" aria-hidden="true">&#8594;</span></a>`).join("")}</div>`;
}
const unes = () => IMPACT.filter(a => a.une.n).slice(0, 4).map(a => ({ n: a.une.n, l: a.une.l, href: "/impact/" + a.slug + "/" }));
const blocImpactAccueil = () => IMPACT.length ? `<section class="sec pb-xl">
<div class="head"><div><h2 class="h2">Ce que nos dernières missions ont mesuré</h2></div><a class="link-arrow" href="/impact/">Tous les récits ${ARR}</a></div>
${chiffresImpact(unes(), "im-figs--4")}
</section>` : "";
function pageImpact() {
  return tete("Résultats de nos missions.", "Chaque récit part d'un chiffre mesuré sur le terrain, explique comment il a été obtenu et ce qu'il change pour les personnes et les institutions concernées. Le document source figure au bas de chaque récit.", 18) + (IMPACT.length ? `
<section class="sec pb-xl">${chiffresImpact(unes(), "im-figs--4")}</section>
<section class="sec pb-xl"><h2 class="h2 h2--sec">Tous les récits</h2>${listeImpact(IMPACT)}</section>` : `
<section class="sec pb-xl"><p class="page-lede">Les récits sont en cours de mise à jour.</p></section>`) + `
${bande("Mesurer les résultats d'un programme au Tchad ?", "Nous contacter", "/contact/")}`;
}
function pageArticle(a) {
  const autres = IMPACT.filter(x => x !== a);
  const faits = [["Programme", a.programme], ["Partenaires", a.partenaires], ["Zone", a.zone], ["Période", a.periode]].filter(f => f[1]);
  const table = t => t && Array.isArray(t.head) && Array.isArray(t.rows) ? `<table class="im-table"><thead><tr>${t.head.map(h => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead><tbody>${t.rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>` : "";
  return `<article class="sec pt-page pb-xl im-art">
<p class="im-crumb"><a href="/impact/">Impact</a></p>
<h1 class="im-art-title page-title-anchor" tabindex="-1">${esc(a.titre)}</h1>
${a.chapo ? `<p class="im-art-chapo">${esc(a.chapo)}</p>` : ""}
${faits.length ? `<dl class="im-facts">${faits.map(f => `<div><dt>${f[0]}</dt><dd>${esc(f[1])}</dd></div>`).join("")}</dl>` : ""}
${chiffresImpact(a.chiffres)}
<div class="im-body">${a.sections.map(s => `${s.h ? `<h2>${esc(s.h)}</h2>` : ""}${(s.p || []).map(t => `<p>${esc(t)}</p>`).join("")}${table(s.table)}`).join("")}</div>
${a.source ? `<p class="im-source">Source : ${esc(a.source)}</p>` : ""}
</article>
${autres.length ? `<section class="sec pb-xl"><h2 class="h2 h2--sec">Autres récits</h2>${listeImpact(autres)}</section>` : ""}
${bande("Mesurer les résultats d'un programme au Tchad ?", "Nous contacter", "/contact/")}`;
}
function ajouterPagesImpact() {
  Object.keys(PAGES).forEach(k => { if (k.indexOf("impact/") === 0) delete PAGES[k]; });
  IMPACT.forEach(a => { PAGES["impact/" + a.slug] = { r: avecTransitions(avecSuite("impact/" + a.slug, () => pageArticle(a))), nav: "impact", nom: a.titre, parent: "impact", t: a.titre + " · Synergie Sahel", d: resume(a.chapo) }; });
}
function chargerImpact() {
  return fetch("/content/impact.json?v=" + Date.now(), { cache: "no-store" })
    .then(r => { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
    .then(d => { preparerImpact(d); ajouterPagesImpact(); })
    .catch(() => { impactIndispo = true; });
}

/* CORDIS Entrepreneuriat : registre des projets d'appui à l'entrepreneuriat au Tchad.
   Chaque fiche vient d'une source publique consultée le 6 décembre 2026 ; un champ vide signifie que la source ne donne pas l'information.
   s : sigle ; t : intitulé ; b : bailleurs ; op : mise en œuvre ; m : montant publié ; an : période ; st : statut ; ty : type d'appui ;
   nat : couverture nationale ; prov : provinces nommées par la source ; zo : zone telle que la source la décrit ; c : cibles ; d : objet ;
   src : sources [titre, adresse] ; ss : Synergie Sahel y conduit un mandat (voir la page Projets). */
const CORDIS_MAJ = "7 décembre 2026";
const CORDIS = [
{ dm: ["Agriculture et agroalimentaire", "Élevage et pastoralisme", "Jeunes et femmes"], s: "RENFORT", t: "Projet de renforcement de l'innovation dans l'entrepreneuriat agropastoral des jeunes et des femmes du Tchad", b: ["FIDA", "Union européenne", "FEM"], op: "Ministère de la Production et de la Transformation agricole", m: "115,74 millions USD, dont 59,7 millions du FIDA", an: "2021-2029", st: "En cours", ty: "Agropastoral", prov: ["Lac", "Chari-Baguirmi", "Mayo-Kebbi Est", "Moyen-Chari", "Mandoul", "Tandjilé", "Salamat", "N'Djaména"], zo: "9 provinces annoncées, 8 nommées par la presse", c: "82 000 bénéficiaires directs, dont 70 % de jeunes et 30 % de femmes", d: "Micro, petites et moyennes entreprises agropastorales de jeunes et de femmes dans les chaînes de valeur agro-sylvo-pastorales et halieutiques.", src: [["Fiche projet du FIDA", "https://www.ifad.org/en/w/projects/2000003305"], ["Tchadinfos, lancement du 4 avril 2023", "https://tchadinfos.com/2023/04/04/le-projet-renfort-fruit-de-la-cooperation-tchad-fida-est-lance/"]], ss: true, ct: ["Rachel Harifetra Senn, contact du projet au FIDA", "https://www.ifad.org/en/w/projects/2000003305"] },
{ dm: ["Secteur privé", "Finance et microfinance"], s: "Projet MPME", t: "Projet de développement et d'accès au financement des micro, petites et moyennes entreprises", b: ["Banque mondiale (IDA)"], op: "", m: "100 millions USD (don)", an: "Approuvé le 31 octobre 2025", st: "En cours", ty: "Financement et microfinance", nat: true, zo: "Ensemble du pays", c: "8 000 MPME pour l'accès au crédit, 2 000 MPME suivies par le Centre de développement des entreprises, 200 000 personnes en éducation financière", d: "Climat des affaires, création d'un Centre de développement des entreprises, fonds de garantie et programme d'éducation financière.", src: [["Communiqué de la Banque mondiale", "https://www.banquemondiale.org/fr/news/press-release/2025/10/31/world-bank-supports-growth-and-financing-of-micro-small-and-medium-enterprises-in-chad"], ["Tchadinfos, 10 novembre 2025", "https://tchadinfos.com/2025/11/10/la-banque-mondiale-injecte-100-millions-de-dollars-pour-booster-les-entreprises-au-tchad/"]], ct: ["Madjiasra Nako, contact de la Banque mondiale au Tchad cité dans le communiqué", "https://www.banquemondiale.org/fr/news/press-release/2025/10/31/world-bank-supports-growth-and-financing-of-micro-small-and-medium-enterprises-in-chad"] },
{ dm: ["Finance et microfinance", "Jeunes et femmes"], s: "PDMFI/FJ", t: "Projet d'appui au développement de la microfinance en soutien à l'entrepreneuriat des femmes et des jeunes, phase I", b: ["BAD", "ADFI"], op: "", m: "13,6 millions USD (don de la Facilité d'appui à la transition)", an: "2021-2026", st: "En cours", ty: "Financement et microfinance", prov: [], zo: "Milieu rural, zones non précisées par la source", c: "", d: "Accès des femmes et des jeunes aux services financiers. Un don de 650 000 USD de la Facilité pour l'inclusion financière numérique en Afrique (ADFI) étend les services numériques aux femmes et aux jeunes entrepreneurs.", src: [["Communiqué de la BAD, 10 décembre 2021", "https://www.afdb.org/fr/news-and-events/press-releases/tchad-la-banque-africaine-de-developpement-fait-un-don-de-plus-de-13-millions-de-dollars-pour-developper-la-microfinance-et-soutenir-lentrepreneuriat-des-femmes-et-des-jeunes-47836"], ["Communiqué de la BAD sur le don de l'ADFI", "https://www.afdb.org/fr/news-and-events/press-releases/la-banque-africaine-de-developpement-et-le-tchad-signent-un-accord-de-don-de-650-000-dollars-pour-etendre-les-services-financiers-et-non-financiers-numeriques-aux-femmes-et-aux-jeunes-61953"]], ct: ["Taibatou Sidibé, économiste du travail, contact technique de la BAD dans le communiqué de 2021", "https://www.afdb.org/fr/news-and-events/press-releases/tchad-la-banque-africaine-de-developpement-fait-un-don-de-plus-de-13-millions-de-dollars-pour-developper-la-microfinance-et-soutenir-lentrepreneuriat-des-femmes-et-des-jeunes-47836"] },
{ dm: ["Jeunes et femmes", "Secteur privé"], s: "", t: "Projet d'appui à la résilience des entreprises des jeunes dans les pays du G5 Sahel", b: ["BAD"], op: "Secrétariat exécutif du G5 Sahel", m: "4 millions USD pour cinq pays (fonds YEI MDTF)", an: "Lancé le 18 janvier 2022", st: "Statut non publié", ty: "Incubation et accompagnement", nat: true, zo: "Régional : Burkina Faso, Mali, Mauritanie, Niger et Tchad", c: "", d: "Réponse aux jeunes entrepreneurs dont l'activité a été touchée par la pandémie de Covid-19.", src: [["Communiqué de la BAD", "https://www.afdb.org/en/news-and-events/press-releases/la-banque-africaine-de-developpement-lance-le-projet-dappui-la-resilience-des-entreprises-des-jeunes-dans-les-pays-du-g5-sahel-49005"]] },
{ dm: ["Formation et emploi"], s: "Bab Al Amal", t: "Projet de soutien à l'insertion socioprofessionnelle des jeunes Tchadiens en situation de vulnérabilité", b: ["Union européenne", "AFD"], op: "AFD et partenaires, dont ESSOR", m: "9 626 169 EUR (Fonds fiduciaire d'urgence de l'UE)", an: "Convention du 11 mai 2017, durée de 5 ans", st: "Achevé", ty: "Formation et insertion", prov: ["N'Djaména", "Mayo-Kebbi Est", "Logone Occidental", "Moyen-Chari", "Ouaddaï", "Lac"], zo: "N'Djaména, Bongor, Moundou, Sarh, Abéché et Bol", c: "", d: "Formation qualifiante, bureaux de formation et d'emploi, partenariats pour l'entrepreneuriat des jeunes peu ou non scolarisés. Évaluation finale validée en avril 2025.", src: [["Fiche projet de l'AFD", "https://www.afd.fr/fr/porte-de-lemploi-un-projet-pour-soutenir-linsertion-socioeconomique-des-jeunes-vulnerables"], ["Évaluation du projet, AFD", "https://www.afd.fr/fr/ressources/evaluation-du-projet-bab-al-amal-tchad-ctd1190"]] },
{ dm: ["Formation et emploi", "Jeunes et femmes"], s: "JED", t: "Projet Jeunesse vers l'emploi durable", b: ["AFD"], op: "ESSOR et Bet Al Nadjah", m: "8 000 000 EUR", an: "2022-2026", st: "Achevé", ty: "Incubation et accompagnement", prov: ["N'Djaména"], zo: "N'Djaména et principales villes secondaires", c: "17 000 jeunes à accompagner, 8 OSC appuyées", d: "Formation et insertion dans cinq villes, chèques services et prêts d'honneur de Bet Al Nadjah pour l'auto-emploi et la création d'entreprise.", src: [["Fiche projet de l'AFD", "https://www.afd.fr/fr/projets/projet-jeunesse-vers-emploi-durable"]] },
{ dm: ["Secteur privé"], s: "PAPE", t: "Projet d'appui à la petite entreprise", b: ["AFD"], op: "Association Bet Al Nadjah", m: "1 500 000 EUR", an: "", st: "En cours", ty: "Incubation et accompagnement", prov: ["N'Djaména"], zo: "N'Djaména", c: "", d: "Création de la Maison de la petite entreprise, qui accompagne les porteurs de projets de création ou de développement d'entreprise.", src: [["Fiche projet de l'AFD", "https://www.afd.fr/fr/projets/projet-dappui-la-petite-entreprise-pape"]] },
{ dm: ["Agriculture et agroalimentaire"], s: "PEA, volet AFD", t: "Projet d'entrepreneuriat agroalimentaire", b: ["Union européenne", "AFD"], op: "AFDI, ESSOR et partenaires en consortium", m: "16 500 000 EUR (fonds délégués de l'UE)", an: "2025-2030", st: "En cours", ty: "Agropastoral", prov: ["Logone Occidental", "Logone Oriental", "Mandoul", "Moyen-Chari", "N'Djaména"], zo: "Logone Occidental, Logone Oriental, Mandoul, Moyen-Chari et N'Djaména", c: "Programme d'ensemble : 183 000 personnes dans 11 provinces", d: "Chaînes de valeur des farines alimentaires enrichies et formation professionnelle dans les filières agroalimentaires.", src: [["Fiche projet de l'AFD", "https://www.afd.fr/fr/projets/projet-entreprenariat-agroalimentaire-tchad"], ["Délégation de l'UE au Tchad", "https://www.eeas.europa.eu/delegations/tchad/c%C3%A9r%C3%A9monie-de-signature-des-contrats-de-mise-en-%C5%93uvre-du-programme_fr"]] },
{ dm: ["Agriculture et agroalimentaire"], s: "PEA, volet GIZ", t: "Programme d'entrepreneuriat agroalimentaire, zone nord", b: ["Union européenne", "BMZ"], op: "GIZ", m: "", an: "Programme lancé le 20 mai 2025", st: "En cours", ty: "Agropastoral", prov: ["Lac", "Barh El Gazel", "Kanem"], zo: "Lac, Barh El Gazel et Kanem", c: "Programme d'ensemble : 183 000 personnes dans 11 provinces", d: "Appui aux acteurs des chaînes de valeur agroalimentaires. Atelier interprovincial de lancement tenu à Mao en février 2026.", src: [["Alwihda Info, 26 février 2026", "https://www.alwihdainfo.com/Tchad-lancement-a-Mao-du-Programme-d-entrepreneuriat-agroalimentaire_a148370.html"], ["Délégation de l'UE au Tchad", "https://www.eeas.europa.eu/delegations/tchad/c%C3%A9r%C3%A9monie-de-signature-des-contrats-de-mise-en-%C5%93uvre-du-programme_fr"]] },
{ dm: ["Jeunes et femmes"], s: "SWEDD+", t: "Projet pour l'autonomisation des femmes et le dividende démographique en Afrique subsaharienne Plus", b: ["Banque mondiale"], op: "", m: "", an: "", st: "En cours", ty: "Entrepreneuriat féminin", prov: SWEDD17, zo: "17 provinces d'intervention", c: "50 000 jeunes femmes et filles à former en entrepreneuriat ou en alphabétisation, 15 000 à appuyer par des crédits, des subventions et des formations", d: "Autonomisation des adolescentes et des jeunes femmes, avec un volet de formation à l'entrepreneuriat et d'appui financier.", src: [["Tchadinfos, lancement du projet", "https://tchadinfos.com/?p=319307"], ["Tchadinfos, 24 septembre 2025", "https://tchadinfos.com/?p=361066"]], ss: true },
{ dm: ["Formation et emploi"], s: "Tadrib & Khidmè", t: "Formation, travail et droits pour les jeunes et les femmes au Tchad", b: ["AICS"], op: "Fondation ACRA", m: "", an: "", st: "En cours", ty: "Formation et insertion", prov: ["N'Djaména", "Logone Occidental", "Moyen-Chari"], zo: "N'Djaména, Moundou et Sarh", c: "280 jeunes à former en centres de formation technique et professionnelle", d: "Approche formation-emploi : appui aux centres de formation, kits d'insertion et accompagnement d'entreprises vers la responsabilité sociale.", src: [["Termes de référence publiés par ACRA", "https://acra.it/images/allegati/tender/TCDFOR/TCDFOR_A.3.2.2-TDRs_accompagnement_RSE.pdf"], ["Alwihda Info, campagne de Moundou", "https://www.alwihdainfo.com/tchad-le-projet-tadrib-kidme-ouvre-la-voie-a-lemploi-pour-les-jeunes-a-moundou/"]], ss: true },
{ dm: ["Jeunes et femmes"], s: "", t: "Projet d'appui au développement de l'entrepreneuriat féminin et à l'expérimentation des solutions innovantes", b: ["PNUD"], op: "PNUD, avec des universités, le secteur privé et des incubateurs", m: "Près de 500 millions FCFA mobilisés en 2022", an: "2022", st: "Statut non publié", ty: "Entrepreneuriat féminin", prov: [], zo: "Zone non précisée par la source", c: "15 entreprises portées par des femmes", d: "Appui technique et financier à des cheffes d'entreprise sélectionnées.", src: [["PNUD Tchad, 11 octobre 2022", "https://www.undp.org/fr/node/358081"]] },
{ dm: ["Formation et emploi", "Agriculture et agroalimentaire"], s: "ProFIEJ", t: "Programme de formation et d'insertion pour l'entrepreneuriat des jeunes", b: ["FONAP"], op: "Fonds national d'appui à la formation professionnelle", m: "46,7 milliards FCFA (coût global révisé)", an: "Validé le 13 octobre 2025", st: "En préparation", ty: "Formation et insertion", nat: true, zo: "23 provinces", c: "59 000 jeunes déscolarisés ou non scolarisés de 14 à 35 ans", d: "Formation et insertion par l'entrepreneuriat agropastoral et l'énergie solaire.", src: [["Tchadinfos, 13 octobre 2025", "https://tchadinfos.com/2025/10/13/tchad-connexion-2030-le-fonap-valide-un-programme-de-formation-en-entrepreneuriat-agropastoral-et-energie-solaire-en-faveur-des-jeunes/"]] },
{ dm: ["Finance et microfinance", "Jeunes et femmes"], s: "", t: "Fonds pour l'entrepreneuriat des jeunes et des femmes", b: ["État tchadien"], op: "Ministère des Finances, avec des banques de la place", m: "30 milliards FCFA annoncés", an: "", st: "Statut non publié", ty: "Financement et microfinance", nat: true, zo: "Ensemble du pays", c: "819 projets présélectionnés pour 1,4 milliard FCFA lors d'une première vague", d: "Financement bancaire de projets de jeunes et de femmes. Une remise de chèques à de nouveaux emprunteurs a eu lieu le 3 octobre 2023.", src: [["Alwihda Info, sélection des 819 projets", "https://www.alwihdainfo.com/Tchad-entrepreneuriat-des-jeunes-819-projets-selectionnes-pour-14-Mds-Fcfa_a86561.html"], ["Tchadinfos, 3 octobre 2023", "https://tchadinfos.com/?p=266300"]] },
{ dm: ["Jeunes et femmes"], s: "PROJIACE", t: "Projet jeunes d'incubation et d'accélération d'entreprises", b: ["ONAPE"], op: "Office national pour la promotion de l'emploi, en partenariat avec l'OIM", m: "", an: "Lancé le 7 mars 2026", st: "En cours", ty: "Incubation et accompagnement", nat: true, zo: "Candidatures de tout le pays", c: "25 projets retenus sur plus de 600 candidatures", d: "Compétition nationale suivie de quatre mois d'incubation et d'accélération. Le partenariat avec l'OIM prévoit l'incubation de 25 autres projets.", src: [["Alwihda Info, lancement du 7 mars 2026", "https://www.alwihdainfo.com/tchad-l-onape-lance-le-projet-d-incubation-et-d-acceleration-d-entreprises-pour-la-jeunesse-a148540/"], ["Alwihda Info, sélection des 25 lauréats", "https://www.alwihdainfo.com/lonape-selectionne-25-jeunes-entrepreneurs-un-pari-sur-lavenir-du-tchad/"]] },
{ dm: ["Finance et microfinance", "Jeunes et femmes"], s: "", t: "Convention ONAPE, Fondation Tony Elumelu et UBA Tchad", b: ["Fondation Tony Elumelu", "UBA Tchad", "ONAPE"], op: "Office national pour la promotion de l'emploi", m: "", an: "Signée le 16 décembre 2025", st: "En cours", ty: "Financement et microfinance", nat: true, zo: "Ensemble du pays", c: "", d: "Formation et financement de projets de jeunes, en lien avec le projet d'incubation et d'accélération de l'ONAPE.", src: [["Tchadinfos, 16 décembre 2025", "https://tchadinfos.com/2025/12/16/entrepreneuriat-des-jeunes-lonape-uba-tchad-et-la-fondation-tony-elumelu-scellent-un-partenariat-strategique/"]] },
{ dm: ["Jeunes et femmes"], s: "PPEJ", t: "Programme de promotion de l'entrepreneuriat des jeunes", b: ["Ministère de la Jeunesse et des Sports"], op: "Ministère de la Jeunesse et des Sports", m: "", an: "Édition 2025", st: "Statut non publié", ty: "Incubation et accompagnement", nat: true, zo: "Ensemble du pays", c: "", d: "Appel à projets pour de jeunes porteurs d'idées dans le numérique, l'agropastoral, le textile et le développement durable.", src: [["Tchadinfos, appel à projets 2025", "https://tchadinfos.com/?p=347284"]] },
{ dm: ["Formation et emploi", "Jeunes et femmes"], s: "", t: "Programme d'excellence entrepreneuriale Tchad-Maroc", b: ["Ministère de la Jeunesse et des Sports", "UPSSA (Maroc)"], op: "Agadir Private School of Business and Management", m: "Contribution de l'UPSSA évaluée à 1 milliard FCFA", an: "Annoncé en août 2026, sur 3 ans", st: "En préparation", ty: "Formation et insertion", nat: true, zo: "Jeunes des 23 provinces, formation à Agadir", c: "100 jeunes", d: "Formation de jeunes entrepreneurs tchadiens au Maroc, avec une sélection annoncée dans chaque province.", src: [["Tchadinfos, 5 août 2026", "https://tchadinfos.com/2026/08/05/entrepreneuriat-100-jeunes-tchadiens-issus-des-23-provinces-seront-formes-au-maroc/"]] },
{ dm: ["Jeunes et femmes"], s: "YouthConnekt Tchad", t: "Programme YouthConnekt Tchad", b: ["PNUD"], op: "Coordination nationale YouthConnekt Tchad", m: "", an: "", st: "En cours", ty: "Incubation et accompagnement", nat: true, zo: "Ensemble du pays", c: "Plus de 600 jeunes de N'Djaména réunis pour une phase de formation", d: "Engagement citoyen, promotion de l'entrepreneuriat, compétences et leadership des jeunes. N'Djaména a accueilli YouthConnekt Sahel du 13 au 15 octobre 2025.", src: [["Tchadinfos, table ronde du programme", "https://tchadinfos.com/?p=243815"], ["Bulletin du PNUD Tchad, août-novembre 2025", "https://www.undp.org/sites/g/files/zskgke326/files/2025-12/newsletter-pnud-tchad-2025-ok.pdf"]] },
{ dm: ["Jeunes et femmes", "Formation et emploi"], s: "Job Booster Chad", t: "Job Booster Chad, entreprise sociale", b: ["Woord en Daad"], op: "Job Booster Chad", m: "", an: "", st: "En cours", ty: "Incubation et accompagnement", prov: ["N'Djaména"], zo: "N'Djaména", c: "Cohorte lancée en juin 2025 avec YALI Tchad : 25 jeunes en idéation et 15 en amorçage", d: "Formation à l'entrepreneuriat, coaching individuel et accès au financement pour de jeunes entrepreneurs ; préparation de demandeurs d'emploi.", src: [["Alwihda Info, 28 juin 2025", "https://www.alwihdainfo.com/tchad-yali-tchad-et-job-booster-lancent-un-programme-de-formation-pour-l-auto-emploi-des-jeunes-a142122/"]] },
{ dm: ["Formation et emploi", "Réfugiés et résilience"], s: "", t: "De meilleures perspectives d'avenir pour les jeunes du nord et de l'est du Tchad", b: ["BMZ"], op: "GIZ", m: "6 500 000 EUR", an: "De mai 2026 à avril 2029", st: "En cours", ty: "Formation et insertion", prov: [], zo: "Quatre communes du nord et de l'est, non nommées par la source", c: "", d: "Inclusion socioéconomique de jeunes, dont des femmes, des réfugiés et des migrants de retour du Soudan qui travaillent hors de l'économie officielle.", src: [["Fiche projet de la GIZ", "https://www.giz.de/de/projects/de-meilleures-perspectives-davenir-pour-les-jeunes-du-nord-et-de-lest-du-tchad"]], ct: ["Steve Seifert, GIZ ; formulaire de contact sur la fiche projet", "https://www.giz.de/de/projects/de-meilleures-perspectives-davenir-pour-les-jeunes-du-nord-et-de-lest-du-tchad"] },
{ dm: ["Réfugiés et résilience"], s: "NexSud", t: "Résilience socioéconomique des populations autochtones, réfugiées et retournées au sud du Tchad", b: ["AFD", "Union européenne"], op: "Caritas Suisse, IHDL et APLFT", m: "20 000 000 EUR, dont 13 000 000 EUR de l'AFD", an: "2024-2029", st: "En cours", ty: "Réfugiés et communautés hôtes", prov: [], zo: "Sud du Tchad, provinces non nommées par la source", c: "", d: "Protection face aux chocs et autonomisation économique des populations déplacées et des communautés hôtes, en particulier des femmes.", src: [["Fiche projet de l'AFD", "https://www.afd.fr/fr/projets/resilience-socio-economique-des-populations-tchad"]] },
{ dm: ["Réfugiés et résilience", "Jeunes et femmes"], s: "GraduJeunes", t: "GraduJeunes", b: ["BOMA"], op: "BOMA et IHDL", m: "", an: "", st: "Statut non publié", ty: "Réfugiés et communautés hôtes", prov: [], zo: "Cinq localités, non nommées par la source", c: "", d: "Moyens d'existence pour des jeunes vulnérables et des communautés réfugiées, hôtes et retournées.", src: [["Page programme de BOMA", "https://www.boma.ngo/our-solutions/reap-for-youth/"]], ss: true },
{ dm: ["Agriculture et agroalimentaire"], s: "PROFISEM", t: "Opérationnalisation de la filière semencière au Tchad", b: ["DDC"], op: "", m: "", an: "Phase 2 décrite en janvier 2024", st: "Statut non publié", ty: "Agropastoral", prov: [], zo: "Zones non précisées par la source", c: "", d: "Multiplication de semences par les exploitations familiales, source d'auto-emploi pour les femmes et les jeunes.", src: [["Fiche projet de la DDC", "https://www.eda.admin.ch/dezaprojects/SDC/en/2013/7F08691/phase2.html"]], ss: true },
{ dm: ["Agriculture et agroalimentaire", "Secteur privé", "Réfugiés et résilience"], s: "ProAGRI", t: "Projet d'agrobusiness et de transformation rurale inclusive au Tchad", b: ["Banque mondiale (IDA)"], op: "Gouvernement du Tchad, avec le PAM et l'UNOPS pour certains volets", m: "150 millions USD", an: "Approuvé le 25 avril 2024, durée de 6 ans", st: "En cours", ty: "Agropastoral", prov: [], zo: "11 provinces, non nommées par les sources consultées", c: "1 120 000 personnes, dont 192 000 réfugiés et membres des communautés d'accueil ; au moins 30 % de femmes", d: "Compétitivité et inclusion des chaînes de valeur agricoles : appui aux agro-entrepreneurs, aux MPME et aux coopératives de production, de transformation et de commercialisation, renforcement de la chambre de commerce. Un volet de 24,6 millions USD est confié au PAM dans cinq provinces.", src: [["Communiqué de la Banque mondiale, 25 avril 2024", "https://www.banquemondiale.org/fr/news/press-release/2024/04/25/world-bank-increases-the-competitiveness-and-inclusiveness-of-chads-agricultural-value-chains"], ["Tchadinfos, signature du 19 juillet 2024", "https://tchadinfos.com/2024/07/19/tchad-la-banque-mondiale-sengage-a-financer-un-projet-de-renforcement-de-la-competitivite-et-linclusion-des-chaines-de-valeur-agricoles/"]], ct: ["Madjiasra Nako, contact de la Banque mondiale au Tchad cité dans le communiqué", "https://www.banquemondiale.org/fr/news/press-release/2024/04/25/world-bank-increases-the-competitiveness-and-inclusiveness-of-chads-agricultural-value-chains"] },
{ dm: ["Agriculture et agroalimentaire", "Réfugiés et résilience"], s: "PRSA", t: "Programme de résilience du système alimentaire en Afrique de l'Ouest, phase 2", b: ["Banque mondiale (IDA)"], op: "Ministère chargé de l'agriculture, avec l'UNOPS", m: "315 millions USD pour trois pays (Tchad, Ghana, Sierra Leone)", an: "Approuvé le 29 juillet 2022", st: "En cours", ty: "Agropastoral", prov: ["Kanem", "Barh El Gazel", "Batha", "Borkou", "Ennedi-Est", "Ennedi-Ouest", "Tibesti", "Wadi Fira"], zo: "Deux blocs ; le premier couvre Kanem, Barh El Gazel, Batha, Borkou, Ennedi-Est, Ennedi-Ouest, Tibesti et Wadi Fira", c: "", d: "Prévention de l'insécurité alimentaire et résilience des acteurs du système alimentaire. Les sources consultées ne détaillent pas le volet entreprises ; l'UNOPS gère 21,6 millions USD d'équipements et d'assistance technique.", src: [["Communiqué de la Banque mondiale, 29 juillet 2022", "https://www.banquemondiale.org/fr/news/press-release/2022/07/29/world-bank-scales-up-its-financing-for-food-security-to-strengthen-the-resilience-of-food-systems-across-west-africa"], ["Page Tchad du programme régional", "https://fsrp.araa.org/en/stakeholders/countries/tchad"]], ct: ["Ousman Saleh, coordonnateur national, ministère de l'Agriculture, BP 441, N'Djaména", "https://fsrp.araa.org/en/stakeholders/countries/tchad"] },
{ dm: ["Élevage et pastoralisme", "Secteur privé"], s: "PRAPS-2", t: "Projet régional d'appui au pastoralisme au Sahel, phase 2", b: ["Banque mondiale (IDA)"], op: "Ministère de l'Élevage et des Productions animales", m: "100 millions USD pour le Tchad, sur 375 millions pour six pays", an: "Lancé le 10 janvier 2023, durée de 6 ans", st: "En cours", ty: "Agropastoral", prov: [], zo: "13 provinces, liste non reprise par les sources consultées", c: "", d: "Santé animale, ressources pastorales, marchés à bétail et activités rémunératrices. Le projet finance des sous-projets d'organisations professionnelles de l'élevage et d'investisseurs privés : 199 152 000 FCFA attribués dans le Ouaddaï en février 2025.", src: [["Tchadinfos, lancement du 10 janvier 2023", "https://tchadinfos.com/2023/01/10/tchad-le-ministere-de-lelevage-lance-la-deuxieme-phase-du-projet-regional-dappui-au-pastoralisme-au-sahel/"], ["Tchadinfos, sous-projets du Ouaddaï", "https://tchadinfos.com/2025/02/13/le-projet-regional-dappui-au-pastoralisme-au-sahel-octroie-pres-de-200-millions-pour-le-financement-de-projets-dans-le-ouaddai/"]], ct: ["Yacoub Ibrahim Djouma, coordonnateur national au lancement de janvier 2023", "https://tchadinfos.com/2023/01/10/tchad-le-ministere-de-lelevage-lance-la-deuxieme-phase-du-projet-regional-dappui-au-pastoralisme-au-sahel/"] },
{ dm: ["Élevage et pastoralisme", "Secteur privé"], s: "PAPCV-VL", t: "Projet d'appui à la productivité et à la compétitivité des chaînes de valeur viande et lait", b: ["BAD"], op: "Ministère de l'Élevage et des Productions animales", m: "21,5 millions USD de la BAD, pour un coût total de 24,3 millions", an: "2021-2027", st: "En cours", ty: "Agropastoral", prov: [], zo: "Zones non précisées par les sources consultées", c: "", d: "Productivité et compétitivité des filières viande et lait, emplois et revenus des acteurs de ces chaînes de valeur. Atelier de lancement tenu le 6 juillet 2023.", src: [["Tchadinfos, lancement du 6 juillet 2023", "https://tchadinfos.com/2023/07/06/tchad-le-ministere-de-lelevage-lance-le-projet-dappui-a-la-productivite-et-a-la-competitivite-des-chaines-de-valeur-viande-et-lait/"], ["Avis de projet GTAI", "https://www.gtai.de/resource/blob/718810/bcfa02a7c7d7cfa23322d9c2ff455184/PRO20210928718808.pdf"]] },
{ dm: ["Agriculture et agroalimentaire"], s: "PADIR-CVA", t: "Projet d'appui au développement des infrastructures rurales et de la promotion des chaînes de valeur agricoles", b: ["BAD"], op: "", m: "11,53 millions USD (don du Fonds africain de développement)", an: "De février 2025 à décembre 2029", st: "En cours", ty: "Agropastoral", prov: ["Mayo-Kebbi Est"], zo: "Mayo-Kebbi Est", c: "", d: "Périmètre irrigué de 240 hectares avec maîtrise totale de l'eau et développement de la chaîne de valeur du riz.", src: [["APA News, don du 17 décembre 2024", "https://fr.apanews.net/tchad/tchad-115-millions-de-dollars-pour-booster-la-production-rizicole/"], ["Avis de projet GTAI", "https://www.gtai.de/resource/blob/1853738/43852c26491eb4815ee4feb3f4396060/PRO202501081853730.pdf"]] },
{ dm: ["Agriculture et agroalimentaire", "Élevage et pastoralisme"], s: "RePER", t: "Projet de renforcement de la productivité des exploitations agropastorales familiales et résilience", b: ["FIDA"], op: "Ministère chargé de l'agriculture", m: "80,84 millions USD, dont 62,9 millions du FIDA", an: "", st: "Achevé", ty: "Agropastoral", prov: ["Guéra", "Hadjer-Lamis", "Batha", "Chari-Baguirmi", "Salamat"], zo: "Guéra, Hadjer-Lamis, Batha, Chari-Baguirmi et Salamat", c: "", d: "Investissements productifs dans les exploitations agropastorales familiales, accès aux marchés et finance rurale. Rapport d'achèvement publié par le FIDA.", src: [["Fiche projet du FIDA", "https://www.ifad.org/en/w/projects/2000001060"]], ct: ["Rachel Senn, chargée de programme pays du FIDA selon le rapport d'achèvement", "https://www.ifad.org/en/w/projects/2000001060"] },
{ dm: ["Agriculture et agroalimentaire"], s: "ProPAD", t: "Projet de renforcement de la résilience climatique et de la productivité agricole durable", b: ["Banque mondiale (IDA)"], op: "Ministère chargé de l'agriculture", m: "41 millions USD (don)", an: "Approuvé en avril 2018", st: "Achevé", ty: "Agropastoral", prov: ["Mandoul", "Moyen-Chari", "Salamat"], zo: "Mandoul, Moyen-Chari et Salamat", c: "360 000 personnes, en priorité des exploitants de 1 à 5 hectares", d: "Adoption de technologies agricoles améliorées et résilience climatique des systèmes de production. Clôture opérationnelle célébrée à Am-Timan.", src: [["Communiqué de la Banque mondiale, 30 avril 2018", "https://www.worldbank.org/en/news/press-release/2018/04/30/chad-world-bank-grants-41-million-to-promote-adoption-of-new-agricultural-technologies-and-boost-productivity"], ["Tchadinfos, clôture du projet", "https://tchadinfos.com/?p=278772"]] },
{ dm: ["Élevage et pastoralisme"], s: "PASTOR", t: "Programme d'appui structurant de développement pastoral", b: ["AFD", "Union européenne"], op: "Ministère de l'Élevage et des Productions animales", m: "28 000 000 EUR de l'AFD", an: "Durée de 6 ans", st: "Statut non publié", ty: "Agropastoral", prov: [], zo: "Régions du Sud, du Centre et de l'Est", c: "", d: "Développement durable de l'élevage pastoral, dans le prolongement des projets d'hydraulique pastorale Almy Bahaïm et Almy Al Afia.", src: [["Fiche projet de l'AFD", "https://www.afd.fr/fr/projets/projet-pastor-structurer-le-developpement-pastoral"]] },
{ dm: ["Élevage et pastoralisme", "Jeunes et femmes"], s: "PREPAS", t: "Renforcement de l'élevage pastoral au Tchad, phase 3", b: ["DDC"], op: "", m: "", an: "2014-2026", st: "En cours", ty: "Agropastoral", prov: [], zo: "Régions sahélo-sahariennes, dont l'Ennedi-Ouest", c: "", d: "Élevage pastoral et perspectives économiques pour les jeunes dans leur terroir ; groupements de femmes dans la transformation, par exemple la viande séchée.", src: [["Fiche de projet de la DDC, janvier 2024", "https://www.dfae.admin.ch/content/dam/countries/countries-content/chad/fr/fiche-de-projet-tchad-prepas_FR.pdf"]], ct: ["Bureau de la coopération suisse au Tchad ; contact indiqué sur la fiche de projet", "https://www.dfae.admin.ch/content/dam/countries/countries-content/chad/fr/fiche-de-projet-tchad-prepas_FR.pdf"] },
{ dm: ["Élevage et pastoralisme"], s: "", t: "Programme régional d'appui au développement de l'économie pastorale, composante Lac Tchad", b: ["Union européenne", "BMZ"], op: "GIZ et agences européennes, sous la coordination du CILSS", m: "21,5 millions EUR, soit 14 milliards FCFA", an: "Actif depuis 2025, durée de 5 ans", st: "En cours", ty: "Agropastoral", prov: ["Lac"], zo: "Zone du lac Tchad, aux frontières du Cameroun, du Nigéria et du Niger", c: "", d: "Développement de la filière pastorale (viande, lait et autres produits) et cohésion sociale pour les communautés pastorales du lac Tchad.", src: [["Délégation de l'UE au Tchad", "https://www.eeas.europa.eu/delegations/tchad/un-partenariat-team-europe-pour-le-lac-tchad_fr"]] }
];
const tyC = t => typo(t).replace(/(\d) (millions?|milliards?|USD|EUR|FCFA|MPME|jeunes|personnes|projets|provinces|ans|OSC|bénéficiaires)/g, "$1 $2");
const cNom = p => p.s || p.t;
const cLocal = n => CORDIS.filter(p => !p.nat && (p.prov || []).includes(n));
const cNat = CORDIS.filter(p => p.nat).length;
const cProvs = new Set(CORDIS.flatMap(p => p.prov || []));
const cBailleurs = [...new Set(CORDIS.flatMap(p => p.b))].sort((a, b) => a.localeCompare(b, "fr"));
const ST_CLS = { "En cours": "s-on", "Achevé": "s-end", "En préparation": "s-prep" };

/* Carte générique : compte(n) donne le nombre de projets propres à la province n */
function carteGen(id, compte, legende, aria) {
  let g = "";
  Object.entries(MAP.paths).forEach(([n, d]) => {
    const c = compte(n);
    g += `<path class="pv hot${c ? " on" : ""}${c >= 4 ? " on3" : c >= 2 ? " on2" : ""}" data-p="${esc(n)}" d="${d}"><title>${esc(n)}</title></path>`;
  });
  return `<div class="map-fig nat" id="${id}">
<svg viewBox="-10 -10 ${MAP.w + 20} ${MAP.h + 20}" role="img" aria-label="${esc(aria)}"><g>${g}</g></svg>
<div class="tip" id="${id}-tip" role="status"></div></div>
<div class="map-legend">${legende}</div>`;
}
/* Affiche sur une carte les provinces d'un seul projet (p), ou revient à la vue d'ensemble (p nul). */
function peindreProjet(id, p, noteId) {
  const box = document.getElementById(id); if (!box) return;
  box.classList.toggle("focus", !!p);
  box.classList.toggle("focus-nat", !!(p && p.nat));
  box.querySelectorAll(".pv").forEach(x => x.classList.toggle("in", !!p && !p.nat && (p.prov || []).includes(x.dataset.p)));
  const note = document.getElementById(noteId); if (!note) return;
  if (!p) { note.textContent = ""; return; }
  const n = (p.prov || []).length;
  note.innerHTML = p.nat ? `<b>${esc(p.s || p.t)}</b>${typo(" : couverture nationale. " + (p.zo || ""))}`
    : n ? `<b>${esc(p.s || p.t)}</b>${typo(" : " + n + " province" + (n > 1 ? "s" : "") + " sur la carte. " + (p.zo || ""))}`
    : `<b>${esc(p.s || p.t)}</b>${typo(" : aucune province nommée. " + (p.zo || ""))}`;
}
const choixProjet = (id, liste, nom) => `<label class="fld"><span>Projet affiché sur la carte</span><select id="${id}"><option value="">Tous les projets</option>${liste.map((p, i) => `<option value="${i}">${esc(nom(p))}</option>`).join("")}</select></label>`;

/* Encart Zottle : plateforme de collecte de Synergie Sahel, présentée sur zottle.org */
function pubZottle() {
  let w = "";
  for (let k = 0; k < 7; k++) {
    let d = "";
    for (let x = 0; x <= 320; x += 8) d += (x ? " L" : "M") + x + " " + (46 + k * 5 + Math.sin(x / 34 + k * .55) * (15 - k * 1.4) * Math.sin(x / 102 + .6)).toFixed(1);
    w += `<path d="${d}" opacity="${(.2 + k * .11).toFixed(2)}"/>`;
  }
  return `<a class="zottle" href="https://zottle.org/" target="_blank" rel="noopener" aria-label="Zottle, collecte de données de terrain : ouvrir zottle.org dans un nouvel onglet">
<svg class="zottle-art" viewBox="0 0 320 110" preserveAspectRatio="none" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="1">${w}</g><circle cx="204" cy="46" r="3.2" fill="currentColor"/><circle cx="204" cy="46" r="9" fill="none" stroke="currentColor" opacity=".35"/></svg>
<span class="zottle-by">Une plateforme de Synergie Sahel</span>
<span class="zottle-name">zottle</span>
<span class="zottle-t">${typo("Collectez sur le terrain, en ligne ou hors ligne.")}</span>
<span class="zottle-d">${typo("Formulaires XLSForm compatibles KoboCollect et ODK, validation des soumissions, tableaux de bord, cartes et export vers DHIS2.")}</span>
<span class="zottle-cta">Découvrir zottle.org <span aria-hidden="true">&#8599;</span></span></a>`;
}

/* Filtres latéraux : repliés par défaut sur petit écran */
function replierFiltres() { if (window.matchMedia && matchMedia("(max-width: 899px)").matches) document.querySelectorAll(".filtres-box").forEach(d => d.removeAttribute("open")); }

/* Page CORDIS Entrepreneuriat */
const DOMS = ["Agriculture et agroalimentaire", "Élevage et pastoralisme", "Finance et microfinance", "Formation et emploi", "Jeunes et femmes", "Secteur privé", "Réfugiés et résilience"];
const cCompte = (l, f) => { const m = new Map(); l.forEach(p => f(p).forEach(k => m.set(k, (m.get(k) || 0) + 1))); return [...m].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "fr")); };
const cBarres = (l, max) => `<ul class="bars">${l.map(([k, n]) => `<li><span class="bars-k">${esc(k)}</span><span class="bars-b"><i style="width:${Math.round(n / max * 100)}%"></i></span><span class="bars-n">${n}</span></li>`).join("")}</ul>`;
function ficheCordis(p, i) {
  return `<article class="news-row pr cx">
<div class="news-date">${esc(p.an ? typo(p.an) : "Période non publiée")}</div>
<div><div class="cx-top"><span class="cx-st ${ST_CLS[p.st] || "s-na"}">${esc(p.st)}</span>${p.ss ? '<a class="cx-ss" href="/projets/">Mandat Synergie Sahel</a>' : ""}</div>
<h3 class="news-title">${p.s ? esc(p.s) : esc(p.t)}</h3>${p.s ? `<p class="cx-long">${esc(p.t)}</p>` : ""}
<p class="news-desc">${esc(tyC(p.d))}</p>
${p.m ? `<p class="news-res">${esc(tyC(p.m))}</p>` : ""}
<dl class="cx-dl"><div><dt>Bailleurs</dt><dd>${esc(p.b.join(", "))}</dd></div>${p.op ? `<div><dt>Mise en œuvre</dt><dd>${esc(p.op)}</dd></div>` : ""}<div><dt>Zone</dt><dd>${esc(tyC(p.zo || ""))}</dd></div>${p.c ? `<div><dt>Cibles</dt><dd>${esc(tyC(p.c))}</dd></div>` : ""}<div><dt>Domaines</dt><dd>${esc(p.dm.join(", "))}</dd></div>${p.ct ? `<div><dt>Contact</dt><dd>${esc(typo(p.ct[0]))} · <a class="cx-src" href="${esc(p.ct[1])}" target="_blank" rel="noopener">page source<span aria-hidden="true"> &#8599;</span></a></dd></div>` : ""}</dl>
<div class="news-meta"><b>${esc(p.ty)}</b> · ${p.src.map(s => `<a class="cx-src" href="${esc(s[1])}" target="_blank" rel="noopener">${esc(s[0])}<span aria-hidden="true"> &#8599;</span></a>`).join(" · ")}</div>
<button class="row-map" type="button" data-i="${i}">Voir sur la carte</button></div><span></span></article>`;
}
/* Lecture d'une province : projets qui la nomment, bailleurs, domaines */
function ficheProvince(n) {
  const l = cLocal(n), dom = cCompte(l, p => p.dm), ba = cCompte(l, p => p.b);
  const rang = Object.keys(MAP.paths).map(k => [k, cLocal(k).length]).sort((a, b) => b[1] - a[1]);
  const pos = rang.findIndex(r => r[0] === n) + 1;
  return `<div class="pv-card"><div class="pv-head"><h3 class="h3">${esc(n)}</h3><p>${typo(l.length ? `${l.length} projet${l.length > 1 ? "s" : ""} nomme${l.length > 1 ? "nt" : ""} cette province, ${pos}e rang sur 23. ${cNat} programmes nationaux s'y ajoutent.` : `Aucun projet du registre ne nomme cette province. ${cNat} programmes nationaux la couvrent en principe.`)}</p></div>
${l.length ? `<div class="pv-cols"><div><h4>Domaines</h4>${cBarres(dom, l.length)}</div><div><h4>Bailleurs</h4>${cBarres(ba.slice(0, 7), l.length)}</div></div>
<h4>Projets</h4><ul class="pv-list">${l.map(p => `<li><button type="button" class="row-map" data-i="${CORDIS.indexOf(p)}">${esc(cNom(p))}</button><span>${esc(p.st)} · ${esc(p.b.join(", "))}${p.m ? " · " + esc(tyC(p.m)) : ""}</span></li>`).join("")}</ul>` : ""}</div>`;
}
function pageCordis() {
  const types = [...new Set(CORDIS.map(p => p.ty))], sts = ["Tous", ...new Set(CORDIS.map(p => p.st))];
  const provs = Object.keys(MAP.paths).sort((a, b) => a.localeCompare(b, "fr"));
  const dom = cCompte(CORDIS, p => p.dm), ba = cCompte(CORDIS, p => p.b), st = cCompte(CORDIS, p => [p.st]);
  const rang = Object.keys(MAP.paths).map(k => [k, cLocal(k).length]).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "fr"));
  const vides = rang.filter(r => !r[1]).map(r => r[0]), flou = CORDIS.filter(p => !p.nat && !(p.prov || []).length).length;
  return tete("Cartographie de l'appui à l'entrepreneuriat.", `Qui finance quoi, où et jusqu'à quand : ${CORDIS.length} projets et dispositifs qui appuient l'entrepreneuriat et le secteur privé au Tchad, dont les projets agricoles et d'élevage à composante entreprise, avec leur bailleur, leur montant publié, leur zone et le lien vers la source.`, 16) + `
<section class="sec pb-md"><div class="stats cx-stats">
<div class="stat"><span class="stat-num">${CORDIS.length}</span><span class="stat-label">projets et dispositifs recensés</span></div>
<div class="stat"><span class="stat-num">${cBailleurs.length}</span><span class="stat-label">bailleurs et institutions de financement</span></div>
<div class="stat"><span class="stat-num">${cProvs.size}/23</span><span class="stat-label">provinces nommées par au moins une source</span></div>
</div></section>
<section class="sec sec--large pb-xl"><div class="proj proj--3">
<aside class="filtres" aria-label="Filtres du registre"><details class="filtres-box" open><summary>Filtrer le registre</summary>
<label class="fld"><span>Recherche</span><input id="cx-q" type="search" placeholder="Sigle, bailleur, ville, filière" autocomplete="off"></label>
<p class="filtres-t">Domaine</p>
<div class="facets" id="cx-d">${["", ...DOMS].map(t => `<button type="button" class="pill facet${t ? "" : " on"}" data-t="${esc(t)}"><span>${esc(t || "Tous les domaines")}</span><span class="facet-n">${t ? CORDIS.filter(p => p.dm.includes(t)).length : CORDIS.length}</span></button>`).join("")}</div>
<p class="filtres-t">Statut</p>
<div class="facets" id="cx-st">${sts.map(t => `<button type="button" class="pill facet${t === "Tous" ? " on" : ""}" data-t="${esc(t)}"><span>${esc(t === "Tous" ? "Tous les statuts" : t)}</span><span class="facet-n">${t === "Tous" ? CORDIS.length : CORDIS.filter(p => p.st === t).length}</span></button>`).join("")}</div>
<label class="fld"><span>Bailleur</span><select id="cx-b"><option value="">Tous les bailleurs</option>${cBailleurs.map(b => `<option>${esc(b)}</option>`).join("")}</select></label>
<label class="fld"><span>Type d'appui</span><select id="cx-ty"><option value="">Tous les types</option>${types.map(t => `<option>${esc(t)}</option>`).join("")}</select></label>
<label class="fld"><span>Province</span><select id="cx-pv"><option value="">Toutes les provinces</option>${provs.map(t => `<option>${esc(t)}</option>`).join("")}</select></label>
<button type="button" class="row-map" id="cx-raz">Effacer les filtres</button>
</details></aside>
<div class="liste">
<div class="count" id="cx-count" aria-live="polite">${CORDIS.length} projets</div>
<div id="cx-prov"></div>
<div class="rows" id="cx-list">${CORDIS.map(ficheCordis).join("")}</div>
</div>
<div class="side">
<div class="map-card">${choixProjet("cx-p", CORDIS, cNom)}
${carteGen("carte-cordis", n => cLocal(n).length, `<span><span class="ld ld-1"></span>1 projet</span><span><span class="ld ld-2"></span>2 ou 3</span><span><span class="ld ld-3"></span>4 et plus</span>`, "Carte des 23 provinces du Tchad avec le nombre de projets du registre qui les nomment, selon les filtres choisis")}
<p class="map-note" id="cx-note" aria-live="polite"></p>
<div class="map-dl"><button type="button" class="btn btn-ghost" id="cx-png">Télécharger la carte (PNG)</button><button type="button" class="btn btn-ghost" id="cx-svg">SVG</button><button type="button" class="btn btn-ghost" id="cx-csv">Données (CSV)</button></div></div>
${pubZottle()}
</div>
</div></section>
<section class="sec band band--tint pb-xl"><div class="head"><div><h2 class="h2">Ce que montre le registre</h2></div></div>
<div class="cx-ana">
<div><h3 class="h3">Par domaine</h3>${cBarres(dom, CORDIS.length)}<p class="note">${typo("Un projet peut relever de plusieurs domaines.")}</p></div>
<div><h3 class="h3">Par bailleur</h3>${cBarres(ba.slice(0, 8), ba[0][1])}<p class="note">${typo(`Les huit premiers sur ${ba.length}. Un projet cofinancé compte pour chacun de ses bailleurs.`)}</p></div>
<div><h3 class="h3">Par province</h3>${cBarres(rang.filter(r => r[1]).slice(0, 8), rang[0][1])}<p class="note">${typo(`Provinces les plus souvent nommées. ${vides.length ? "Aucune source ne nomme : " + vides.join(", ") + "." : "Toutes les provinces sont nommées au moins une fois."}`)}</p></div>
<div><h3 class="h3">Par statut</h3>${cBarres(st, CORDIS.length)}<p class="note">${typo(`${cNat} programmes ont une couverture nationale ou régionale. ${flou} projets annoncent des provinces sans les nommer : ils n'apparaissent pas sur la carte.`)}</p></div>
</div></section>
<section class="sec pb-xl"><div class="head"><div><h2 class="h2">Comment le registre est établi</h2></div></div>
<div class="cx-met">
<div><h3 class="h3">Périmètre</h3><p>${typo("Entrent dans le registre les projets et dispositifs actifs au Tchad depuis 2017 qui financent, forment ou accompagnent des entrepreneurs, des coopératives ou des entreprises, ainsi que les projets agricoles et d'élevage dont une composante porte sur les chaînes de valeur, les sous-projets de promoteurs ou le secteur privé.")}</p></div>
<div><h3 class="h3">Sources</h3><p>${typo("Chaque fiche repose sur une page publique consultée : fiche projet ou communiqué du bailleur en premier lieu, presse tchadienne à défaut. Le lien figure sur la fiche. Les montants restent dans la devise de la source et ne sont pas additionnés, car plusieurs sont régionaux ou incluent des cofinancements.")}</p></div>
<div><h3 class="h3">Limites</h3><p>${typo(`Le registre n'est pas exhaustif. Un champ absent signifie que la source ne donne pas l'information. Les projets marqués « Statut non publié » demandent une confirmation auprès du bailleur. Un contact n'est indiqué que s'il figure sur une page publique du bailleur ou du projet ; le téléphone et le courriel se lisent sur cette page, qui fait foi. La carte ne compte que les provinces nommées par une source. Dernière mise à jour : ${CORDIS_MAJ}.`)}</p></div>
<div><h3 class="h3">Citer et réutiliser</h3><p>${typo(`Synergie Sahel, Cartographie de l'appui à l'entrepreneuriat et au secteur privé au Tchad, version du ${CORDIS_MAJ}, synergiesahel.org/cartographie.`)}</p><p><button type="button" class="row-map" id="cx-csv2">Télécharger le registre complet (CSV)</button></p></div>
</div></section>
${bande("Signaler un projet absent ou une fiche à corriger", "Nous écrire", "/contact/")}`;
}
function lieCordis(q) {
  const par = new URLSearchParams(q || "");
  let st = "Tous", dm = "", prov = par.get("p") || "", sel = "";
  const v = id => document.getElementById(id).value, norm = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const courant = (sansProv, sauf) => {
    const mot = norm(v("cx-q").trim()), b = v("cx-b"), ty = v("cx-ty"), d = sauf === "d" ? "" : dm, s0 = sauf === "st" ? "Tous" : st;
    let l = CORDIS.map((p, i) => [p, i]);
    if (sel !== "") return l.filter(([, i]) => i === +sel);
    return l.filter(([p]) => (s0 === "Tous" || p.st === s0) && (!b || p.b.includes(b)) && (!ty || p.ty === ty) && (!d || p.dm.includes(d))
      && (sansProv || !prov || p.nat || (p.prov || []).includes(prov))
      && (!mot || norm([p.s, p.t, p.d, p.op, p.zo, p.c, p.b.join(" "), p.ty, p.dm.join(" ")].join(" ")).includes(mot)));
  };
  const titre = () => { const f = [dm, v("cx-b"), v("cx-ty"), st === "Tous" ? "" : st, v("cx-q").trim() ? "« " + v("cx-q").trim() + " »" : ""].filter(Boolean); return sel !== "" ? cNom(CORDIS[+sel]) : f.length ? f.join(" · ") : "Tous les projets"; };
  const comptes = () => { const l = courant(true), c = {}; Object.keys(MAP.paths).forEach(n => c[n] = l.filter(([p]) => !p.nat && (p.prov || []).includes(n)).length); return c; };
  const draw = () => {
    const l = courant(false), c = comptes();
    $("#cx-list").innerHTML = l.map(([p, i]) => ficheCordis(p, i)).join("") || '<p class="note">Aucun projet ne correspond à ces filtres.</p>';
    $("#cx-count").innerHTML = `${l.length} projet${l.length > 1 ? "s" : ""}` + (prov ? ` · ${esc(prov)}<a href="#" data-clr="p">Retirer la province</a>` : "") + (sel !== "" ? `<a href="#" data-clr="s">Revenir à tous les projets</a>` : "");
    $("#cx-prov").innerHTML = prov && sel === "" ? ficheProvince(prov) : "";
    $("#cx-pv").value = prov;
    const nd = courant(false, "d").map(([p]) => p), ns = courant(false, "st").map(([p]) => p);
    document.querySelectorAll("#cx-d .facet").forEach(x => { const t = x.dataset.t, n = t ? nd.filter(p => p.dm.includes(t)).length : nd.length; x.querySelector(".facet-n").textContent = n; x.classList.toggle("vide", !n); });
    document.querySelectorAll("#cx-st .facet").forEach(x => { const t = x.dataset.t, n = t === "Tous" ? ns.length : ns.filter(p => p.st === t).length; x.querySelector(".facet-n").textContent = n; x.classList.toggle("vide", !n); });
    document.querySelectorAll("#carte-cordis .pv").forEach(x => { const n = c[x.dataset.p]; x.classList.toggle("sel", x.dataset.p === prov); x.classList.toggle("on", n > 0); x.classList.toggle("on2", n >= 2 && n < 4); x.classList.toggle("on3", n >= 4); });
    peindreProjet("carte-cordis", sel === "" ? null : CORDIS[+sel], "cx-note");
  };
  const choisir = i => { sel = String(i); prov = ""; $("#cx-p").value = sel; draw(); };
  const libre = () => { sel = ""; $("#cx-p").value = ""; };
  ["cx-q", "cx-b", "cx-ty"].forEach(id => document.getElementById(id).addEventListener("input", () => { libre(); draw(); }));
  $("#cx-pv").addEventListener("change", e => { prov = e.target.value; libre(); draw(); });
  $("#cx-p").addEventListener("change", e => { sel = e.target.value; prov = ""; draw(); });
  $("#cx-st").addEventListener("click", e => {
    const bt = e.target.closest("button"); if (!bt) return;
    document.querySelectorAll("#cx-st .pill").forEach(x => x.classList.toggle("on", x === bt));
    st = bt.dataset.t; libre(); draw();
  });
  $("#cx-d").addEventListener("click", e => {
    const bt = e.target.closest("button"); if (!bt) return;
    document.querySelectorAll("#cx-d .facet").forEach(x => x.classList.toggle("on", x === bt));
    dm = bt.dataset.t; libre(); draw();
  });
  $("#cx-raz").addEventListener("click", () => {
    ["cx-q", "cx-b", "cx-ty"].forEach(id => { document.getElementById(id).value = ""; });
    st = "Tous"; dm = ""; prov = ""; libre();
    document.querySelectorAll("#cx-d .facet, #cx-st .facet").forEach(x => x.classList.toggle("on", x.dataset.t === "" || x.dataset.t === "Tous"));
    draw();
  });
  replierFiltres();
  const versCarte = e => { const bt = e.target.closest(".row-map"); if (!bt || !bt.dataset.i) return; choisir(bt.dataset.i); document.getElementById("carte-cordis").scrollIntoView({ block: "nearest", behavior: "smooth" }); };
  $("#cx-list").addEventListener("click", versCarte); $("#cx-prov").addEventListener("click", versCarte);
  $("#cx-count").addEventListener("click", e => { const a = e.target.closest("[data-clr]"); if (!a) return; e.preventDefault(); if (a.dataset.clr === "p") prov = ""; else libre(); draw(); });
  lieCarte("carte-cordis", n => { prov = prov === n ? "" : n; libre(); draw(); }, n => {
    const c = comptes()[n];
    return `<b>${esc(n)}</b><span class="n">${c} projet${c > 1 ? "s" : ""} pour ces filtres</span>`;
  });
  /* Exports : la carte telle qu'affichée, et le registre en CSV */
  const sauver = (nom, blob) => { const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = nom; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); };
  const carteSvg = () => {
    const c = comptes(), p = sel === "" ? null : CORDIS[+sel], W = MAP.w + 80, H = MAP.h + 290, x = s => esc(String(s));
    const teinte = n => { if (p) return p.nat ? "#C9A894" : (p.prov || []).includes(n) ? "#7A3B17" : "#F5F2EF"; const k = c[n]; return k >= 4 ? "#B98E76" : k >= 2 ? "#D7BBAA" : k ? "#EBDCD2" : "#F5F2EF"; };
    let g = ""; Object.entries(MAP.paths).forEach(([n, d]) => { g += `<path d="${d}" fill="${n === prov && !p ? "#7A3B17" : teinte(n)}" stroke="#fff" stroke-width="1.4"/>`; });
    let t = ""; Object.entries(MAP.cent).forEach(([n, ce]) => { const k = p ? 0 : c[n]; if (k) t += `<text x="${ce[0]}" y="${ce[1] + 5}" text-anchor="middle" font-size="15" font-weight="700" fill="${n === prov ? "#fff" : "#4A2410"}">${k}</text>`; });
    const lg = p ? [["#7A3B17", "Provinces nommées"], ["#C9A894", "Couverture nationale"]] : [["#EBDCD2", "1 projet"], ["#D7BBAA", "2 ou 3"], ["#B98E76", "4 et plus"]];
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W * 2}" height="${H * 2}" font-family="Inter, Arial, sans-serif"><rect width="${W}" height="${H}" fill="#fff"/>
<text x="40" y="52" font-size="24" font-weight="700" fill="#1A1814">Entrepreneuriat et secteur privé au Tchad</text>
<text x="40" y="84" font-size="17" fill="#6F6355">${x(titre())}${prov && !p ? " · " + x(prov) + " en évidence" : ""}</text>
<g transform="translate(40,110)">${g}${t}</g>
<g transform="translate(40,${H - 138})">${lg.map((l, i) => `<rect x="${i * 190}" y="0" width="22" height="22" rx="4" fill="${l[0]}"/><text x="${i * 190 + 32}" y="17" font-size="15" fill="#1A1814">${l[1]}</text>`).join("")}</g>
<text x="40" y="${H - 86}" font-size="13" fill="#6F6355">Nombre de projets du registre qui nomment la province.</text>
<text x="40" y="${H - 66}" font-size="13" fill="#6F6355">${cNat} programmes nationaux ou régionaux ne sont pas représentés.</text>
<text x="40" y="${H - 40}" font-size="13" fill="#6F6355">Source : Synergie Sahel, Cartographie de l'appui à l'entrepreneuriat, ${x(CORDIS_MAJ)}.</text>
<text x="40" y="${H - 20}" font-size="13" fill="#6F6355">synergiesahel.org/cartographie</text></svg>`;
  };
  const nomFichier = ext => "cartographie-entrepreneuriat-" + norm(titre()).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) + "." + ext;
  $("#cx-svg").addEventListener("click", () => sauver(nomFichier("svg"), new Blob([carteSvg()], { type: "image/svg+xml" })));
  $("#cx-png").addEventListener("click", () => {
    const s = carteSvg(), im = new Image(), u = URL.createObjectURL(new Blob([s], { type: "image/svg+xml" }));
    im.onload = () => { const cv = document.createElement("canvas"); cv.width = im.width; cv.height = im.height; cv.getContext("2d").drawImage(im, 0, 0); URL.revokeObjectURL(u); cv.toBlob(b => sauver(nomFichier("png"), b), "image/png"); };
    im.src = u;
  });
  const csv = l => { const q = s => '"' + String(s == null ? "" : s).replace(/"/g, '""') + '"';
    return "﻿" + [["sigle", "intitule", "bailleurs", "mise_en_oeuvre", "montant_publie", "periode", "statut", "type_appui", "domaines", "couverture_nationale", "provinces_nommees", "zone", "cibles", "objet", "contact", "page_contact", "sources"].join(";")].concat(l.map(([p]) => [p.s, p.t, p.b.join(", "), p.op, p.m, p.an, p.st, p.ty, p.dm.join(", "), p.nat ? "oui" : "non", (p.prov || []).join(", "), p.zo, p.c, p.d, p.ct ? p.ct[0] : "", p.ct ? p.ct[1] : "", p.src.map(s => s[1]).join(" ")].map(q).join(";"))).join("\r\n"); };
  $("#cx-csv").addEventListener("click", () => sauver(nomFichier("csv"), new Blob([csv(courant(false))], { type: "text/csv;charset=utf-8" })));
  $("#cx-csv2").addEventListener("click", () => sauver("cartographie-entrepreneuriat-registre.csv", new Blob([csv(CORDIS.map((p, i) => [p, i]))], { type: "text/csv;charset=utf-8" })));
  const i0 = par.get("projet"); if (i0 !== null && CORDIS[+i0]) choisir(+i0); else if (prov) draw();
}


/* Notre histoire : les mandats racontés par leurs lieux. Chaque chiffre vient d'une référence de la page Projets. */
const HISTOIRE = [
  { an: "2019", lieu: "N'Djaména, autour d'une table", nat: true, ch: ["2", "ministères commanditaires"],
    tx: "Le premier mandat porte sur la façon dont l'État et les entreprises se parlent. En 2019 et 2020, une assistance technique financée par l'Union européenne appuie le dialogue public-privé. Les ministères du Plan et de la Jeunesse commandent ensuite le document de projet de l'Initiative 50 000 emplois, avec son cadre logique et son budget." },
  { an: "2021", lieu: "Tandjilé et Logone Occidental, dans les jardins", prov: ["Tandjilé", "Logone Occidental"], ch: ["+15 %", "de chiffre d'affaires pour 450 producteurs"],
    tx: "Pendant quatre ans, 450 producteurs de maraîchage et d'aviculture sont suivis pour Job Booster (Woord en Daad). À la fin du mandat, leur chiffre d'affaires a progressé de 15 %. Sur la même période, 225 jeunes sont formés et insérés." },
  { an: "2024", lieu: "Des textes qui engagent", nat: true, ch: ["23", "provinces réunies en atelier national"],
    tx: "La Politique nationale d'entrepreneuriat des jeunes est validée avec son plan d'action et sa note de plaidoyer. L'année suivante, l'atelier national sur l'entrepreneuriat féminin réunit les 23 provinces. Il en sort une note conceptuelle validée et une feuille de route pour 2026-2030." },
  { an: "2025", lieu: "Am-Timan, au bureau du Salamat", prov: ["Salamat", "Chari-Baguirmi", "N'Djaména"], ch: ["240", "entreprises agropastorales formalisées"],
    tx: "Avec RENFORT, le conseil descend sur les parcelles. Les coachs suivent les jeunes et les femmes qui montent une entreprise agropastorale dans le Salamat, le Chari-Baguirmi, N'Djaména et six autres provinces. Le mandat compte 240 entreprises formalisées et 480 agri-preneurs éligibles au financement." },
  { an: "2025", lieu: "Dans les provinces du SWEDD+, des voix de femmes", prov: SWEDD17, ch: ["2 701", "femmes interrogées"],
    tx: "L'enquête sur la participation des femmes aux mécanismes de prévention des conflits interroge 2 701 femmes pour le SWEDD+, dont les projets couvrent 17 provinces. Le rapport de 60 pages est remis avec une cartographie des acteurs. Dans trois provinces du Sud, 99 organisations communautaires sont recensées et notées selon un indice de maturité." },
  { an: "2025", lieu: "Sur les écrans, dans 17 provinces", prov: SWEDD17, ch: ["1,1 million", "de vues certifiées pour Karima"],
    tx: "La série animée Karima dépasse 1,1 million de vues certifiées et se regarde au-delà des frontières du Tchad, dans le Sahel. HUB JEUNE porte 23 modules dans 17 provinces et compte 40 000 apprenantes actives.", u: ["Lire l'article du bureau régional du SWEDD", "https://www.sweddafrica.org/en/karima-new-animated-series-sparks-dialogue-girls-rights-chad"] },
  { an: "2026", lieu: "Les marchés de N'Djaména", prov: ["N'Djaména"], ch: ["65", "jours-experts pour l'étude des marchés"],
    tx: "À N'Djaména, l'étude des marchés de produits locaux commence pour la Coopération suisse. Les prix y sont ramenés au kilogramme par pesée et les pertes mesurées sur les étals, avec une collecte sur Zottle." }
];
const miniCarte = h => `<svg class="hi-map" viewBox="-10 -10 ${MAP.w + 20} ${MAP.h + 20}" role="img" aria-label="${esc(h.nat ? "Carte du Tchad, mandat de portée nationale" : "Carte du Tchad, provinces concernées : " + h.prov.join(", "))}">${Object.entries(MAP.paths).map(([n, d]) => `<path class="${h.nat ? "nat" : (h.prov || []).includes(n) ? "in" : ""}" d="${d}"/>`).join("")}</svg>`;
function pageHistoire() {
  return tete("Sept lieux pour raconter Synergie Sahel.", "De 2019 à 2026, nos mandats vus depuis les endroits où ils se sont joués : une table de ministère, des jardins maraîchers, un bureau de province, des marchés.", 16) + `
<section class="sec pb-xl"><ol class="hi">${HISTOIRE.map(h => `<li class="hi-step">
<div class="hi-an"><span>${esc(h.an)}</span></div>
<div class="hi-body"><h2 class="h2">${esc(h.lieu)}</h2><p>${esc(typo(h.tx))}</p>${h.u ? `<p><a class="link-arrow" href="${h.u[1]}" target="_blank" rel="noopener">${esc(h.u[0])} ${ARR}</a></p>` : ""}
<p class="hi-ch"><b>${esc(typo(h.ch[0]))}</b><span>${esc(typo(h.ch[1]))}</span></p></div>
<div class="hi-fig">${miniCarte(h)}</div></li>`).join("")}</ol></section>
<section class="sec pb-xl"><div class="hi-fin"><h2 class="h2">Ce qui ne change pas d'un mandat à l'autre</h2>
<p>${typo(`La donnée est collectée sur place, contrôlée, puis remise à ceux qui décident. Les ${DATA.projets.length} références de la page Projets suivent cette règle, de la note de politique nationale au relevé de prix sur un étal.`)}</p>
<p><a class="link-arrow" href="/projets/">Lire les ${DATA.projets.length} références ${ARR}</a> <a class="link-arrow" href="/impact/">Lire les récits d'impact ${ARR}</a></p></div></section>
${bande("Un mandat à confier au Tchad", "Nous contacter", "/contact/")}`;
}

/* Page introuvable */
function page404() {
  return tete("Page introuvable.", "Cette adresse ne correspond à aucune page du site. Les rubriques restent accessibles depuis le menu.", 16) + `
<section class="sec pb-xxl"><div class="rows">${[["Accueil", "/"], ["Expertises", "/expertises/"], ["Projets", "/projets/"], ["Impact", "/impact/"], ["Plateformes", "/plateformes/"], ["Équipe", "/equipe/"], ["Contact", "/contact/"]].map(([n, h]) => `<a class="row row--compact" href="${h}"><div><div class="row-title">${n}</div></div><span class="row-arrow" aria-hidden="true">&#8594;</span></a>`).join("")}</div></section>` + `
${bande("Une question sur nos missions ?", "Nous contacter", "/contact/")}`;
}

/* Pages : adresse, titre et description lus par les moteurs de recherche.
   Le script outils/generer.mjs produit un fichier HTML par page à partir de cette liste. */
const SITE = "https://www.synergiesahel.org";
const PAGES = {
  "": { r: pageHome, b: () => lieCarte("carte-home"), nav: "", nom: "Accueil",
    t: "Synergie Sahel · Cabinet de conseil et bureau d'études au Tchad",
    d: "Cabinet de conseil à N'Djaména : enquêtes de terrain, suivi-évaluation, incubation d'entreprises et plateformes de données dans les 23 provinces du Tchad." },
  "expertises": { r: pageExpertises, nav: "expertises", nom: "Expertises",
    t: "Expertises · Études, suivi-évaluation et incubation au Tchad",
    d: "Six métiers exercés dans les 23 provinces du Tchad : études et enquêtes, incubation, assistance technique, suivi-évaluation, e-learning, genre et VBG." },
  "projets": { r: pageProjets, b: lieProjets, nav: "projets", nom: "Projets",
    t: `${DATA.projets.length} références au Tchad · Synergie Sahel`,
    d: "Mandats conduits au Tchad pour le FIDA, la Banque mondiale, l'Union européenne, le PNUD et la DDC : entrepreneuriat, enquêtes, assistance technique, genre." },
  "impact": { r: pageImpact, nav: "impact", nom: "Impact",
    t: "Impact · Résultats mesurés de nos missions au Tchad",
    d: "Résultats mesurés de nos missions au Tchad, récit par récit : le chiffre obtenu sur le terrain, la méthode suivie, ce qu'il change et le document source." },
  "plateformes": { r: pagePlateformes, nav: "plateformes", nom: "Plateformes",
    t: "Plateformes de données et de collecte au Tchad · Synergie Sahel",
    d: "Zottle (compatible ODK, interopérable DHIS2), HUB JEUNE et le Chad Conflict and Violence Tracker : collecte hors ligne, tableaux de bord et e-learning conçus à N'Djaména." },
  "cartographie": { r: pageCordis, b: lieCordis, nav: "cartographie", nom: "Cartographie",
    t: "Cartographie · Projets d'appui à l'entrepreneuriat et au secteur privé au Tchad",
    d: "Cartographie des projets d'appui à l'entrepreneuriat et au secteur privé au Tchad : bailleurs, montants publiés, provinces, contacts et sources, avec carte filtrable et téléchargeable." },
  "histoire": { r: pageHistoire, nav: "histoire", nom: "Notre histoire",
    t: "Notre histoire · Sept lieux pour raconter Synergie Sahel",
    d: "De 2019 à 2026, les mandats de Synergie Sahel racontés par leurs lieux : N'Djaména, Tandjilé, Am-Timan, Salamat, Sila." },
  "equipe": { r: pageEquipe, nav: "equipe", nom: "Équipe",
    t: "Équipe · Économistes, data scientists et enquêteurs au Tchad",
    d: "Une équipe à N'Djaména et trois bureaux provinciaux (Sarh, Abéché, Am-Timan), avec un vivier d'enquêteurs, de coachs et de superviseurs dans les 23 provinces." },
  "candidature": { r: pageCandidature, b: lieCandidature, nav: "equipe", nom: "Candidature", parent: "equipe",
    t: "Rejoindre le vivier · Enquêteurs, coachs et consultants au Tchad",
    d: "Formulaire de candidature au vivier de Synergie Sahel : enquêteurs, superviseurs, coachs, analystes et consultants dans les 23 provinces du Tchad." },
  "contact": { r: pageContact, b: lieContact, nav: "contact", nom: "Contact",
    t: "Contact · Synergie Sahel, cabinet de conseil à N'Djaména",
    d: "Écrivez à Synergie Sahel pour une étude, une enquête, un suivi-évaluation ou un programme d'incubation au Tchad. Réponse sous 48 heures, siège à N'Djaména." }
};
DATA.expertises.forEach(e => { PAGES["expertises/" + e.s] = { r: () => pageExpertise(e), nav: "expertises", nom: e.k, parent: "expertises", t: e.st, d: e.sd, expertise: e }; });
/* Photos d'action : deux au plus par page. Clé : adresse de la page ("" pour l'accueil).
   Chaque photo : fichier dans assets/photos/, texte alternatif, légende, crédit. */
const PHOTOS = {
  "expertises/entrepreneuriat-et-incubation": [{ f: "suivi-maraicher.jpg", alt: "Un conseiller de Synergie Sahel, carnet en main, auprès d'un jeune maraîcher penché sur ses planches de laitue", l: "Coaching de proximité : le conseiller relève les pratiques sur la parcelle.", c: "Photo Synergie Sahel", w: 750, h: 1000 }]
};
const blocPhotos = k => { const l = (PHOTOS[k] || []).slice(0, 2); return l.length ? `<section class="sec pb-lg"><div class="shots shots--${l.length}">${l.map(x => `<figure class="shot"><img src="/assets/photos/${esc(x.f)}" alt="${esc(x.alt)}" width="${x.w}" height="${x.h}" loading="lazy" decoding="async"><figcaption>${esc(typo(x.l))} <span>${esc(x.c)}</span></figcaption></figure>`).join("")}</div></section>` : ""; };
Object.keys(PAGES).forEach(k => { if (!PHOTOS[k]) return; const r0 = PAGES[k].r; PAGES[k].r = q => { const h = r0(q), n = h.indexOf("</section>") + 10; return h.slice(0, n) + blocPhotos(k) + h.slice(n); }; });
/* Poursuivre la visite : trois pages proposées en fin de chaque page, pour qu'une lecture ne s'arrête pas sur une impasse. */
const VERS = {
  expertises: ["Expertises", "Six métiers, de l'enquête de terrain à l'incubation d'entreprises."],
  projets: ["Projets", `${DATA.projets.length} mandats conduits au Tchad, province par province.`],
  cartographie: ["Cartographie", `${CORDIS.length} projets d'appui à l'entrepreneuriat, filtrables et téléchargeables.`],
  impact: ["Impact", "Les chiffres relevés à la fin de nos missions, avec leur méthode."],
  plateformes: ["Plateformes", "Zottle, HUB JEUNE et le Chad Conflict and Violence Tracker."],
  histoire: ["Notre histoire", "Sept lieux, de 2019 à 2026, pour suivre nos mandats."],
  equipe: ["Équipe", "Direction, board consultatif, équipe et consultants associés."],
  candidature: ["Rejoindre le vivier", "Enquêteurs, superviseurs, coachs et consultants dans les 23 provinces."]
};
const SUITES = {
  expertises: ["projets", "impact", "cartographie"], projets: ["impact", "cartographie", "histoire"],
  cartographie: ["projets", "plateformes", "impact"], impact: ["projets", "expertises", "histoire"],
  plateformes: ["cartographie", "projets", "impact"], histoire: ["projets", "impact", "equipe"],
  equipe: ["candidature", "histoire", "projets"], candidature: ["equipe", "histoire", "projets"],
  contact: ["projets", "impact", "expertises"], "expertises/*": ["projets", "impact", "equipe"], "impact/*": ["impact", "projets", "expertises"]
};
const blocSuite = k => {
  const l = SUITES[k] || SUITES[k.split("/")[0] + "/*"];
  if (!l) return "";
  return `<section class="sec band band--tint suite pb-xl"><h2 class="h2 h2--sec">Poursuivre la visite</h2><div class="tiles tiles--3">${l.map(c => `<a class="tile" href="/${c}/"><span class="tile-t">${VERS[c][0]}</span><span class="tile-d">${esc(typo(VERS[c][1]))}</span><span class="tile-l" aria-hidden="true">&#8594;</span></a>`).join("")}</div></section>`;
};
const avecSuite = (k, r) => q => { const h = r(q), b = blocSuite(k); if (!b) return h; const n = h.lastIndexOf('<section class="cta-band">'); return n < 0 ? h + b : h.slice(0, n) + b + h.slice(n); };
Object.keys(PAGES).forEach(k => { PAGES[k].r = avecSuite(k, PAGES[k].r); });
/* Pages des récits : contenu fourni par outils/generer.mjs au moment de la génération, puis par chargerImpact() dans le navigateur. */
if (window.__IMPACT) { preparerImpact(window.__IMPACT); ajouterPagesImpact(); }
/* En-têtes animés des pages intérieures : [fichier, "sombre" ou "clair"] */
const MOTIONS_PAGES = {
  expertises: ["i2-convergence", "sombre"], projets: ["06-piste", "clair"], cartographie: ["i8-reseau", "sombre"],
  plateformes: ["i8-reseau", "sombre"], impact: ["i6-ligne", "clair"], histoire: ["03-braises", "sombre"],
  equipe: ["i3-orbites", "clair"], candidature: ["13-constellation", "sombre"], contact: ["14-nuit", "sombre"],
  "expertises/etudes-et-enquetes": ["i1-grille", "clair"], "expertises/entrepreneuriat-et-incubation": ["08-pousses", "clair"],
  "expertises/assistance-technique": ["i2-convergence", "sombre"], "expertises/suivi-evaluation": ["i1-grille", "clair"],
  "expertises/numerique-et-formation": ["12-mosaique", "sombre"], "expertises/genre-et-cohesion-sociale": ["i5-arcs", "clair"],
  "404": ["07-arbre", "clair"]
};
const TETE = '<section class="sec pt-page pb-md">';
const avecMotion = (m, r) => q => { const h = r(q); if (!m || h.indexOf(TETE) < 0) return h; return h.replace(TETE, `<section class="sec pt-page pb-md tete-motion tete-motion--${m[1]}">${MOTION(m[0], "tete-fond", 1)}`); };
Object.keys(PAGES).forEach(k => { if (MOTIONS_PAGES[k]) PAGES[k].r = avecMotion(MOTIONS_PAGES[k], PAGES[k].r); PAGES[k].r = avecTransitions(PAGES[k].r); });
const P404 = { r: avecTransitions(avecMotion(MOTIONS_PAGES["404"], page404)), nav: null, nom: "Page introuvable", t: "Page introuvable · Synergie Sahel", d: "" };

/* Routeur : vraies adresses, navigation sans rechargement */
const empreinte = s => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); } return (h >>> 0).toString(36); };
const cle = (chemin = location.pathname) => { const p = decodeURIComponent(chemin).replace(/index\.html$/, "").replace(/^\/+|\/+$/g, ""); return p in PAGES ? p : null; };
function aller(url) { history.pushState(null, "", url); route(); }
let premier = true;
/* Apparition des blocs au défilement : seuls les blocs encore sous l'écran sont animés, rien ne clignote à l'ouverture. */
let veille = null;
function animer() {
  if (!("IntersectionObserver" in window) || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
  if (veille) veille.disconnect();
  veille = new IntersectionObserver(l => l.forEach(x => { if (x.isIntersecting) { x.target.classList.add("vu"); veille.unobserve(x.target); } }), { rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll("#app > section").forEach(sec => { if (sec.getBoundingClientRect().top > innerHeight * .92) { sec.classList.add("rv"); veille.observe(sec); } });
  defilerBlocs();
}
/* Blocs de couleur des Expertises : chaque bloc monte et prend sa couleur au rythme du défilement, colonne après colonne. */
let blocsDefil = null;
function defilerBlocs() {
  if (blocsDefil) { removeEventListener("scroll", blocsDefil); removeEventListener("resize", blocsDefil); blocsDefil = null; }
  const blocs = [...document.querySelectorAll(".bloc")]; if (!blocs.length) return;
  let attente = false;
  const maj = () => {
    attente = false; const h = innerHeight;
    blocs.forEach(b => {
      const col = Math.round(b.offsetLeft / Math.max(1, b.offsetWidth));
      const top = b.getBoundingClientRect().top + col * h * .06;
      const p = Math.min(1, Math.max(0, (h - top) / (h * .5)));
      b.style.setProperty("--p", p.toFixed(3));
    });
  };
  blocsDefil = () => { if (!attente) { attente = true; requestAnimationFrame(maj); } };
  document.documentElement.classList.add("blocs-defil");
  addEventListener("scroll", blocsDefil, { passive: true }); addEventListener("resize", blocsDefil);
  maj();
}
function route() {
  const k = cle(), page = k === null ? P404 : PAGES[k], q = location.search.slice(1), app = $("#app");
  /* Fichier des récits illisible : la page déjà écrite en HTML reste affichée telle quelle. */
  const r0 = app.dataset.route;
  if (premier && impactIndispo && r0 !== undefined && /^(impact(\/.*)?)?$/.test(r0)) { const p0 = PAGES[r0]; if (p0 && p0.b) p0.b(q); premier = false; return; }
  const html = page.r(q), id = k === null ? "404" : k;
  /* Au premier affichage, le HTML déjà présent est conservé s'il correspond à la version du script. */
  if (!(premier && app.dataset.route === id && app.dataset.h === empreinte(html))) app.innerHTML = html;
  app.dataset.route = id;
  document.querySelectorAll("[data-nav]").forEach(a => a.dataset.nav === page.nav ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  document.title = page.t;
  const md = $('meta[name="description"]'); if (md && page.d) md.setAttribute("content", page.d);
  const lc = $('link[rel="canonical"]'); if (lc && k !== null) lc.setAttribute("href", SITE + "/" + (k ? k + "/" : ""));
  if (page.b) page.b(q);
  lancerCarrousel();
  lancerLogos();
  if (!premier) { window.scrollTo(0, 0); const t = $(".page-title-anchor"); if (t) t.focus({ preventScroll: true }); }
  premier = false;
  animer();
}
function demarrer() {
  /* Anciennes adresses en #/rubrique : conversion vers /rubrique/ */
  const h = location.hash;
  if (h.indexOf("#/") === 0) {
    const [p, q] = h.slice(2).split("?"), c = "/" + (p ? p.replace(/^\/+|\/+$/g, "") + "/" : "") + (q ? "?" + q : "");
    if (cle(c.split("?")[0]) === null) { location.replace(c); return; }
    history.replaceState(null, "", c);
  }
  document.addEventListener("click", e => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest("a[href]"); if (!a || a.target || a.hasAttribute("download")) return;
    const u = new URL(a.href, location.href);
    if (u.origin !== location.origin || cle(u.pathname) === null) return;
    if (u.pathname === location.pathname && u.search === location.search && u.hash) return;
    e.preventDefault();
    if (u.pathname + u.search !== location.pathname + location.search) history.pushState(null, "", u.pathname + u.search);
    route();
  });
  window.addEventListener("popstate", route);
  route();
}
if (window.__PRERENDER) window.__SITE = { PAGES, P404, DATA, SITE, empreinte };
else chargerImpact().then(demarrer);
