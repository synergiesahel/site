// Page Expertises : à côté du texte, les mêmes points dessinent chaque expertise à son tour (formes.js).
// Navigateur seulement ; le dessin ne tourne que pendant une transition.
import { DATA } from "./donnees.js";
import { forme, rayon } from "./formes.js";
import { poserTete } from "./carte-points.js";
import { suivreLecture } from "./lecture.js";
import { pastilles } from "./scene.js";
import { $, calme, typo } from "./outils.js";

const DUREE = 1000,
  RETARD = 380;
const doux = x => x * x * x * (x * (6 * x - 15) + 10);

/** Lance le dessin ; renvoie la fonction qui l'arrête. */
export function lancerSavoirs() {
  const sec = $(".xs");
  if (!sec) return () => {};
  const etapes = [...sec.querySelectorAll(".hi-etape")],
    savoirs = etapes.map(e => DATA.expertises.find(x => x.s === e.dataset.slug)),
    scene = sec.querySelector(".xs-scene"),
    nom = scene.querySelector(".xs-nom"),
    outils = scene.querySelector(".xs-outils"),
    toile = scene.querySelector("canvas"),
    ctx = toile.getContext("2d"),
    grand = matchMedia("(min-width: 900px)"),
    st = getComputedStyle(scene),
    [[terne, vif]] = pastilles([["--on-dark-muted", "--orange-clair"].map(v => st.getPropertyValue(v).trim())], 64);
  if (!ctx) return () => {};
  let points = [],
    active = -1,
    L = 0,
    H = 0,
    dpr = 1,
    t0 = 0,
    demande = 0;

  function dessiner(t) {
    demande = 0;
    let encore = false;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, L, H);
    for (const p of points) {
      const q = Math.min(1, Math.max(0, (t - t0 - p.d) / DUREE)),
        k = doux(q);
      if (q < 1) encore = true;
      p.x = p.x0 + (p.x1 - p.x0) * k;
      p.y = p.y0 + (p.y1 - p.y0) * k;
      p.r = p.r0 + (p.r1 - p.r0) * k;
      if (p.r > 0.2) ctx.drawImage(k < 0.5 ? p.c0 : p.c1, p.x - p.r, p.y - p.r, 2 * p.r, 2 * p.r);
    }
    if (encore) demande = requestAnimationFrame(dessiner);
    else points = points.filter(p => p.r1 > 0);
  }

  function montrer(e, net) {
    nom.textContent = typo(e.k);
    outils.textContent = typo(e.tags.join(" · "));
    const haut = nom.offsetTop + nom.offsetHeight + 24,
      bas = outils.offsetTop - 28,
      cote = Math.min(L - 2 * nom.offsetLeft, bas - haut),
      x0 = (L - cote) / 2,
      y0 = haut + (bas - haut - cote) / 2,
      r = (rayon(e.s) * cote) / 100,
      cibles = forme(e.s).map(([x, y, v]) => [x0 + (x * cote) / 100, y0 + (y * cote) / 100, r, v ? vif : terne]),
      avant = points.length;
    t0 = performance.now();
    /* Points en trop : ils se réduisent sur place. Points manquants : ils naissent là où un autre se trouve. */
    points = Array.from({ length: Math.max(avant, cibles.length) }, (_, i) => {
      const s = avant ? points[i] || points[(i * 7) % avant] : null,
        [x, y, r1, c] = cibles[i] || [s.x, s.y, 0, s.c1];
      const depart = [s ? s.x : x, s ? s.y : y, points[i] ? s.r : 0];
      /* Position posée dès maintenant : une autre expertise peut être appelée avant la première image. */
      return {
        x: depart[0],
        y: depart[1],
        r: depart[2],
        x0: depart[0],
        y0: depart[1],
        r0: depart[2],
        c0: s ? s.c1 : c,
        x1: x,
        y1: y,
        r1,
        c1: c,
        d: net ? -DUREE : ((i * 61) % 97) * (RETARD / 97)
      };
    });
    if (!demande) demande = requestAnimationFrame(dessiner);
  }
  function choisir(i, net) {
    if (i === active) return;
    active = i;
    montrer(savoirs[i], net || calme());
  }

  const tete = () => poserTete(sec);
  tete();
  const lecture = suivreLecture(etapes, () => grand.matches && L > 0, choisir);
  const oeil = new ResizeObserver(() => {
    if (!grand.matches) return;
    [L, H] = [scene.clientWidth, scene.clientHeight];
    dpr = Math.min(2, window.devicePixelRatio || 1);
    toile.width = Math.round(L * dpr);
    toile.height = Math.round(H * dpr);
    const i = active;
    active = -1;
    if (i < 0) lecture.relire();
    else choisir(i, true);
  });
  oeil.observe(scene);
  addEventListener("resize", tete);
  return () => {
    oeil.disconnect();
    lecture.arreter();
    removeEventListener("resize", tete);
    cancelAnimationFrame(demande);
  };
}
