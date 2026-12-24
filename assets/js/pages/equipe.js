// Rubrique Équipe (/equipe/) : direction, board consultatif, équipe, consultants associés (src/data/equipe.json).
// Quatre blocs de couleur servent d'onglets ; dans chaque onglet, une barre horizontale de profils (ou de domaines)
// choisit la fiche affichée dans le panneau de la même couleur. Sans JavaScript, toutes les fiches restent lisibles.
import { DATA } from "../donnees.js";
import { ICO } from "../icones.js";
import { bande, tete } from "../composants.js";
import { esc, typo, sourceWebp } from "../outils.js";

/** Initiales affichées quand un profil n'a pas de portrait. */
const initiales = n =>
  n
    .replace(/^Dr /, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map(w => w[0].toUpperCase())
    .join("");
const slug = s =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
const avatar = (m, cl) =>
  m.img
    ? `<picture>${sourceWebp("equipe", m.img, 240, cl === "eq-mini" ? "40px" : "240px", [96, 240])}<img class="${cl}" src="/assets/equipe/${esc(m.img)}" alt="" width="120" height="120" loading="lazy" decoding="async"></picture>`
    : `<span class="${cl} ${cl}--i" aria-hidden="true">${m.n === "Équipe provinciale" ? ICO.pin : esc(initiales(m.n))}</span>`;

/** Barre horizontale de sélection : un bouton par élément, avec sa jauge de progression. */
const barre = (id, items) =>
  `<div class="eq-barre" role="tablist" aria-label="Choisir une fiche">${items.map((x, i) => `<button class="eq-choix${i ? "" : " actif"}" type="button" role="tab" id="${id}-c${i}" aria-controls="${id}-f${i}" aria-selected="${i ? "false" : "true"}" tabindex="${i ? -1 : 0}"><span class="eq-jauge" aria-hidden="true"><span></span></span>${x.av || ""}<span class="eq-choix-t"><b>${esc(x.t)}</b><span>${esc(x.s)}</span></span></button>`).join("")}</div>`;
const fiche = (id, i, html) =>
  `<div class="eq-fiche" role="tabpanel" id="${id}-f${i}" aria-labelledby="${id}-c${i}"${i ? " hidden" : ""}>${html}</div>`;

function panneauProfils(g, k) {
  const id = "eq-" + slug(g.g);
  return (
    `<div class="eq-panneau eq-c${k}" role="tabpanel" id="${id}" aria-labelledby="${id}-o"${k ? " hidden" : ""}><h2 class="eq-titre">${esc(g.g)}</h2>` +
    barre(
      id,
      g.p.map(m => ({ t: m.n, s: m.r, av: avatar(m, "eq-mini") }))
    ) +
    `<div class="eq-scene">${g.p
      .map((m, i) =>
        fiche(
          id,
          i,
          `<div class="eq-portrait">${avatar(m, "eq-ph")}</div><div class="eq-texte"><p class="eq-role">${esc(m.r)}</p><h3 class="eq-nom">${esc(m.n)}</h3>${
            m.bio
              ? m.bio
                  .split(/\n\s*\n/)
                  .map(x => `<p class="eq-bio">${esc(typo(x.trim()))}</p>`)
                  .join("")
              : ""
          }${m.li ? `<a class="eq-li" href="${esc(m.li)}" target="_blank" rel="noopener" aria-label="Profil LinkedIn ${/^[AEIOUYÀÂÉÈÊÎÔ]/.test(m.n) ? "d'" : "de "}${esc(m.n)}">LinkedIn <span aria-hidden="true">&#8599;</span></a>` : ""}</div>`
        )
      )
      .join("")}</div></div>`
  );
}
function panneauConsultants(k) {
  const id = "eq-consultants";
  return (
    `<div class="eq-panneau eq-c${k}" role="tabpanel" id="${id}" aria-labelledby="${id}-o" hidden><h2 class="eq-titre">Consultants associés</h2>` +
    barre(
      id,
      DATA.assoc.map(g => ({ t: g[0], s: g[1].length + (g[1].length > 1 ? " spécialistes" : " spécialiste") }))
    ) +
    `<div class="eq-scene">${DATA.assoc.map((g, i) => fiche(id, i, `<div class="eq-texte eq-texte--large"><p class="eq-role">${g[1].length} ${g[1].length > 1 ? "spécialistes" : "spécialiste"}</p><h3 class="eq-nom">${esc(g[0])}</h3><ul class="eq-liste">${g[1].map(c => `<li><b>${esc(c[0])}</b><span>${esc(typo(c[1]))}</span>${c[2] ? `<i>${esc(c[2])}</i>` : ""}</li>`).join("")}</ul></div>`)).join("")}</div></div>`
  );
}

export function pageEquipe() {
  const nA = DATA.assoc.reduce((t, g) => t + g[1].length, 0);
  const groupes = DATA.team.map(g => {
    const n = g.p.filter(m => m.n !== "Équipe provinciale").length,
      prov = n < g.p.length;
    return {
      id: "eq-" + slug(g.g),
      n,
      t: g.g,
      d:
        g.p
          .filter(m => m.n !== "Équipe provinciale")
          .map(m => (m.n.split(" ")[0] === "Dr" ? m.n.split(" ").slice(0, 2).join(" ") : m.n.split(" ")[0]))
          .join(", ") + (prov ? " et l'équipe provinciale" : "")
    };
  });
  groupes.push({
    id: "eq-consultants",
    n: nA,
    t: "Consultants associés",
    d: `${DATA.assoc.length} domaines, mobilisés selon les mandats`
  });
  return (
    tete(
      "Nous allons chercher l'information là où elle se trouve.",
      `Une direction, un board consultatif et une équipe permanente à N'Djaména et dans nos bureaux provinciaux, avec des consultants associés mobilisés selon les mandats.`,
      18
    ) +
    `<section class="eq"><div class="blocs eq-onglets meca"><div class="blocs-grille blocs-grille--4" role="tablist" aria-label="Rubriques de l'équipe">${groupes.map((g, i) => `<button class="bloc bloc--chiffre bloc--${i + 1} eq-onglet${i ? "" : " actif"}" style="--d:${i * 130}ms" type="button" role="tab" id="${g.id}-o" aria-controls="${g.id}" aria-selected="${i ? "false" : "true"}" tabindex="${i ? -1 : 0}"><span class="bloc-t">${esc(g.t)}</span><span class="eq-onglet-barre" aria-hidden="true"></span></button>`).join("")}</div></div>` +
    `${DATA.team.map((g, k) => panneauProfils(g, k)).join("")}${panneauConsultants(DATA.team.length)}</section>` +
    '<div class="pb-md"></div>' +
    bande("Proposer sa candidature comme enquêteur, coach ou analyste", "Rejoindre le vivier", "/candidature/")
  );
}

/* Comportements : onglets (blocs), barre de profils, flèches du clavier, défilement automatique des fiches
   (jauge qui se remplit, durée selon la longueur du texte), suspendu au survol et arrêté au premier choix manuel. */
let minuteur = null;
export function lieEquipe() {
  clearTimeout(minuteur);
  const racine = document.querySelector(".eq");
  if (!racine) return;
  const calme = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  let auto = !calme,
    pause = false;

  const activer = (liste, i, focus) => {
    liste.forEach((b, j) => {
      const on = j === i;
      b.classList.toggle("actif", on);
      b.setAttribute("aria-selected", on);
      b.tabIndex = on ? 0 : -1;
      const p = document.getElementById(b.getAttribute("aria-controls"));
      if (p) p.hidden = !on;
    });
    if (focus) liste[i].focus();
  };
  const clavier = (liste, e, rappel) => {
    const i = liste.indexOf(e.currentTarget),
      n = liste.length;
    const j = {
      ArrowRight: (i + 1) % n,
      ArrowDown: (i + 1) % n,
      ArrowLeft: (i - 1 + n) % n,
      ArrowUp: (i - 1 + n) % n,
      Home: 0,
      End: n - 1
    }[e.key];
    if (j === undefined) return;
    e.preventDefault();
    rappel(j, true);
  };

  /* Défilement automatique dans le panneau visible */
  const panneau = () => racine.querySelector(".eq-panneau:not([hidden])");
  const lancer = () => {
    clearTimeout(minuteur);
    racine.querySelectorAll(".eq-choix.en-cours").forEach(b => b.classList.remove("en-cours"));
    if (!auto || pause) return;
    const p = panneau();
    if (!p) return;
    const liste = [...p.querySelectorAll(".eq-choix")],
      i = liste.findIndex(b => b.classList.contains("actif"));
    const f = document.getElementById(liste[i].getAttribute("aria-controls"));
    const ms = Math.min(16000, Math.max(6000, f.textContent.split(/\s+/).length * 180));
    const b = liste[i];
    b.style.setProperty("--duree", ms + "ms");
    void b.offsetWidth;
    b.classList.add("en-cours");
    minuteur = setTimeout(() => {
      activer(liste, (i + 1) % liste.length);
      centrer(liste[(i + 1) % liste.length]);
      lancer();
    }, ms);
  };
  const centrer = b => {
    const bar = b.parentElement;
    bar.scrollTo({ left: b.offsetLeft - (bar.clientWidth - b.offsetWidth) / 2, behavior: calme ? "auto" : "smooth" });
  };
  const arreter = () => {
    auto = false;
    lancer();
  };

  /* Onglets : les quatre blocs de couleur */
  const onglets = [...document.querySelectorAll(".eq-onglet")];
  const choisirOnglet = (i, focus) => {
    activer(onglets, i, focus);
    lancer();
  };
  onglets.forEach((b, i) => {
    b.addEventListener("click", () => choisirOnglet(i));
    b.addEventListener("keydown", e => clavier(onglets, e, choisirOnglet));
  });

  /* Barres de profils ou de domaines */
  racine.querySelectorAll(".eq-barre").forEach(bar => {
    const liste = [...bar.querySelectorAll(".eq-choix")];
    const choisir = (i, focus) => {
      arreter();
      activer(liste, i, focus);
      centrer(liste[i]);
    };
    liste.forEach((b, i) => {
      b.addEventListener("click", () => choisir(i));
      b.addEventListener("keydown", e => clavier(liste, e, choisir));
    });
  });
  racine.addEventListener("pointerenter", () => {
    pause = true;
    lancer();
  });
  racine.addEventListener("pointerleave", () => {
    pause = false;
    lancer();
  });
  racine.addEventListener("focusin", () => {
    pause = true;
    lancer();
  });
  racine.addEventListener("focusout", e => {
    if (!racine.contains(e.relatedTarget)) {
      pause = false;
      lancer();
    }
  });

  /* Le défilement automatique ne démarre que lorsque le panneau est à l'écran. */
  if ("IntersectionObserver" in window) {
    const o = new IntersectionObserver(
      l => {
        if (!racine.isConnected) {
          o.disconnect();
          clearTimeout(minuteur);
          return;
        }
        pause = !l[0].isIntersecting;
        lancer();
      },
      { threshold: 0.35 }
    );
    o.observe(racine);
  } else lancer();
}
