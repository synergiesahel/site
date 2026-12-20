// Variantes WebP des photos, à lancer après l'ajout d'une photo : npm run images
// Pour chaque fichier JPEG de assets/photos/ et assets/equipe/, crée dans le sous-dossier webp/ les largeurs utiles
// (photos : 480, 800 et la largeur d'origine jusqu'à 1600 px ; portraits : 96 et 240 px). Un fichier déjà présent et
// plus récent que l'original n'est pas refait. Demande ImageMagick (commande convert), présent sur les machines
// de GitHub Actions. npm run verifier signale toute photo sans ses variantes.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { LARGEURS_PHOTO, LARGEURS_PORTRAIT, variantes } from "./images-communs.mjs";

const RACINE = join(dirname(fileURLToPath(import.meta.url)), "..");
let faites = 0;
for (const [dossier, largeurs] of [
  ["assets/photos", LARGEURS_PHOTO],
  ["assets/equipe", LARGEURS_PORTRAIT]
]) {
  const abs = join(RACINE, dossier);
  mkdirSync(join(abs, "webp"), { recursive: true });
  const jpeg = readdirSync(abs).filter(f => /\.jpe?g$/i.test(f));
  /* Les fichiers -800 d'un couple -800 / -1600 (carrousels) n'ont pas besoin de variantes : celles du -1600 servent. */
  for (const f of jpeg.filter(
    f => !(/-800\.jpe?g$/i.test(f) && jpeg.includes(f.replace(/-800(\.jpe?g)$/i, "-1600$1")))
  )) {
    const src = join(abs, f);
    const largeur = Number(execFileSync("identify", ["-format", "%w", src], { encoding: "utf8" }));
    for (const [w, sortie] of variantes(f, largeur, largeurs)) {
      const cible = join(abs, sortie);
      if (existsSync(cible) && statSync(cible).mtimeMs >= statSync(src).mtimeMs) continue;
      execFileSync("convert", [src, "-strip", "-resize", `${w}x`, "-quality", "78", cible]);
      faites++;
    }
  }
}
console.log(`${faites} variante(s) WebP créée(s).`);
