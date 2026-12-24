// Script de la page /admin/ : édition des récits de la rubrique Impact par l'API GitHub.
/* Protection contre l'affichage de la page dans un cadre d'un autre site (détournement de clic) :
   GitHub Pages ne permet pas d'envoyer l'en-tête X-Frame-Options. */
if (window.top !== window.self) { document.documentElement.hidden = true; window.top.location = window.self.location.href; }
const DEPOT = "synergiesahel/site", BRANCHE = "main", FICHIER = "src/data/impact.json";
const API = "https://api.github.com/repos/" + DEPOT;
const CLE = "ss-admin-jeton";
/* Le jeton reste dans l'onglet (sessionStorage) et disparaît à sa fermeture. Les jetons conservés par une
   ancienne version de cette page dans le localStorage sont effacés à l'ouverture. */
localStorage.removeItem(CLE);
let jeton = "", sha = "", donnees = { recits: [] }, courant = -1, modifie = false;
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const en64 = t => { const b = new TextEncoder().encode(t); let bin = ""; for (let i = 0; i < b.length; i += 0x8000) bin += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000)); return btoa(bin); };
const de64 = t => new TextDecoder().decode(Uint8Array.from(atob(t.replace(/\s/g, "")), c => c.charCodeAt(0)));
const slugifier = t => String(t).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60).replace(/-+$/, "");

function statut(el, texte, type) { el.textContent = texte; el.className = "statut" + (type ? " " + type : ""); }

async function gh(chemin, opts = {}) {
  const r = await fetch(API + chemin, { ...opts, headers: { Authorization: "Bearer " + jeton, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28", ...(opts.body ? { "Content-Type": "application/json" } : {}) } });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) { const e = new Error(j.message || "Erreur " + r.status); e.status = r.status; throw e; }
  return j;
}

/* Connexion */
async function connecter(t) {
  jeton = t.trim();
  const msg = $("#msg-connexion");
  statut(msg, "Vérification du jeton…");
  try {
    const depot = await gh("");
    if (depot.permissions && !depot.permissions.push) throw Object.assign(new Error("Ce compte n'a pas le droit d'écriture sur le dépôt " + DEPOT + "."), { status: 403 });
    sessionStorage.setItem(CLE, jeton);
    await charger();
    $("#connexion").hidden = true; $("#espace").hidden = false;
  } catch (e) {
    jeton = "";
    statut(msg, e.status === 401 ? "Jeton refusé par GitHub : vérifiez qu'il est complet et encore valide." : e.status === 404 ? "Ce jeton n'a pas accès au dépôt " + DEPOT + ". Vérifiez le propriétaire et le dépôt choisis à la création du jeton." : e.message, "erreur");
  }
}
$("#f-connexion").addEventListener("submit", e => { e.preventDefault(); connecter($("#jeton").value); $("#jeton").value = ""; });
$("#b-deconnexion").addEventListener("click", () => {
  if (modifie && !confirm("Des modifications ne sont pas publiées. Se déconnecter quand même ?")) return;
  sessionStorage.removeItem(CLE); location.reload();
});

/* Chargement du fichier des récits */
async function charger() {
  try {
    const j = await gh("/contents/" + FICHIER + "?ref=" + BRANCHE);
    sha = j.sha; donnees = JSON.parse(de64(j.content));
    if (!Array.isArray(donnees.recits)) donnees.recits = [];
  } catch (e) {
    if (e.status !== 404) throw e;
    sha = ""; donnees = { recits: [] };
  }
  modifie = false; courant = -1;
  rendreListe(); $("#editeur").hidden = true; majBarre();
  statut($("#etat"), donnees.recits.length + " récit" + (donnees.recits.length > 1 ? "s" : "") + " chargé" + (donnees.recits.length > 1 ? "s" : "") + ".");
}

/* Liste des récits */
const etatTexte = a => a.publie === false ? "Brouillon, non affiché" : "Affiché sur le site";
function rendreListe() {
  const r = donnees.recits;
  $("#liste").innerHTML = r.length ? r.map((a, i) => `<div class="item${i === courant ? " actif" : ""}">
<button type="button" class="ouvrir" data-i="${i}"><span class="t">${esc(a.titre || "Récit sans titre")}</span><span class="etat">${etatTexte(a)}</span></button>
<span class="ordre"><button type="button" data-monter="${i}" ${i === 0 ? "disabled" : ""} aria-label="Monter ce récit">Monter</button><button type="button" data-descendre="${i}" ${i === r.length - 1 ? "disabled" : ""} aria-label="Descendre ce récit">Descendre</button></span></div>`).join("") : '<p class="discret">Aucun récit pour l\'instant.</p>';
}
$("#liste").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.i !== undefined) return ouvrir(+b.dataset.i);
  const i = b.dataset.monter !== undefined ? +b.dataset.monter : b.dataset.descendre !== undefined ? +b.dataset.descendre : null;
  if (i === null) return;
  const j = b.dataset.monter !== undefined ? i - 1 : i + 1;
  const r = donnees.recits; [r[i], r[j]] = [r[j], r[i]];
  if (courant === i) courant = j; else if (courant === j) courant = i;
  marquer(); rendreListe();
});

/* Éditeur */
const champ = (nom, etiquette, valeur, aide) => `<label>${etiquette}${aide ? ` <span class="aide">${aide}</span>` : ""}<input type="text" name="${nom}" value="${esc(valeur)}"></label>`;
const zone = (nom, etiquette, valeur, lignes, aide) => `<label>${etiquette}${aide ? ` <span class="aide">${aide}</span>` : ""}<textarea name="${nom}" rows="${lignes}">${esc(valeur)}</textarea></label>`;
const blocChiffre = c => `<div class="ligne chiffre"><div class="trois">${champ("n", "Valeur", c.n)}${champ("l", "Ce que mesure le chiffre", c.l)}</div>${zone("d", "Précision", c.d, 2)}<div class="actions"><button type="button" class="petit" data-retirer>Retirer ce chiffre</button></div></div>`;
const tableTexte = t => t ? [t.head].concat(t.rows).map(l => l.join(" | ")).join("\n") : "";
const blocSection = s => `<div class="ligne section">${champ("h", "Titre de la section", s.h)}${zone("p", "Texte", (s.p || []).join("\n\n"), 6, "Séparez les paragraphes par une ligne vide.")}${zone("table", "Tableau, facultatif", tableTexte(s.table), 3, "Une ligne par rangée, colonnes séparées par « | » ; la première ligne donne les titres.")}${champ("lien", "Lien vers un autre site, facultatif", (s.lien || []).join(" | "), "Libellé de deux mots | adresse | nom lu par un lecteur d'écran.")}<div class="actions"><button type="button" class="petit" data-haut>Monter</button><button type="button" class="petit" data-bas>Descendre</button><button type="button" class="petit" data-retirer>Retirer cette section</button></div></div>`;

function ouvrir(i) {
  courant = i; const a = donnees.recits[i];
  const f = $("#editeur");
  f.innerHTML = `<h2>${esc(a.titre || "Nouveau récit")}</h2>
<p class="adresse">${a.slug ? `Adresse du récit : <a href="/impact/${esc(a.slug)}/" target="_blank" rel="noopener">www.synergiesahel.org/impact/${esc(a.slug)}/</a>` : "L'adresse du récit sera créée à partir du titre lors de la première publication."}</p>
<fieldset><legend>Présentation</legend>
${champ("titre", "Titre", a.titre, "Une phrase qui donne le résultat.")}
${zone("chapo", "Chapô", a.chapo, 4, "Deux ou trois phrases qui nomment la mission et le résultat mesuré.")}
<label class="case"><input type="checkbox" name="publie" ${a.publie === false ? "" : "checked"}>Afficher ce récit sur le site</label>
</fieldset>
<fieldset><legend>Fiche</legend>
<div class="deux">${champ("programme", "Programme", a.programme)}${champ("partenaires", "Partenaires", a.partenaires)}${champ("zone", "Zone", a.zone)}${champ("periode", "Période", a.periode)}</div>
</fieldset>
<fieldset><legend>Chiffre à la une</legend>
<p class="aide">Les six premiers récits de la liste donnent les chiffres de l'accueil. La page Impact montre celui de chaque récit affiché. Si vous changez la valeur, le dessin en points qui l'accompagne n'est plus affiché, jusqu'à la mise à jour de ses groupes dans src/data/impact.json.</p>
<div class="trois">${champ("une_n", "Valeur", (a.une || {}).n)}${champ("une_l", "Ce que mesure le chiffre", (a.une || {}).l)}</div>
</fieldset>
<fieldset><legend>Chiffres clés du récit</legend>
<div id="chiffres" class="pile">${(a.chiffres || []).map(blocChiffre).join("")}</div>
<div><button type="button" class="petit" id="b-chiffre">Ajouter un chiffre</button></div>
</fieldset>
<fieldset><legend>Sections</legend>
<div id="sections" class="pile">${(a.sections || []).map(blocSection).join("")}</div>
<div><button type="button" class="petit" id="b-section">Ajouter une section</button></div>
</fieldset>
<fieldset><legend>Source</legend>
${zone("source", "Document source", a.source, 2, "Rapport ou tableau de suivi d'où viennent les chiffres.")}
</fieldset>
<fieldset><legend>Suppression</legend>
<div><button type="button" class="petit danger" id="b-supprimer">Supprimer ce récit</button></div>
</fieldset>`;
  f.hidden = false; rendreListe(); f.querySelector("[name=titre]").focus();
}

function lire() {
  const f = $("#editeur"), v = (el, n) => (el.querySelector(`[name="${n}"]`) || {}).value?.trim() || "";
  const ancien = donnees.recits[courant];
  return {
    slug: ancien.slug || "",
    publie: f.querySelector("[name=publie]").checked,
    titre: v(f, "titre"), chapo: v(f, "chapo"),
    programme: v(f, "programme"), partenaires: v(f, "partenaires"), zone: v(f, "zone"), periode: v(f, "periode"),
    une: { ...ancien.une, n: v(f, "une_n"), l: v(f, "une_l") },
    chiffres: [...f.querySelectorAll(".chiffre")].map(el => ({ n: v(el, "n"), l: v(el, "l"), d: v(el, "d") })).filter(c => c.n || c.l),
    sections: [...f.querySelectorAll(".section")].map(el => {
      const s = { h: v(el, "h"), p: v(el, "p").split(/\n\s*\n/).map(t => t.replace(/\s*\n\s*/g, " ").trim()).filter(Boolean) };
      const lignes = v(el, "table").split("\n").map(l => l.split("|").map(c => c.trim())).filter(l => l.some(Boolean));
      if (lignes.length > 1) s.table = { head: lignes[0], rows: lignes.slice(1) };
      const lien = v(el, "lien").split("|").map(c => c.trim());
      if (lien[0] && lien[1]) s.lien = lien;
      return s;
    }).filter(s => s.h || s.p.length),
    ...(ancien.points ? { points: ancien.points } : {}),
    source: v(f, "source")
  };
}
/* Mise à jour légère : on ne reconstruit pas la liste, pour ne pas perdre un clic en cours */
function maj() {
  if (courant < 0) return;
  const a = donnees.recits[courant] = lire(); marquer();
  const item = $("#liste .item.actif");
  if (item) { item.querySelector(".t").textContent = a.titre || "Récit sans titre"; item.querySelector(".etat").textContent = etatTexte(a); }
  $("#editeur h2").textContent = a.titre || "Nouveau récit";
}
$("#editeur").addEventListener("input", maj);
$("#editeur").addEventListener("change", maj);
$("#editeur").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.id === "b-chiffre") { $("#chiffres").insertAdjacentHTML("beforeend", blocChiffre({})); $("#chiffres .chiffre:last-child input").focus(); return; }
  if (b.id === "b-section") { $("#sections").insertAdjacentHTML("beforeend", blocSection({})); $("#sections .section:last-child input").focus(); return; }
  if (b.id === "b-supprimer") {
    if (b.dataset.confirmer) { donnees.recits.splice(courant, 1); courant = -1; $("#editeur").hidden = true; marquer(); rendreListe(); statut($("#etat"), "Récit supprimé. Publiez pour appliquer la suppression sur le site."); }
    else { b.dataset.confirmer = "1"; b.textContent = "Confirmer la suppression"; }
    return;
  }
  const bloc = b.closest(".ligne"); if (!bloc) return;
  if (b.hasAttribute("data-retirer")) bloc.remove();
  else if (b.hasAttribute("data-haut") && bloc.previousElementSibling) bloc.parentNode.insertBefore(bloc, bloc.previousElementSibling);
  else if (b.hasAttribute("data-bas") && bloc.nextElementSibling) bloc.parentNode.insertBefore(bloc.nextElementSibling, bloc);
  else return;
  maj();
});

$("#b-nouveau").addEventListener("click", () => {
  donnees.recits.unshift({ slug: "", publie: false, titre: "", chapo: "", programme: "", partenaires: "", zone: "", periode: "", une: { n: "", l: "" }, chiffres: [{ n: "", l: "", d: "" }], sections: [{ h: "", p: [] }], source: "" });
  marquer(); ouvrir(0);
});

/* Publication */
function marquer() { modifie = true; majBarre(); }
function majBarre() { $("#b-publier").disabled = !modifie; if (modifie) statut($("#etat"), "Modifications non publiées."); }
function verifier() {
  const erreurs = [], vus = new Set();
  donnees.recits.forEach((a, i) => {
    const nom = a.titre || "Récit n° " + (i + 1);
    if (!a.titre) erreurs.push(nom + " : titre manquant.");
    if (a.publie !== false) {
      if (!a.chapo) erreurs.push(nom + " : chapô manquant.");
      if (!a.une || !a.une.n || !a.une.l) erreurs.push(nom + " : chiffre à la une incomplet.");
      if (!a.source) erreurs.push(nom + " : source manquante.");
    }
    if (!a.slug && a.titre) { let s = slugifier(a.titre) || "recit", k = 2; while (donnees.recits.some(x => x !== a && x.slug === s)) s = slugifier(a.titre) + "-" + k++; a.slug = s; }
    if (a.slug && vus.has(a.slug)) erreurs.push(nom + " : adresse déjà utilisée par un autre récit.");
    vus.add(a.slug);
  });
  return erreurs;
}
$("#b-publier").addEventListener("click", async () => {
  if (courant >= 0) donnees.recits[courant] = lire();
  const erreurs = verifier();
  if (erreurs.length) return statut($("#etat"), "Publication impossible. " + erreurs.join(" "), "erreur");
  const b = $("#b-publier"); b.disabled = true; statut($("#etat"), "Publication en cours…");
  try {
    const j = await gh("/contents/" + FICHIER, { method: "PUT", body: JSON.stringify({ message: "Impact : mise à jour des récits depuis l'administration", content: en64(JSON.stringify(donnees, null, 2) + "\n"), branch: BRANCHE, ...(sha ? { sha } : {}) }) });
    sha = j.content.sha; modifie = false; rendreListe(); if (courant >= 0) ouvrir(courant);
    const el = $("#etat"); statut(el, "Publié. Le site affiche la nouvelle version d'ici quelques minutes. ", "ok");
    if (j.commit && j.commit.html_url) el.insertAdjacentHTML("beforeend", `<a href="${esc(j.commit.html_url)}" target="_blank" rel="noopener">Voir l'enregistrement sur GitHub</a>`);
  } catch (e) {
    b.disabled = false;
    statut($("#etat"), e.status === 409 || e.status === 422 ? "Le fichier des récits a été modifié ailleurs entre-temps. Notez vos changements, rechargez la page, puis refaites-les." : e.status === 403 || e.status === 404 ? "GitHub refuse l'écriture : le jeton doit avoir la permission Contents en lecture et en écriture sur le dépôt " + DEPOT + "." : "Échec de la publication : " + e.message, "erreur");
  }
});
window.addEventListener("beforeunload", e => { if (modifie) { e.preventDefault(); e.returnValue = ""; } });

/* Reprise de session */
const memo = sessionStorage.getItem(CLE);
if (memo) connecter(memo);
