import { beforeEach, expect, test, vi } from "vitest";

import {
  afficherSite,
  attendre,
  basculerLangue,
  basculerTheme,
  boutonFermetureMenu,
  fireEvent,
  lireCle,
  ouvrirMenuMobile,
  preparerNavigateur,
  screen,
  surveillerConsole,
} from "../test-utils";

// Le vrai composant, pour que ses propres avertissements soient vus.
vi.unmock("../components/content/TextDecrypt");

beforeEach(preparerNavigateur);

// Seul test de ce fichier : un affichage précédent ferait taire les avertissements
// que React n'écrit qu'une fois.
test("la console reste sans erreur ni avertissement pendant une visite", async () => {
  const messages = surveillerConsole();
  afficherSite({ largeur: 375 });

  basculerTheme();
  basculerTheme();

  // Textes non animés, donc affichés sans délai.
  basculerLangue();
  await screen.findByText(lireCle("fr", "about.aboutme"));
  basculerLangue();
  await screen.findByText(lireCle("en", "about.aboutme"));

  ouvrirMenuMobile();
  const fermeture = boutonFermetureMenu();
  fireEvent.click(fermeture);
  await attendre(() => expect(fermeture).not.toBeInTheDocument());

  expect(messages).toEqual([]);
});
