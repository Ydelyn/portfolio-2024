/*
 * Exécuté avant chaque fichier de test. Les modules remplacés sont ici plutôt que
 * dans test-utils.tsx : Vitest garantit qu'un vi.mock de ce fichier s'applique
 * quel que soit l'ordre des imports du test.
 */
import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { createElement } from "react";
import { afterEach, vi } from "vitest";

import { simulerEnvoi } from "./test-envois";

// WebGL, absent de jsdom.
vi.mock("./components/background/DisplacementSphere", () => ({ default: () => null }));

// Le texte s'affiche normalement par une animation de caractères aléatoires.
vi.mock("./components/content/TextDecrypt", () => ({
  TextDecrypt: ({ text }: { text: string }) => createElement("span", null, text),
}));

// Signature affichée dans la console : du bruit dans la sortie des tests.
vi.mock("./utils/logCredits", () => ({ logCredits: () => {} }));

vi.mock("@emailjs/browser", () => ({
  default: { sendForm: (...args: unknown[]) => simulerEnvoi(args) },
}));

vi.mock("sweetalert2", () => ({ default: { fire: () => Promise.resolve({}) } }));

// Testing Library ne démonte seule que si `afterEach` est global. Le reste annule
// ce que test-utils.tsx remplace dans le navigateur.
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});
