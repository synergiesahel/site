// Blocs communs aux pages composées (Notre histoire, Projets) : titre animé, photo légendée, fin de page.
import { PHOTOS } from "../donnees.js";
import { esc, typo, ARR, sourceWebp } from "../outils.js";
import { mots } from "./accueil.js";

export const titre = (t, cls = "") => `<h2 class="ac-t${cls}" data-mots>${mots(esc(typo(t)))}</h2>`;

const FICHES = Object.fromEntries(
  Object.values(PHOTOS)
    .flat()
    .map(p => [p.f, p])
);
/** Photo de src/data/photos.json, avec sa légende et son crédit. */
export const figure = (f, cls, sizes) => {
  const p = FICHES[f];
  return `<figure class="${cls}"><picture>${sourceWebp("photos", f, p.w, sizes)}<img src="/assets/photos/${f}" alt="${esc(p.alt)}" width="${p.w}" height="${p.h}" loading="lazy" decoding="async"></picture><figcaption>${esc(typo(p.l))} ${esc(p.c)}</figcaption></figure>`;
};

/** Appel au contact, ou à une autre page [libellé, adresse], et trois pages voisines : suites = [[titre, description, adresse]]. */
export const finDePage = (
  appel,
  suites,
  [l, h] = ["Nous contacter", "/contact/"]
) => `<section class="ac fin"><div class="ac-in">
<div class="fi-appel">${titre(appel, " ac-t--xl")}<a class="ac-bouton" href="${h}">${l} ${ARR}</a></div>
<h3 class="fi-sous">Voir aussi</h3>
<div class="fi-suites fi-suites--3">${suites.map(([t, d, a]) => `<a href="${a}"><span class="fi-t">${t} ${ARR}</span><span class="fi-d">${esc(typo(d))}</span></a>`).join("")}</div>
</div></section>`;
