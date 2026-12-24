// Page Impact : à côté des récits, le chiffre lu se décompose en points (une personne, un événement, un épisode).
// D'un récit à l'autre, les mêmes points se redistribuent. Navigateur seulement ; le dessin ne tourne que pendant
// une transition. Sur écran étroit et sans JavaScript, chaque récit garde sa figure fixe (pages/impact.js).
import { IMPACT } from "./pages/impact.js";
import { poserTete } from "./carte-points.js";
import { suivreLecture } from "./lecture.js";
import { pastilles } from "./scene.js";
import { $, esc, calme } from "./outils.js";

const DUREE = 900,
  RETARD = 420,
  PAS_MAX = 84,
  TITRE = 30,
  ENTRE = 20;
const doux = x => x * x * x * (x * (6 * x - 15) + 10);

/** Plus grand pas de trame pour que tous les groupes tiennent dans l x h : { pas, col }. */
function trame(groupes, l, h) {
  const libre = h - groupes.length * TITRE - (groupes.length - 1) * ENTRE;
  for (let col = Math.max(4, Math.ceil(l / PAS_MAX)); ; col++) {
    const pas = Math.min(PAS_MAX, l / col);
    if (pas < 3 || groupes.reduce((s, g) => s + Math.ceil(g[0] / col), 0) * pas <= libre) return { pas, col };
  }
}

/** Lance la figure ; renvoie la fonction qui l'arrête. */
export function lancerRecits() {
  const sec = $(".ir");
  if (!sec) return () => {};
  const etapes = [...sec.querySelectorAll(".hi-etape")],
    recits = etapes.map(e => IMPACT.find(a => a.slug === e.dataset.slug)),
    scene = sec.querySelector(".ir-scene"),
    [n, l, zone, un] = [".hi-p-an", ".hi-p-lieu", ".ir-groupes", ".ir-un"].map(s => scene.querySelector(s)),
    toile = scene.querySelector("canvas"),
    ctx = toile.getContext("2d"),
    grand = matchMedia("(min-width: 900px)"),
    st = getComputedStyle(scene),
    /* Un groupe mis en avant, un deuxième, puis le reste en retrait. */
    [teintes] = pastilles(
      [["--orange-clair", "--orange", "--on-dark-muted"].map(v => st.getPropertyValue(v).trim())],
      96
    );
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

  function montrer(a, net) {
    const g = a.points ? a.points.g : [];
    n.textContent = a.une.n;
    l.textContent = a.une.l;
    un.textContent = a.points ? a.points.u : "";
    const haut = l.offsetTop + l.offsetHeight + 28,
      x0 = n.offsetLeft,
      large = L - 2 * x0,
      { pas, col } = trame(g, large, un.offsetTop - 20 - haut),
      cibles = [];
    let y = haut;
    zone.innerHTML = g
      .map(([nb, nom, v], j) => {
        const ligne = `<p style="top:${Math.round(y)}px;left:${x0}px"><b>${esc(v || nb.toLocaleString("fr-FR"))}</b> ${esc(nom)}</p>`,
          teinte = teintes[Math.min(2, j)];
        y += TITRE;
        for (let i = 0; i < nb; i++)
          cibles.push([x0 + pas * ((i % col) + 0.5), y + pas * (Math.floor(i / col) + 0.5), pas * 0.36, teinte]);
        y += Math.ceil(nb / col) * pas + ENTRE;
        return ligne;
      })
      .join("");
    /* Points en trop : ils se réduisent sur place. Points manquants : ils naissent là où un autre se trouve. */
    const avant = points.length;
    t0 = performance.now();
    points = Array.from({ length: Math.max(avant, cibles.length) }, (_, i) => {
      const c = cibles[i],
        s = avant ? points[i] || points[(i * 7) % avant] : null,
        [x, yy, r, teinte] = c || [s.x, s.y, 0, s.c1];
      return {
        x0: s ? s.x : x,
        y0: s ? s.y : yy,
        r0: points[i] ? s.r : 0,
        c0: s ? s.c1 : teinte,
        x1: x,
        y1: yy,
        r1: r,
        c1: teinte,
        d: net ? -DUREE : ((i * 61) % 97) * (RETARD / 97)
      };
    });
    if (!demande) demande = requestAnimationFrame(dessiner);
  }
  function choisir(i, net) {
    if (i === active) return;
    active = i;
    etapes.forEach((x, k) => x.classList.toggle("est-la", k === i));
    montrer(recits[i], net || calme());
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
