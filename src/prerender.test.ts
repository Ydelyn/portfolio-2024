// @vitest-environment node

/*
 * Exécuté sans navigateur, comme le pré-rendu. test-utils.tsx n'est pas importé :
 * il a besoin de `window`.
 */
import { describe, expect, test, vi } from "vitest";

import { traductions } from "./app/creerSite";
import { prerendre } from "./prerender";
import resume from "./settings/resume.json";

// Simulés par setupTests.ts, mais leur comportement hors navigateur est vérifié ici.
vi.unmock("./components/content/TextDecrypt");
vi.unmock("./components/background/DisplacementSphere");

const ENTITES: Record<string, string> = {
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#x27;": "'",
};

const nettoyer = (texte: string) =>
  texte
    .replace(/&(?:amp|lt|gt|quot|#x27);/g, (entite) => ENTITES[entite])
    .replace(/\s+/g, " ")
    .trim();

const textesVisibles = (html: string) => html.split(/<[^>]*>/).map(nettoyer);

// React échappe ces caractères dans les valeurs : ils ne font que délimiter.
const textesEtAttributs = (html: string) => html.split(/[<>"]/).map(nettoyer);

const valeurs = (textes: object): string[] =>
  Object.values(textes).flatMap((valeur: string | object) =>
    typeof valeur === "string" ? [valeur] : valeurs(valeur)
  );

const { title: titreProjets, ...descriptions } = traductions.en.works;

describe("pré-rendu", () => {
  test("le site s'affiche sans navigateur, scène 3D comprise", () => {
    expect(typeof window).toBe("undefined");
    expect(import.meta.env.SSR).toBe(true);

    expect(prerendre().html).toContain("<canvas");
  });

  test("le HTML contient le nom, le métier, les projets et la présentation", () => {
    const [prenom, pseudo, nom] = resume.basics.name.split(" ");
    const { content, about } = traductions.en;

    expect(textesVisibles(prerendre().html)).toEqual(
      expect.arrayContaining([
        `${prenom} (${pseudo}) ${nom}`,
        content.job1,
        content.job2,
        titreProjets,
        ...Object.values(descriptions),
        about.greetings,
        about.aboutme,
      ])
    );
  });

  test("chaque projet a un titre non vide", () => {
    const titres = [...prerendre().html.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)].map(([, titre]) =>
      textesVisibles(titre).join("")
    );

    expect(titres).toHaveLength(Object.keys(descriptions).length);
    expect(titres).not.toContain("");
  });

  test("le HTML ne contient aucun texte français", () => {
    const anglais = valeurs(traductions.en);
    const propresAuFrancais = valeurs(traductions.fr).filter((texte) => !anglais.includes(texte));
    const presents = textesEtAttributs(prerendre().html);

    expect(propresAuFrancais).not.toEqual([]);
    expect(propresAuFrancais.filter((texte) => presents.includes(texte))).toEqual([]);
  });

  test("les styles de la page et des composants sont renvoyés à part", () => {
    const { html, css } = prerendre();

    expect(html).not.toMatch(/<style/i);
    expect(css).toMatch(/\bbody\s*\{/); // CssBaseline
    expect(css).toContain(".css-"); // composants
  });

  test("le HTML ne contient aucun préchargement", () => {
    const { html } = prerendre();

    // React n'en ajoute que pour les images : sans elles, rien ne serait vérifié.
    expect(html).toMatch(/<img\b/);
    expect(html).not.toMatch(/<link\b[^>]*\brel="preload"/i);
  });

  test("le HTML contient les liens vers les réseaux sociaux", () => {
    const adresses = [...prerendre().html.matchAll(/<a\b[^>]*\bhref="([^"]*)"/g)].map(
      ([, adresse]) => nettoyer(adresse)
    );

    expect(adresses).toEqual(
      expect.arrayContaining(resume.basics.profiles.map(({ url }) => url))
    );
  });

  test("deux appels successifs donnent le même HTML", () => {
    expect(prerendre().html).toBe(prerendre().html);
  });
});
