import { beforeEach, describe, expect, test } from "vitest";

import resume from "../settings/resume.json";
import {
  afficherSite,
  basculerLangue,
  fireEvent,
  lireCle,
  ouvrirMenuMobile,
  preparerNavigateur,
  screen,
} from "../test-utils";

const { name: proprietaire, profiles: reseaux } = resume.basics;

const MOBILE = { largeur: 360 };

describe("éléments propres à chaque largeur d'écran", () => {
  beforeEach(preparerNavigateur);

  // Un seul menu et un seul groupe de réseaux à la fois, de part et d'autre de
  // 960 px et de 1280 px.
  test.each([
    [360, "mobile", "regroupés"],
    [959, "mobile", "regroupés"],
    [960, "mobile", "en icônes"],
    [1279, "mobile", "en icônes"],
    [1280, "latéral", "en icônes"],
  ])("à %i px : menu %s, réseaux %s", (largeur, menu, groupe) => {
    afficherSite({ largeur });

    const visibles = (role: "link" | "button", name: string) =>
      screen.queryAllByRole(role, { name }).length;

    expect({
      menuLateral: visibles("link", lireCle("en", "sideNavbar.projects")),
      menuMobile: visibles("button", lireCle("en", "menu.open")),
      reseauxEnIcones: reseaux.map(({ network }) => visibles("link", network)),
      reseauxRegroupes: visibles("button", lireCle("en", "speed_dial.aria_label")),
    }).toEqual({
      menuLateral: menu === "latéral" ? 1 : 0,
      menuMobile: menu === "mobile" ? 1 : 0,
      reseauxEnIcones: reseaux.map(() => (groupe === "en icônes" ? 1 : 0)),
      reseauxRegroupes: groupe === "regroupés" ? 1 : 0,
    });
  });
});

describe("liens et boutons", () => {
  beforeEach(preparerNavigateur);

  const INTERACTIFS =
    'a, button, input, select, textarea, [role="button"], [role="link"], [tabindex]:not([tabindex="-1"])';

  // Cherche dans toute la page, éléments masqués compris.
  const interactifsImbriques = () =>
    [...document.body.querySelectorAll(INTERACTIFS)]
      .filter((element) => element.parentElement?.closest(INTERACTIFS))
      .map((element) => element.outerHTML);

  // Seulement ce qui est visible : un élément masqué n'a pas de nom calculé.
  const sansNom = () =>
    ["link", "button", "menuitem"]
      .flatMap((role) => screen.queryAllByRole(role, { name: (nom) => nom.trim() === "" }))
      .map((element) => element.outerHTML);

  test("aucun n'en contient un autre, menu mobile compris", () => {
    afficherSite(MOBILE);
    expect(interactifsImbriques()).toEqual([]);

    ouvrirMenuMobile();
    expect(screen.getByRole("dialog").querySelector("a")).not.toBeNull();
    expect(interactifsImbriques()).toEqual([]);
  });

  test.each([360, 1280])("sur la page, tous ont un nom accessible (%i px)", (largeur) => {
    afficherSite({ largeur });

    expect(screen.getAllByRole("link").length).toBeGreaterThan(0);
    expect(screen.getAllByRole("button").length).toBeGreaterThan(0);
    expect(sansNom()).toEqual([]);
  });

  test("dans le menu mobile ouvert, tous ont un nom accessible", () => {
    afficherSite(MOBILE);
    ouvrirMenuMobile();

    expect(screen.getAllByRole("link").length).toBeGreaterThan(reseaux.length);
    expect(sansNom()).toEqual([]);
  });

  test("les réseaux regroupés, une fois dépliés, ont tous un nom accessible", () => {
    afficherSite(MOBILE);

    fireEvent.click(
      screen.getByRole("button", { name: lireCle("en", "speed_dial.aria_label") })
    );

    expect(screen.getAllByRole("menuitem")).toHaveLength(reseaux.length);
    expect(sansNom()).toEqual([]);
  });
});

describe("noms accessibles en français", () => {
  beforeEach(preparerNavigateur);

  const ATTRIBUTS = ["aria-label", "alt", "title", "placeholder"];

  // Seuls noms attendus à l'identique dans les deux langues. Le bouton de langue
  // n'y est pas : son nom change aussi, en sens inverse.
  const COMMUNS = [
    proprietaire,
    ...reseaux.flatMap(({ network, username }) => [network, username]),
    lireCle("fr", "menu.label"), // « Menu »
  ];

  // Éléments masqués compris : la page porte ceux de toutes les largeurs.
  const nomsEcrits = () =>
    ATTRIBUTS.flatMap((attribut) =>
      [...document.body.querySelectorAll(`[${attribut}]`)].map(
        (element) => element.getAttribute(attribut) ?? ""
      )
    ).filter((nom) => nom.trim() !== "");

  test("aucun ne reste celui de l'anglais, menu mobile compris", async () => {
    const { quitter } = afficherSite(MOBILE);
    ouvrirMenuMobile();
    const anglais = nomsEcrits();
    quitter();

    afficherSite(MOBILE);
    basculerLangue();
    await screen.findByText(lireCle("fr", "works.title"));
    ouvrirMenuMobile();
    const francais = nomsEcrits();

    // Le menu était bien ouvert dans les deux relevés.
    expect(anglais).toContain(lireCle("en", "menu.close"));
    expect(francais).toHaveLength(anglais.length);
    expect(
      francais.filter((nom) => anglais.includes(nom) && !COMMUNS.includes(nom))
    ).toEqual([]);
  });
});
