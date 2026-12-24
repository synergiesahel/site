// Page « Notre histoire » : la carte de points qui suit la lecture. À chaque étape, les points des provinces
// concernées s'allument en onde depuis leur centre. Dessin sur <canvas>, seulement pendant une transition.
// Navigateur seulement ; les étapes gardent leur carte fixe sur écran étroit (site.css).
import { MAP } from "./carte-tchad.js";
import { FRONTIERES, SAHEL } from "./carte-voisins.js";
import { semis, pastilles } from "./scene.js";
import { $, calme } from "./outils.js";

const PAS = 14.8,
  DUREE = 520,
  RETARD = 1.15;
const doux = x => x * x * (3 - 2 * x);

/** Lance la carte ; renvoie la fonction qui l'arrête. */
export function lancerParcours() {
  const sec = $(".hi"),
    toile = sec && sec.querySelector("canvas"),
    ctx = toile && toile.getContext("2d");
  if (!ctx || !window.Path2D) return () => {};
  const scene = sec.querySelector(".hi-scene"),
    etapes = [...sec.querySelectorAll(".hi-etape")],
    an = sec.querySelector(".hi-p-an"),
    lieu = sec.querySelector(".hi-p-lieu"),
    axe = sec.querySelector(".hi-axe"),
    entete = $(".site-header"),
    grand = matchMedia("(min-width: 900px)"),
    fixe = calme(),
    st = getComputedStyle(sec),
    teinte = v => st.getPropertyValue(v).trim(),
    [[terne, vif, sahel]] = pastilles([[teinte("--sable-ombre"), teinte("--orange-clair"), teinte("--orange")]]),
    noir = teinte("--noir"),
    sable = teinte("--sable"),
    noms = Object.keys(MAP.paths),
    front = new Path2D(FRONTIERES),
    centre = n => MAP.cent[n];

  const vues = etapes.map(e => {
    const prov = e.dataset.prov ? e.dataset.prov.split("|") : [],
      reunies = "reunies" in e.dataset,
      nat = "nat" in e.dataset,
      ici = prov.length ? prov : ["N'Djaména"],
      c = ici.map(centre);
    return {
      e,
      nat,
      reunies,
      k: new Set(prov.map(n => noms.indexOf(n))),
      foyer: [0, 1].map(i => c.reduce((s, p) => s + p[i], 0) / c.length),
      noms:
        prov.length && prov.length <= 3
          ? [...prov].sort((a, b) => centre(a)[1] - centre(b)[1])
          : nat && !reunies
            ? ["N'Djaména"]
            : []
    };
  });

  let graines = [],
    L = 0,
    H = 0,
    dpr = 1,
    cam = { x: 0, y: 0, k: 1 },
    active = -1,
    t0 = 0,
    demande = 0;

  function mesurer() {
    sec.style.setProperty("--tete", `${getComputedStyle(entete).position === "sticky" ? entete.offsetHeight : 0}px`);
    if (!grand.matches) return;
    if (!graines.length) graines = semis(PAS).map(([x, y, p]) => ({ x, y, p, v: 0, de: 0, a: 0, r: 0 }));
    const r = scene.getBoundingClientRect(),
      haut = lieu.offsetTop + lieu.offsetHeight + 18,
      bas = r.height - axe.offsetTop + 18;
    [L, H] = [r.width, r.height];
    dpr = Math.min(2, window.devicePixelRatio || 1);
    toile.width = Math.round(L * dpr);
    toile.height = Math.round(H * dpr);
    const k = Math.min((L * 0.8) / MAP.w, (H - haut - bas) / MAP.h);
    cam = { k, x: (L - MAP.w * k) / 2, y: haut + (H - haut - bas - MAP.h * k) / 2 };
    peindreFond();
  }

  /* Le Sahel et les frontières autour du Tchad, en retrait : peints une fois par taille d'écran, puis recopiés. */
  const fond = document.createElement("canvas");
  function peindreFond() {
    const { x, y, k } = cam,
      c = fond.getContext("2d"),
      r = 3.4 * k;
    fond.width = toile.width;
    fond.height = toile.height;
    c.scale(dpr, dpr);
    c.translate(x, y);
    c.globalAlpha = 0.5;
    for (const [px, py] of SAHEL)
      if (x + px * k > -4 && x + px * k < L + 4) c.drawImage(sahel, px * k - r, py * k - r, 2 * r, 2 * r);
    c.globalAlpha = 0.16;
    c.scale(k, k);
    c.lineWidth = 1.2 / k;
    c.strokeStyle = sable;
    c.stroke(front);
  }

  function dessiner(t) {
    demande = 0;
    const { x, y, k } = cam,
      vue = vues[active],
      disque = (img, px, py, r) => ctx.drawImage(img, x + px * k - r, y + py * k - r, 2 * r, 2 * r);
    let encore = false;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, L, H);
    ctx.globalAlpha = 1;
    ctx.drawImage(fond, 0, 0, L, H);
    for (const g of graines) {
      const q = fixe ? 1 : Math.min(1, Math.max(0, (t - t0 - g.r) / DUREE));
      g.v = g.de + (g.a - g.de) * doux(q);
      if (q < 1) encore = true;
      const bond = fixe || g.a <= g.de ? 0 : Math.sin(Math.PI * q) * 0.16;
      ctx.globalAlpha = 1 - g.v * 0.9;
      disque(terne, g.x, g.y, PAS * k * 0.25);
      if (g.v > 0.01) {
        ctx.globalAlpha = g.v;
        disque(vif, g.x, g.y, PAS * k * (0.25 + 0.16 * g.v + bond));
      }
    }
    const p = fixe ? 1 : Math.min(1, Math.max(0, (t - t0) / 900));
    if (p < 1) encore = true;
    ctx.globalAlpha = doux(p);
    if (vue.reunies)
      noms.forEach(n => {
        const c = centre(n),
          r = 11 * k + 3;
        ctx.fillStyle = noir;
        ctx.beginPath();
        ctx.arc(x + c[0] * k, y + c[1] * k, r + 4, 0, 7);
        ctx.fill();
        disque(vif, c[0], c[1], r);
      });
    ctx.font = `600 15px ${st.fontFamily}`;
    ctx.textBaseline = "middle";
    ctx.lineJoin = "round";
    /* Noms du haut vers le bas, chacun au moins 20 px sous le précédent. */
    let dessus = -99;
    vue.noms.forEach(n => {
      const c = centre(n),
        l = ctx.measureText(n).width,
        px = x + c[0] * k,
        py = y + c[1] * k,
        gauche = px + 16 + l > L - 12,
        yt = Math.max(py, dessus + 20);
      dessus = yt;
      /* Province plus petite que la trame (N'Djaména) : un disque la remplace. */
      if (vue.k.size && !graines.some(g => noms[g.p] === n)) disque(vif, c[0], c[1], 15);
      ctx.strokeStyle = noir;
      ctx.lineWidth = 7;
      ctx.strokeText(n, gauche ? px - 22 - l : px + 22, yt);
      ctx.fillStyle = "#fff";
      ctx.fillText(n, gauche ? px - 22 - l : px + 22, yt);
      ctx.beginPath();
      ctx.arc(px, py, 6, 0, 7);
      ctx.lineWidth = 5;
      ctx.stroke();
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    if (encore) demande = requestAnimationFrame(dessiner);
  }
  const redessiner = () => {
    if (!demande && grand.matches) demande = requestAnimationFrame(dessiner);
  };

  function choisir(i) {
    if (i === active) return;
    active = i;
    const v = vues[i];
    an.textContent = v.e.querySelector(".hi-lieu b").textContent;
    lieu.textContent = v.e.querySelector(".hi-lieu span").textContent;
    ["--d", "--l"].forEach(p => axe.style.setProperty(p, v.e.style.getPropertyValue(p)));
    etapes.forEach((e, k) => e.classList.toggle("est-la", k === i));
    t0 = performance.now();
    graines.forEach(g => {
      g.de = g.v;
      g.a = v.reunies ? 0 : v.nat ? 0.55 : v.k.has(g.p) ? 1 : 0;
      g.r = Math.hypot(g.x - v.foyer[0], g.y - v.foyer[1]) * RETARD;
    });
    redessiner();
  }
  /* Étape lue : la dernière dont le haut a passé le milieu de l'écran. */
  const suivre = () => {
    if (!grand.matches) return;
    let i = 0;
    etapes.forEach((e, k) => {
      if (e.getBoundingClientRect().top < innerHeight * 0.55) i = k;
    });
    choisir(i);
  };
  let attente = 0;
  const defil = () => {
    if (!attente)
      attente = requestAnimationFrame(() => {
        attente = 0;
        suivre();
      });
  };
  const oeil = new ResizeObserver(() => {
    mesurer();
    /* Passage d'un écran étroit à un écran large : les points viennent d'être créés, l'étape est à reprendre. */
    active = -1;
    suivre();
  });
  oeil.observe(scene);
  addEventListener("scroll", defil, { passive: true });
  return () => {
    oeil.disconnect();
    removeEventListener("scroll", defil);
    cancelAnimationFrame(demande);
    cancelAnimationFrame(attente);
  };
}
