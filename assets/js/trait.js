// Un trait de points relie deux sections : au repos il se devine, puis il s'allume avec la lecture, et un point vif marque
// où l'on en est. Il peut passer derrière un panneau fixe. Navigateur seulement ; réutilisable sur toute page :
//   <div class="tc" data-trait="aller"><canvas></canvas></div>, puis lancerTraits() après l'affichage.
import { SEUIL } from "./lecture.js";
import { pastilles } from "./scene.js";
import { calme } from "./outils.js";

const PAS = 13;
const borne = x => Math.min(1, Math.max(0, x));

/* Tracés, en fractions de la largeur (l) et de la hauteur (h) du bloc ; x : abscisse de l'échelle de lecture, f : celle
   du titre qui suit, en pixels.
   Chaque tracé est une suite de courbes de Bézier : départ, puis [contrôle, contrôle, arrivée]. */
const TRACES = {
  /* De l'ouverture, un aller derrière le panneau, puis le retour jusqu'en haut de l'échelle. */
  aller: (l, h, x) => [
    [l * 0.3, 0],
    [l * 0.3, h * 0.34, l * 0.5, h * 0.26, l * 0.74, h * 0.26],
    [l * 0.98, h * 0.26, l * 0.98, h * 0.62, l * 0.72, h * 0.62],
    [l * 0.4, h * 0.62, x, h * 0.5, x, h]
  ],
  /* Du bas de l'échelle, la largeur de la page, puis le début de la section suivante. */
  retour: (l, h, x, f) => [
    [x, 0],
    [x, h * 0.42, l * 0.3, h * 0.34, l * 0.6, h * 0.34],
    [l * 0.96, h * 0.34, l * 0.96, h * 0.7, l * 0.6, h * 0.7],
    [l * 0.3, h * 0.7, f, h * 0.62, f, h - 28]
  ],
  /* Une descente en deux lacets, de droite à gauche. */
  lacet: (l, h, x, f) => [
    [l * 0.82, 0],
    [l * 0.82, h * 0.5, l * 0.62, h * 0.44, l * 0.46, h * 0.44],
    [l * 0.24, h * 0.44, f, h * 0.5, f, h - 28]
  ]
};

/** Points à intervalle régulier le long d'un tracé : [[x, y]]. */
export function semer(trace, pas = PAS) {
  const [depart, ...courbes] = trace,
    out = [depart];
  let [x0, y0] = depart,
    [px, py] = depart,
    reste = pas;
  for (const [x1, y1, x2, y2, x3, y3] of courbes) {
    for (let k = 1; k <= 160; k++) {
      const t = k / 160,
        u = 1 - t,
        x = u * u * u * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3,
        y = u * u * u * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3;
      let d = Math.hypot(x - px, y - py);
      while (d >= reste) {
        const f = reste / d;
        px += (x - px) * f;
        py += (y - py) * f;
        out.push([px, py]);
        d -= reste;
        reste = pas;
      }
      reste -= d;
      [px, py] = [x, y];
    }
    [x0, y0] = [x3, y3];
  }
  return out;
}

/** Lance les traits de la page ; renvoie la fonction qui les arrête. */
export function lancerTraits() {
  const fixe = calme(),
    arrets = [...document.querySelectorAll(".tc")].map(bloc => {
      const toile = bloc.querySelector("canvas"),
        ctx = toile.getContext("2d"),
        st = getComputedStyle(bloc),
        [[repos, vif]] = pastilles([["--tc-repos", "--tc-vif"].map(v => st.getPropertyValue(v).trim())]);
      if (!ctx) return () => {};
      let points = [],
        L = 0,
        H = 0,
        dpr = 1,
        s = fixe ? 1 : 0,
        tPrec = 0,
        demande = 0,
        visible = false;

      function dessiner(t) {
        demande = 0;
        if (!visible) return;
        const r = toile.getBoundingClientRect(),
          /* Le point vif reste vers le milieu de l'écran pendant que le bloc passe. */
          vise = fixe ? 1 : borne((innerHeight * 0.72 - r.top) / (r.height * 1.05));
        s = fixe ? 1 : s + (vise - s) * (1 - Math.exp(-Math.min(80, t - tPrec) / 130));
        tPrec = t;
        if (Math.abs(vise - s) < 0.001) s = vise;
        const tete = s * (points.length - 1);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, L, H);
        points.forEach(([x, y], i) => {
          const d = tete - i,
            passe = d >= 0 && s > 0,
            /* Derrière le point vif, les points gonflent puis reviennent à leur taille. */
            k = passe ? 2.7 + 2.2 * Math.exp(-d / 5) : 1.7;
          ctx.drawImage(passe ? vif : repos, x - k, y - k, 2 * k, 2 * k);
        });
        /* data-relais : à l'arrivée, le point vif passe à l'échelle de lecture qui suit (savoirs.js). */
        if (s > 0 && !("relais" in bloc.dataset && r.bottom < innerHeight * SEUIL)) {
          const [x, y] = points[Math.round(tete)],
            k = 7.5;
          ctx.drawImage(vif, x - k, y - k, 2 * k, 2 * k);
        }
        if (s !== vise) programmer();
      }
      const programmer = () => {
        if (!demande) demande = requestAnimationFrame(dessiner);
      };
      const oeil = new IntersectionObserver(l => {
        visible = l[l.length - 1].isIntersecting;
        programmer();
      });
      const taille = new ResizeObserver(() => {
        [L, H] = [toile.clientWidth, toile.clientHeight];
        dpr = Math.min(2, window.devicePixelRatio || 1);
        toile.width = Math.round(L * dpr);
        toile.height = Math.round(H * dpr);
        const x = parseFloat(st.getPropertyValue("--tc-x")) || 28,
          titre = bloc.parentElement.querySelector("h2");
        points = semer(TRACES[bloc.dataset.trait](L, H, x, titre.getBoundingClientRect().left + 8));
        programmer();
      });
      oeil.observe(toile);
      taille.observe(toile);
      addEventListener("scroll", programmer, { passive: true });
      return () => {
        oeil.disconnect();
        taille.disconnect();
        removeEventListener("scroll", programmer);
        cancelAnimationFrame(demande);
      };
    });
  return () => arrets.forEach(f => f());
}
