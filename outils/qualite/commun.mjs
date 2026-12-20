// Fonctions partagées par les contrôles qualité (outils/qualite/) : liste des adresses du site, serveur local,
// navigateur, lecture des arguments et rapport. Voir docs/controles-qualite.md.
import { spawn } from "node:child_process";
import { appendFileSync, existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const RACINE = resolve(dirname(fileURLToPath(import.meta.url)), "../..");

/* Arguments de la forme --nom valeur. */
export function argument(nom, parDefaut = null) {
  const i = process.argv.indexOf(`--${nom}`);
  return i > -1 && process.argv[i + 1] ? process.argv[i + 1] : parDefaut;
}

/* Adresses contrôlées : toutes celles du plan du site, la page d'administration et une adresse inconnue
   (page 404). Le plan du site lu est celui de la copie contrôlée. */
export function adresses(racine) {
  const plan = readFileSync(join(racine, "sitemap.xml"), "utf8");
  const liste = [...plan.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]).pathname);
  return [...new Set([...liste, "/admin/", "/adresse-introuvable/"])];
}

/* Sert un dossier avec outils/serveur.mjs (même comportement que GitHub Pages) et attend qu'il réponde. */
export async function servir(racine, port) {
  /* Un port déjà occupé (autre serveur resté ouvert) servirait une autre copie du site : on passe au suivant. */
  for (;;) {
    try {
      await fetch(`http://127.0.0.1:${port}/`);
      port++;
    } catch {
      break;
    }
  }
  const serveur = spawn(process.execPath, [join(RACINE, "outils/serveur.mjs"), String(port), racine], {
    stdio: "ignore"
  });
  const base = `http://127.0.0.1:${port}`;
  for (let i = 0; i < 50; i++) {
    try {
      await fetch(base + "/");
      return { base, arreter: () => serveur.kill() };
    } catch {
      await new Promise(r => setTimeout(r, 100));
    }
  }
  serveur.kill();
  throw new Error(`Le serveur local ne répond pas sur ${base}`);
}

/* Chromium de Playwright ; CHROMIUM_CHEMIN permet d'en utiliser un autre (poste sans téléchargement).
   Seul le serveur local est joignable : les autres sites (polices Google) ne sont pas résolus, pour que les
   deux copies comparées s'affichent avec les mêmes polices de secours et que le contrôle ne dépende d'aucun
   service extérieur. */
export async function navigateur() {
  const { chromium } = await import("playwright");
  const chemin = process.env.CHROMIUM_CHEMIN;
  const args = ["--host-resolver-rules=MAP * ~NOTFOUND , EXCLUDE 127.0.0.1"];
  return chromium.launch(
    chemin ? { executablePath: chemin, args: [...args, "--no-sandbox", "--disable-gpu", "--no-zygote"] } : { args }
  );
}

/* Écrit le rapport dans la console et, sur GitHub Actions, dans le résumé de l'exécution. */
export function rapport(texte) {
  console.log(texte);
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, texte + "\n");
}

export function verifierDossier(dossier, role) {
  if (!dossier || !existsSync(join(dossier, "sitemap.xml"))) {
    throw new Error(`${role} : dossier introuvable ou sans sitemap.xml (${dossier})`);
  }
  return resolve(dossier);
}
