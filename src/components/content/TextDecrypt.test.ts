import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

import { afficherTexteAnime } from "../../test-utils";

// Simulé par setupTests.ts pour les autres tests : c'est le vrai composant ici.
vi.unmock("./TextDecrypt");

const COURT = "Mes Projets";
const LONG = "Performances Business";

const CHANGEMENTS = [
  ["plus long", COURT, LONG],
  ["plus court", LONG, COURT],
  ["de même longueur", "Full Stack", "Mon projet"],
];

const longueurMinimale = (etats: string[]) => Math.min(...etats.map(({ length }) => length));

// Nombre de positions où les deux textes diffèrent.
const ecart = (a: string, b: string) =>
  Array.from({ length: Math.max(a.length, b.length) }).filter(
    (_, position) => a.charAt(position) !== b.charAt(position)
  ).length;

// Au moins un caractère étranger aux textes : un simple remplacement progressif
// de l'un par l'autre ne compte pas.
const estBrouille = (etat: string, ...textes: string[]) =>
  [...etat].some((caractere) => !textes.join("").includes(caractere));

describe("texte animé", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  test("au chargement, part du texte exact, le brouille sans le raccourcir, puis le rend", () => {
    const { lire, terminer } = afficherTexteAnime(LONG);
    expect(lire()).toBe(LONG);

    const etats = terminer();

    expect(longueurMinimale(etats)).toBeGreaterThanOrEqual(LONG.length);
    expect(etats.some((etat) => estBrouille(etat, LONG))).toBe(true);
    expect(lire()).toBe(LONG);
  });

  test.each(CHANGEMENTS)("animation finie, passe à un texte %s", (_cas, ancien, nouveau) => {
    const { lire, terminer, changer } = afficherTexteAnime(ancien);
    terminer();

    changer(nouveau);
    expect(lire()).toBe(ancien);
    const etats = terminer();

    expect(longueurMinimale(etats)).toBeGreaterThanOrEqual(Math.min(ancien.length, nouveau.length));
    expect(etats.some((etat) => estBrouille(etat, ancien, nouveau))).toBe(true);
    expect(lire()).toBe(nouveau);
  });

  test.each(CHANGEMENTS)(
    "en pleine animation, passe à un texte %s en partant de ce qui est affiché",
    (_cas, ancien, nouveau) => {
      const { lire, avancer, terminer, changer } = afficherTexteAnime(ancien);
      // Loin de l'ancien texte comme du nouveau : repartir de l'un d'eux se verrait.
      const loinDe = (texte: string) => ecart(lire(), texte) > (ancien.length * 2) / 3;
      while (!loinDe(ancien) || !loinDe(nouveau)) {
        if (vi.getTimerCount() === 0) throw new Error("Le texte n'est jamais assez brouillé.");
        avancer();
      }
      const avant = lire();

      changer(nouveau);
      expect(lire()).toBe(avant);
      const premier = avancer();
      const etats = [premier, ...terminer()];

      expect(ecart(avant, premier)).toBeLessThan(avant.length / 3);
      expect(longueurMinimale(etats)).toBeGreaterThanOrEqual(
        Math.min(ancien.length, nouveau.length)
      );
      expect(lire()).toBe(nouveau);
    }
  );

  test("retiré de la page en pleine animation, ne laisse aucune minuterie", () => {
    const { avancer, changer, quitter } = afficherTexteAnime(COURT);
    avancer();
    changer(LONG);
    avancer();
    expect(vi.getTimerCount()).toBeGreaterThan(0);

    quitter();

    expect(vi.getTimerCount()).toBe(0);
  });
});
