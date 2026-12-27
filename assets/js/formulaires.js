// Contact (/contact/) et vivier (/candidature/) : la carte de points répond au choix fait dans le formulaire, puis le
// bouton prépare un courriel, à envoyer depuis la messagerie choisie. Rien n'est transmis ni gardé par le site. Navigateur seulement.
import { DATA } from "./donnees.js";
import { cartePoints, foyer, poserTete } from "./carte-points.js";
import { DEPART, HORS_TCHAD, MANDATS, PHARES, lignesLiens, liensMandats } from "./pages/blocs.js";
import { $, typo } from "./outils.js";

const COURRIEL = "salamat@synergiesahel.org";
const provs = p => (p.nat ? [] : p.prov || []);
const BUREAUX = DATA.offices.map(o => [o.prov, o.c]);
/* Part de la trame allumée selon le nombre de mandats de la province, comme sur la page Projets. */
const PALIERS = n => (n > 3 ? 1 : n > 1 ? 0.72 : n ? 0.45 : 0);

/** Vue de départ : nos mandats de terrain dans tout le pays, et nos bureaux. */
const ensemble = (titre, texte) => ({
  titre,
  texte,
  liens: liensMandats(PHARES),
  carte: { force: n => PALIERS(MANDATS.filter(m => provs(m.p).includes(n)).length), de: foyer([]), noms: BUREAUX }
});

/** Carte et textes du panneau. vue(valeur) : { titre, texte, liens: [[titre, détail, adresse]], carte }. */
function lancerPanneau(choix, vue, choisir) {
  const sec = $(".fo"),
    scene = sec.querySelector(".hi-scene"),
    titre = sec.querySelector(".hi-p-an"),
    texte = sec.querySelector(".hi-p-lieu"),
    liens = sec.querySelector(".fo-liens"),
    tete = () => poserTete(sec);
  let survol = "";
  tete();
  const carte = cartePoints(scene, {
    marges: r => ({ haut: texte.offsetTop + texte.offsetHeight + 14, bas: r.height - liens.offsetTop + 14 }),
    pret: () => montrer()
  });
  function montrer() {
    if (carte) carte.montrer(vue(choix.value).carte);
  }
  function changer() {
    const v = vue(choix.value);
    titre.textContent = typo(v.titre);
    texte.textContent = typo(v.texte);
    liens.innerHTML = lignesLiens(v.liens);
    montrer();
  }
  choix.addEventListener("change", changer);
  if (carte && choisir) {
    scene.addEventListener("mousemove", e => {
      const n = (!e.target.closest("a") && carte.province(e.clientX, e.clientY)) || "";
      if (n === survol) return;
      survol = n;
      scene.style.cursor = n ? "pointer" : "";
      scene.title = n;
    });
    scene.addEventListener("click", e => {
      const n = !e.target.closest("a") && carte.province(e.clientX, e.clientY);
      if (!n) return;
      choix.value = choix.value === n ? "" : n;
      changer();
    });
  }
  addEventListener("resize", tete);
  /* Retour du navigateur : le choix déjà fait est gardé par le formulaire. */
  if (choix.value) changer();
  return () => {
    if (carte) carte.arreter();
    removeEventListener("resize", tete);
  };
}

/* Messageries proposées : une adresse mailto seule ne fait rien sur un ordinateur sans messagerie installée. */
const BOITES = {
  gmail: (o, c) => `https://mail.google.com/mail/?view=cm&fs=1&to=${COURRIEL}&su=${o}&body=${c}`,
  outlook: (o, c) => `https://outlook.live.com/mail/0/deeplink/compose?to=${COURRIEL}&subject=${o}&body=${c}`,
  application: (o, c) => `mailto:${COURRIEL}?subject=${o}&body=${c}`
};

/** Le bouton prépare le message, puis chacun l'ouvre dans sa messagerie ou le copie. Sur téléphone, l'application
 * de messagerie s'ouvre aussitôt. */
function lierEnvoi(message) {
  const f = $(".fo-form"),
    suite = f.querySelector(".fo-suite"),
    copie = suite.querySelector("button"),
    dit = suite.querySelector("[role=status]"),
    boites = [...suite.querySelectorAll("[data-boite]")];
  const preparer = () => {
    const [objet, corps] = message().map(t => encodeURIComponent(t.replace(/\n/g, "\r\n")));
    boites.forEach(a => (a.href = BOITES[a.dataset.boite](objet, corps)));
  };
  f.addEventListener("submit", e => {
    e.preventDefault();
    preparer();
    suite.hidden = false;
    dit.textContent = "";
    suite.focus();
    if (matchMedia("(pointer: coarse)").matches)
      location.href = boites.find(a => a.dataset.boite === "application").href;
  });
  /* Un champ corrigé après coup : les liens suivent. */
  f.addEventListener("input", () => suite.hidden || preparer());
  copie.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(message().join("\n\n"));
      dit.textContent = "Message copié.";
    } catch {
      dit.textContent = "La copie n'est pas possible dans ce navigateur.";
    }
  });
}
const v = id => ($("#" + id).value || "").trim();
const lignes = l => l.map(([nom, id]) => `${nom}\u00a0: ${v(id)}`).join("\n");

/* ===== Contact ===== */
function vueBesoin(b) {
  const o = $("#c-t").selectedOptions[0],
    { th, xp, pf } = o.dataset,
    e = xp && DATA.expertises.find(x => x.s === xp);
  if (!b || !(th || e || pf)) return ensemble(...DEPART.contact);
  if (pf) {
    const l = DATA.projets.map((p, i) => ({ p, i })).filter(m => m.p.produit),
      touchees = [...new Set(l.flatMap(m => provs(m.p)))];
    return {
      titre: b,
      texte: "Nos plateformes, conçues pour le terrain tchadien.",
      liens: liensMandats(l),
      carte: { force: n => (touchees.includes(n) ? 1 : 0), de: foyer(touchees), noms: [] }
    };
  }
  const l = MANDATS.filter(m => m.p.th === th);
  if (!l.length)
    return {
      titre: b,
      texte: e.d.split(". ")[0] + ".",
      liens: [["Notre expertise", e.k, `/expertises/${e.s}/`]],
      carte: { force: () => 0, de: foyer([]), noms: BUREAUX }
    };
  const nb = n => l.filter(m => provs(m.p).includes(n)).length,
    touchees = [...new Set(l.flatMap(m => provs(m.p)))];
  return {
    titre: b,
    texte: touchees.length ? "Des mandats conduits dans ces provinces." : "Des mandats de portée nationale.",
    liens: liensMandats(l.slice(0, 3)),
    carte: {
      force: n => (touchees.length ? PALIERS(nb(n)) : 0.55),
      partout: !touchees.length,
      de: foyer(touchees),
      noms: []
    }
  };
}
export function lancerContact() {
  lierEnvoi(() => [
    "Demande de mission : " + v("c-t"),
    `${lignes([
      ["Nom", "c-n"],
      ["Organisation", "c-o"],
      ["Courriel", "c-e"],
      ["Besoin", "c-t"]
    ])}\n\n${v("c-m")}`
  ]);
  return lancerPanneau($("#c-t"), vueBesoin);
}

/* ===== Vivier ===== */
function vueProvince(n) {
  if (!n) return ensemble(...DEPART.candidature);
  if (n === HORS_TCHAD) return ensemble("Consultants internationaux", "Nos mandats se déroulent dans tout le Tchad.");
  const l = MANDATS.filter(m => provs(m.p).includes(n)),
    b = DATA.offices.find(o => o.prov === n),
    lieu = !b ? "" : b.p === "Siège" ? "Notre siège s'y trouve. " : `Nous avons un bureau à ${b.c}. `;
  return {
    titre: n,
    texte: lieu + (l.length ? "Nous y avons déjà travaillé." : "Nos mandats nationaux couvrent cette province."),
    liens: liensMandats(l.slice(0, 3)),
    carte: { force: x => (x === n ? 1 : 0), de: foyer([n]), noms: [n] }
  };
}
/** Le pays n'est demandé qu'aux personnes qui résident hors du Tchad. */
function demanderPays(n) {
  const bloc = $(".fo-pays"),
    pays = $("#k-pays");
  bloc.hidden = n !== HORS_TCHAD;
  pays.required = !bloc.hidden;
}
export function lancerCandidature() {
  lierEnvoi(() => {
    const langues = [...document.querySelectorAll('input[name="k-l"]:checked')]
      .map(x => x.value)
      .concat(v("k-la") || [])
      .join(", ");
    const lieu = v("k-p") === HORS_TCHAD ? v("k-pays") : v("k-p");
    return [
      `Candidature au vivier : ${v("k-pr")}, ${lieu}`,
      `${lignes([
        ["Nom et prénom", "k-n"],
        ["Téléphone", "k-tel"],
        ["Courriel", "k-e"],
        ["Lieu de résidence", "k-p"],
        ...(v("k-p") === HORS_TCHAD ? [["Pays", "k-pays"]] : []),
        ["Profil", "k-pr"],
        ["Années d'expérience", "k-a"],
        ["Diplôme", "k-d"]
      ])}\nLangues : ${langues}\nOutils : ${v("k-o")}\n\nExpériences récentes :\n${v("k-m")}\n\nCV en pièce jointe.`
    ];
  });
  demanderPays(v("k-p"));
  return lancerPanneau(
    $("#k-p"),
    n => {
      demanderPays($("#k-p").value);
      return vueProvince(n);
    },
    true
  );
}
