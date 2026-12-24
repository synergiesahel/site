// Page Projets : filtres des références et carte de points. La carte montre, dans cet ordre : la référence survolée,
// la référence ouverte si elle est à l'écran, le domaine en cours de lecture, sinon l'ensemble des mandats retenus.
import { DATA } from "./donnees.js";
import { cartePoints, foyer, poserTete } from "./carte-points.js";
import { $, typo, calme } from "./outils.js";

/* Recherche sans tenir compte des accents ni des majuscules. */
const plat = s =>
  String(s)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
const pluriel = (n, mot) => `${n || "no"} ${mot}${n === 1 ? "" : "s"}`;
const majuscule = t => t.charAt(0).toUpperCase() + t.slice(1);
/* Part de la trame allumée selon le nombre de mandats de la province (légende : pages/projets.js). */
const PALIERS = n => (n > 3 ? 1 : n > 1 ? 0.72 : n ? 0.45 : 0);

/** Branche les filtres et la carte ; renvoie la fonction qui les arrête. */
export function lancerReferences(q) {
  const sec = $(".rfs"),
    par = new URLSearchParams(q || ""),
    fiches = [...sec.querySelectorAll(".rf")].map(e => ({ e, p: DATA.projets[+e.dataset.i] })),
    groupes = [...sec.querySelectorAll(".rf-g")],
    puces = [...sec.querySelectorAll("#rf-th button")],
    champ = $("#rf-q"),
    choixProv = $("#rf-p"),
    textes = new Map(fiches.map(f => [f, plat([f.p.t, f.p.th, f.p.an, f.p.cl, f.p.zo, f.p.d, f.p.re].join(" "))])),
    an = sec.querySelector(".hi-p-an"),
    lieu = sec.querySelector(".hi-p-lieu"),
    cle = sec.querySelector(".rfs-cle"),
    scene = sec.querySelector(".hi-scene"),
    souris = matchMedia("(hover: hover)").matches;
  let theme = "",
    survol = null,
    survolProv = "",
    montre = "";

  const provs = p => (p.nat ? [] : p.prov || []);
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
    an.textContent = a;
    lieu.textContent = majuscule(b);
  };
  function vueReference({ p }) {
    const l = provs(p),
      partout = !!p.nat;
    ecrire(p.an, typo(l.length > 3 ? `${l.length} provinces` : p.zo === "National" ? "National coverage" : p.zo));
    cle.classList.add("est-muette");
    carte.montrer({
      force: n => (partout ? 0.55 : l.includes(n) ? 1 : 0),
      partout,
      de: foyer(l),
      noms: l.length <= 3 ? l : []
    });
  }
  function vueEnsemble(l, nom) {
    const m = l.filter(f => !f.p.produit),
      nb = n => m.filter(f => provs(f.p).includes(n)).length,
      touchees = [...new Set(m.flatMap(f => provs(f.p)))],
      nat = m.filter(f => f.p.nat).length,
      prov = choixProv.value,
      debut = nom ? `${nom}: ` : "";
    if (prov) ecrire(prov, `${debut}${pluriel(m.length, "field assignment")}`);
    else if (!touchees.length)
      ecrire(
        m.length ? "Whole country" : "",
        m.length ? `${debut}${pluriel(m.length, "assignment")} of national scope` : ""
      );
    else
      ecrire(
        pluriel(touchees.length, "province"),
        `${debut}${pluriel(m.length, "assignment")}${nat ? `, including ${nat} of national scope` : ""}`
      );
    cle.classList.toggle("est-muette", !touchees.length);
    carte.montrer({
      force: n => (touchees.length ? PALIERS(nb(n)) : m.length ? 0.55 : 0),
      partout: !touchees.length,
      de: foyer(prov ? [prov] : touchees),
      noms: prov ? [prov] : DATA.offices.map(o => [o.prov, o.c])
    });
  }
  /* Domaine lu : le dernier groupe dont le haut a passé le milieu de l'écran. */
  const groupeLu = () => {
    if (sec.getBoundingClientRect().bottom < innerHeight * 0.5) return null;
    return groupes.filter(g => !g.hidden && g.getBoundingClientRect().top < innerHeight * 0.5).pop() || null;
  };
  function suivre() {
    if (!carte) return;
    const o = ouverte(),
      r = o && o.e.getBoundingClientRect(),
      f = survol || (r && r.bottom > innerHeight * 0.2 && r.top < innerHeight * 0.8 ? o : null),
      large = getComputedStyle(scene).position === "sticky",
      g = !f && large && !theme && !champ.value && !choixProv.value ? groupeLu() : null,
      l = g ? fiches.filter(x => g.contains(x.e)) : visibles(),
      cleVue = f ? "r" + f.e.id : "e" + l.map(x => x.e.id).join() + choixProv.value;
    if (cleVue === montre) return;
    montre = cleVue;
    if (f) vueReference(f);
    else vueEnsemble(l, g && !l.every(x => x.p.produit) ? g.dataset.th : theme);
  }

  /* ===== Filtres ===== */
  const adresse = s => history.replaceState(null, "", "/en/projects/" + s);
  function filtrer() {
    const m = plat(champ.value).split(/\s+/).filter(Boolean),
      prov = choixProv.value;
    fiches.forEach(f => {
      const ok =
        (!theme || f.p.th === theme) && (!prov || provs(f.p).includes(prov)) && m.every(x => textes.get(f).includes(x));
      f.e.parentElement.hidden = !ok;
      if (!ok) f.e.open = false;
    });
    groupes.forEach(g => (g.hidden = !g.querySelector("li:not([hidden])")));
    const l = visibles(),
      produits = l.filter(f => f.p.produit).length,
      mandats = l.length - produits;
    $("#rf-compte").textContent =
      [mandats && pluriel(mandats, "assignment"), produits && pluriel(produits, "platform")]
        .filter(Boolean)
        .join(" and ") + (prov && l.length ? `, ${prov}` : "");
    $("#rf-vide").hidden = l.length > 0;
    puces.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.t === theme)));
    survol = null;
    suivre();
  }
  const choisirProvince = n => {
    choixProv.value = n;
    adresse(n ? "?p=" + encodeURIComponent(n) : "");
    filtrer();
  };
  function toutAfficher() {
    theme = "";
    champ.value = "";
    choisirProvince("");
  }
  function ouvrir(i) {
    const f = fiches.find(x => +x.e.dataset.i === i);
    if (!f) return;
    if (f.e.parentElement.hidden) toutAfficher();
    f.e.open = true;
    /* Après la fermeture de la référence précédente, qui peut déplacer la liste. */
    requestAnimationFrame(() => {
      f.e.scrollIntoView({ behavior: calme() ? "auto" : "smooth", block: "center" });
      f.e.querySelector("summary").focus({ preventScroll: true });
    });
  }

  champ.addEventListener("input", filtrer);
  choixProv.addEventListener("change", () => choisirProvince(choixProv.value));
  $("#rf-zero").addEventListener("click", () => {
    toutAfficher();
    champ.focus({ preventScroll: true });
  });
  puces.forEach(b =>
    b.addEventListener("click", () => {
      theme = b.dataset.t;
      filtrer();
    })
  );
  fiches.forEach(f => {
    f.e.addEventListener("toggle", () => {
      /* Navigateurs sans <details name> : une seule référence ouverte à la fois. */
      if (f.e.open) fiches.forEach(x => x !== f && (x.e.open = false));
      const o = ouverte();
      adresse(o ? "?projet=" + o.e.dataset.i : choixProv.value ? "?p=" + encodeURIComponent(choixProv.value) : "");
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
  document.querySelectorAll(".mx a").forEach(a =>
    a.addEventListener("click", e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      e.stopPropagation();
      ouvrir(+a.dataset.ref);
    })
  );
  /* Une province de la carte se choisit aussi à la souris ; au clavier, la liste « Province » fait de même. */
  if (carte) {
    scene.addEventListener("mousemove", e => {
      const n = carte.province(e.clientX, e.clientY) || "";
      if (n === survolProv) return;
      survolProv = n;
      scene.style.cursor = n ? "pointer" : "";
      scene.title = n
        ? `${n}: ${pluriel(fiches.filter(f => !f.p.produit && provs(f.p).includes(n)).length, "field assignment")}`
        : "";
    });
    scene.addEventListener("click", e => {
      const n = carte.province(e.clientX, e.clientY);
      if (n) choisirProvince(n === choixProv.value ? "" : n);
    });
  }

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
  if (p0) choixProv.value = p0;
  filtrer();
  if (par.has("projet")) ouvrir(+par.get("projet"));
  return () => {
    if (carte) carte.arreter();
    removeEventListener("scroll", defil);
    removeEventListener("resize", tete);
    cancelAnimationFrame(attente);
  };
}
