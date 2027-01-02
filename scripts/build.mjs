/*
 * Construit le site, puis écrit dans build/index.html le HTML de la page
 * d'accueil, lisible sans exécuter JavaScript.
 */
import { existsSync } from "node:fs";
import { readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build, resolveConfig } from "vite";

process.env.NODE_ENV = "production";

const racine = fileURLToPath(new URL("..", import.meta.url));
const dossierTemporaire = path.join(racine, "node_modules", ".cache", "prerendu");

const lireJson = async (chemin) => JSON.parse(await readFile(path.join(racine, chemin), "utf8"));

const ENTITES = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#x27;": "'" };

const normaliser = (texte) => texte.replace(/\s+/g, " ").trim();

const texteVisible = (html) =>
  normaliser(
    html
      .replace(/<[^>]*>/g, " ")
      .replace(/&(?:amp|lt|gt|quot|#x27);/g, (entite) => ENTITES[entite])
  );

const rendreHorsNavigateur = async () => {
  try {
    await build({
      root: racine,
      logLevel: "warn",
      build: {
        ssr: "src/prerender.tsx",
        outDir: dossierTemporaire,
        emptyOutDir: true,
        copyPublicDir: false,
        rolldownOptions: { output: { entryFileNames: "prerender.mjs" } },
      },
      // Node importe mal certains paquets CommonJS (react-transition-group) : tout est regroupé.
      ssr: { noExternal: true },
    });

    const entree = path.join(dossierTemporaire, "prerender.mjs");
    const { prerendre } = await import(pathToFileURL(entree).href);
    return prerendre();
  } finally {
    await rm(dossierTemporaire, { recursive: true, force: true });
  }
};

const verifierContenu = async (html) => {
  const { basics } = await lireJson("src/settings/resume.json");
  const textes = await lireJson("src/components/i18n/translations/en/common.json");
  const { title: titreProjets, ...descriptions } = textes.works;

  const attendus = [
    ...basics.name.split(" ").map((partie) => ["nom", partie]),
    ["titre du métier", textes.content.job1],
    ["titre du métier", textes.content.job2],
    ["titre de la section des projets", titreProjets],
    ...Object.values(descriptions).map((texte) => ["description d'un projet", texte]),
    ["présentation", textes.about.aboutme],
  ];
  const visible = texteVisible(html);
  const manquants = attendus
    .filter(([, texte]) => !visible.includes(normaliser(texte)))
    .map(([nature, texte]) => `${nature} (« ${texte} »)`);

  // Les titres des projets ne sont écrits que dans le composant Works.
  const titres = [...html.matchAll(/<h3 class="title">([\s\S]*?)<\/h3>/g)];
  if (titres.length === 0 || titres.some(([, titre]) => texteVisible(titre) === "")) {
    manquants.push("titre d'un projet");
  }

  if (manquants.length > 0) {
    throw new Error(`Contenu absent du HTML pré-rendu : ${manquants.join(", ")}.`);
  }
};

// Les deux constructions doivent donner la même empreinte aux images et aux PDF.
const verifierFichiers = (html, { outDir, assetsDir }) => {
  const adresses = html.match(new RegExp(`/${assetsDir}/[^"'()\\s&]+`, "g")) ?? [];
  const absents = adresses.filter((adresse) => !existsSync(path.join(racine, outDir, adresse)));
  if (absents.length > 0) {
    throw new Error(`Fichiers cités par le HTML pré-rendu mais absents : ${absents.join(", ")}.`);
  }
};

// Remplacement par une fonction : un « $ » du contenu serait interprété dans une chaîne.
const inserer = (page, repere, contenu, nom) => {
  if (!repere.test(page)) {
    throw new Error(`${nom} introuvable dans le fichier index.html construit.`);
  }
  return page.replace(repere, () => contenu);
};

try {
  const config = await resolveConfig({ root: racine }, "build", "production");
  await build({ root: racine });

  const { html, css } = await rendreHorsNavigateur();
  await verifierContenu(html);
  verifierFichiers(html, config.build);

  const fichier = path.join(racine, config.build.outDir, "index.html");
  let page = await readFile(fichier, "utf8");
  page = inserer(page, /<div id="root">\s*<\/div>/, `<div id="root">${html}</div>`, "#root vide");
  page = inserer(page, /<\/head>/, `<style id="styles-prerendu">${css}</style></head>`, "</head>");
  await writeFile(fichier, page);

  console.log("Pré-rendu écrit dans index.html.");
} catch (erreur) {
  console.error("Échec de la construction du site.");
  console.error(erreur);
  process.exitCode = 1;
}
