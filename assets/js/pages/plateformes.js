// Rubrique Plateformes (/plateformes/) : la gamme présentée dans une scène à barre latérale.
// Sur grand écran, la scène reste fixe pendant le défilement et chaque plateforme prend le relais à son tour ;
// un clic dans la barre latérale y mène directement. Sur petit écran, la barre devient horizontale (clic ou glissé).
import { PLATS } from "../donnees.js";
import { ICO } from "../icones.js";
import { tete, bande } from "../composants.js";
import { esc, ARR, SYNEX } from "../outils.js";

const nom = p => p.k.split(" · ")[0],
  sous = p => p.k.split(" · ")[1] || "";

export function pagePlateformes() {
  return (
    tete(
      "Nos plateformes numériques.",
      "Des plateformes conçues à N'Djaména. Zottle a été développée par notre équipe Données et IA et testée sur nos propres mandats avant d'être proposée à nos partenaires. HUB JEUNE a été réalisée par le Consortium Hub Jeune, dont nous sommes membre. Le Chad Conflict and Violence Tracker met en forme les données du CRASH sur les conflits et les services de prise en charge des VBG dans le Tchad méridional.",
      18
    ) +
    `<section class="pf" style="--n:${PLATS.length}" aria-label="Gamme de plateformes"><div class="pf-colle">
<div class="pf-barre" role="tablist" aria-label="Choisir une plateforme" aria-orientation="vertical">${PLATS.map((p, i) => `<button class="pf-choix${i ? "" : " actif"}" type="button" role="tab" id="pf-c${i}" aria-controls="pf-f${i}" aria-selected="${i ? "false" : "true"}" tabindex="${i ? -1 : 0}"><span class="pf-jauge" aria-hidden="true"><span></span></span><span class="pf-ico" aria-hidden="true">${ICO[p.ic]}</span><span class="pf-choix-t"><b>${esc(nom(p))}</b><span>${esc(sous(p))}</span></span></button>`).join("")}
<p class="pf-aide" aria-hidden="true">Faites défiler ou cliquez</p></div>
<div class="pf-scene">${PLATS.map(
      (
        p,
        i
      ) => `<article class="pf-fiche pf-c${i}" role="tabpanel" id="pf-f${i}" aria-labelledby="pf-c${i}"${i ? " hidden" : ""}>
<div class="pf-texte"><p class="pf-sur">${esc(nom(p))}</p><h2 class="pf-titre">${esc(p.t)}</h2><p class="pf-lede">${esc(p.d)}</p>
<ul class="pf-pts">${p.pts.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
<a class="pf-lien" href="${p.l[1]}"${p.l[2] && p.l[1] !== SYNEX ? ' target="_blank" rel="noopener"' : ""}>${esc(p.l[0])} ${ARR}</a></div>
<div class="pf-chiffres"><p class="pf-ctx">${esc(p.ctx)}</p>${p.kpi.map((k, j) => `<div class="pf-kpi pf-kpi--${j + 1}"><span class="pf-kpi-n">${esc(k[0])}</span><span class="pf-kpi-l">${esc(k[1])}</span></div>`).join("")}</div>
</article>`
    ).join("")}</div></div></section>` +
    bande("Déployer une collecte de données dans les provinces", "Nous contacter", "/contact/")
  );
}

/* Comportements : défilement (grand écran), clic, flèches du clavier, glissé du doigt (petit écran). */
let nettoyer = null;
export function liePlateformes() {
  if (nettoyer) nettoyer();
  const sec = document.querySelector(".pf");
  if (!sec) return;
  const btn = [...sec.querySelectorAll(".pf-choix")],
    n = btn.length,
    grand = matchMedia("(min-width: 900px)");
  let cur = 0;
  const montrer = (i, focus) => {
    if (i === cur && !focus) return;
    cur = i;
    btn.forEach((b, j) => {
      const on = j === i;
      b.classList.toggle("actif", on);
      b.classList.toggle("passe", j < i);
      b.setAttribute("aria-selected", on);
      b.tabIndex = on ? 0 : -1;
      const f = document.getElementById(b.getAttribute("aria-controls"));
      f.hidden = !on;
      /* Fiche affichée par un changement de plateforme : volet mécanique (pf-entre dans site.css). Pas au
         chargement de la page, pour que le texte s'affiche tout de suite. */
      f.classList.remove("pf-entre");
      if (on) {
        void f.offsetWidth;
        f.classList.add("pf-entre");
      }
    });
    if (focus) btn[i].focus({ preventScroll: true });
    if (!grand.matches) {
      const bar = btn[i].parentElement;
      bar.scrollTo({ left: btn[i].offsetLeft - 20, behavior: "smooth" });
    }
  };
  /* Grand écran : la position dans la section choisit la plateforme et remplit sa jauge. */
  const course = () => sec.offsetHeight - innerHeight;
  const surDefil = () => {
    if (!grand.matches) return;
    const r = sec.getBoundingClientRect(),
      p = Math.min(0.9999, Math.max(0, -r.top / Math.max(1, course()))) * n,
      i = Math.floor(p);
    btn.forEach((b, j) => b.style.setProperty("--g", j < i ? 1 : j > i ? 0 : (p - i).toFixed(3)));
    montrer(i);
  };
  const aller = (i, focus) => {
    if (grand.matches) {
      const y = scrollY + sec.getBoundingClientRect().top + (course() * (i + 0.02)) / n;
      scrollTo({ top: y, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      if (focus) btn[i].focus({ preventScroll: true });
    } else {
      btn.forEach((b, j) => b.style.setProperty("--g", j <= i ? 1 : 0));
      montrer(i, focus);
    }
  };
  btn.forEach((b, i) => {
    b.addEventListener("click", () => aller(i));
    b.addEventListener("keydown", e => {
      const j = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: n - 1 }[e.key];
      if (j === undefined) return;
      e.preventDefault();
      aller((j + n) % n, true);
    });
  });
  /* Petit écran : glisser la fiche vers la gauche ou la droite. */
  let x0 = null;
  const scene = sec.querySelector(".pf-scene");
  scene.addEventListener(
    "touchstart",
    e => {
      x0 = e.touches[0].clientX;
    },
    { passive: true }
  );
  scene.addEventListener(
    "touchend",
    e => {
      if (x0 === null || grand.matches) return;
      const dx = e.changedTouches[0].clientX - x0;
      x0 = null;
      if (Math.abs(dx) > 50) aller((cur + (dx < 0 ? 1 : -1) + n) % n);
    },
    { passive: true }
  );
  let att = false;
  const tic = () => {
    if (!sec.isConnected) {
      nettoyer();
      return;
    }
    if (!att) {
      att = true;
      requestAnimationFrame(() => {
        att = false;
        surDefil();
      });
    }
  };
  addEventListener("scroll", tic, { passive: true });
  addEventListener("resize", tic);
  nettoyer = () => {
    removeEventListener("scroll", tic);
    removeEventListener("resize", tic);
    nettoyer = null;
  };
  if (!grand.matches) btn[0].style.setProperty("--g", 1);
  surDefil();
}
