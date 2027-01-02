import {
  afficherSite,
  basculerLangue,
  cibleDuLien,
  lireCle,
  preparerNavigateur,
  screen,
  within,
} from "../../test-utils";

// i18next affiche la clé elle-même quand sa traduction manque.
const CLE_BRUTE = /\bworks\.\w+/;

const projetsSansTraduction = (langue) => {
  const section = cibleDuLien(
    screen.getByRole("link", { name: lireCle(langue, "sideNavbar.projects") })
  );
  const projets = within(section).getAllByRole("link");
  return projets.map((projet) => projet.textContent).filter((texte) => CLE_BRUTE.test(texte));
};

describe("liste des projets", () => {
  beforeEach(preparerNavigateur);

  test("chaque projet a sa description traduite, en anglais et en français", async () => {
    afficherSite();
    expect(projetsSansTraduction("en")).toEqual([]);

    basculerLangue();
    await screen.findByText(lireCle("fr", "works.title"));
    expect(projetsSansTraduction("fr")).toEqual([]);
  });
});
