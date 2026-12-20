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
  document.querySelectorAll("#app > section").forEach(sec => {
    if (sec.getBoundingClientRect().top > innerHeight * 0.92) {
      sec.classList.add("rv");
      veille.observe(sec);
    }
  });
  defilerBlocs();
  mecanique();
}

/* Transitions mécaniques de la page en aplats (Expertises) :
   - volets : chaque bloc se découvre de haut en bas à son entrée dans l'écran, colonne après colonne ;
   - compteurs : chaque chiffre d'un bloc roule de 0 à sa valeur, comme un compteur à rouleaux ;
   - crémaillères : les bandes dentées entre les sections avancent avec le défilement et font tourner leur pignon.
   Le texte n'est jamais rendu transparent ; rien ne bouge si le visiteur a demandé moins d'animations. */
let crans = null;
function mecanique() {
  if (crans) {
    removeEventListener("scroll", crans);
    crans = null;
  }
  if (!document.querySelector(".page-aplats")) return;
  const ouvrir = new IntersectionObserver(
    l =>
      l.forEach(x => {
        if (x.isIntersecting) {
          x.target.querySelectorAll(".volet").forEach(b => b.classList.add("ouvert"));
          ouvrir.unobserve(x.target);
        }
      }),
    { threshold: 0.1 }
  );
  /* Un bloc masqué par son volet ne compte pas comme visible : on observe sa grille, qui ouvre ses blocs en cascade. */
  document.querySelectorAll(".blocs-meca .blocs-grille").forEach(g => {
    [...g.querySelectorAll(".bloc")].forEach((b, i) => {
      b.style.setProperty("--col", i);
      b.classList.add("volet");
      b.querySelectorAll(".bloc-n").forEach(compteur);
    });
    ouvrir.observe(g);
  });
  let attente = false;
  const maj = () => {
    attente = false;
    const d = scrollY * 0.5;
    document.documentElement.style.setProperty("--cran", (d % 10).toFixed(1) + "px");
    document.documentElement.style.setProperty("--tour", ((d / 15.75) * 57.3).toFixed(1) + "deg");
  };
  crans = () => {
    if (!attente) {
      attente = true;
      requestAnimationFrame(maj);
    }
  };
  addEventListener("scroll", crans, { passive: true });
  maj();
}
/* Remplace les chiffres d'un nombre par des rouleaux de 0 à 9 ; le texte d'origine reste lu par les lecteurs d'écran. */
function compteur(n) {
  if (n.querySelector(".rouleau")) return;
  const t = n.textContent;
  let k = 0;
  const r = [...t]
    .map(c =>
      /\d/.test(c)
        ? `<span class="rouleau" style="--chiffre:${c};--rang:${k++}"><span class="rouleau-piste">${"0123456789".replace(/\d/g, "<span>$&</span>")}</span></span>`
        : `<span>${c === " " ? "&nbsp;" : c.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</span>`
    )
    .join("");
  n.innerHTML = `<span class="vh">${t.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</span><span class="rouleaux" aria-hidden="true">${r}</span>`;
}

/* Blocs de couleur des Expertises : chaque bloc monte et prend sa couleur au rythme du défilement, colonne après colonne. */
let blocsDefil = null;
function defilerBlocs() {
  if (blocsDefil) {
    removeEventListener("scroll", blocsDefil);
    removeEventListener("resize", blocsDefil);
    blocsDefil = null;
  }
  const blocs = [...document.querySelectorAll(".bloc")].filter(b => !b.closest(".blocs-meca"));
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
