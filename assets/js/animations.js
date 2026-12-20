// Comportements animés, branchés par routeur.js après chaque affichage de page. Navigateur seulement.
import { $ } from "./outils.js";

/* Noms des bailleurs sous leurs logos, toutes les dix secondes */
let logosMinuteur = null,
  logosFin = null;
export function lancerLogos() {
  clearInterval(logosMinuteur);
  clearTimeout(logosFin);
  const b = $(".logos");
  if (!b) return;
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) {
    b.classList.add("noms-visibles");
    return;
  }
  logosMinuteur = setInterval(() => {
    if (document.hidden) return;
    b.classList.add("noms-visibles");
    logosFin = setTimeout(() => b.classList.remove("noms-visibles"), 2000);
  }, 10000);
}

/* Carrousel de l'accueil : une photo toutes les deux secondes, chacune ouvre une rubrique du site. */
let diapoMinuteur = null;
export function lancerCarrousel() {
  clearInterval(diapoMinuteur);
  const r = $(".diapo");
  if (!r) return;
  const vues = [...r.querySelectorAll(".diapo-vue")],
    num = r.querySelector(".diapo-num b"),
    btn = r.querySelector('[data-diapo="pause"]');
  const lent = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* Photos des diapositives suivantes : chargées après la page (voir differer dans composants.js). */
  const charger = () =>
    r.querySelectorAll("[data-srcset], [data-src]").forEach(e => {
      if (e.dataset.srcset) e.srcset = e.dataset.srcset;
      if (e.dataset.src) e.src = e.dataset.src;
      delete e.dataset.srcset;
      delete e.dataset.src;
    });
  if (document.readyState === "complete") charger();
  else addEventListener("load", charger, { once: true });
  let i = 0,
    arret = lent,
    survol = false,
    visible = true;
  const montrer = j => {
    if (j) charger();
    i = (j + vues.length) % vues.length;
    vues.forEach((v, k) => {
      const a = k === i;
      v.classList.toggle("est-active", a);
      if (a) {
        v.removeAttribute("aria-hidden");
        v.removeAttribute("inert");
      } else {
        v.setAttribute("aria-hidden", "true");
        v.setAttribute("inert", "");
      }
    });
    num.textContent = i + 1;
    r.classList.remove("en-cours");
    void r.offsetWidth;
    if (!arret && !survol) r.classList.add("en-cours");
  };
  const tic = () => {
    if (!arret && !survol && visible && !document.hidden) montrer(i + 1);
  };
  const etat = () => {
    btn.setAttribute("aria-pressed", String(arret));
    btn.setAttribute("aria-label", arret ? "Relancer le défilement" : "Mettre en pause le défilement");
    r.classList.toggle("est-arrete", arret);
    r.classList.toggle("en-cours", !arret && !survol);
  };
  r.querySelector('[data-diapo="prec"]').onclick = () => montrer(i - 1);
  r.querySelector('[data-diapo="suiv"]').onclick = () => montrer(i + 1);
  btn.onclick = () => {
    arret = !arret;
    etat();
  };
  r.onmouseenter = () => {
    survol = true;
    r.classList.remove("en-cours");
  };
  r.onmouseleave = () => {
    survol = false;
    montrer(i);
  };
  r.addEventListener("focusin", () => {
    survol = true;
    r.classList.remove("en-cours");
  });
  r.addEventListener("focusout", e => {
    if (!r.contains(e.relatedTarget)) {
      survol = false;
      montrer(i);
    }
  });
  if ("IntersectionObserver" in window)
    new IntersectionObserver(l => {
      visible = l[0].isIntersecting;
    }).observe(r);
  etat();
  montrer(0);
  diapoMinuteur = setInterval(tic, 2000);
}

/* Filtres latéraux : repliés par défaut sur petit écran */
export function replierFiltres() {
  if (window.matchMedia && matchMedia("(max-width: 899px)").matches)
    document.querySelectorAll(".filtres-box").forEach(d => d.removeAttribute("open"));
}

/* Apparition des blocs au défilement : seuls les blocs encore sous l'écran sont animés, rien ne clignote à l'ouverture. */
let veille = null;
export function animer() {
  if (
    !("IntersectionObserver" in window) ||
    (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)
  )
    return;
  if (veille) veille.disconnect();
  veille = new IntersectionObserver(
    l =>
      l.forEach(x => {
        if (x.isIntersecting) {
          x.target.classList.add("vu");
          veille.unobserve(x.target);
        }
      }),
    { rootMargin: "0px 0px -8% 0px" }
  );
  document.querySelectorAll("#app > section:not(.meca)").forEach(sec => {
    if (sec.getBoundingClientRect().top > innerHeight * 0.92) {
      sec.classList.add("rv");
      veille.observe(sec);
    }
  });
  defilerBlocs();
  engrener();
}

/* Blocs mécaniques (.meca) et jointures entre sections (.joint) : à l'entrée dans l'écran, les volets de couleur descendent l'un après l'autre,
   les rangées glissent comme des pistons et les chiffres défilent cran par cran. */
let mecaDefil = null;
function compter(el, delai) {
  const cible = el.dataset.compteur,
    parts = cible.split(/(\d+)/);
  const n = parts.map(x => (/^\d+$/.test(x) ? +x : null));
  const duree = 900,
    t0 = performance.now() + delai;
  const pas = t => {
    const k = Math.min(1, Math.max(0, (t - t0) / duree));
    el.textContent = parts.map((x, i) => (n[i] === null ? x : Math.floor(n[i] * k))).join("");
    if (k < 1) requestAnimationFrame(pas);
    else el.textContent = cible;
  };
  el.textContent = parts.map((x, i) => (n[i] === null ? x : 0)).join("");
  requestAnimationFrame(pas);
}
function engrener() {
  if (mecaDefil) {
    removeEventListener("scroll", mecaDefil);
    removeEventListener("resize", mecaDefil);
    mecaDefil = null;
  }
  /* Mesure par position et non par IntersectionObserver : un bloc encore masqué par son volet (clip-path) n'y est pas vu. */
  let reste = [
    ...document.querySelectorAll(
      ".meca .blocs-grille, .meca .bloc, .meca .mt-panneau, .meca .mt-rang, .meca .pexp-g, .meca .px-liste, #app > .joint"
    )
  ];
  if (!reste.length) return;
  document.documentElement.classList.add("meca-pret");
  let attente = false;
  const maj = () => {
    attente = false;
    const h = innerHeight;
    reste = reste.filter(el => {
      const r = el.getBoundingClientRect();
      if (r.top > h * 0.88 || r.bottom < 0) return true;
      el.classList.add("engage");
      const c = el.querySelector("[data-compteur]");
      if (c) compter(c, (parseFloat(getComputedStyle(el).animationDelay) * 1000 || 0) + 380);
      return false;
    });
    if (!reste.length) {
      removeEventListener("scroll", mecaDefil);
      removeEventListener("resize", mecaDefil);
    }
  };
  mecaDefil = () => {
    if (!attente) {
      attente = true;
      requestAnimationFrame(maj);
    }
  };
  addEventListener("scroll", mecaDefil, { passive: true });
  addEventListener("resize", mecaDefil);
  maj();
}

/* Blocs de couleur des Expertises : chaque bloc monte et prend sa couleur au rythme du défilement, colonne après colonne. */
let blocsDefil = null;
function defilerBlocs() {
  if (blocsDefil) {
    removeEventListener("scroll", blocsDefil);
    removeEventListener("resize", blocsDefil);
    blocsDefil = null;
  }
  const blocs = [...document.querySelectorAll(".bloc")].filter(b => !b.closest(".meca"));
  if (!blocs.length) return;
  let attente = false;
  const maj = () => {
    attente = false;
    const h = innerHeight;
    blocs.forEach(b => {
      const col = Math.round(b.offsetLeft / Math.max(1, b.offsetWidth));
      const top = b.getBoundingClientRect().top + col * h * 0.06;
      const p = Math.min(1, Math.max(0, (h - top) / (h * 0.5)));
      b.style.setProperty("--p", p.toFixed(3));
    });
  };
  blocsDefil = () => {
    if (!attente) {
      attente = true;
      requestAnimationFrame(maj);
    }
  };
  document.documentElement.classList.add("blocs-defil");
  addEventListener("scroll", blocsDefil, { passive: true });
  addEventListener("resize", blocsDefil);
  maj();
}

/* Changement de page sans rechargement : cinq volets de couleur couvrent l'écran puis remontent l'un après l'autre
   sur la nouvelle page. La page est affichée et utilisable tout de suite : les volets ne captent aucun clic. */
let volets = null;
export function jouerVolets() {
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!volets) {
    volets = document.createElement("div");
    volets.className = "volets";
    volets.setAttribute("aria-hidden", "true");
    volets.innerHTML = "<i></i>".repeat(5);
    document.body.appendChild(volets);
    volets.addEventListener("animationend", e => {
      if (e.target === volets.lastElementChild) volets.classList.remove("volets--joue");
    });
  }
  volets.classList.remove("volets--joue");
  void volets.offsetWidth;
  volets.classList.add("volets--joue");
}
