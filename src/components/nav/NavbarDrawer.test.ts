import { beforeEach, describe, expect, test } from "vitest";

import {
  afficherSite,
  attendre,
  boutonFermetureMenu,
  cibleDuLien,
  fireEvent,
  lireCle,
  ouvrirMenuMobile,
  preparerNavigateur,
  screen,
} from "../../test-utils";
import type { Cle } from "../../test-utils";

const MOBILE = { largeur: 375 };

// Menu ouvert, seuls ses propres liens sont accessibles : ceux du menu latéral,
// de même nom, sont masqués avec le reste de la page.
const lienDuMenu = (cle: Cle) => screen.getByRole("link", { name: lireCle("en", cle) });

describe("menu mobile", () => {
  beforeEach(preparerNavigateur);

  test("s'ouvre et propose les sections de la page", () => {
    afficherSite(MOBILE);

    ouvrirMenuMobile();

    expect(boutonFermetureMenu()).toBeInTheDocument();
    expect(cibleDuLien(lienDuMenu("sideNavbar.home"))).toHaveTextContent(lireCle("en", "content.job1"));
    expect(cibleDuLien(lienDuMenu("sideNavbar.projects"))).toHaveTextContent(lireCle("en", "works.title"));
    expect(cibleDuLien(lienDuMenu("sideNavbar.about"))).toHaveTextContent(lireCle("en", "about.greetings"));
    expect(cibleDuLien(lienDuMenu("sideNavbar.contact"))).toHaveTextContent(lireCle("en", "contact.greetings"));
  });

  test("se ferme par son bouton de fermeture", async () => {
    afficherSite(MOBILE);
    ouvrirMenuMobile();
    const fermeture = boutonFermetureMenu();

    fireEvent.click(fermeture);

    await attendre(() => expect(fermeture).not.toBeInTheDocument());
  });

  test("se ferme par la touche Échap", async () => {
    afficherSite(MOBILE);
    ouvrirMenuMobile();
    const fermeture = boutonFermetureMenu();

    fireEvent.keyDown(fermeture, { key: "Escape", code: "Escape", keyCode: 27 });

    await attendre(() => expect(fermeture).not.toBeInTheDocument());
  });

  test("se ferme au clic sur un lien, qui mène à sa section", async () => {
    afficherSite(MOBILE);
    ouvrirMenuMobile();
    const fermeture = boutonFermetureMenu();

    fireEvent.click(lienDuMenu("sideNavbar.projects"));

    await attendre(() => expect(fermeture).not.toBeInTheDocument());
    expect(window.location.hash).toBe("#works");
  });
});
