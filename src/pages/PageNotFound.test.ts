import { beforeEach, describe, expect, test } from "vitest";

import { afficherSite, preparerNavigateur, surveillerConsole } from "../test-utils";

describe("adresse inconnue", () => {
  beforeEach(preparerNavigateur);

  // Le texte n'est pas vérifié mot pour mot : il reste à traduire.
  test("affiche la page introuvable à la place de l'accueil, sans erreur", () => {
    const messages = surveillerConsole();
    window.history.replaceState(null, "", "/adresse-inconnue");

    afficherSite();

    expect(document.body.textContent.trim()).not.toBe("");
    expect(document.getElementById("home")).not.toBeInTheDocument();
    expect(messages).toEqual([]);
  });
});
