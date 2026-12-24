// Ouverture de l'accueil : les mêmes points forment la carte du Tchad, un tableau de données, un graphique puis un
// rapport, au rythme du défilement. Dessin sur <canvas>, sans bibliothèque. Navigateur seulement.
//
// Cinq états, de 0 (carte sur fond sombre) à 4 (rapport). Chaque point a une position, une taille et une teinte par
// état ; entre deux états il va de l'une à l'autre avec un léger retard propre, en courbe. La section crème qui monte
// sous les points les fait changer de couleur là où elle passe.
import { MAP } from "./carte-tchad.js";
import { SAHEL, VILLES } from "./carte-voisins.js";
import { DATA } from "./donnees.js";
import { $, calme } from "./outils.js";

/* Mandats propres à la province n, hors programmes nationaux. */
const local = n => DATA.projets.filter(p => !p.nat && (p.prov || []).includes(n));

const borne = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const doux = x => x * x * (3 - 2 * x);
/* Suite pseudo-aléatoire fixe : la scène est la même à chaque visite. */
const hasard = n => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
/* Teintes des points (variables de site.css) : base, accent, discret, bande du Sahel ; sur fond sombre puis sur fond crème. */
const TEINTES = [
  ["--sable", "--orange-clair", "--sable-ombre", "--orange"],
  ["--brun-2", "--orange", "--sable-moyen", "--orange"]
];
/* Écrans où le texte passe sous la carte ; même condition que « Ouverture sur écran étroit » dans site.css. */
const ETROIT = "(max-width: 599px), (max-width: 899px) and (orientation: portrait)";
const BASE = 0,
  ACCENT = 1,
  DISCRET = 2,
  BANDE = 3;
const TAU = Math.PI * 2;
const SAHEL_OUEST = Math.min(...SAHEL.map(p => p[0]));

/** Points de la carte, sur une grille en quinconce de pas p : [x, y, indice de province]. */
export function semis(p) {
  const c = document.createElement("canvas").getContext("2d"),
    formes = Object.values(MAP.paths).map(d => new Path2D(d)),
    dans = (x, y) => formes.findIndex(f => c.isPointInPath(f, x, y)),
    out = [];
  for (let l = 0, y = p / 2; y < MAP.h; l++, y += p * 0.866)
    for (let x = l % 2 ? p : p / 2; x < MAP.w; x += p) {
      let k = dans(x, y);
      /* Fente entre deux contours de provinces : le point revient à la province de gauche. */
      if (k < 0 && dans(x + 4, y) >= 0) k = dans(x - 4, y);
      if (k >= 0) out.push([x, y, k]);
    }
  return out;
}

/* Tableau de données : lignes de réponses en colonnes de largeurs inégales, quelques valeurs à vérifier. */
function etatTableau(n, b) {
  const col = [7, 5, 8, 5, 6, 5],
    ecart = 1.7,
    larg = col.reduce((s, x) => s + x, 0),
    unites = larg + ecart * (col.length - 1),
    lignes = Math.ceil(n / larg),
    p = Math.min(b.w / unites, b.h / (lignes + 2)),
    x0 = b.x + (b.w - p * unites) / 2,
    y0 = b.y + (b.h - p * (lignes + 1.4)) / 2,
    pts = [];
  for (let l = 0; pts.length < n; l++) {
    let x = x0;
    col.forEach((w, c) => {
      const long = l === 0 ? w : Math.ceil(w * (0.45 + 0.55 * hasard(l * 31 + c * 7))),
        alerte = l > 1 && hasard(l * 17 + c * 53) > 0.955;
      for (let k = 0; k < w && pts.length < n; k++) {
        pts.push([
          x + p * (k + 0.5),
          y0 + p * (l + 0.5 + (l ? 0.9 : 0)),
          k < long ? p * (l ? 0.3 : 0.4) : p * 0.12,
          k >= long ? DISCRET : alerte ? ACCENT : BASE
        ]);
      }
      x += p * (w + ecart);
    });
  }
  pts.haut = y0 + p * 1.9;
  pts.bas = y0 + p * (lignes + 1.4);
  return pts;
}

/* Graphique : mandats de terrain par province, du plus grand nombre au plus petit. Un paquet de points par mandat. */
function etatBarres(n, b, semence, etroit) {
  const noms = Object.keys(MAP.paths),
    rangs = noms.map((nom, k) => [nom, k, local(nom).length]).sort((a, c) => c[2] - a[2] || a[0].localeCompare(c[0])),
    total = rangs.reduce((s, r) => s + r[2], 0),
    max = rangs[0][2],
    lab = etroit ? 112 : 138,
    ligne = b.h / rangs.length,
    haut = etroit ? 2 : 3,
    p = Math.min((ligne * 0.78) / haut, (b.w - lab) / (max * 6.6)),
    cols = Math.max(2, Math.min(6, Math.floor(n / total / haut))),
    pas = p * (cols + 0.6),
    pts = new Array(n),
    libres = [],
    parProv = noms.map(() => []);
  semence.forEach((s, i) => parProv[s[2]].push(i));
  const besoins = [];
  rangs.forEach(([, k, m], r) => {
    const places = [];
    for (let j = 0; j < m; j++)
      for (let c = 0; c < cols; c++)
        for (let h = 0; h < haut; h++)
          places.push([
            b.x + lab + j * pas + (c + 0.5) * p,
            b.y + r * ligne + ligne / 2 + (h - (haut - 1) / 2) * p,
            p * 0.36,
            r < 5 ? ACCENT : BASE
          ]);
    /* Les points d'une province vont d'abord dans la barre de cette province. */
    parProv[k].forEach(i => (places.length ? (pts[i] = places.shift()) : libres.push(i)));
    places.forEach(x => besoins.push(x));
  });
  besoins.forEach(x => {
    if (libres.length) pts[libres.pop()] = x;
  });
  libres.forEach((i, j) => (pts[i] = [b.x + lab - 9, b.y + (b.h * (j + 0.5)) / libres.length, 0.6, DISCRET]));
  pts.noms = rangs.map(([nom], r) => [nom, b.x + lab - 18, b.y + r * ligne + ligne / 2]);
  return pts;
}

/* Rapport : une page avec son titre, un petit graphique, des lignes de texte et la recommandation en orange. */
function etatRapport(n, b) {
  const h = Math.min(b.h, b.w * 1.32),
    w = h / 1.32,
    x0 = b.x + (b.w - w) / 2,
    y0 = b.y + (b.h - h) / 2,
    p = Math.sqrt((w * h) / n) * 0.62,
    pts = [],
    m = w * 0.11,
    li = w - 2 * m;
  const rang = (y, x, l, r, t) => {
    for (let a = 0; a < l; a += p) pts.push([x + a, y, r, t]);
  };
  const tour = Math.round((2 * (w + h)) / (p * 1.15));
  for (let k = 0; k < tour; k++) {
    let d = (k / tour) * 2 * (w + h);
    const q = d < w ? [d, 0] : (d -= w) < h ? [w, d] : (d -= h) < w ? [w - d, h] : [0, h - (d - w)];
    pts.push([x0 + q[0], y0 + q[1], p * 0.2, BASE]);
  }
  let y = y0 + m * 1.1;
  for (let k = 0; k < 3; k++) rang(y + k * p, x0 + m, li * 0.72, p * 0.42, BASE);
  y += p * 5;
  rang(y, x0 + m, li * 0.44, p * 0.3, BASE);
  y += p * 3.2;
  const barres = [0.35, 0.55, 0.42, 0.8, 1, 0.68],
    hb = Math.round((h * 0.17) / p);
  barres.forEach((v, k) => {
    for (let r = 0; r < Math.round(hb * v); r++)
      for (let c = 0; c < 3; c++)
        pts.push([x0 + m + k * (li / barres.length) + c * p, y + (hb - r) * p, p * 0.38, k === 4 ? ACCENT : BASE]);
  });
  y += (hb + 3) * p;
  for (let k = 0; k < 3; k++) rang(y + k * p * 1.7, x0 + m, li * [1, 0.94, 0.58][k], p * 0.42, ACCENT);
  y += p * 7.4;
  for (let k = 0; y < y0 + h - m; k++, y += p * 2.1)
    rang(y, x0 + m, li * (k % 5 === 4 ? 0.5 : 0.86 + 0.14 * hasard(k + 3)), p * 0.26, BASE);
  while (pts.length < n) {
    const s = pts[pts.length % tour];
    pts.push([s[0], s[1], 0, DISCRET]);
  }
  return pts.slice(0, n);
}

/* Un disque par teinte, dessiné une fois puis recopié : tracer les 1 600 points un par un à chaque image bloque
   l'affichage plusieurs secondes sur les machines sans carte graphique rapide. */
export function pastilles(couleurs, cote = 32) {
  return couleurs.map(l =>
    l.map(c => {
      const t = document.createElement("canvas"),
        x = t.getContext("2d");
      t.width = t.height = cote;
      x.fillStyle = c;
      x.beginPath();
      x.arc(cote / 2, cote / 2, cote / 2 - 1, 0, TAU);
      x.fill();
      return t;
    })
  );
}

/** Lance la scène ; renvoie { arreter, figer } : figer(true) arrête les mouvements qui tournent seuls. */
export function lancerScene() {
  const sec = $(".ouv"),
    toile = sec && sec.querySelector(".oz-points"),
    ctx = toile && toile.getContext("2d");
  if (!ctx || !window.Path2D) return { arreter() {}, figer() {} };
  const scene = sec.querySelector(".oz-scene"),
    svg = sec.querySelector(".oz-carte"),
    cadre = sec.querySelector(".oz-cadre"),
    pas = sec.querySelector(".oz-pas"),
    etapes = [...sec.querySelectorAll(".oz-etape")],
    regle = [...sec.querySelectorAll(".oz-regle li")],
    bouton = sec.querySelector(".oz-hero .ac-bouton"),
    etiq = sec.querySelector(".oz-etiq"),
    photos = [...sec.querySelectorAll(".oz-photo")],
    fixe = calme(),
    styles = getComputedStyle(sec),
    couleurs = TEINTES.map(l => l.map(v => styles.getPropertyValue(v).trim())),
    points = pastilles(couleurs),
    entete = $(".site-header"),
    colonne = matchMedia(ETROIT);
  sec.classList.add("prete");

  const villes = Object.entries(VILLES).map(([nom, [x, y]]) => {
      const e = document.createElement("span"),
        bureau = DATA.offices.some(o => o.c === nom);
      e.className = "oz-ville" + (bureau ? " oz-ville--bureau" : "");
      e.textContent = nom;
      etiq.append(e);
      return { nom, x, y, e, bureau };
    }),
    provinces = Object.keys(MAP.paths).map(() => {
      const e = document.createElement("span");
      e.className = "oz-prov";
      etiq.append(e);
      return e;
    });

  const legende = document.createElement("span");
  legende.className = "oz-legende";
  legende.textContent = "Field assignments by province";
  const source = document.createElement("span");
  source.className = "oz-source";
  source.textContent = "Each block of dots represents one assignment. Source: Synergie Sahel references";
  etiq.append(legende, source);

  let L = 0,
    H = 0,
    dpr = 1,
    etroit = false,
    graines = [],
    etats = [],
    carte0,
    carte1,
    ancres = [],
    haut = 0,
    pasCarte = 0;

  const projeter = ([x, y], c) => [c.x + x * c.k, c.y + y * c.k];
  function mesurer() {
    /* Hauteur réelle de l'en-tête : deux lignes sur tablette, et rien s'il défile avec la page (écrans très bas). */
    sec.style.setProperty("--tete", `${getComputedStyle(entete).position === "sticky" ? entete.offsetHeight : 0}px`);
    svg.style.transform = "";
    const r = scene.getBoundingClientRect(),
      rs = svg.getBoundingClientRect(),
      rc = cadre.getBoundingClientRect();
    L = r.width;
    H = r.height;
    /* Un nom de pays qui tomberait sous le titre, le chapô ou le bouton n'est pas affiché. */
    const textes = [...sec.querySelectorAll(".oz-titre, .oz-lede, .oz-hero .ac-bouton")].map(e =>
      e.getBoundingClientRect()
    );
    svg.querySelectorAll(".oz-voisins text").forEach(e => {
      const n = e.getBoundingClientRect();
      e.style.visibility = textes.some(
        b => n.right > b.left - 12 && n.left < b.right + 12 && n.bottom > b.top - 8 && n.top < b.bottom + 8
      )
        ? "hidden"
        : "";
    });
    etroit = colonne.matches;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    toile.width = Math.round(L * dpr);
    toile.height = Math.round(H * dpr);
    ctx.imageSmoothingQuality = "high";
    const voulu = etroit ? 19.5 : 14.8;
    if (voulu !== pasCarte) {
      pasCarte = voulu;
      graines = semis(voulu);
    }
    const n = graines.length,
      b = { x: rc.left - r.left, y: rc.top - r.top, w: rc.width, h: rc.height };
    carte0 = { x: rs.left - r.left, y: rs.top - r.top, k: rs.height / MAP.h };
    const k1 = Math.min(b.w / MAP.w, b.h / MAP.h);
    carte1 = { x: b.x + (b.w - MAP.w * k1) / 2, y: b.y + (b.h - MAP.h * k1) / 2, k: k1 };
    const bureaux = new Set(DATA.offices.map(o => Object.keys(MAP.paths).indexOf(o.prov)));
    const enCarte = (c, t) => graines.map(g => [...projeter(g, c), voulu * c.k * t(g)[0], t(g)[1]]);
    etats = [
      enCarte(carte0, () => [etroit ? 0.3 : 0.27, BASE]),
      enCarte(carte1, g => (bureaux.has(g[2]) ? [0.36, ACCENT] : [0.24, BASE])),
      etatTableau(n, b),
      etatBarres(n, b, graines, etroit),
      etatRapport(n, b)
    ];
    etats[3].noms.forEach(([nom, x, y], i) => {
      provinces[i].textContent = nom;
      provinces[i].style.transform = `translate(${x}px, ${y}px) translate(-100%, -50%)`;
    });
    legende.style.transform = `translate(${etroit ? b.x : etats[3].noms[0][1] + 18}px, ${b.y - (etroit ? 2 : 16)}px) translateY(-100%)`;
    source.style.transform = `translate(${etroit ? b.x : etats[3].noms[0][1] + 18}px, ${b.y + b.h + (etroit ? 2 : 12)}px)`;
    /* Largeur des noms de ville : les points s'effacent dessous pour qu'ils se lisent. */
    villes.forEach(v => ((v.l = v.e.offsetWidth), (v.h = v.e.offsetHeight)));
    /* Position de défilement où chaque état est en place. */
    const y0 = scrollY;
    haut = sec.getBoundingClientRect().top + y0;
    const top = parseFloat(getComputedStyle(scene).top) || 0;
    ancres = [haut - top, ...etapes.map(e => e.getBoundingClientRect().top + y0 - top)];
  }

  /* Avancement brut, puis palier : chaque état reste en place un moment avant de passer au suivant. */
  function avancement() {
    const y = scrollY;
    if (y <= ancres[0]) return 0;
    for (let i = 1; i < ancres.length; i++)
      if (y < ancres[i]) return i - 1 + doux(borne(((y - ancres[i - 1]) / (ancres[i] - ancres[i - 1]) - 0.22) / 0.6));
    return ancres.length - 1;
  }

  let s = 0,
    t0 = 0,
    arrivee = 0,
    active = -1,
    visible = true,
    demande = 0,
    dernier = 0,
    tPrec = 0,
    fige = false;
  const souris = { x: -1e4, y: -1e4 };

  /* Photos : l'une après l'autre, ouvertes depuis leur ville. */
  let vue = 0,
    vueT = 0;
  const montrerPhoto = i => {
    vue = (i + photos.length) % photos.length;
    vueT = performance.now();
    photos.forEach((p, k) => p.classList.toggle("est-la", k === vue));
  };
  const minuteur = fixe
    ? 0
    : setInterval(() => {
        if (s < 0.05 && visible && !fige && !document.hidden) montrerPhoto(vue + 1);
      }, 6000);

  /* Bande du Sahel, de l'Atlantique à la mer Rouge : elle s'allume d'ouest en est, puis sort du cadre quand la vue se
     resserre sur le Tchad. */
  function dessinerBande(t, intro, g, bord) {
    const c = { x: carte0.x + (carte1.x - carte0.x) * g, y: carte0.y + (carte1.y - carte0.y) * g };
    c.k = carte0.k + (carte1.k - carte0.k) * g;
    const force = borne(1 - s * 2.4);
    /* Vide autour du bouton : les points s'effacent à son approche. */
    const re = bouton.getBoundingClientRect(),
      rs = scene.getBoundingClientRect(),
      bx = re.left - rs.left + re.width / 2,
      by = re.top - rs.top + re.height / 2;
    ctx.globalAlpha = force;
    for (const m of SAHEL) {
      const [x, y] = projeter(m, c);
      if (x < -6 || x > L + 6 || y > bord) continue;
      const q = borne(intro * 2.6 - 0.2 - x / L);
      const loin = Math.max(Math.abs(x - bx) - re.width / 2, Math.abs(y - by) - re.height / 2);
      let r = 5.6 * c.k * doux(q) * borne((loin - 14) / 22);
      if (!fixe && !fige) {
        const o = ((t - t0) / 1000) * 330 - 900 - (m[0] - SAHEL_OUEST);
        r *= 1 + 0.55 * Math.exp(-(((((o % 4200) + 4200) % 4200) - 160) ** 2) / 26000);
      }
      if (r > 0.15) ctx.drawImage(points[0][BANDE], x - r, y - r, 2 * r, 2 * r);
    }
    ctx.globalAlpha = 1;
  }

  /* Villes, bureaux et trait qui relie la photo à son lieu. */
  function dessinerVilles(t, noms, bord) {
    const ph = photos[vue];
    noms.forEach(({ v, x, y, cible, o }, k) => {
      const sombre = y < bord;
      v.e.style.opacity = o;
      v.e.classList.toggle("sur-creme", !sombre);
      v.e.style.transform = `translate(${(x + 13).toFixed(1)}px, ${(y - v.h / 2).toFixed(1)}px)`;
      if (o <= 0) return;
      ctx.globalAlpha = o;
      ctx.fillStyle = couleurs[sombre ? 0 : 1][ACCENT];
      ctx.beginPath();
      ctx.arc(x, y, 5.5, 0, TAU);
      ctx.fill();
      if (!fixe && !fige) {
        const q = ((t / 3200 + k * 0.23) % 1) * (cible || v.bureau ? 1 : 0);
        ctx.strokeStyle = ctx.fillStyle;
        ctx.globalAlpha = o * (1 - q) * 0.8;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(x, y, 5 + q * 26, 0, TAU);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      if (cible && s < 0.3 && ph.offsetWidth) {
        const re = ph.getBoundingClientRect(),
          rs = scene.getBoundingClientRect(),
          bx = re.left - rs.left,
          by = re.top - rs.top + (etroit ? 1 : ph.firstElementChild.offsetHeight - 1),
          q = fixe ? 1 : doux(borne((t - vueT) / 700));
        ctx.strokeStyle = couleurs[0][ACCENT];
        ctx.globalAlpha = o * borne(1 - s * 4);
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(x, y);
        if (etroit) ctx.lineTo(x + (bx + ph.offsetWidth - x) * q, y + (by + 24 - y) * q);
        else {
          const long = Math.abs(by - y) + Math.abs(bx - x) || 1,
            fait = long * q,
            v1 = Math.min(fait, Math.abs(by - y));
          ctx.lineTo(x, y + Math.sign(by - y) * v1);
          if (fait > v1) ctx.lineTo(x + (fait - v1) * Math.sign(bx - x), by);
        }
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
    });
  }

  function dessiner(t) {
    demande = 0;
    if (!visible || document.hidden) return;
    const vise = fixe ? Math.round(avancement()) : avancement(),
      avant = s;
    s = fixe ? vise : s + (vise - s) * (1 - Math.exp(-Math.min(120, t - tPrec) / 105));
    tPrec = t;
    if (Math.abs(vise - s) < 0.0008) s = vise;
    const enRoute = s !== vise || avant !== s,
      intro = fixe ? 1 : borne((t - t0) / 2600),
      ambiance = !fixe && !fige && (s < 1.4 || Math.abs(s - 2) < 0.02);
    /* Hors transition, 30 images par seconde suffisent. */
    if (!enRoute && intro >= 1 && t - dernier < 30) return programmer();
    dernier = t;

    const i = Math.min(3, Math.floor(s)),
      f = s - i,
      A = etats[i],
      B = etats[i + 1],
      bord = pas.getBoundingClientRect().top - scene.getBoundingClientRect().top,
      n = graines.length;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, L, H);

    if (Math.abs(s - 2) < 0.02) arrivee = arrivee || t;
    else arrivee = 0;
    const balai = !arrivee
      ? 0
      : fixe
        ? etats[2].bas
        : etats[2].haut + (etats[2].bas - etats[2].haut) * doux(borne((t - arrivee - 250) / 2600));

    /* Place des noms de ville dans cette image. */
    const gv = doux(borne(s)),
      op = s <= 1 ? borne((intro - 0.75) * 4) : borne(1 - (s - 1) * 4),
      ph = photos[vue],
      lieu = ph && ph.dataset.ville,
      noms = villes.map(v => {
        const [x0, y0] = projeter([v.x, v.y], carte0),
          [x1, y1] = projeter([v.x, v.y], carte1);
        return {
          v,
          x: x0 + (x1 - x0) * gv,
          y: y0 + (y1 - y0) * gv,
          cible: v.nom === lieu,
          o: v.bureau ? op : op * (v.nom === lieu ? borne(1 - s * 3) : 0)
        };
      }),
      caches = noms.filter(m => m.o > 0.05);

    if (s < 0.6) dessinerBande(t, intro, gv, bord);
    for (let k = 0; k < n; k++) {
      const a = A[k],
        b = B[k],
        d = hasard(k + 1);
      let g = f <= 0 ? 0 : f >= 1 ? 1 : doux(borne(f * 1.55 - d * 0.55)),
        x = a[0] + (b[0] - a[0]) * g,
        y = a[1] + (b[1] - a[1]) * g,
        r = a[2] + (b[2] - a[2]) * g,
        c = g < 0.5 ? a[3] : b[3];
      if (g > 0 && g < 1) {
        /* Trajectoire courbe, comme portée par le vent. */
        const v = Math.sin(Math.PI * g) * (18 + 46 * hasard(k + 77));
        x += v * Math.cos(d * 5 + g * 2);
        y -= v * 0.8;
      }
      if (i === 0 && f < 1 && !fixe) {
        const force = 1 - f;
        /* Onde qui part de N'Djaména et traverse le pays. */
        const dx = graines[k][0] - 91,
          dy = graines[k][1] - 677,
          dist = Math.hypot(dx, dy),
          o = ((t - t0) / 1000) * 150 - 420 - dist,
          onde = Math.exp(-(((((o % 1100) + 1100) % 1100) - 90) ** 2) / 5200);
        if (!fige) r *= 1 + 0.85 * onde * force;
        const sx = x - souris.x,
          sy = y - souris.y,
          pr = Math.exp(-(sx * sx + sy * sy) / 3600) * force;
        r *= 1 + 1.1 * pr;
        if (pr > 0.35) c = ACCENT;
        if (intro < 1) {
          /* Arrivée : les points quittent une trame régulière pour former le pays. */
          const q = doux(borne(intro * 1.7 - (dist / 900) * 0.45 - d * 0.25)),
            col = Math.ceil(Math.sqrt((n * L) / H)),
            tx = ((k * 7919) % n) % col,
            ty = Math.floor(((k * 7919) % n) / col),
            px = ((tx + 0.5) * L) / col,
            py = ((ty + 0.5) * H) / Math.ceil(n / col),
            w = Math.sin(Math.PI * q) * 40;
          x = px + (x - px) * q + w * Math.cos(d * 6);
          y = py + (y - py) * q - w;
          r *= 0.45 + 0.55 * q;
          if (q < 0.6) c = DISCRET;
        }
      }
      if (balai && c === ACCENT && y < balai) c = BASE;
      for (const m of caches) if (x > m.x - 9 && x < m.x + 19 + m.v.l && y > m.y - 13 && y < m.y + 13) r *= 1 - m.o;
      if (r > 0.15) {
        const q = (r * 16) / 15;
        ctx.drawImage(points[y > bord ? 1 : 0][c], x - q, y - q, 2 * q, 2 * q);
      }
    }
    if (balai && balai < etats[2].bas - 1) {
      ctx.strokeStyle = couleurs[1][ACCENT];
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(cadreX(), balai);
      ctx.lineTo(cadreX() + cadre.offsetWidth, balai);
      ctx.stroke();
    }

    dessinerVilles(t, noms, bord);
    const ob = borne(1 - Math.abs(s - 3) * 3.2);
    etiq.style.setProperty("--barres", ob.toFixed(3));
    svg.style.opacity = (borne(1 - s * 3.2) * borne(intro * 2.2 - 0.6)).toFixed(3);
    if (s < 0.4) {
      const z = 1 + (carte1.k / carte0.k - 1) * gv;
      svg.style.transform = gv
        ? `translate(${(carte1.x - carte0.x) * gv}px, ${(carte1.y - carte0.y) * gv}px) scale(${z})`
        : "";
    }
    scene.style.setProperty("--pas", borne(s - 1, 0, 3).toFixed(4));
    scene.style.setProperty("--regle", borne((H * 0.72 - bord) / (H * 0.3)).toFixed(3));
    const a = Math.round(s) - 1;
    if (a !== active) {
      active = a;
      regle.forEach((e, k) => e.classList.toggle("est-la", k === a));
    }
    if (enRoute || intro < 1 || ambiance) programmer();
  }
  const cadreX = () => cadre.getBoundingClientRect().left - scene.getBoundingClientRect().left;
  const programmer = () => {
    if (!demande) demande = requestAnimationFrame(dessiner);
  };
  const remesurer = () => {
    mesurer();
    programmer();
  };
  const bouge = e => {
    const r = scene.getBoundingClientRect();
    souris.x = e.clientX - r.left;
    souris.y = e.clientY - r.top;
  };
  mesurer();
  s = fixe ? Math.round(avancement()) : avancement();
  t0 = performance.now() - (s > 0.05 ? 1e5 : 0);
  vueT = t0 + 1900;
  addEventListener("scroll", programmer, { passive: true });
  addEventListener("resize", remesurer);
  document.addEventListener("visibilitychange", programmer);
  if (matchMedia("(hover: hover)").matches && !fixe) sec.addEventListener("pointermove", bouge);
  const oeil = new IntersectionObserver(l => {
    visible = l[0].isIntersecting;
    programmer();
  });
  oeil.observe(sec);
  document.fonts?.ready.then(() => sec.isConnected && remesurer());
  programmer();
  const arreter = () => {
    cancelAnimationFrame(demande);
    clearInterval(minuteur);
    removeEventListener("scroll", programmer);
    removeEventListener("resize", remesurer);
    document.removeEventListener("visibilitychange", programmer);
    oeil.disconnect();
  };
  const figer = v => {
    fige = v;
    programmer();
  };
  return { arreter, figer };
}
