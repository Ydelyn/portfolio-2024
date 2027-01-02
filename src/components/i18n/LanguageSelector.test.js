import {
  afficherSite,
  basculerLangue,
  lireCle,
  preparerNavigateur,
  screen,
} from "../../test-utils";

// Textes visibles dans chaque section, tous différents d'une langue à l'autre.
const CLES_VISIBLES = [
  "resume",
  "sideNavbar.home",
  "sideNavbar.projects",
  "sideNavbar.about",
  "works.title",
  "works.pfo",
  "works.pb",
  "works.ll",
  "works.it",
  "about.greetings",
  "about.aboutme",
  "about.contact",
  "contact.greetings",
  "contact.label_name",
  "contact.label_email",
  "contact.submit",
];

const clesAffichees = (langue) =>
  CLES_VISIBLES.filter((cle) => screen.queryByText(lireCle(langue, cle)) !== null);

describe("changement de langue", () => {
  beforeEach(preparerNavigateur);

  test("le site s'ouvre en anglais", () => {
    afficherSite();

    expect(clesAffichees("en")).toEqual(CLES_VISIBLES);
    expect(clesAffichees("fr")).toEqual([]);
  });

  test("les textes passent de l'anglais au français, puis reviennent à l'anglais", async () => {
    afficherSite();

    basculerLangue();
    await screen.findByText(lireCle("fr", "works.title"));
    expect(clesAffichees("fr")).toEqual(CLES_VISIBLES);
    expect(clesAffichees("en")).toEqual([]);

    basculerLangue();
    await screen.findByText(lireCle("en", "works.title"));
    expect(clesAffichees("en")).toEqual(CLES_VISIBLES);
    expect(clesAffichees("fr")).toEqual([]);
  });
});
