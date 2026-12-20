// Validation HTML des pages générées (html-validate, règles de .htmlvalidate.json).
// Usage : node outils/qualite/html.mjs [--site <dossier>] [--reference <dossier>]
//   --site       copie contrôlée (par défaut la racine du dépôt, après npm run generer)
//   --reference  copie de comparaison (main) : seules les erreurs absentes de main font échouer le contrôle ;
//                les erreurs déjà présentes sur main sont listées sans bloquer.
// Code de sortie 1 s'il y a une nouvelle erreur.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { FileSystemConfigLoader, HtmlValidate } from "html-validate";
import { RACINE, adresses, argument, rapport, verifierDossier } from "./commun.mjs";

const SITE = verifierDossier(argument("site", RACINE), "Site");
const REFERENCE = argument("reference") ? verifierDossier(argument("reference"), "Référence") : null;
/* Les règles sont celles du dépôt contrôlé, appliquées aux deux copies. */
const validateur = new HtmlValidate(
  new FileSystemConfigLoader(JSON.parse(readFileSync(join(RACINE, ".htmlvalidate.json"), "utf8")))
);

/* Fichier HTML servi pour une adresse : dossier/index.html, ou 404.html pour l'adresse inconnue. */
function fichier(racine, adresse) {
  if (adresse === "/adresse-introuvable/") return join(racine, "404.html");
  return join(racine, adresse, "index.html");
}

async function erreurs(racine) {
  const liste = [];
  for (const adresse of adresses(racine)) {
    const chemin = fichier(racine, adresse);
    const resultat = await validateur.validateString(readFileSync(chemin, "utf8"), chemin);
    for (const r of resultat.results)
      for (const m of r.messages)
        liste.push({
          adresse,
          regle: m.ruleId,
          message: m.message,
          ligne: m.line,
          cle: `${adresse} ${m.ruleId} ${m.message}`
        });
  }
  return liste;
}

const actuelles = await erreurs(SITE);
const anciennes = REFERENCE ? await erreurs(REFERENCE) : [];
/* Une erreur est nouvelle si la même page en compte davantage du même type que sur main. */
const restantes = new Map();
for (const e of anciennes) restantes.set(e.cle, (restantes.get(e.cle) || 0) + 1);
const nouvelles = [];
const connues = [];
for (const e of actuelles) {
  const n = restantes.get(e.cle) || 0;
  if (n > 0) {
    restantes.set(e.cle, n - 1);
    connues.push(e);
  } else nouvelles.push(e);
}

const ligne = e => `| ${e.adresse} | ${e.regle} | ${e.message.replace(/\|/g, "\\|")} | ${e.ligne} |`;
let texte = `## Validation HTML\n\n${adresses(SITE).length} pages validées : ${nouvelles.length} nouvelle(s) erreur(s), ${connues.length} erreur(s) déjà présente(s) sur main.\n`;
if (nouvelles.length)
  texte += `\n**Nouvelles erreurs (bloquantes)**\n\n| Page | Règle | Message | Ligne |\n| --- | --- | --- | --- |\n${nouvelles.map(ligne).join("\n")}\n`;
if (connues.length)
  texte += `\n<details><summary>Erreurs déjà présentes sur main (non bloquantes)</summary>\n\n| Page | Règle | Message | Ligne |\n| --- | --- | --- | --- |\n${connues.map(ligne).join("\n")}\n\n</details>\n`;
rapport(texte);
process.exitCode = nouvelles.length ? 1 : 0;
