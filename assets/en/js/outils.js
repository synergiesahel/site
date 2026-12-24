// Petites fonctions partagées par tous les modules : échappement, typographie, constantes, navigation.
// Aucune ne touche au navigateur au chargement du module : outils/generer.mjs les exécute aussi dans Node.

export const SITE = "https://www.synergiesahel.org";
export const SYNEX = "https://www.cvit.synergiesahel.org/";

/** Flèche décorative placée après le texte d'un lien ou d'un bouton. */
export const ARR = '<span class="arrow" aria-hidden="true">&#8594;</span>';

/** Premier élément correspondant au sélecteur CSS (navigateur seulement). */
export const $ = s => document.querySelector(s);

/** Échappe un texte avant de l'insérer dans du HTML, y compris dans un attribut entre guillemets. */
export const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

/**
 * Typographie française : espace insécable dans les nombres (« 2 405 ») et avant « : ; ? ! % » ;
 * espace insécable après « » et entre un nombre et son unité. Les fichiers de src/data/ gardent des espaces ordinaires.
 */
export const typo = t =>
  String(t == null ? "" : t)
    .replace(/(\d) (?=\d{3}(?!\d))/g, "$1 ")
    .replace(/ ([:;?!%»])/g, " $1")
    .replace(/« /g, "« ")
    .replace(/(\d) (?=(?:FCFA|EUR|USD|millions?|milliards?|m)(?![\wà-ÿ]))/g, "$1 ");

/** Applique typo() aux textes d'une page déjà écrite en HTML ; les balises et leurs attributs ne changent pas. */
export const typoPage = h => h.replace(/>([^<>]+)</g, (_, t) => ">" + typo(t) + "<");

/** Applique typo() à toutes les chaînes d'un objet ou d'un tableau, sauf aux clés « slug ». */
export const typoTout = x =>
  typeof x === "string"
    ? typo(x)
    : Array.isArray(x)
      ? x.map(typoTout)
      : x && typeof x === "object"
        ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, k === "slug" ? v : typoTout(v)]))
        : x;

/** Raccourcit un texte à 158 caractères au plus, sur une fin de mot (descriptions pour les moteurs de recherche). */
export const resume = t => {
  t = String(t || "");
  if (t.length <= 158) return t;
  const c = t.slice(0, 156);
  return c.slice(0, c.lastIndexOf(" ")).replace(/[\s,;:.]+$/, "") + "…";
};

/**
 * Empreinte courte d'un texte (FNV-1a). Le générateur l'écrit dans data-h sur chaque page :
 * au premier affichage, le routeur garde le HTML déjà présent si l'empreinte est la même.
 */
export const empreinte = s => {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(36);
};

/** Change d'adresse sans recharger la page ; le routeur (routeur.js) écoute « popstate » et affiche la page. */
export function aller(url) {
  history.pushState(null, "", url);
  window.dispatchEvent(new PopStateEvent("popstate"));
}

/** Source WebP d'une image JPEG de assets/<dossier>/ : variantes de outils/images.mjs (dossier webp/, largeurs
 * 480, 800 et 1600 px pour les photos, 96 et 240 px pour les portraits, plafonnées à la largeur d'origine w). */
export function sourceWebp(dossier, f, w, sizes, largeurs = [480, 800, 1600]) {
  const base = f.replace(/\.jpe?g$/i, "");
  const ws = [...new Set(largeurs.map(x => Math.min(x, w)))];
  return `<source type="image/webp" srcset="${ws.map(x => `/assets/${dossier}/webp/${base}-${x}.webp ${x}w`).join(", ")}" sizes="${sizes}">`;
}

/** Vrai si le visiteur demande moins d'animations. */
export const calme = () => !!window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
