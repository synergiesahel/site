// Rubrique Équipe (/equipe/) : direction, board consultatif, équipe, consultants associés (content/equipe.json).
import { DATA } from "../donnees.js";
import { ICO } from "../icones.js";
import { bande, tete } from "../composants.js";
import { esc, typo } from "../outils.js";

/** Initiales affichées quand un profil n'a pas de portrait. */
const initiales = n => n.replace(/^Dr /, "").split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join("");
export function pageEquipe() {
  const nA = DATA.assoc.reduce((t, g) => t + g[1].length, 0);
  return tete("Des économistes, des data scientists et des gens de terrain.", `Une direction, un board consultatif et une équipe permanente à N'Djaména et dans trois bureaux provinciaux, avec ${nA} consultants associés mobilisés selon les mandats.`, 18) +
  DATA.team.map(g => `<section class="sec pb-lg"><h2 class="eyebrow eyebrow--sec">${esc(g.g)}</h2><div class="people">${g.p.map(m => `<article class="person">${m.img ? `<img class="person-ph" src="/assets/equipe/${esc(m.img)}" alt="Portrait de ${esc(m.n)}" width="120" height="120" loading="lazy" decoding="async">` : `<div class="person-ph person-ph--i" aria-hidden="true">${m.n === "Équipe provinciale" ? ICO.pin : esc(initiales(m.n))}</div>`}<div class="person-role">${esc(m.r)}</div><h3 class="person-name">${esc(m.n)}</h3>${m.bio ? `<p class="person-bio">${esc(typo(m.bio))}</p>` : ""}${m.li ? `<a class="person-li" href="${esc(m.li)}" target="_blank" rel="noopener" aria-label="Profil LinkedIn de ${esc(m.n)}">LinkedIn <span aria-hidden="true">&#8599;</span></a>` : ""}</article>`).join("")}</div></section>`).join("") +
  `<section class="sec pb-lg"><div class="head"><div><h2 class="eyebrow">Consultants associés</h2><p class="h2">${nA} spécialistes, par domaine.</p></div></div>
<div class="assoc">${DATA.assoc.map(g => `<div class="assoc-g"><h3 class="assoc-t">${esc(g[0])}</h3><ul>${g[1].map(c => `<li><b>${esc(c[0])}</b><span>${esc(typo(c[1]))}</span>${c[2] ? `<i>${esc(c[2])}</i>` : ""}</li>`).join("")}</ul></div>`).join("")}</div></section>` +
  '<div class="pb-md"></div>' + bande("Enquêteur, coach ou analyste dans une province du Tchad ?", "Rejoindre le vivier", "/candidature/");
}
