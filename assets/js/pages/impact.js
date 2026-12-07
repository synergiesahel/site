// Rubrique Impact (/impact/ et /impact/<slug>/) : récits de mission chiffrés, lus dans content/impact.json
// et modifiables depuis /admin/. Les espaces insécables du français sont ajoutés ici (typoTout).
import { RECITS } from "../donnees.js";
import { bande, tete } from "../composants.js";
import { esc, typoTout, ARR } from "../outils.js";

/** Récits publiés, dans l'ordre du fichier. Mis à jour par chargerImpact() ; pages.js en tire une page par récit. */
export let IMPACT = [];
const recitComplet = a => ({ programme: "", partenaires: "", zone: "", periode: "", chapo: "", source: "", ...a,
  une: a.une || { n: "", l: "" }, chiffres: Array.isArray(a.chiffres) ? a.chiffres : [], sections: Array.isArray(a.sections) ? a.sections : [] });
export function preparerImpact(d) {
  IMPACT = ((d && d.recits) || []).filter(a => a && a.publie !== false && a.titre && /^[a-z0-9-]+$/.test(a.slug || "")).map(a => typoTout(recitComplet(a)));
}
const lecture = a => Math.max(2, Math.round([a.chapo].concat(...a.sections.map(s => s.p || [])).join(" ").split(/\s+/).length / 200));
function chiffresImpact(list, cls) {
  return `<div class="im-figs${cls ? " " + cls : ""}">${(list || []).filter(c => c && c.n).map(c => `<div class="im-fig"><p class="im-num">${esc(c.n)}</p><p class="im-lab">${esc(c.l || "")}</p>${c.d ? `<p class="im-det">${esc(c.d)}</p>` : ""}${c.href ? `<a class="im-more" href="${c.href}">Lire le récit</a>` : ""}</div>`).join("")}</div>`;
}
function listeImpact(list) {
  return `<div class="rows">${list.map(a => `<a class="row" href="/impact/${a.slug}/"><div><div class="im-meta">${[a.programme, a.zone, lecture(a) + " min de lecture"].filter(Boolean).map(esc).join(" · ")}</div><div class="row-title">${esc(a.titre)}</div><div class="row-desc">${esc(a.chapo)}</div></div><span class="row-arrow" aria-hidden="true">&#8594;</span></a>`).join("")}</div>`;
}
const unes = () => IMPACT.filter(a => a.une.n).slice(0, 4).map(a => ({ n: a.une.n, l: a.une.l, href: "/impact/" + a.slug + "/" }));
export const blocImpactAccueil = () => IMPACT.length ? `<section class="sec pb-xl">
<div class="head"><div><div class="eyebrow">Impact</div><h2 class="h2">Ce que nos dernières missions ont mesuré.</h2></div><a class="link-arrow" href="/impact/">Tous les récits ${ARR}</a></div>
${chiffresImpact(unes(), "im-figs--4")}
</section>` : "";
export function pageImpact() {
  return tete("Résultats de nos missions.", "Chaque récit part d'un chiffre mesuré sur le terrain, explique comment il a été obtenu et ce qu'il change pour les personnes et les institutions concernées. Le document source figure au bas de chaque récit.", 18) + (IMPACT.length ? `
<section class="sec pb-xl">${chiffresImpact(unes(), "im-figs--4")}</section>
<section class="sec pb-xl"><div class="eyebrow eyebrow--sec">Tous les récits</div>${listeImpact(IMPACT)}</section>` : `
<section class="sec pb-xl"><p class="page-lede">Les récits sont en cours de mise à jour.</p></section>`) + `
${bande("Faire mesurer les résultats d'un programme au Tchad.", "Nous contacter", "/contact/")}`;
}
export function pageArticle(a) {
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
${autres.length ? `<section class="sec pb-xl"><div class="eyebrow eyebrow--sec">Autres récits</div>${listeImpact(autres)}</section>` : ""}
${bande("Faire mesurer les résultats d'un programme au Tchad.", "Nous contacter", "/contact/")}`;
}

/* Récits de la dernière génération, disponibles tout de suite (et seuls utilisés par outils/generer.mjs). */
preparerImpact(RECITS);

/**
 * Relit content/impact.json en ligne, pour afficher les modifications faites depuis /admin/ avant la régénération
 * des pages. En cas d'échec, les récits de la dernière génération restent affichés.
 */
export function chargerImpact() {
  return fetch("/content/impact.json?v=" + Date.now(), { cache: "no-store" })
    .then(r => { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
    .then(d => preparerImpact(d))
    .catch(() => {});
}
