// Mouvements de l'accueil, branchés après l'affichage : titres dont les mots montent, défilé de photos, liste des
// expertises, compteurs, rail des récits, échelle des mandats. Navigateur seulement. Rien n'est masqué sans
// JavaScript, ni quand le visiteur demande moins d'animations.
import { $, calme } from "./outils.js";
import { lancerScene } from "./scene.js";
import { lancerParcours } from "./parcours.js";
import { lancerReferences } from "./references.js";
import { lancerRecits } from "./recits.js";
import { lancerSavoirs } from "./savoirs.js";
import { lancerRelais } from "./relais.js";
import { lancerTraits } from "./trait.js";
import { lancerReseau } from "./reseau.js";
import { lancerAnnuaire } from "./annuaire.js";
import { lancerRegistre } from "./registre.js";
import { lancerContact, lancerCandidature } from "./formulaires.js";

let nettoyer = [];

/* Ajoute la classe « vu » à l'entrée dans l'écran, une seule fois. */
function guetter(sel, marge, quand) {
  const oeil = new IntersectionObserver(
    l =>
      l.forEach(x => {
        if (!x.isIntersecting) return;
        x.target.classList.add("vu");
        if (quand) quand(x.target);
        oeil.unobserve(x.target);
      }),
    { rootMargin: marge }
  );
  document.querySelectorAll(sel).forEach(e => oeil.observe(e));
  nettoyer.push(() => oeil.disconnect());
}

/* Compteur : seuls les chiffres défilent, le texte garde sa largeur. */
function compter(e) {
  const fin = e.dataset.compte,
    n = Number(fin.replace(/\D/g, "")),
    t0 = performance.now(),
    ecrire = v => fin.replace(/[\d\s  ]*\d/, v.toLocaleString("fr-FR"));
  const pas = t => {
    const k = Math.min(1, Math.max(0, (t - t0) / 1800)); // la première image peut dater d'avant t0
    e.textContent = k < 1 ? ecrire(Math.round(n * (1 - (1 - k) ** 3))) : fin;
    if (k < 1) requestAnimationFrame(pas);
  };
  requestAnimationFrame(pas);
}

/* Défilé : sept secondes par photo. Un choix à la main arrête le défilement ; le bouton le relance. */
function lancerDefile() {
  const r = $(".defile");
  if (!r) return;
  const photos = [...r.querySelectorAll(".df-photo")],
    textes = [...r.querySelectorAll(".df-texte")],
    crans = [...r.querySelectorAll(".df-cran")],
    pause = r.querySelector(".df-pause");
  let i = 0,
    arret = calme(),
    tenu = false,
    visible = false,
    reste = 7000,
    t = 0,
    attente = 0;
  const montrer = j => {
    const avant = i;
    i = (j + photos.length) % photos.length;
    photos.forEach((p, k) => {
      p.classList.toggle("est-la", k === i);
      p.classList.toggle("part", k === avant && avant !== i);
      p.toggleAttribute("aria-hidden", k !== i);
      if (k !== i) p.setAttribute("aria-hidden", "true");
      if (k === i || k === (i + 1) % photos.length) p.querySelector("img").loading = "eager";
    });
    textes.forEach((x, k) => {
      x.classList.toggle("est-la", k === i);
      x.toggleAttribute("inert", k !== i);
      if (k !== i) x.setAttribute("aria-hidden", "true");
      else x.removeAttribute("aria-hidden");
    });
    crans.forEach((c, k) => {
      if (k === i) c.setAttribute("aria-current", "true");
      else c.removeAttribute("aria-current");
      c.classList.toggle("fait", k < i);
    });
    reste = 7000;
    armer();
  };
  const armer = () => {
    clearTimeout(attente);
    const marche = !arret && !tenu && visible && !document.hidden;
    r.classList.toggle("en-marche", marche);
    r.classList.toggle("est-arrete", arret);
    pause.setAttribute("aria-label", arret ? "Relancer le défilement" : "Mettre en pause le défilement");
    if (!marche) return;
    t = performance.now();
    attente = setTimeout(() => montrer(i + 1), reste);
  };
  const tenir = v => {
    if (v === tenu) return;
    if (v && r.classList.contains("en-marche")) reste = Math.max(1200, reste - (performance.now() - t));
    tenu = v;
    armer();
  };
  crans.forEach(
    (c, k) =>
      (c.onclick = () => {
        arret = true;
        montrer(k);
      })
  );
  pause.onclick = () => {
    arret = !arret;
    reste = 7000;
    armer();
  };
  r.querySelector(".df-textes").addEventListener("mouseenter", () => tenir(true));
  r.querySelector(".df-textes").addEventListener("mouseleave", () => tenir(false));
  r.addEventListener("focusin", e => tenir(e.target.matches(":focus-visible")));
  r.addEventListener("focusout", () => tenir(false));
  /* Glisser du doigt vers la gauche ou la droite. */
  let doigt = null;
  r.addEventListener("touchstart", e => (doigt = e.touches[0]), { passive: true });
  r.addEventListener(
    "touchend",
    e => {
      const d = e.changedTouches[0].clientX - doigt.clientX,
        v = e.changedTouches[0].clientY - doigt.clientY;
      /* Un défilement de la page, même un peu en biais, ne change pas la photo. */
      if (Math.abs(d) < 48 || Math.abs(d) < 1.5 * Math.abs(v)) return;
      arret = true;
      montrer(i + (d < 0 ? 1 : -1));
    },
    { passive: true }
  );
  const oeil = new IntersectionObserver(l => {
    visible = l[0].isIntersecting;
    armer();
  });
  oeil.observe(r);
  document.addEventListener("visibilitychange", armer);
  nettoyer.push(() => {
    clearTimeout(attente);
    oeil.disconnect();
    document.removeEventListener("visibilitychange", armer);
  });
  armer();
}

/* Scènes dessinées. Le marché se joue une fois, puis l'image fixe reprend sa place, comme en pause ou hors écran.
   La piste avance tant qu'elle est à l'écran ; ses plans glissent en CSS, la moto est une image animée. */
const DUREE_MARCHE = 14000;
function lancerScenes() {
  document.querySelectorAll(".sc").forEach(s => {
    const img = s.querySelector("img"),
      source = s.querySelector("source"),
      bouton = s.querySelector(".sc-pause"),
      piste = s.matches(".sc--piste");
    let anime = false,
      arret = false,
      fini = false,
      minuteur = 0;
    const poser = v => {
      if (v === anime) return;
      anime = v;
      clearTimeout(minuteur);
      const f = v ? "" : "-fixe";
      if (source) source.srcset = `/assets/motions/marche-mobile${f}.svg`;
      img.src = piste ? `/assets/motions/piste-moto${f}.svg` : `/assets/motions/marche${f}.svg`;
      s.classList.toggle("roule", v);
      if (v && !piste) minuteur = setTimeout(finir, DUREE_MARCHE);
    };
    const finir = () => {
      fini = true;
      poser(false);
      s.classList.add("est-fini");
    };
    const oeil = new IntersectionObserver(
      l => {
        const x = l[l.length - 1];
        if (!x.isIntersecting) {
          if (anime && !piste) finir();
          poser(false);
        } else if (x.intersectionRatio >= 0.3 && !arret && !fini) {
          poser(true);
          const montrer = () => s.classList.add("vu");
          img.decode().then(montrer, montrer);
        }
      },
      { threshold: [0, 0.3] }
    );
    oeil.observe(s);
    bouton.onclick = () => {
      arret = anime;
      poser(!arret);
      etatPause(bouton, s, arret);
    };
    nettoyer.push(() => {
      clearTimeout(minuteur);
      oeil.disconnect();
    });
  });
}

/* Expertises : la ligne la plus proche du milieu de l'écran, survolée ou ciblée au clavier, appelle sa photo. */
function lierExpertises() {
  const lignes = [...document.querySelectorAll(".ex-ligne")],
    photos = [...document.querySelectorAll(".ex-photo")];
  if (!lignes.length) return;
  let i = 0,
    main = false,
    attente = false;
  const montrer = j => {
    if (j === i) return;
    photos.forEach((p, k) => {
      p.classList.toggle("est-la", k === j);
      p.classList.toggle("part", k === i);
    });
    lignes.forEach((l, k) => l.classList.toggle("est-la", k === j));
    i = j;
  };
  const suivre = () => {
    attente = false;
    if (main) return;
    let m = 1e9,
      j = i;
    lignes.forEach((l, k) => {
      const r = l.getBoundingClientRect(),
        d = Math.abs(r.top + r.height / 2 - innerHeight * 0.46);
      if (d < m) [m, j] = [d, k];
    });
    if (m < innerHeight) montrer(j);
  };
  const defil = () => {
    main = false;
    if (!attente) {
      attente = true;
      requestAnimationFrame(suivre);
    }
  };
  lignes.forEach((l, k) =>
    ["pointerenter", "focus"].forEach(e =>
      l.addEventListener(e, () => {
        main = true;
        montrer(k);
      })
    )
  );
  addEventListener("scroll", defil, { passive: true });
  nettoyer.push(() => removeEventListener("scroll", defil));
  suivre();
}

/* Rail des récits : se tire à la souris comme au doigt. */
function lierRail() {
  const r = $(".rc-rail");
  if (!r) return;
  let x = 0,
    d0 = 0,
    tire = false,
    bouge = false;
  r.addEventListener("pointerdown", e => {
    if (e.pointerType !== "mouse" || e.button) return;
    [x, d0, tire, bouge] = [e.clientX, r.scrollLeft, true, false];
  });
  const suivre = e => {
    if (!tire) return;
    if (Math.abs(e.clientX - x) > 5) {
      bouge = true;
      r.classList.add("tire");
    }
    if (bouge) r.scrollLeft = d0 - (e.clientX - x);
  };
  const lacher = () => {
    tire = false;
    r.classList.remove("tire");
    /* Le clic qui suit le glissement est ignoré, pas les suivants. */
    setTimeout(() => (bouge = false));
  };
  addEventListener("pointermove", suivre);
  addEventListener("pointerup", lacher);
  r.addEventListener("dragstart", e => e.preventDefault());
  r.addEventListener(
    "click",
    e => {
      if (bouge) {
        e.preventDefault();
        e.stopPropagation();
        bouge = false;
      }
    },
    true
  );
  nettoyer.push(() => {
    removeEventListener("pointermove", suivre);
    removeEventListener("pointerup", lacher);
  });
}

/* Mandats : repère du jour sur l'échelle des années. */
function marquerJour() {
  const m = $(".md");
  if (!m) return;
  const a = new Date(),
    p = a.getFullYear() - Number(m.dataset.debut) + (a - new Date(a.getFullYear(), 0, 1)) / 31557600000,
    n = Number(getComputedStyle(m).getPropertyValue("--n"));
  if (p < 0 || p > n) return;
  m.style.setProperty("--jour", (p / n).toFixed(4));
  m.classList.add("a-jour");
}

/* Bouton pause d'une animation : deux états, deux libellés. */
function etatPause(bouton, zone, arret) {
  zone.classList.toggle("est-arrete", arret);
  bouton.setAttribute("aria-label", arret ? "Relancer l'animation" : "Mettre en pause l'animation");
}

/* Ouverture : la scène, et le bouton qui fige l'onde, les repères des villes et la suite des photos. */
function lancerOuverture() {
  const scene = lancerScene(),
    bouton = $(".oz-pause");
  nettoyer.push(scene.arreter);
  if (!bouton) return;
  let arret = false;
  bouton.onclick = () => {
    arret = !arret;
    scene.figer(arret);
    etatPause(bouton, bouton, arret);
  };
}

/** Débranche les mouvements de la page composée affichée ; appelé par routeur.js avant chaque changement de page. */
export function quitterAccueil() {
  nettoyer.forEach(f => f());
  nettoyer = [];
}
export function lieAccueil() {
  lancerOuverture();
  lancerDefile();
  lierExpertises();
  lierRail();
  marquerJour();
  if (calme() || !("IntersectionObserver" in window)) return;
  document.documentElement.classList.add("mvt");
  lancerScenes();
  guetter(".ouv .oz-titre", "0px");
  guetter("[data-mots]", "0px 0px -6% 0px");
  guetter(".rs-bloc", "0px 0px -18% 0px", e => compter(e.querySelector("[data-compte]")));
  guetter(".md-ligne, .pl, .rc-carte, .pt, .hg-photo", "0px 0px -10% 0px");
}
export function lieHistoire() {
  nettoyer.push(lancerParcours());
  if (calme() || !("IntersectionObserver" in window)) return;
  document.documentElement.classList.add("mvt");
  guetter("[data-mots]", "0px 0px -6% 0px");
  guetter(".hi-photo, .hg-photo", "0px 0px -10% 0px");
  guetter(".hi-n", "0px 0px -12% 0px", compter);
}
export function lieProjets(q) {
  nettoyer.push(lancerReferences(q));
  if (calme() || !("IntersectionObserver" in window)) return;
  document.documentElement.classList.add("mvt");
  guetter("[data-mots]", "0px 0px -6% 0px");
  guetter(".hg-photo", "0px 0px -10% 0px");
}
export function lieImpact() {
  nettoyer.push(lancerRecits());
  if (calme() || !("IntersectionObserver" in window)) return;
  document.documentElement.classList.add("mvt");
  guetter("[data-mots]", "0px 0px -6% 0px");
  guetter(".hi-photo, .hi-fig .tr", "0px 0px -10% 0px");
}
export function lieExpertises() {
  nettoyer.push(lancerRelais(), lancerTraits(), lancerSavoirs());
  lancerDefile();
  marquerJour();
  if (calme() || !("IntersectionObserver" in window)) return;
  document.documentElement.classList.add("mvt");
  guetter("[data-mots]", "0px 0px -6% 0px");
  guetter(".xs-photo picture, .hg-photo", "0px 0px -10% 0px");
  guetter(".xs-res", "0px 0px -18% 0px", e => {
    const n = e.querySelector("[data-compte]");
    if (n) compter(n);
  });
  guetter(".xa-g", "0px 0px -10% 0px");
  guetter(".xm-e", "0px 0px -22% 0px");
}
export function liePlateformes() {
  nettoyer.push(lancerReseau());
  if (calme() || !("IntersectionObserver" in window)) return;
  document.documentElement.classList.add("mvt");
  guetter("[data-mots]", "0px 0px -6% 0px");
  guetter(".hg-photo, .po-formulaire, .po-points", "0px 0px -10% 0px");
}
export function lieEquipe() {
  nettoyer.push(lancerAnnuaire());
  if (calme() || !("IntersectionObserver" in window)) return;
  document.documentElement.classList.add("mvt");
  guetter("[data-mots]", "0px 0px -6% 0px");
  guetter(".hg-photo, .pe-photo", "0px 0px -8% 0px");
}
export function lieCordis(q) {
  nettoyer.push(lancerRegistre(q));
  if (calme() || !("IntersectionObserver" in window)) return;
  document.documentElement.classList.add("mvt");
  guetter("[data-mots]", "0px 0px -6% 0px");
  guetter(".hg-photo, .rg-cols .rg-lignes", "0px 0px -10% 0px");
}
export function lieRecit() {
  if (calme() || !("IntersectionObserver" in window)) return;
  document.documentElement.classList.add("mvt");
  guetter("[data-mots]", "0px 0px -6% 0px");
  guetter(".hg-photo, .ra-une .tr, .ra-table--barres", "0px 0px -10% 0px");
}
const lieFormulaire = lancer => () => {
  nettoyer.push(lancer());
  if (calme() || !("IntersectionObserver" in window)) return;
  document.documentElement.classList.add("mvt");
  guetter("[data-mots]", "0px 0px -6% 0px");
  guetter(".hg-photo", "0px 0px -10% 0px");
};
export const lieContact = lieFormulaire(lancerContact);
export const lieCandidature = lieFormulaire(lancerCandidature);
