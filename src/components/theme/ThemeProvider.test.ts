import { beforeEach, describe, expect, test } from "vitest";

import {
  afficherSite,
  basculerTheme,
  preparerNavigateur,
  retirerLocalStorage,
  themeAffiche,
} from "../../test-utils";

describe("thème", () => {
  beforeEach(preparerNavigateur);

  test.each([
    ["clair", false],
    ["sombre", true],
  ])("sans choix enregistré, suit la préférence système : %s", (attendu, systemeSombre) => {
    afficherSite({ systemeSombre });

    expect(themeAffiche()).toBe(attendu);
  });

  test("le bouton bascule le thème dans les deux sens", () => {
    afficherSite();

    basculerTheme();
    expect(themeAffiche()).toBe("sombre");

    basculerTheme();
    expect(themeAffiche()).toBe("clair");
  });

  // Le choix est toujours l'inverse de la préférence système : si rien n'était
  // conservé, le rechargement reviendrait à celle-ci et le test échouerait.
  test.each([
    ["sombre", false],
    ["clair", true],
  ])("le choix « %s » est conservé au rechargement", (choix, systemeSombre) => {
    const { quitter } = afficherSite({ systemeSombre });
    basculerTheme();
    quitter();

    afficherSite({ systemeSombre });

    expect(themeAffiche()).toBe(choix);
  });

  test("sans localStorage, le site s'affiche et le thème bascule", () => {
    retirerLocalStorage();
    afficherSite();
    const initial = themeAffiche();

    basculerTheme();
    expect(themeAffiche()).not.toBe(initial);
  });

  test("sans matchMedia, le site s'affiche et le thème bascule", () => {
    afficherSite({ avecMatchMedia: false });
    const initial = themeAffiche();

    basculerTheme();
    expect(themeAffiche()).not.toBe(initial);
  });
});
