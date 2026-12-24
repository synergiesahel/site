// Blocs HTML réutilisés par plusieurs pages.
import { PHOTOS } from "./donnees.js";
import { esc, typo, ARR, sourceWebp } from "./outils.js";

/** Nom lu par un lecteur d'écran quand le libellé court ne suffit pas ; il reprend toujours le libellé affiché. */
export const nomLu = nom => (nom ? ` aria-label="${esc(typo(nom))}"` : "");

/** Lien suivi d'une flèche : libellé l (HTML), deux mots au plus, adresse h ; o.nom donne le nom lu par un lecteur
 * d'écran, o.cls ajoute une classe, o.externe ouvre un nouvel onglet. */
export const lienFleche = (l, h, o = {}) =>
  `<a class="link-arrow${o.cls ? " " + o.cls : ""}" href="${h}"${o.externe ? ' target="_blank" rel="noopener"' : ""}${nomLu(o.nom)}>${l} ${ARR}</a>`;

/** Tuile cliquable (accueil, bloc « Voir aussi ») : titre t et description d (HTML déjà échappé), adresse h. */
export const tuile = (t, d, h) =>
  `<a class="tile" href="${h}"><span class="tile-t">${t}</span><span class="tile-d">${d}</span><span class="tile-l" aria-hidden="true">&#8594;</span></a>`;

/** Ligne cliquable d'une liste <div class="rows"> : adresse h, titre et description desc (HTML déjà échappé, desc
 * facultative), variante « compact » ou « lead », pictogramme ico (icones.js), ligne meta au-dessus du titre. */
export function ligne({ h, titre, desc, variante, ico, meta }) {
  const cls = "row" + (variante ? " row--" + variante : "") + (ico ? " has-ico" : "");
  return `<a class="${cls}" href="${h}">${ico || ""}<div>${meta ? `<div class="im-meta">${meta}</div>` : ""}<div class="row-title">${titre}</div>${desc === undefined ? "" : `<div class="row-desc">${desc}</div>`}</div><span class="row-arrow" aria-hidden="true">&#8594;</span></a>`;
}

/** Bandeau d'appel à l'action en bas de page : titre t, libellé l, adresse h. */
export function bande(t, l, h) {
  return `<section class="cta-band"><div class="cta-band-inner"><p class="cta-band-title">${t}</p><a class="cta-band-link" href="${h}">${l} <span aria-hidden="true">&#8594;</span></a></div></section>`;
}
/** En-tête de page : titre t (h1), chapô l, largeur maximale du titre mw en caractères. */
export function tete(t, l, mw) {
  t = String(t).replace(/\.$/, "");
  return `<section class="sec pt-page pb-md"><h1 class="page-title page-title-anchor mw" style="--mw:${mw || 17}ch" tabindex="-1">${t}</h1></section>`;
}

/** Photos d'action de la page k (deux au plus), insérées après la première section par pages.js. */
export const blocPhotos = k => {
  const l = (PHOTOS[k] || []).slice(0, 2);
  return l.length
    ? `<section class="sec pb-lg"><div class="shots shots--${l.length}">${l.map(x => `<figure class="shot"><picture>${sourceWebp("photos", x.f, x.w, `${l.length > 1 ? "(max-width: 760px) calc(100vw - 40px), 600px" : "(max-width: 760px) calc(100vw - 40px), 1000px"}`)}<img src="/assets/photos/${esc(x.f)}" alt="${esc(x.alt)}" width="${x.w}" height="${x.h}" loading="lazy" decoding="async"></picture><figcaption>${esc(typo(x.l))} <span>${esc(x.c)}</span></figcaption></figure>`).join("")}</div></section>`
    : "";
};
