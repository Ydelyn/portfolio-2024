import { describe, expect, test } from "vitest";

import { traductions } from "../../../test-utils";
import type { Langue } from "../../../test-utils";

const LANGUES: Langue[] = ["en", "fr"];

// Aplati { a: { b: "x" } } en [["a.b", "x"]].
const aplatir = (objet: object, prefixe = ""): [string, unknown][] =>
  Object.entries(objet).flatMap<[string, unknown]>(([cle, valeur]: [string, unknown]) =>
    valeur !== null && typeof valeur === "object"
      ? aplatir(valeur, `${prefixe}${cle}.`)
      : [[`${prefixe}${cle}`, valeur]]
  );

const cles = (langue: Langue) => aplatir(traductions[langue]).map(([cle]) => cle).sort();

describe("fichiers de traduction", () => {
  test("l'anglais et le français ont exactement les mêmes clés", () => {
    expect(cles("fr")).toEqual(cles("en"));
  });

  test.each(LANGUES)("aucune valeur vide (%s)", (langue) => {
    const vides = aplatir(traductions[langue])
      .filter(([, valeur]) => typeof valeur !== "string" || valeur.trim() === "")
      .map(([cle]) => cle);

    expect(vides).toEqual([]);
  });
});
