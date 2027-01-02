import { beforeEach, describe, expect, test } from "vitest";

import {
  afficherSite,
  fireEvent,
  lireCle,
  messagesEnvoyes,
  preparerNavigateur,
  screen,
} from "../../test-utils";

const SAISIE = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  message: "Bonjour,\nun message sur deux lignes.",
};

// Les champs sont désignés par leur attribut `name`, celui sous lequel leur
// valeur est transmise. Leur libellé n'est pas fiable aujourd'hui : email et
// message partagent le même id.
const champ = (nom: string) => {
  const element = screen
    .getAllByRole<HTMLInputElement | HTMLTextAreaElement>("textbox")
    .find(({ name }) => name === nom);
  if (!element) {
    throw new Error(`Champ « ${nom} » introuvable.`);
  }
  return element;
};

const remplir = (saisie: Record<string, string>) => {
  Object.entries(saisie).forEach(([nom, valeur]) => {
    fireEvent.change(champ(nom), { target: { value: valeur } });
  });
};

// jsdom n'empêche pas l'envoi d'un formulaire invalide, contrairement aux
// navigateurs : on vérifie donc la validité qui déclenche ce blocage.
describe("formulaire de contact", () => {
  beforeEach(preparerNavigateur);

  test("un formulaire bien rempli est accepté, sans désactiver la validation", () => {
    afficherSite();
    remplir(SAISIE);

    const formulaire = champ("name").form;

    expect(formulaire?.noValidate).toBe(false);
    expect(formulaire?.checkValidity()).toBe(true);
  });

  test.each(["name", "email", "message"])("le champ %s est requis", (nom) => {
    afficherSite();
    remplir({ ...SAISIE, [nom]: "" });

    expect(champ(nom).validity.valueMissing).toBe(true);
    expect(champ(nom).form?.checkValidity()).toBe(false);
  });

  test("une adresse email mal formée est refusée", () => {
    afficherSite();
    remplir({ ...SAISIE, email: "pas-une-adresse" });

    expect(champ("email").validity.typeMismatch).toBe(true);
    expect(champ("email").form?.checkValidity()).toBe(false);
  });

  test("les valeurs saisies sont transmises, en un seul message", () => {
    afficherSite();
    remplir(SAISIE);

    fireEvent.click(screen.getByRole("button", { name: lireCle("en", "contact.submit") }));

    expect(messagesEnvoyes()).toHaveLength(1);
    expect(messagesEnvoyes()[0]).toMatchObject(SAISIE);
  });
});
