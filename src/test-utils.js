/*
 * Outils partagés par tous les tests.
 *
 * Les tests passent par le site complet (App) et n'importent ni composant, ni
 * bibliothèque : tout ce qui dépend de Jest, de Testing Library, d'i18next,
 * d'EmailJS ou des limites de jsdom est ici, et seulement ici.
 */
import React from "react";
import { render, fireEvent, screen, wait } from "@testing-library/react";
import i18next from "i18next";
import { I18nextProvider } from "react-i18next";

import { App } from "./app/App";
import en from "./components/i18n/translations/en/common.json";
import fr from "./components/i18n/translations/fr/common.json";

export { fireEvent, screen, within } from "@testing-library/react";

// Réessaie une vérification jusqu'à ce qu'elle passe (`waitFor` dans les
// versions récentes de Testing Library).
export const attendre = wait;

/* ---------- Modules remplacés ---------- */

// Fonctions simples plutôt que jest.fn() : Create React App active
// `resetMocks`, qui efface les implémentations de jest.fn() avant chaque test.

// WebGL, absent de jsdom.
jest.mock("./components/background/DisplacementSphere", () => ({
  __esModule: true,
  default: () => null,
}));

// Le texte s'affiche normalement par une animation de caractères aléatoires.
jest.mock("./components/content/TextDecrypt", () => ({
  __esModule: true,
  TextDecrypt: ({ text }) => require("react").createElement("span", null, text),
}));

// Signature affichée dans la console : du bruit dans la sortie des tests.
jest.mock("./utils/logCredits", () => ({
  __esModule: true,
  logCredits: () => {},
}));

jest.mock("@emailjs/browser", () => ({
  __esModule: true,
  default: { sendForm: (...args) => mockEnvoi(args) },
}));

jest.mock("sweetalert2", () => ({
  __esModule: true,
  default: { fire: () => Promise.resolve({}) },
}));

// Le site complet est lourd à interroger par rôle dans jsdom.
jest.setTimeout(30000);

/* ---------- Messages envoyés ---------- */

const envois = [];

// Les valeurs sont lues au moment de l'appel, car le formulaire peut être vidé
// ensuite. La réponse n'arrive jamais : ces tests ne disent rien de ce que le
// site affiche avant, après ou sans réponse.
function mockEnvoi(args) {
  const formulaire = args.find((arg) => arg instanceof HTMLFormElement);
  envois.push(Object.fromEntries(new FormData(formulaire)));
  return new Promise(() => {});
}

// Valeurs transmises au service d'envoi, un objet par message.
export const messagesEnvoyes = () => [...envois];

/* ---------- Navigateur ---------- */

const localStorageOrigine = Object.getOwnPropertyDescriptor(window, "localStorage");
const getComputedStyleOrigine = window.getComputedStyle;

// À appeler dans un beforeEach : chaque test part d'un navigateur neuf.
export const preparerNavigateur = () => {
  envois.length = 0;
  Object.defineProperty(window, "localStorage", localStorageOrigine);
  window.localStorage.clear();
  window.history.replaceState(null, "", "/");

  // jsdom ignore le pseudo-élément mais l'écrit en erreur à chaque appel.
  window.getComputedStyle = (element) => getComputedStyleOrigine.call(window, element);

  // Garde-fou : aucune requête ne doit sortir d'un test.
  window.XMLHttpRequest.prototype.send = () => {
    throw new Error("Un test a tenté d'utiliser le réseau.");
  };
};

export const retirerLocalStorage = () => {
  Object.defineProperty(window, "localStorage", { value: undefined, configurable: true });
};

const simulerMatchMedia = ({ largeur, systemeSombre }) => (requete) => {
  const min = requete.match(/min-width:\s*([\d.]+)px/);
  const max = requete.match(/max-width:\s*([\d.]+)px/);
  const schema = requete.match(/prefers-color-scheme:\s*(\w+)/);
  const criteres = [
    min && largeur >= Number(min[1]),
    max && largeur <= Number(max[1]),
    schema && (schema[1] === "dark") === systemeSombre,
  ].filter((critere) => critere !== null);

  return {
    media: requete,
    matches: criteres.length > 0 && criteres.every(Boolean),
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
  };
};

/* ---------- Site ---------- */

// Même configuration que src/index.js, qu'on ne peut pas importer : il monte
// l'application dès son chargement. Instance neuve à chaque affichage.
const creerI18n = () => {
  const i18n = i18next.createInstance();
  i18n.init({
    interpolation: { escapeValue: false },
    lng: "en",
    resources: { en: { common: en }, fr: { common: fr } },
  });
  return i18n;
};

// Affiche le site comme à l'ouverture de la page. `quitter` le démonte : un
// nouvel appel équivaut alors à un rechargement.
export const afficherSite = ({
  largeur = 1280,
  systemeSombre = false,
  avecMatchMedia = true,
} = {}) => {
  window.matchMedia = avecMatchMedia
    ? simulerMatchMedia({ largeur, systemeSombre })
    : undefined;

  const { unmount } = render(
    <I18nextProvider i18n={creerI18n()}>
      <App />
    </I18nextProvider>
  );
  return { quitter: unmount };
};

/* ---------- Langue ---------- */

export const traductions = { en, fr };

// Lit une clé imbriquée, par exemple lireCle("fr", "works.title").
export const lireCle = (langue, cle) =>
  cle.split(".").reduce((valeur, partie) => valeur[partie], traductions[langue]);

const nomDansUneLangue = (cle) => (nom) =>
  Object.keys(traductions).some((langue) => lireCle(langue, cle) === nom);

// Ce bouton est volontairement nommé dans l'autre langue, pour le visiteur qui
// la cherche. Les deux libellés sont acceptés, quelle que soit la langue.
export const basculerLangue = () => {
  fireEvent.click(
    screen.getByRole("button", { name: nomDansUneLangue("language_selector.aria_label") })
  );
};

/* ---------- Thème ---------- */

export const basculerTheme = () => {
  fireEvent.click(
    screen.getByRole("button", { name: nomDansUneLangue("theme_toggle.aria_label") })
  );
};

// Thème perçu par le visiteur, d'après la luminosité du fond de la page.
export const themeAffiche = () => {
  const fond = window.getComputedStyle(document.body).backgroundColor;
  const composantes = (fond.match(/\d+/g) || []).slice(0, 3).map(Number);
  if (composantes.length !== 3) {
    throw new Error(`Couleur de fond de la page illisible : "${fond}"`);
  }
  const moyenne = composantes.reduce((somme, valeur) => somme + valeur, 0) / 3;
  return moyenne > 127 ? "clair" : "sombre";
};

/* ---------- Navigation ---------- */

// Élément vers lequel mène une ancre, ou null. « # » mène en haut de la page.
export const cibleDuLien = (lien) => {
  const ancre = lien.getAttribute("href").slice(1);
  return ancre === "" ? document.body : document.getElementById(ancre);
};

// `hidden: true` : jsdom n'applique pas les media queries de largeur. Il garde
// donc le « display: none » prévu pour les grands écrans, et juge le bouton
// masqué alors que le visiteur le voit sur mobile.
export const ouvrirMenuMobile = () => {
  fireEvent.click(screen.getByRole("button", { name: /drawer|menu/i, hidden: true }));
};

// Ce bouton n'a pas de nom accessible aujourd'hui. Menu ouvert, le reste de la
// page est masqué aux technologies d'assistance : c'est le seul bouton restant
// qui n'appartienne pas à un lien. Il sera encore trouvé une fois nommé.
export const boutonFermetureMenu = () => {
  const boutons = screen.getAllByRole("button").filter((bouton) => !bouton.closest("a"));
  if (boutons.length !== 1) {
    throw new Error(`Un seul bouton de fermeture attendu, ${boutons.length} trouvé(s).`);
  }
  return boutons[0];
};
