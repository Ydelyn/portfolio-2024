import { traductions } from "../../../test-utils";

// Aplati { a: { b: "x" } } en [["a.b", "x"]].
const aplatir = (objet, prefixe = "") =>
  Object.entries(objet).flatMap(([cle, valeur]) =>
    valeur !== null && typeof valeur === "object"
      ? aplatir(valeur, `${prefixe}${cle}.`)
      : [[`${prefixe}${cle}`, valeur]]
  );

const cles = (langue) => aplatir(traductions[langue]).map(([cle]) => cle).sort();

describe("fichiers de traduction", () => {
  test("l'anglais et le français ont exactement les mêmes clés", () => {
    expect(cles("fr")).toEqual(cles("en"));
  });

  test.each(["en", "fr"])("aucune valeur vide (%s)", (langue) => {
    const vides = aplatir(traductions[langue])
      .filter(([, valeur]) => typeof valeur !== "string" || valeur.trim() === "")
      .map(([cle]) => cle);

    expect(vides).toEqual([]);
  });
});
