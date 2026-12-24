// Contrôles dans un navigateur (Chromium de Playwright), sur ordinateur (1440 px) et sur mobile (390 px),
// pour chaque adresse du plan du site, plus /admin/ et la page 404 :
//   1. erreurs JavaScript et erreurs de console (dont les blocages de Content-Security-Policy) ;
//   2. débordement horizontal (page plus large que l'écran) ;
//   3. accessibilité WCAG 2.2 niveau AA avec axe-core, contraste des couleurs compris ;
//   4. comparaison visuelle pleine page avec main (part de pixels différents, pixelmatch).
// Usage : node outils/qualite/navigateur.mjs --site <dossier> [--reference <dossier>] [--sortie <dossier>]
// Avec --reference (copie de main), seuls les défauts absents de main font échouer le contrôle ; les défauts
// déjà présents sur main sont listés sans bloquer. Un écart visuel au-delà du seuil bloque, sauf si la variable
// APPARENCE_MODIFIEE vaut « oui » (étiquette « apparence-modifiee » posée sur la demande de fusion).
// Les autres sites (polices Google) sont injoignables pendant le contrôle (voir commun.mjs).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join, resolve } from "node:path";
import pixelmatch from "pixelmatch";
import { PNG } from "pngjs";
import { RACINE, adresses, argument, navigateur, rapport, servir, verifierDossier } from "./commun.mjs";

const SITE = verifierDossier(argument("site", RACINE), "Site");
const REFERENCE = argument("reference") ? verifierDossier(argument("reference"), "Référence") : null;
const SORTIE = resolve(argument("sortie", join(RACINE, "rapport-qualite")));
/* Part de pixels différents au-delà de laquelle une page est considérée comme changée (en %). */
const SEUIL_ECART = Number(argument("seuil", "1"));
const APPARENCE_MODIFIEE = process.env.APPARENCE_MODIFIEE === "oui";
const FORMATS = {
  ordinateur: { viewport: { width: 1440, height: 900 } },
  mobile: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }
};
const TAGS_AXE = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
const AXE = readFileSync(createRequire(import.meta.url).resolve("axe-core/axe.min.js"), "utf8");
mkdirSync(SORTIE, { recursive: true });

/* Ouvre une adresse, fait défiler la page pour déclencher les apparitions et les images différées,
   puis relève les défauts et prend la capture pleine page. */
async function examiner(contexte, base, adresse) {
  const page = await contexte.newPage();
  const erreurs = [];
  page.on("pageerror", e => erreurs.push(String(e.message || e).split("\n")[0]));
  page.on("console", m => {
    const t = m.text();
    /* Les autres sites sont injoignables volontairement : leur échec n'est pas un défaut du site.
       La page 404 répond 404 par construction. */
    if (m.type() !== "error" || /ERR_NAME_NOT_RESOLVED/.test(t)) return;
    if (adresse === "/adresse-introuvable/" && /status of 404/.test(t)) return;
    erreurs.push(t.split("\n")[0]);
  });
  await page.goto(base + adresse, { waitUntil: "load", timeout: 60000 });
  await page.evaluate(async () => {
    /* decoding="async" laisse la capture partir avant le décodage d'une photo : la zone reste vide et la page
       semble changée. Le décodage est donc attendu, de la même façon sur les deux copies. */
    document.querySelectorAll("img").forEach(i => {
      i.decoding = "sync";
      i.loading = "eager";
    });
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y);
      await new Promise(r => setTimeout(r, 30));
    }
    window.scrollTo(0, 0);
    await Promise.race([
      Promise.all([...document.images].map(i => (i.complete ? 0 : new Promise(r => (i.onload = i.onerror = r))))),
      new Promise(r => setTimeout(r, 8000))
    ]);
    await Promise.race([
      Promise.all([...document.images].map(i => i.decode().catch(() => 0))),
      new Promise(r => setTimeout(r, 8000))
    ]);
    await document.fonts.ready;
  });
  await page.waitForTimeout(600);

  /* Largeur de l'écran simulé : sur mobile, le navigateur élargit la fenêtre (innerWidth) quand une page
     déborde, il faut donc comparer à la largeur de l'écran et non à innerWidth. */
  const debordement = await page.evaluate(largeur => {
    const total = Math.max(document.documentElement.scrollWidth, window.innerWidth);
    const fautifs = [];
    if (total > largeur + 1) {
      for (const el of document.body.querySelectorAll("*")) {
        const r = el.getBoundingClientRect();
        if (
          r.width &&
          r.right > largeur + 1 &&
          ![...el.children].some(e => e.getBoundingClientRect().right > largeur + 1)
        ) {
          const classe =
            typeof el.className === "string" && el.className.trim() ? "." + el.className.trim().split(/\s+/)[0] : "";
          fautifs.push(`${el.tagName.toLowerCase()}${classe} (${Math.round(r.right)} px)`);
          if (fautifs.length === 3) break;
        }
      }
    }
    return { largeur, total, fautifs };
  }, page.viewportSize().width);

  /* axe-core lit lui-même les feuilles de style : ses requêtes ne doivent pas compter comme erreurs du site. */
  const erreursPage = [...erreurs];
  await page.evaluate(AXE);
  const axe = await page.evaluate(
    tags =>
      window.axe.run(document, { runOnly: { type: "tag", values: tags }, resultTypes: ["violations"], preload: false }),
    TAGS_AXE
  );
  const violations = axe.violations.map(v => ({
    regle: v.id,
    impact: v.impact,
    aide: v.help,
    noeuds: v.nodes.length,
    exemples: v.nodes.slice(0, 3).map(n => n.target.join(" "))
  }));

  const capture = await page.screenshot({ fullPage: true, animations: "disabled", caret: "hide" });
  await page.close();
  return { erreurs: erreursPage, debordement, violations, capture };
}

async function parcourir(racine, port, format) {
  const { base, arreter } = await servir(racine, port);
  const contexte = await navigateurOuvert.newContext({
    ...FORMATS[format],
    reducedMotion: "reduce",
    deviceScaleFactor: 1
  });
  /* Les fonds animés SVG sont figés à leur état initial, de la même façon sur les deux copies. */
  await contexte.route("**/assets/motions/*.svg", async route => {
    const r = await route.fetch();
    const corps = (await r.text()).replace(
      /<\/svg>\s*$/,
      "<style>*{animation:none!important;transition:none!important}</style></svg>"
    );
    await route.fulfill({ response: r, body: corps });
  });
  /* Une photo peinte une première fois avec decoding="async" peut manquer sur la capture, même décodée ensuite :
     changer l'attribut ne la fait pas repeindre. Les photos sont donc servies sans différé, dès le HTML et de la
     même façon sur les deux copies. */
  await contexte.route(
    u => u.origin === new URL(base).origin && !/\.\w+$/.test(u.pathname),
    async route => {
      if (route.request().resourceType() !== "document") return route.fallback();
      const r = await route.fetch();
      const corps = (await r.text())
        .replaceAll('decoding="async"', 'decoding="sync"')
        .replaceAll('loading="lazy"', 'loading="eager"');
      await route.fulfill({ response: r, body: corps });
    }
  );
  const resultats = {};
  const liste = adresses(racine);
  /* Trois pages à la fois. */
  for (let i = 0; i < liste.length; i += 3) {
    await Promise.all(
      liste.slice(i, i + 3).map(async a => {
        try {
          resultats[a] = await examiner(contexte, base, a);
        } catch (e) {
          resultats[a] = { echec: String(e.message || e).split("\n")[0] };
        }
      })
    );
  }
  await contexte.close();
  arreter();
  return resultats;
}

const navigateurOuvert = await navigateur();
const bloquants = [];
const connus = [];
const ecarts = [];
const lignesJson = [];
let port = 8300;

for (const format of Object.keys(FORMATS)) {
  const actuel = await parcourir(SITE, port++, format);
  const reference = REFERENCE ? await parcourir(REFERENCE, port++, format) : {};
  for (const [adresse, r] of Object.entries(actuel)) {
    const ref = reference[adresse];
    const lieu = `${adresse} (${format})`;
    if (r.echec) {
      bloquants.push(`${lieu} : la page n'a pas pu être contrôlée (${r.echec})`);
      continue;
    }
    /* 1. Erreurs JavaScript et console */
    const erreursRef = new Set(ref && !ref.echec ? ref.erreurs : []);
    for (const e of new Set(r.erreurs))
      (erreursRef.has(e) ? connus : bloquants).push(`${lieu} : erreur de console « ${e} »`);
    /* 2. Débordement horizontal : bloquant s'il apparaît ou s'élargit par rapport à main */
    const d = r.debordement;
    if (d.total > d.largeur + 1) {
      const dRef = ref && !ref.echec ? ref.debordement.total : 0;
      const texte = `${lieu} : la page fait ${d.total} px de large pour un écran de ${d.largeur} px${d.fautifs.length ? ", éléments en cause : " + d.fautifs.join(", ") : ""}`;
      (dRef >= d.total ? connus : bloquants).push(texte);
    }
    /* 3. Accessibilité : bloquant si une règle apparaît ou touche plus d'éléments que sur main */
    const axeRef = new Map((ref && !ref.echec ? ref.violations : []).map(v => [v.regle, v.noeuds]));
    for (const v of r.violations) {
      const texte = `${lieu} : accessibilité, ${v.regle} (${v.impact}) « ${v.aide} », ${v.noeuds} élément(s), par exemple ${v.exemples.join(" ; ")}`;
      ((axeRef.get(v.regle) || 0) >= v.noeuds ? connus : bloquants).push(texte);
    }
    /* 4. Comparaison visuelle */
    let ecart = null;
    if (ref && !ref.echec) {
      const pa = PNG.sync.read(ref.capture);
      const pb = PNG.sync.read(r.capture);
      const w = Math.max(pa.width, pb.width);
      const h = Math.max(pa.height, pb.height);
      const cadre = png => {
        const o = new PNG({ width: w, height: h });
        o.data.fill(255);
        PNG.bitblt(png, o, 0, 0, png.width, png.height, 0, 0);
        return o;
      };
      const diff = new PNG({ width: w, height: h });
      const n = pixelmatch(cadre(pa).data, cadre(pb).data, diff.data, w, h, { threshold: 0.1 });
      ecart = +((100 * n) / (w * h)).toFixed(4);
      if (ecart > SEUIL_ECART) {
        const id = (adresse.replace(/\//g, "_") || "_") + "-" + format;
        const dossier = join(SORTIE, "ecarts-visuels");
        mkdirSync(dossier, { recursive: true });
        writeFileSync(join(dossier, id + "-main.png"), ref.capture);
        writeFileSync(join(dossier, id + "-demande.png"), r.capture);
        writeFileSync(join(dossier, id + "-ecart.png"), PNG.sync.write(diff));
        ecarts.push(
          `${lieu} : ${ecart} % de pixels différents (${pa.width}×${pa.height} sur main, ${pb.width}×${pb.height} dans la demande)`
        );
      }
    }
    lignesJson.push({
      adresse,
      format,
      erreurs: r.erreurs,
      debordement: d,
      accessibilite: r.violations,
      ecart_visuel_pct: ecart
    });
  }
}
await navigateurOuvert.close();
writeFileSync(join(SORTIE, "navigateur.json"), JSON.stringify(lignesJson, null, 1));

const nbPages = new Set(lignesJson.map(l => l.adresse)).size;
const ecartMax = Math.max(0, ...lignesJson.map(l => l.ecart_visuel_pct || 0));
const liste = t => t.map(x => `- ${x}`).join("\n");
let texte = `## Contrôles dans le navigateur\n\n${nbPages} pages, ordinateur (1440 px) et mobile (390 px) : ${bloquants.length} défaut(s) nouveau(x), ${connus.length} défaut(s) déjà présent(s) sur main.`;
texte += REFERENCE
  ? ` Écart visuel maximal avec main : ${ecartMax} % (seuil ${SEUIL_ECART} %).\n`
  : " Pas de comparaison avec main (aucune référence donnée).\n";
if (bloquants.length) texte += `\n**Défauts nouveaux (bloquants)**\n\n${liste(bloquants)}\n`;
if (ecarts.length) {
  texte += APPARENCE_MODIFIEE
    ? `\n**Pages changées visuellement (changement annoncé par l'étiquette « apparence-modifiee », non bloquant)**\n\n${liste(ecarts)}\n`
    : `\n**Pages changées visuellement (bloquant : poser l'étiquette « apparence-modifiee » si le changement est voulu)**\n\n${liste(ecarts)}\n`;
  texte += "\nCaptures avant, après et écart : fichier « rapport-qualite-navigateur » joint à l'exécution.\n";
}
if (connus.length)
  texte += `\n<details><summary>Défauts déjà présents sur main (non bloquants)</summary>\n\n${liste(connus)}\n\n</details>\n`;
rapport(texte);
process.exitCode = bloquants.length || (ecarts.length && !APPARENCE_MODIFIEE) ? 1 : 0;
