// Correspondance des adresses entre le français et l'anglais (/en/). Lue par le navigateur et par les outils.
// Une adresse absente de la table garde son dernier segment : un nouveau récit « impact/<slug> » devient
// « en/impact/<slug> » sans rien ajouter ici.

/** Adresse française → adresse anglaise, sans barres obliques aux extrémités. */
export const ADRESSES_EN = {
  "": "en",
  expertises: "en/expertise",
  "expertises/etudes-et-enquetes": "en/expertise/studies-and-surveys",
  "expertises/entrepreneuriat-et-incubation": "en/expertise/entrepreneurship-and-incubation",
  "expertises/assistance-technique": "en/expertise/technical-assistance",
  "expertises/suivi-evaluation": "en/expertise/monitoring-and-evaluation",
  "expertises/numerique-et-formation": "en/expertise/digital-solutions-and-training",
  "expertises/genre-et-cohesion-sociale": "en/expertise/gender-and-social-cohesion",
  projets: "en/projects",
  cartographie: "en/project-map",
  impact: "en/impact",
  "impact/marches-ndjamena": "en/impact/ndjamena-markets",
  "impact/veille-conflits-c-vit": "en/impact/c-vit-conflict-monitoring",
  "impact/qualite-emploi-entreprises": "en/impact/job-quality-in-companies",
  "impact/femmes-et-paix": "en/impact/women-and-peace",
  "impact/serie-karima": "en/impact/karima-series",
  plateformes: "en/platforms",
  histoire: "en/history",
  equipe: "en/team",
  candidature: "en/join-our-roster",
  contact: "en/contact"
};
const ADRESSES_FR = Object.fromEntries(Object.entries(ADRESSES_EN).map(([fr, en]) => [en, fr]));

/** Vrai si l'adresse est celle d'une page anglaise. */
export const estAnglaise = k => k === "en" || k.startsWith("en/");

/** Adresse anglaise d'une page française, ou null si l'adresse n'appartient à aucune rubrique traduite. */
export function enAnglais(k) {
  if (k in ADRESSES_EN) return ADRESSES_EN[k];
  const [rubrique, ...reste] = k.split("/");
  return reste.length && rubrique && rubrique in ADRESSES_EN ? ADRESSES_EN[rubrique] + "/" + reste.join("/") : null;
}

/** Adresse française d'une page anglaise. */
export function enFrancais(k) {
  if (k in ADRESSES_FR) return ADRESSES_FR[k];
  const m = /^(en\/[^/]+)\/(.+)$/.exec(k);
  return m && m[1] in ADRESSES_FR ? ADRESSES_FR[m[1]] + "/" + m[2] : "";
}

/** Chemin de la même page dans l'autre langue (« /en/projects/ » pour « projets »). */
export function autreLangue(k) {
  const a = k === null ? "en" : estAnglaise(k) ? enFrancais(k) : enAnglais(k) || "en";
  return "/" + (a ? a + "/" : "");
}

/** Remplace dans du HTML chaque lien interne français par son adresse anglaise ; le lien « Français » reste. */
export const liensAnglais = html =>
  html.replace(/(?<!data-langue )href="\/([a-z0-9/-]*)(?=["?#])/g, (tout, chemin) => {
    const k = chemin.replace(/\/$/, "");
    /* « /en/impact/<slug français>/ » est corrigé lui aussi. */
    const a = enAnglais(estAnglaise(k) ? enFrancais(k) : k);
    return a === null ? tout : `href="/${a}/`;
  });
