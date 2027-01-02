import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

import { attendre, demonter, lireCle, preparerNavigateur, screen } from "./test-utils";
import type { SiteAffiche } from "./test-utils";

const TEXTE_PRERENDU = "Texte du HTML pré-rendu";

// Même disposition que la page écrite par scripts/build.mjs.
const installerPagePrerendue = () => {
  document.head.insertAdjacentHTML(
    "beforeend",
    '<style id="styles-prerendu">.prerendu { color: red; }</style>'
  );
  document.body.innerHTML = `<div id="root"><div id="home"><h1>${TEXTE_PRERENDU}</h1></div></div>`;
};

describe("démarrage du site", () => {
  let siteAffiche: SiteAffiche | undefined;

  beforeEach(() => {
    preparerNavigateur();
    // index.tsx agit dès son chargement : il doit être rechargé à chaque test.
    vi.resetModules();
  });

  afterEach(() => {
    if (siteAffiche) demonter(siteAffiche);
    siteAffiche = undefined;
    document.body.innerHTML = "";
    document.getElementById("styles-prerendu")?.remove();
  });

  test("le site remplace le HTML pré-rendu sans le dupliquer et retire ses styles", async () => {
    installerPagePrerendue();

    siteAffiche = (await import("./index")).site;

    // getByRole échoue si l'ancien titre reste à côté du nouveau.
    await attendre(() =>
      expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
        lireCle("en", "content.job1")
      )
    );
    expect(screen.queryByText(TEXTE_PRERENDU)).not.toBeInTheDocument();
    expect(document.querySelectorAll("#home")).toHaveLength(1);
    expect(document.getElementById("styles-prerendu")).not.toBeInTheDocument();
  });

  test("sans #root dans la page, l'erreur nomme l'élément manquant", async () => {
    await expect(import("./index")).rejects.toThrow("#root");
  });
});
