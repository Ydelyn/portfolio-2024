import { beforeEach, describe, expect, test } from "vitest";

import {
  afficherSite,
  basculerLangue,
  lireCle,
  preparerNavigateur,
  screen,
} from "../../test-utils";

// Le nom du fichier suffit : chemin et empreinte dépendent de l'outil de build.
const PDF_ANGLAIS = /Resume_UK[^/]*\.pdf$/;
const PDF_FRANCAIS = /Resume_FR[^/]*\.pdf$/;

describe("CV", () => {
  beforeEach(preparerNavigateur);

  test("le lien ouvre le PDF anglais en anglais et le PDF français en français", async () => {
    afficherSite();
    const lienAnglais = screen.getByRole("link", { name: lireCle("en", "resume") });
    expect(lienAnglais.getAttribute("href")).toMatch(PDF_ANGLAIS);

    basculerLangue();
    const lienFrancais = await screen.findByRole("link", { name: lireCle("fr", "resume") });
    expect(lienFrancais.getAttribute("href")).toMatch(PDF_FRANCAIS);
  });
});
