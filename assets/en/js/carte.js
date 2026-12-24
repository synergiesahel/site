// Cartes du Tchad : carte des mandats (accueil, projets), carte générique (cartographie), mini-cartes (histoire).
// Les fonctions carte*() renvoient du HTML ; les fonctions lie*() et peindreProjet() agissent sur la page affichée.
import { MAP } from "./carte-tchad.js";
import { DATA } from "./donnees.js";
import { esc, typo, aller } from "./outils.js";

/** Projets propres à la province n (hors programmes nationaux), et nombre de programmes nationaux. */
export const local = n => DATA.projets.filter(p => !p.nat && (p.prov || []).includes(n));
export const natN = DATA.projets.filter(p => p.nat).length;

/** Carte décorative (sans interaction) : contours des 23 provinces et bureaux, pour les panneaux sombres. */
export function carteMuette() {
  const g = Object.values(MAP.paths)
    .map((d, k) => `<path class="mt-pv" style="--k:${k}" d="${d}"/>`)
    .join("");
  const o = DATA.offices
    .filter(of => MAP.cent[of.prov])
    .map(of => {
      const c = MAP.cent[of.prov];
      return `<circle class="mt-bureau" cx="${c[0]}" cy="${c[1]}" r="9"/><text class="mt-lbl" x="${c[0] + 16}" y="${c[1] + 7}">${esc(of.c)}</text>`;
    })
    .join("");
  return `<svg class="mt-svg" viewBox="-10 -10 ${MAP.w + 20} ${MAP.h + 20}" aria-hidden="true" focusable="false"><g>${g}</g><g>${o}</g></svg>`;
}

/** Carte des mandats : provinces où Synergie Sahel a conduit un projet, et ses bureaux. */
export function carte(id) {
  let o = "";
  DATA.offices.forEach(of => {
    const c = MAP.cent[of.prov];
    if (!c) return;
    o += `<circle class="office" cx="${c[0]}" cy="${c[1]}" r="7"/><text class="olbl" x="${c[0] + 13}" y="${c[1] + 6}">${esc(of.c)}</text>`;
  });
  let g = "";
  Object.entries(MAP.paths).forEach(([n, d]) => {
    g += `<path class="pv hot${local(n).length ? " on" : ""}" data-p="${esc(n)}" d="${d}"><title>${esc(n)}</title></path>`;
  });
  return `<div class="map-fig nat" id="${id}">
<svg viewBox="-10 -10 ${MAP.w + 20} ${MAP.h + 20}" role="img" aria-label="Map of Chad's 23 provinces showing where Synergie Sahel works and its offices"><g>${g}</g><g>${o}</g></svg>
<div class="tip" id="${id}-tip" role="status"></div></div>
<div class="map-legend"><span><span class="ld ld--mandat"></span>Provincial assignments</span><span><span class="ld ld--national"></span>National programmes</span><span><span class="ld ld--bureau"></span>Offices</span></div>`;
}
/** Info-bulle au survol et clic sur les provinces d'une carte affichée (par défaut : liste des projets de la province). */
export function lieCarte(id, clic, info) {
  const box = document.getElementById(id);
  if (!box) return;
  const tip = document.getElementById(id + "-tip");
  box.querySelectorAll(".pv").forEach(p => {
    const n = p.dataset.p;
    p.addEventListener("mouseenter", () => {
      /* Seuls les mandats conduits dans la province comptent : les programmes nationaux (ateliers, stratégies) n'y ont pas eu de terrain. */
      const l = local(n);
      tip.innerHTML = info
        ? info(n)
        : `<b>${esc(n)}</b><span class="n">${l.length ? `${l.length} field assignment${l.length > 1 ? "s" : ""}` : "No field assignment"}</span>` +
          (l.length
            ? `<ul>${l
                .slice(0, 4)
                .map(x => `<li>${esc(x.t)}</li>`)
                .join("")}${l.length > 4 ? `<li>and ${l.length - 4} more</li>` : ""}</ul>`
            : "");
      tip.classList.add("on");
    });
    p.addEventListener("mousemove", e => {
      const r = box.getBoundingClientRect();
      let x = e.clientX - r.left + 14;
      const y = e.clientY - r.top + 14;
      if (x + 260 > r.width) x = e.clientX - r.left - 270;
      tip.style.left = Math.max(0, x) + "px";
      tip.style.top = y + "px";
    });
    p.addEventListener("mouseleave", () => tip.classList.remove("on"));
    p.addEventListener("click", () => (clic ? clic(n) : aller("/en/projects/?p=" + encodeURIComponent(n))));
  });
}

/* Carte générique : compte(n) donne le nombre de projets propres à la province n */
export function carteGen(id, compte, legende, aria) {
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
export function peindreProjet(id, p, noteId) {
  const box = document.getElementById(id);
  if (!box) return;
  box.classList.toggle("focus", !!p);
  box.classList.toggle("focus-nat", !!(p && p.nat));
  box
    .querySelectorAll(".pv")
    .forEach(x => x.classList.toggle("in", !!p && !p.nat && (p.prov || []).includes(x.dataset.p)));
  const note = document.getElementById(noteId);
  if (!note) return;
  if (!p) {
    note.textContent = "";
    return;
  }
  const n = (p.prov || []).length;
  note.innerHTML = p.nat
    ? `<b>${esc(p.s || p.t)}</b>${typo(": national coverage. " + (p.zo || ""))}`
    : n
      ? `<b>${esc(p.s || p.t)}</b>${typo(": " + n + " province" + (n > 1 ? "s" : "") + " on the map. " + (p.zo || ""))}`
      : `<b>${esc(p.s || p.t)}</b>${typo(": no province named. " + (p.zo || ""))}`;
}
/** Liste déroulante « Project shown on the map ». */
export const choixProjet = (id, liste, nom) =>
  `<label class="fld"><span>Project shown on the map</span><select id="${id}"><option value="">All projects</option>${liste.map((p, i) => `<option value="${i}">${esc(nom(p))}</option>`).join("")}</select></label>`;

/** Mini-carte d'une étape de la page « Notre histoire ». */
export const miniCarte = h =>
  `<svg class="hi-map" viewBox="-10 -10 ${MAP.w + 20} ${MAP.h + 20}" role="img" aria-label="${esc(h.nat ? "Map of Chad, assignment of national scope" : "Map of Chad, provinces covered: " + h.prov.join(", "))}">${Object.entries(
    MAP.paths
  )
    .map(([n, d]) => `<path class="${h.nat ? "nat" : (h.prov || []).includes(n) ? "in" : ""}" d="${d}"/>`)
    .join("")}</svg>`;
