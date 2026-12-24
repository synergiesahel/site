// Page Cartographie : trame de l'ouverture (un point par province nommée), filtres du registre, carte de points et
// exports (exports-registre.js). La carte montre le projet survolé, le projet ouvert s'il est à l'écran, sinon l'ensemble
// des projets retenus. Navigateur seulement.
import { CORDIS } from "./donnees.js";
import { MAP } from "./carte-tchad.js";
import { cartePoints, foyer, poserTete } from "./carte-points.js";
import { lierExports } from "./exports-registre.js";
import { $, calme, esc, typo } from "./outils.js";

const PROVINCES = Object.keys(MAP.paths);
const plat = s =>
  String(s || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
const pluriel = (n, mot) => `${n || "aucun"} ${mot}${n > 1 ? "s" : ""}`;
const majuscule = t => t.charAt(0).toUpperCase() + t.slice(1);
export const nomProjet = p => p.s || p.t;
/** Provinces nommées par la source ; vide pour un programme national ou régional. */
export const provs = p => (p.nat ? [] : p.prov || []);
/** Nombre de projets par valeur : [[valeur, nombre]], du plus grand au plus petit. */
export const compter = (l, f) => {
  const m = new Map();
  l.forEach(p => f(p).forEach(k => m.set(k, (m.get(k) || 0) + 1)));
  return [...m].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "fr"));
};
/** Liste de points : une ligne par valeur, un point par projet. */
export const lignes = l =>
  `<ul class="rg-lignes">${l.map(([k, n]) => `<li><span>${esc(k)}</span><i style="--n:${n}"></i><b>${n}</b></li>`).join("")}</ul>`;

const PALIERS = n => (n > 3 ? 1 : n > 1 ? 0.72 : n ? 0.45 : 0);

/* ===== Ouverture : la trame suit le domaine choisi et le projet survolé ===== */
function lancerTrame(ouvrir) {
  const t = $(".tm"),
    boutons = [...t.querySelectorAll(".tm-dom button")],
    cols = [...t.querySelectorAll(".tm-col")].map(e => ({ e, p: CORDIS[+e.dataset.i] })),
    comptes = [...t.querySelectorAll(".tm-prov b")],
    fiche = t.querySelector(".tm-fiche"),
    repos = fiche.innerHTML;
  let domaine = "";
  const retenu = p => !domaine || p.dm.includes(domaine);
  function peindre() {
    boutons.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.t === domaine)));
    cols.forEach(c => c.e.classList.toggle("est-loin", !retenu(c.p)));
    comptes.forEach(b => {
      const n = cols.filter(c => retenu(c.p) && provs(c.p).includes(b.dataset.p)).length;
      b.textContent = n || "";
    });
  }
  boutons.forEach(b =>
    b.addEventListener("click", () => {
      domaine = domaine === b.dataset.t ? "" : b.dataset.t;
      peindre();
    })
  );
  cols.forEach(({ e, p }) => {
    e.addEventListener("mouseenter", () => {
      const l = provs(p);
      fiche.innerHTML = `<b>${esc(nomProjet(p))}</b><span>${esc(p.b.join(", "))}</span><span>${esc(typo(p.nat ? "Couverture nationale ou régionale" : l.length > 4 ? `${l.length} provinces` : l.join(", ")))}</span>`;
    });
    e.addEventListener("mouseleave", () => (fiche.innerHTML = repos));
    e.addEventListener("click", () => ouvrir(+e.dataset.i));
  });
}

/** Branche la page ; renvoie la fonction qui l'arrête. */
export function lancerRegistre(q) {
  const sec = $(".rfs"),
    par = new URLSearchParams(q || ""),
    fiches = [...sec.querySelectorAll(".rf")].map(e => ({ e, i: +e.dataset.i, p: CORDIS[+e.dataset.i] })),
    groupes = [...sec.querySelectorAll(".rf-g")],
    puces = [...sec.querySelectorAll("#cx-d button")],
    [champ, bailleur, province, statut] = ["#cx-q", "#cx-b", "#cx-pv", "#cx-st"].map($),
    textes = new Map(
      fiches.map(f => {
        const { s, t, d, op, zo, c, b, ty, dm } = f.p;
        return [f, plat([s, t, d, op, zo, c, b.join(" "), ty, dm.join(" ")].join(" "))];
      })
    ),
    haut = sec.querySelector(".hi-p-an"),
    lieu = sec.querySelector(".hi-p-lieu"),
    cle = sec.querySelector(".rfs-cle"),
    scene = sec.querySelector(".hi-scene"),
    souris = matchMedia("(hover: hover)").matches;
  let domaine = "",
    survol = null,
    survolProv = "",
    montre = "";
  const visibles = () => fiches.filter(f => !f.e.parentElement.hidden);
  const ouverte = () => fiches.find(f => f.e.open && !f.e.parentElement.hidden);

  /* ===== Carte ===== */
  const tete = () => poserTete(sec);
  tete();
  const carte = cartePoints(scene, {
    marges: r => ({ haut: lieu.offsetTop + lieu.offsetHeight + 14, bas: r.height - cle.offsetTop + 14 }),
    pret() {
      montre = "";
      suivre();
    }
  });
  const ecrire = (a, b) => {
    haut.textContent = a;
    lieu.textContent = b;
  };
  function vueProjet({ p }) {
    const l = provs(p),
      partout = !!p.nat;
    ecrire(
      p.st,
      nomProjet(p).length > 60
        ? partout
          ? "Couverture nationale ou régionale"
          : typo(p.zo || "Provinces non nommées par la source")
        : `${nomProjet(p)} : ${partout ? "couverture nationale ou régionale" : l.length > 3 ? typo(`${l.length} provinces`) : l.join(", ") || "provinces non nommées par la source"}`
    );
    cle.classList.add("est-muette");
    carte.montrer({
      force: n => (partout ? 0.55 : l.includes(n) ? 1 : 0),
      partout,
      de: foyer(l),
      noms: l.length <= 3 ? l : []
    });
  }
  function vueEnsemble(l) {
    const nb = n => l.filter(f => provs(f.p).includes(n)).length,
      touchees = PROVINCES.filter(nb),
      nat = l.filter(f => f.p.nat).length,
      prov = province.value;
    if (prov)
      ecrire(
        prov,
        majuscule(
          `${pluriel(nb(prov), "projet")} ${nb(prov) > 1 ? "nomment" : nb(prov) ? "nomme" : "ne nomme"} cette province`
        )
      );
    else
      ecrire(
        touchees.length ? pluriel(touchees.length, "province") : "",
        majuscule(
          `${pluriel(l.length, "projet")}${nat && nat < l.length ? `, dont ${nat} de portée nationale ou régionale` : ""}`
        )
      );
    cle.classList.toggle("est-muette", !touchees.length);
    const tete3 = [...touchees].sort((a, b) => nb(b) - nb(a)).slice(0, 3);
    carte.montrer({
      force: n => (touchees.length ? PALIERS(nb(n)) : nat ? 0.55 : 0),
      partout: !touchees.length,
      de: foyer(prov ? [prov] : touchees),
      noms: prov ? [prov] : tete3.map(n => [n, `${n}, ${nb(n)}`])
    });
  }
  function suivre() {
    if (!carte) return;
    const o = ouverte(),
      r = o && o.e.getBoundingClientRect(),
      f = survol || (r && r.bottom > innerHeight * 0.2 && r.top < innerHeight * 0.8 ? o : null),
      l = visibles(),
      cleVue = f ? "r" + f.i : "e" + l.map(x => x.i).join() + province.value;
    if (cleVue === montre) return;
    montre = cleVue;
    if (f) vueProjet(f);
    else vueEnsemble(l);
  }

  /* ===== Province choisie : domaines et bailleurs des projets qui la nomment ===== */
  function lireProvince(n) {
    const box = $("#cx-prov");
    box.hidden = !n;
    if (!n) return;
    const l = CORDIS.filter(p => provs(p).includes(n)),
      nat = CORDIS.filter(p => p.nat).length;
    const nomment =
      l.length > 1 ? `${l.length} projets nomment` : l.length ? "un projet nomme" : "aucun projet ne nomme";
    box.innerHTML =
      `<p><b>${esc(n)}</b> : ${esc(typo(`${nomment} cette province. ${nat} programmes nationaux ou régionaux ${l.length ? "s'y ajoutent" : "la couvrent en principe"}.`))}</p>` +
      (l.length
        ? `<div><h4>Domaines</h4>${lignes(compter(l, p => p.dm))}</div><div><h4>Bailleurs</h4>${lignes(compter(l, p => p.b).slice(0, 6))}</div>`
        : "");
  }

  /* ===== Filtres ===== */
  const adresse = s => history.replaceState(null, "", "/cartographie/" + s);
  function filtrer() {
    const m = plat(champ.value).split(/\s+/).filter(Boolean),
      prov = province.value;
    fiches.forEach(f => {
      const { p } = f,
        ok =
          (!domaine || p.dm.includes(domaine)) &&
          (!bailleur.value || p.b.includes(bailleur.value)) &&
          (!statut.value || p.st === statut.value) &&
          (!prov || p.nat || provs(p).includes(prov)) &&
          m.every(x => textes.get(f).includes(x));
      f.e.parentElement.hidden = !ok;
      if (!ok) f.e.open = false;
    });
    groupes.forEach(g => {
      const n = g.querySelectorAll("li:not([hidden])").length;
      g.hidden = !n;
      g.querySelector(".rf-gd").textContent = pluriel(n, "projet");
    });
    const n = visibles().length;
    $("#cx-count").textContent = majuscule(pluriel(n, "projet")) + (prov && n ? `, ${prov}` : "");
    $("#cx-vide").hidden = n > 0;
    $("#cx-exp").hidden = !n;
    puces.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.t === domaine)));
    lireProvince(prov);
    survol = null;
    suivre();
  }
  const choisirProvince = n => {
    province.value = n;
    adresse(n ? "?p=" + encodeURIComponent(n) : "");
    filtrer();
  };
  function toutAfficher() {
    domaine = "";
    champ.value = bailleur.value = statut.value = "";
    choisirProvince("");
  }
  function ouvrir(i) {
    const f = fiches.find(x => x.i === i);
    if (!f) return;
    if (f.e.parentElement.hidden) toutAfficher();
    f.e.open = true;
    /* Après la fermeture de la fiche précédente, qui peut déplacer la liste. */
    requestAnimationFrame(() => {
      f.e.scrollIntoView({ behavior: calme() ? "auto" : "smooth", block: "start" });
      f.e.querySelector("summary").focus({ preventScroll: true });
    });
  }
  [champ, bailleur, statut].forEach(e => e.addEventListener("input", filtrer));
  province.addEventListener("change", () => choisirProvince(province.value));
  $("#cx-raz").addEventListener("click", () => {
    toutAfficher();
    champ.focus({ preventScroll: true });
  });
  puces.forEach(b =>
    b.addEventListener("click", () => {
      domaine = b.dataset.t;
      filtrer();
    })
  );
  fiches.forEach(f => {
    f.e.addEventListener("toggle", () => {
      /* Navigateurs sans <details name> : une seule fiche ouverte à la fois. */
      if (f.e.open) fiches.forEach(x => x !== f && (x.e.open = false));
      const o = ouverte();
      adresse(o ? "?projet=" + o.i : province.value ? "?p=" + encodeURIComponent(province.value) : "");
      suivre();
    });
    if (!souris) return;
    f.e.addEventListener("mouseenter", () => {
      survol = f;
      suivre();
    });
    f.e.addEventListener("mouseleave", () => {
      survol = null;
      suivre();
    });
  });
  /* Une province de la carte se choisit aussi à la souris ; au clavier, la liste « Province » fait de même. */
  if (carte) {
    const nb = n => visibles().filter(f => provs(f.p).includes(n)).length;
    scene.addEventListener("mousemove", e => {
      const n = carte.province(e.clientX, e.clientY) || "";
      if (n === survolProv) return;
      survolProv = n;
      scene.style.cursor = n ? "pointer" : "";
      scene.title = n ? `${n} : ${pluriel(nb(n), "projet")}` : "";
    });
    scene.addEventListener("click", e => {
      const n = carte.province(e.clientX, e.clientY);
      if (n) choisirProvince(n === province.value ? "" : n);
    });
  }
  lancerTrame(ouvrir);
  lierExports(() => ({
    projets: visibles().map(f => f.p),
    province: province.value,
    titre:
      [domaine, bailleur.value, statut.value, champ.value.trim() && `« ${champ.value.trim()} »`]
        .filter(Boolean)
        .join(" · ") || "Tous les projets"
  }));

  let attente = 0;
  const defil = () => {
    if (!attente)
      attente = requestAnimationFrame(() => {
        attente = 0;
        suivre();
      });
  };
  addEventListener("scroll", defil, { passive: true });
  addEventListener("resize", tete);

  const p0 = par.get("p");
  if (p0) province.value = p0;
  filtrer();
  if (par.has("projet")) ouvrir(+par.get("projet"));
  return () => {
    if (carte) carte.arreter();
    removeEventListener("scroll", defil);
    removeEventListener("resize", tete);
    cancelAnimationFrame(attente);
  };
}
