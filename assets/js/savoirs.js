// Page Expertises : à côté du texte, une scène fixe où les mêmes points dessinent chaque expertise à son tour (formes.js).
// La scène avance avec la lecture : le dessin se place, son geste le remplit point par point, puis ses méthodes
// s'inscrivent une à une. Son état ne dépend que de la position dans la page : un défilement rapide ne la vide jamais.
// L'échelle de gauche (.xe) porte un point qui passe d'une expertise à l'autre. Navigateur seulement.
import { DATA } from "./donnees.js";
import { forme, ordre, rayon } from "./formes.js";
import { poserTete } from "./carte-points.js";
import { lire } from "./lecture.js";
import { pastilles } from "./scene.js";
import { $, calme, esc, typo } from "./outils.js";

const DUREE = 900,
  RETARD = 320,
  /* Étape suivante appelée avant la fin de la précédente : le dessin se place d'un trait, sans rester entre deux formes. */
  VITE = 260,
  /* Le geste est complet aux deux tiers de l'étape ; les méthodes s'inscrivent dans sa seconde moitié. */
  FIN = 0.62,
  AMORCE = 0.5;
const borne = x => Math.min(1, Math.max(0, x)),
  doux = x => x * x * x * (x * (6 * x - 15) + 10);

/** Taille d'un point quand le geste en est à g, pour un point de rang o : petit avant, plus gros au passage, plein après. */
export function taille(g, o) {
  const k = borne((g * 1.16 - o) / 0.16);
  return AMORCE + (1 - AMORCE) * k + 0.5 * Math.sin(Math.PI * k);
}

/** Lance la scène et l'échelle ; renvoie la fonction qui les arrête. */
export function lancerSavoirs() {
  const sec = $(".xs");
  if (!sec) return () => {};
  const etapes = [...sec.querySelectorAll(".hi-etape")],
    savoirs = etapes.map(e => DATA.expertises.find(x => x.s === e.dataset.slug)),
    scene = sec.querySelector(".xs-scene"),
    nom = scene.querySelector(".xs-nom"),
    outils = scene.querySelector(".xs-outils"),
    echelle = sec.querySelector(".xe"),
    liens = [...echelle.querySelectorAll("a")],
    lu = echelle.querySelector(".xe-lu"),
    toile = scene.querySelector("canvas"),
    ctx = toile.getContext("2d"),
    grand = matchMedia("(min-width: 900px)"),
    fixe = calme(),
    st = getComputedStyle(scene),
    [[terne, vif]] = pastilles([["--on-dark-muted", "--orange-clair"].map(v => st.getPropertyValue(v).trim())], 64);
  if (!ctx) return () => {};
  let points = [],
    active = -1,
    L = 0,
    H = 0,
    dpr = 1,
    t0 = -Infinity,
    duree = DUREE,
    tPrec = 0,
    geste = 1,
    vise = 1,
    demande = 0,
    attente = 0;

  function dessiner(t) {
    demande = 0;
    let encore = false;
    /* Le geste rattrape la lecture en douceur. */
    geste = fixe ? vise : geste + (vise - geste) * (1 - Math.exp(-Math.min(80, t - tPrec) / 120));
    tPrec = t;
    if (Math.abs(vise - geste) < 0.002) geste = vise;
    else encore = true;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, L, H);
    for (const p of points) {
      const q = borne((t - t0 - p.d) / duree),
        k = doux(q),
        f = taille(geste, p.o);
      if (q < 1) encore = true;
      p.x = p.x0 + (p.x1 - p.x0) * k;
      p.y = p.y0 + (p.y1 - p.y0) * k;
      p.r = p.r0 + (p.r1 * f - p.r0) * k;
      p.c = k < 0.5 ? p.c0 : p.vif && f > (1 + AMORCE) / 2 ? vif : terne;
      if (p.r > 0.2) ctx.drawImage(p.c, p.x - p.r, p.y - p.r, 2 * p.r, 2 * p.r);
    }
    if (encore) programmer();
    else points = points.filter(p => p.r1 > 0);
  }
  const programmer = () => {
    if (!demande) demande = requestAnimationFrame(dessiner);
  };

  function montrer(e, net) {
    nom.innerHTML = `<span class="mot"><span>${esc(typo(e.k))}</span></span>`;
    outils.innerHTML = e.tags.map(t => `<span>${esc(typo(t))}</span>`).join("");
    const haut = nom.offsetTop + nom.offsetHeight + 24,
      bas = outils.offsetTop - 28,
      cote = Math.min(L - 2 * nom.offsetLeft, bas - haut),
      x0 = (L - cote) / 2,
      y0 = haut + (bas - haut - cote) / 2,
      r = (rayon(e.s) * cote) / 100,
      rangs = ordre(e.s),
      cibles = forme(e.s).map(([x, y, v], i) => [x0 + (x * cote) / 100, y0 + (y * cote) / 100, r, v, rangs[i]]),
      avant = points.length,
      vite = performance.now() - t0 < DUREE + RETARD;
    duree = vite ? VITE : DUREE;
    t0 = performance.now();
    /* Points en trop : ils se réduisent sur place. Points manquants : ils naissent là où un autre se trouve. */
    points = Array.from({ length: Math.max(avant, cibles.length) }, (_, i) => {
      const s = avant ? points[i] || points[(i * 7) % avant] : null,
        [x, y, r1, v, o] = cibles[i] || [s.x, s.y, 0, 0, 0];
      const depart = [s ? s.x : x, s ? s.y : y, points[i] ? s.r : 0],
        c0 = s ? s.c : terne;
      /* Position posée dès maintenant : une autre expertise peut être appelée avant la première image. */
      return {
        x: depart[0],
        y: depart[1],
        r: depart[2],
        c: c0,
        x0: depart[0],
        y0: depart[1],
        r0: depart[2],
        c0,
        x1: x,
        y1: y,
        r1,
        o,
        vif: v,
        d: net ? -duree : vite ? 0 : ((i * 61) % 97) * (RETARD / 97)
      };
    });
  }

  function choisir(i, net) {
    active = i;
    liens.forEach((a, k) => (k === i ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
    lu.textContent = typo(savoirs[i].k);
    if (grand.matches && L > 0) montrer(savoirs[i], net || fixe);
  }

  function relire() {
    attente = 0;
    const l = lire(
        etapes.map(e => e.getBoundingClientRect()),
        innerHeight
      ),
      i = Math.max(0, l.i),
      change = i !== active;
    if (change) choisir(i);
    /* L'échelle : 0 à l'entrée de la première étape, n à la fin de la dernière. */
    echelle.style.setProperty("--lu", (l.i < 0 ? 0 : fixe ? l.i + 0.5 : l.i + l.q).toFixed(3));
    echelle.classList.toggle("est-lue", l.i >= 0);
    if (!grand.matches || !L) return;
    vise = fixe ? 1 : borne(l.q / FIN);
    /* Une nouvelle étape reprend le geste là où la lecture en est, sans repasser par l'ancien. */
    if (change) geste = vise;
    [...outils.children].forEach((e, k, t) =>
      e.classList.toggle("est-dit", vise >= 0.4 + (0.6 * (k + 1)) / t.length - 0.001)
    );
    programmer();
  }
  const defil = () => {
    if (!attente) attente = requestAnimationFrame(relire);
  };

  const tete = () => {
    poserTete(sec);
    defil();
  };
  poserTete(sec);
  relire();
  const oeil = new ResizeObserver(() => {
    if (!grand.matches) return;
    [L, H] = [scene.clientWidth, scene.clientHeight];
    dpr = Math.min(2, window.devicePixelRatio || 1);
    toile.width = Math.round(L * dpr);
    toile.height = Math.round(H * dpr);
    choisir(Math.max(0, active), true);
    relire();
  });
  oeil.observe(scene);
  addEventListener("scroll", defil, { passive: true });
  addEventListener("resize", tete);
  return () => {
    oeil.disconnect();
    removeEventListener("scroll", defil);
    removeEventListener("resize", tete);
    cancelAnimationFrame(demande);
    cancelAnimationFrame(attente);
  };
}
