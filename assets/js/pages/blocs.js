// Blocs communs aux pages composées (Notre histoire, Projets) : titre animé, photo légendée, fin de page.
import { DATA, PHOTOS } from "../donnees.js";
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

/** Lignes « intitulé, texte ». */
export const infos = l =>
  `<dl class="fo-infos">${l.map(([t, d]) => `<div><dt>${esc(t)}</dt><dd>${esc(typo(d))}</dd></div>`).join("")}</dl>`;

/** Mandats de src/data/projets.json, sans les plateformes, avec leur rang (adresse /projets/?projet=rang). */
export const MANDATS = DATA.projets.map((p, i) => ({ p, i })).filter(m => !m.p.produit);
/** Mandats mis en avant (« feat »), montrés tant que rien n'est choisi. */
export const PHARES = MANDATS.filter(m => m.p.feat).slice(0, 3);
/** [[titre, détail, adresse]] pour une liste de mandats, puis leurs lignes. */
export const liensMandats = l => l.map(({ p, i }) => [p.t, `${p.cl} · ${p.an}`, `/projets/?projet=${i}`]);
export const lignesLiens = l =>
  l.map(([t, d, h]) => `<li><a href="${h}"><b>${esc(typo(t))}</b><span>${esc(typo(d))}</span></a></li>`).join("");

/** Titre et texte du panneau tant que rien n'est choisi. */
export const DEPART = {
  contact: ["Nos mandats au Tchad", "Choisissez un type de besoin : la carte montre nos mandats dans ce domaine."],
  candidature: ["Votre province", "Choisissez-la sur la carte ou dans le formulaire."]
};

/** Ouverture des pages à formulaire (Contact, vivier) : titre et champs à gauche, panneau et carte à droite. */
export const pageFormulaire = ({ h1, lede, direct, champs, bouton, note, panneau }) => `<section class="ac fo">
<div class="fo-g"><div class="fo-tete"><h1 class="oz-titre page-title-anchor" tabindex="-1">${mots(typo(h1))}</h1>
<p class="oz-lede">${esc(typo(lede))}</p>${direct}</div>
<form class="fo-form">${champs}
<div><button class="ac-bouton" type="submit" aria-label="${esc(typo(bouton))}">Préparer l'envoi ${ARR}</button></div>
<p class="fo-note">${esc(typo(note))}</p>
<p class="fo-suite" hidden>Votre messagerie ne s'ouvre pas\u00a0? Envoyez le message à salamat@synergiesahel.org. <button type="button" aria-label="Copier le message">Copier</button> <span role="status"></span></p></form></div>
<div class="hi-panneau"><div class="hi-scene"><canvas aria-hidden="true"></canvas>
<div aria-live="polite"><p class="hi-p-an">${esc(typo(panneau[0]))}</p><p class="hi-p-lieu">${esc(typo(panneau[1]))}</p><ul class="fo-liens">${lignesLiens(liensMandats(PHARES))}</ul></div></div></div>
</section>`;
