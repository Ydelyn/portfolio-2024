import { beforeEach, describe, expect, test } from "vitest";

import {
  afficherSite,
  cibleDuLien,
  lireCle,
  ouvrirMenuMobile,
  preparerNavigateur,
  screen,
} from "../../test-utils";
import type { Cle } from "../../test-utils";

const ENTREES: [Cle, Cle][] = [
  ["sideNavbar.home", "content.job1"],
  ["sideNavbar.projects", "works.title"],
  ["sideNavbar.about", "about.greetings"],
  ["sideNavbar.contact", "contact.greetings"],
];

describe("navigation par ancres", () => {
  beforeEach(preparerNavigateur);

  test("toutes les ancres de la page, menu mobile compris, mènent à un élément existant", () => {
    afficherSite();
    ouvrirMenuMobile();

    // `hidden: true` : menu ouvert, le reste de la page est masqué aux
    // technologies d'assistance, or ses liens comptent aussi.
    const ancres = screen
      .getAllByRole("link", { hidden: true })
      .filter((lien) => lien.getAttribute("href")?.startsWith("#"));
    const cassees = ancres
      .filter((lien) => cibleDuLien(lien) === null)
      .map((lien) => lien.getAttribute("href"));

    expect(ancres.length).toBeGreaterThan(0);
    expect(cassees).toEqual([]);
  });

  test.each(ENTREES)("menu latéral : %s mène à la section qui contient %s", (entree, contenu) => {
    afficherSite();

    const lien = screen.getByRole("link", { name: lireCle("en", entree) });

    expect(cibleDuLien(lien)).toHaveTextContent(lireCle("en", contenu));
  });
});
