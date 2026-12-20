// Rubrique Projets (/projets/) : carte figée et sélecteur de références (recherche, domaine, province).
// Paramètres d'adresse : ?p=<province> présélectionne une province, ?projet=<index> un projet.
import { DATA } from "../donnees.js";
import { ICO } from "../icones.js";
import { carte, lieCarte, peindreProjet } from "../carte.js";
import { tete, pubZottle, bande, lienFleche } from "../composants.js";
import { $, esc } from "../outils.js";

/* Blocs de couleur des domaines, en ouverture de page : chacun filtre la liste des références. */
const ICO_DOM = {
  "Études et enquêtes": "chart",
  Entrepreneuriat: "sprout",
  "Assistance technique": "doc",
  "Suivi-évaluation": "target",
  Numérique: "screen",
  "Genre et cohésion sociale": "people"
};
function blocsDomaines(th, nb) {
  return `<section class="blocs blocs--joint meca"><div class="blocs-grille blocs-grille--${th.length}">${th
    .map((t, i) => {
      const p = DATA.projets.find(x => x.th === t),
        n = nb(t);
      return `<a class="bloc bloc--${i + 1}" style="--d:${i * 120}ms" href="/projets/#references" data-t="${esc(t)}">${ICO[ICO_DOM[t]] || ""}<h2 class="bloc-t">${esc(t)}</h2><p class="bloc-d">${n} mandat${n > 1 ? "s" : ""}, dont « ${esc(p.t)} ».</p><span class="bloc-l" aria-hidden="true">&#8594;</span></a>`;
    })
    .join("")}</div></section>`;
}

/* Recherche sans tenir compte des accents ni des majuscules. */
const plat = s =>
  String(s)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
const TEXTES = () => DATA.projets.map(p => plat([p.t, p.th, p.an, p.cl, p.zo, p.d, p.re].join(" ")));

/* Une référence dans le sélecteur : année, intitulé, domaine et commanditaire. */
const choix = (p, i) =>
  `<li style="--n:${Math.min(i, 10)}"><button type="button" class="px" data-i="${i}" aria-pressed="false"><span class="px-an">${esc(p.an)}</span><span class="px-tx"><span class="px-t">${esc(p.t)}</span><span class="px-m"><b>${esc(p.th)}</b> · ${esc(p.cl)}</span></span></button></li>`;

/* Fiche du projet choisi, affichée sous la carte. */
function fiche(p) {
  const zone = p.nat ? `Couverture nationale · ${p.zo}` : p.zo;
  return `<p class="pfi-m"><span>${esc(p.an)}</span><b>${esc(p.th)}</b><span>${esc(p.cl)}</span></p>
<h3 class="pfi-t">${esc(p.t)}</h3>
<p class="pfi-d">${esc(p.d)}</p>
<p class="pfi-r">${esc(p.re)}</p>
<p class="pfi-z">${esc(zone)}</p>
<p class="pfi-l">${p.u ? lienFleche(esc(p.u[0]), p.u[1], { externe: !p.u[1].startsWith("/") }) : ""}<button type="button" class="pfi-x" id="pfi-x">Revenir à l'ensemble</button></p>`;
}

export function pageProjets() {
  const th = ["Tous", ...new Set(DATA.projets.map(p => p.th))];
  const nb = t => (t === "Tous" ? DATA.projets.length : DATA.projets.filter(p => p.th === t).length);
  return (
    tete(`${DATA.projets.length} références, 23 provinces`, "") +
    blocsDomaines(th.slice(1), nb) +
    `
<section class="sec sec--large joint-blanc pexp-sec meca" id="references"><div class="pexp">
<div class="pexp-g"><div class="pexp-carte"><div class="map-card">${carte("carte-proj")}</div>
<div class="pfi" id="pfiche" aria-live="polite"></div></div></div>
<div class="pexp-choix">
<div class="pchips"><input id="pq" class="pq" type="search" placeholder="Bailleur, province, mot-clé" aria-label="Rechercher une référence" autocomplete="off"><span class="pchips-d" id="pills" role="group" aria-label="Domaine">${th.map(t => `<button type="button" class="pchip${t === "Tous" ? " on" : ""}" data-t="${esc(t)}" aria-pressed="${t === "Tous"}">${esc(t === "Tous" ? "Tous" : t)}<span>${nb(t)}</span></button>`).join("")}</span></div>
<div class="count" id="count" aria-live="polite">${DATA.projets.length} mandats</div>
<ul class="px-liste" id="plist">${DATA.projets.map(choix).join("")}</ul>
<p class="note" id="pvide" hidden>Aucun mandat ne correspond à ces critères.</p>
<p class="note">${lienFleche("Cartographie : les projets d'appui à l'entrepreneuriat au Tchad, tous bailleurs confondus", "/cartographie/")}</p>
${pubZottle()}</div>
</div></section>` +
    `
${bande("Confier un mandat comparable au Tchad", "Nous contacter", "/contact/")}`
  );
}
export function lieProjets(q) {
  const par = new URLSearchParams(q || "");
  const txt = TEXTES();
  let theme = "Tous",
    prov = par.get("p") || "",
    mots = "",
    sel = null;
  const plist = $("#plist");
  const boutons = () => [...document.querySelectorAll("#plist .px")];
  const visibles = () =>
    boutons()
      .filter(b => !b.parentElement.hidden)
      .map(b => +b.dataset.i);

  /* Sans projet choisi, la carte nuance chaque province selon le nombre de mandats retenus par les filtres. */
  const vueEnsemble = () => {
    const l = visibles().map(i => DATA.projets[i]);
    const nat = l.filter(p => p.nat).length;
    peindreProjet("carte-proj", null);
    document.querySelectorAll("#carte-proj .pv").forEach(x => {
      const c = l.filter(p => !p.nat && (p.prov || []).includes(x.dataset.p)).length;
      x.classList.toggle("on", c > 0);
      x.classList.toggle("on2", c >= 2 && c < 4);
      x.classList.toggle("on3", c >= 4);
      x.classList.toggle("sel", x.dataset.p === prov);
    });
    const provs = new Set(l.flatMap(p => (p.nat ? [] : p.prov || []))).size;
    $("#pfiche").classList.remove("pfi--on");
    $("#pfiche").innerHTML = l.length
      ? `<p class="pfi-vide"><b>${l.length} mandat${l.length > 1 ? "s" : ""}</b> retenu${l.length > 1 ? "s" : ""}, dans ${provs} province${provs > 1 ? "s" : ""}${nat ? `, dont ${nat} à couverture nationale` : ""}.</p>`
      : "";
  };
  /* Aperçu d'un projet sur la carte (survol) ou affichage complet (choix). */
  const apercu = i => (i === null ? vueEnsemble() : peindreProjet("carte-proj", DATA.projets[i]));
  const choisir = i => {
    sel = i;
    boutons().forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.i === i)));
    if (i === null) {
      vueEnsemble();
      history.replaceState(null, "", "/projets/" + (prov ? "?p=" + encodeURIComponent(prov) : ""));
      return;
    }
    peindreProjet("carte-proj", DATA.projets[i]);
    const f = $("#pfiche");
    f.innerHTML = fiche(DATA.projets[i]);
    f.classList.add("pfi--on");
    f.scrollTop = 0;
    history.replaceState(null, "", "/projets/?projet=" + i);
  };
  const draw = () => {
    const m = plat(mots).split(/\s+/).filter(Boolean);
    let n = 0;
    boutons().forEach(b => {
      const i = +b.dataset.i,
        p = DATA.projets[i];
      const ok =
        (theme === "Tous" || p.th === theme) &&
        (!prov || p.nat || (p.prov || []).includes(prov)) &&
        m.every(x => txt[i].includes(x));
      b.parentElement.hidden = !ok;
      n += ok;
    });
    $("#pvide").hidden = n > 0;
    plist.classList.toggle("vide", n === 0);
    $("#count").innerHTML =
      `${n} mandat${n > 1 ? "s" : ""}` +
      (prov ? ` · ${esc(prov)}<a href="/projets/" data-clr="p">Retirer la province</a>` : "");
    if (sel !== null && !visibles().includes(sel)) sel = null;
    choisir(sel);
  };
  plist.addEventListener("click", e => {
    const b = e.target.closest(".px");
    if (!b) return;
    const i = +b.dataset.i;
    choisir(sel === i ? null : i);
    /* Sur petit écran, la carte est au-dessus de la liste : on y remonte. */
    if (sel !== null && matchMedia("(max-width: 899px)").matches)
      document.querySelector(".pexp-carte").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  plist.addEventListener("mouseover", e => {
    const b = e.target.closest(".px");
    if (b && matchMedia("(hover: hover)").matches) apercu(+b.dataset.i);
  });
  plist.addEventListener("mouseleave", () => {
    if (matchMedia("(hover: hover)").matches)
      sel === null ? vueEnsemble() : peindreProjet("carte-proj", DATA.projets[sel]);
  });
  $("#pfiche").addEventListener("click", e => {
    if (e.target.closest("#pfi-x")) choisir(null);
  });
  $("#pq").addEventListener("input", e => {
    mots = e.target.value;
    draw();
  });
  $("#pills").addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    document.querySelectorAll("#pills .pchip").forEach(x => {
      x.classList.toggle("on", x === b);
      x.setAttribute("aria-pressed", String(x === b));
    });
    theme = b.dataset.t;
    draw();
  });
  document.querySelectorAll(".bloc[data-t]").forEach(b =>
    b.addEventListener("click", e => {
      e.preventDefault();
      const pill = [...document.querySelectorAll("#pills .pchip")].find(x => x.dataset.t === b.dataset.t);
      if (pill) pill.click();
      document.getElementById("references").scrollIntoView({ behavior: "smooth", block: "start" });
    })
  );
  $("#count").addEventListener("click", e => {
    const a = e.target.closest("[data-clr]");
    if (!a) return;
    e.preventDefault();
    prov = "";
    draw();
  });
  lieCarte("carte-proj", n => {
    prov = prov === n ? "" : n;
    sel = null;
    draw();
  });
  const i0 = par.get("projet");
  if (i0 !== null && DATA.projets[+i0]) sel = +i0;
  draw();
  if (sel !== null) {
    const b = plist.querySelector(`.px[data-i="${sel}"]`);
    if (b) plist.scrollTop = b.offsetTop - plist.offsetTop - 8;
  }
}
