// Blocs HTML réutilisés par plusieurs pages.
import { PHOTOS } from "./donnees.js";
import { esc, typo, ARR } from "./outils.js";

/** Ligne d'une référence de Synergie Sahel. lien : version courte cliquable (accueil) ; i : index, pour le bouton « Voir sur la carte ». */
export function ligneProjet(p, lien, i) {
  const tag = lien ? "a" : "article";
  return `<${tag} class="news-row${lien ? "" : " pr"}"${lien ? ' href="/projets/"' : ""}>
<div class="news-date">${esc(p.an)}</div>
<div><h3 class="news-title">${esc(p.t)}</h3>${lien ? "" : `<p class="news-desc">${esc(p.d)}</p>`}
<p class="news-res">${esc(p.re)}</p>${!lien && p.u ? `<p class="news-ext"><a class="link-arrow" href="${p.u[1]}" target="_blank" rel="noopener">${esc(p.u[0])} ${ARR}</a></p>` : ""}
<div class="news-meta"><b>${esc(p.th)}</b> · ${esc(p.cl)} · ${esc(p.zo)}</div>${i === undefined ? "" : `<button class="row-map" type="button" data-i="${i}">Voir sur la carte</button>`}</div>
${lien ? '<span class="news-arrow" aria-hidden="true">&#8594;</span>' : "<span></span>"}</${tag}>`;
}

/** Bandeau d'appel à l'action en bas de page : titre t, libellé l, adresse h. */
export function bande(t, l, h) {
  return `<section class="cta-band"><a class="cta-band-link" href="${h}"><div class="cta-band-inner"><div class="cta-band-title">${t}</div><div class="cta-band-action"><span class="cta-band-label">${l}</span><span class="cta-band-circle" aria-hidden="true">&#8594;</span></div></div></a></section>`;
}
/** En-tête de page : titre t (h1), chapô l, largeur maximale du titre mw en caractères. */
export function tete(t, l, mw) {
  return `<section class="sec pt-page pb-md"><h1 class="page-title page-title-anchor mw" style="--mw:${mw || 17}ch" tabindex="-1">${t}</h1><p class="page-lede mw" style="--mw:58ch">${l}</p></section>`;
}

/* Encart Zottle : plateforme de collecte de Synergie Sahel, présentée sur zottle.org */
export function pubZottle() {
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

/** Photos d'action de la page k (deux au plus), insérées après la première section par pages.js. */
export const blocPhotos = k => { const l = (PHOTOS[k] || []).slice(0, 2); return l.length ? `<section class="sec pb-lg"><div class="shots shots--${l.length}">${l.map(x => `<figure class="shot"><img src="/assets/photos/${esc(x.f)}" alt="${esc(x.alt)}" width="${x.w}" height="${x.h}" loading="lazy" decoding="async"><figcaption>${esc(typo(x.l))} <span>${esc(x.c)}</span></figcaption></figure>`).join("")}</div></section>` : ""; };
