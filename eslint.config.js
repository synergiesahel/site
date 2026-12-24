// Configuration d'ESLint (npm run lint).
// assets/js/ : modules chargés par le navigateur, et exécutés aussi par outils/generer.mjs dans Node.
// outils/ : scripts Node. Les fichiers générés et les dépendances sont ignorés.
import js from "@eslint/js";
import globals from "globals";

export default [
  { ignores: ["node_modules/", "assets/js/contenu.js", "assets/en/"] },
  js.configs.recommended,
  {
    rules: {
      // Les espaces insécables du français sont voulus dans les textes et les commentaires.
      "no-irregular-whitespace": ["error", { skipStrings: true, skipTemplates: true, skipComments: true }]
    }
  },
  {
    files: ["assets/js/**/*.js"],
    languageOptions: { ecmaVersion: 2022, sourceType: "module", globals: { ...globals.browser } }
  },
  {
    // Page /admin/ : script classique (non module) chargé par le navigateur.
    files: ["admin/**/*.js"],
    languageOptions: { ecmaVersion: 2022, sourceType: "script", globals: { ...globals.browser } }
  },
  {
    files: ["outils/**/*.mjs", "eslint.config.js"],
    languageOptions: { ecmaVersion: 2022, sourceType: "module", globals: { ...globals.node } }
  },
  {
    // Contrôles dans le navigateur : une partie du code s'exécute dans la page (page.evaluate).
    files: ["outils/qualite/navigateur.mjs"],
    languageOptions: { globals: { ...globals.node, ...globals.browser } }
  }
];
