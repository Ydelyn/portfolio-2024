/*
 * Outils partagés par tous les tests.
 *
 * Les tests passent par le site complet (App), sauf pour le texte animé, et
 * n'importent ni composant, ni bibliothèque autre que Vitest : tout ce qui dépend
 * de Testing Library, d'i18next ou des limites de jsdom est ici, et les modules
 * remplacés sont dans setupTests.ts.
 */
import { act, render, fireEvent, screen } from "@testing-library/react";
import type { ParseKeys } from "i18next";
import type { Root } from "react-dom/client";
import { vi } from "vitest";

import { creerSite, traductions } from "./app/creerSite";
import { TextDecrypt } from "./components/content/TextDecrypt";
import { oublierEnvois } from "./test-envois";

// Réessaie une vérification jusqu'à ce qu'elle passe.
export { fireEvent, screen, waitFor as attendre, within } from "@testing-library/react";
export { traductions } from "./app/creerSite";
export { messagesEnvoyes } from "./test-envois";

export type SiteAffiche = Root;

// Pour un site affiché par index.tsx, que Testing Library ne démonte pas.
export const demonter = (site: SiteAffiche) => site.unmount();

/* ---------- Navigateur ---------- */

// À appeler dans un beforeEach : chaque test part d'un navigateur neuf.
// setupTests.ts annule ces remplacements après chaque test.
export const preparerNavigateur = () => {
  oublierEnvois();
  window.localStorage.clear();
  window.history.replaceState(null, "", "/");

  // Garde-fou : aucune requête ne doit sortir d'un test.
  const refuserReseau = () => {
    throw new Error("Un test a tenté d'utiliser le réseau.");
  };
  vi.spyOn(window.XMLHttpRequest.prototype, "send").mockImplementation(refuserReseau);
  vi.stubGlobal("fetch", refuserReseau);
};

export const retirerLocalStorage = () => {
  vi.stubGlobal("localStorage", undefined);
};

// Renvoie la liste, complétée au fil du test, des erreurs et avertissements
// écrits dans la console. React n'écrit certains avertissements qu'une fois par
// fichier de test : ne compter que sur le premier affichage du fichier.
export const surveillerConsole = () => {
  const messages: string[] = [];
  const noter = (...valeurs: unknown[]) => {
    messages.push(valeurs.map(String).join(" "));
  };
  vi.spyOn(console, "error").mockImplementation(noter);
  vi.spyOn(console, "warn").mockImplementation(noter);
  return messages;
};

// fireEvent.click ne donne pas le focus, contrairement à un vrai clic.
export const donnerFocus = (element: HTMLElement) => {
  act(() => element.focus());
};

interface Ecran {
  largeur: number;
  systemeSombre: boolean;
}

const correspond = (requete: string, { largeur, systemeSombre }: Ecran) => {
  const min = requete.match(/min-width:\s*([\d.]+)px/);
  const max = requete.match(/max-width:\s*([\d.]+)px/);
  const schema = requete.match(/prefers-color-scheme:\s*(\w+)/);
  const criteres: boolean[] = [];
  if (min) criteres.push(largeur >= Number(min[1]));
  if (max) criteres.push(largeur <= Number(max[1]));
  if (schema) criteres.push((schema[1] === "dark") === systemeSombre);

  return criteres.length > 0 && criteres.every(Boolean);
};

const simulerMatchMedia =
  (ecran: Ecran) =>
  (requete: string): MediaQueryList => ({
    media: requete,
    matches: correspond(requete, ecran),
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  });

// jsdom applique les media queries du CSS, mais pour un écran de 1024 px qu'il ne
// permet pas de changer. Celles qui portent sur la largeur sont donc remplacées
// par leur résultat pour la largeur demandée, avant toute lecture de style.
const getComputedStyleOrigine = window.getComputedStyle;
const mediasOrigine = new WeakMap<CSSMediaRule, string>();

const adapterFeuilles = (ecran: Ecran) => {
  for (const feuille of document.styleSheets) {
    for (const regle of feuille.cssRules) {
      if (!(regle instanceof CSSMediaRule)) continue;

      const origine = mediasOrigine.get(regle) ?? regle.media.mediaText;
      if (!origine.includes("width")) continue;

      mediasOrigine.set(regle, origine);
      const resultat = correspond(origine, ecran) ? "all" : "not all";
      if (regle.media.mediaText !== resultat) regle.media.mediaText = resultat;
    }
  }
};

const simulerGetComputedStyle = (ecran: Ecran): typeof window.getComputedStyle => {
  // Parcourir les feuilles à chaque lecture serait trop lent : seulement quand
  // elles ont changé. `takeRecords` voit les ajouts sans attendre l'observateur.
  let aJour = false;
  const observateur = new MutationObserver(() => {
    aJour = false;
  });
  observateur.observe(document.head, { childList: true, subtree: true, characterData: true });

  return (element, pseudoElement) => {
    if (!aJour || observateur.takeRecords().length > 0) {
      adapterFeuilles(ecran);
      aJour = true;
    }
    return getComputedStyleOrigine(element, pseudoElement);
  };
};

/* ---------- Site ---------- */

// Affiche le site comme à l'ouverture de la page. `quitter` le démonte : un
// nouvel appel équivaut alors à un rechargement.
export const afficherSite = ({
  largeur = 1280,
  systemeSombre = false,
  avecMatchMedia = true,
} = {}) => {
  const ecran = { largeur, systemeSombre };
  vi.stubGlobal("matchMedia", avecMatchMedia ? simulerMatchMedia(ecran) : undefined);
  vi.stubGlobal("getComputedStyle", simulerGetComputedStyle(ecran));

  const { unmount } = render(creerSite());
  return { quitter: unmount };
};

/* ---------- Texte animé ---------- */

const ETAPES_MAX = 10000;

// Exige `vi.unmock` du composant et des minuteurs simulés dans le test. L'animation
// avance d'une minuterie à la fois, sans supposer leur durée ni leur nombre.
export const afficherTexteAnime = (texteInitial: string) => {
  const { container, rerender, unmount } = render(<TextDecrypt text={texteInitial} />);

  // Sans l'espace insécable que le composant ajoute à la fin.
  const lire = () => container.textContent.replace(/\u00a0$/, "");

  const avancer = () => {
    act(() => {
      vi.advanceTimersToNextTimer();
    });
    return lire();
  };

  // Va jusqu'au bout de l'animation et renvoie chaque texte affiché.
  const terminer = () => {
    const etats: string[] = [];
    while (vi.getTimerCount() > 0) {
      if (etats.length >= ETAPES_MAX) throw new Error("L'animation ne se termine pas.");
      etats.push(avancer());
    }
    return etats;
  };

  return {
    lire,
    avancer,
    terminer,
    changer: (texte: string) => rerender(<TextDecrypt text={texte} />),
    quitter: unmount,
  };
};

/* ---------- Langue ---------- */

export type Langue = keyof typeof traductions;
export type Cle = ParseKeys<"common">;

const LANGUES: Langue[] = ["en", "fr"];

type Textes = { [cle: string]: string | Textes };

// Lit une clé imbriquée, par exemple lireCle("fr", "works.title").
export const lireCle = (langue: Langue, cle: Cle): string => {
  let valeur: string | Textes | undefined = traductions[langue];
  for (const partie of cle.split(".")) {
    valeur = typeof valeur === "object" ? valeur[partie] : undefined;
  }
  if (typeof valeur !== "string") {
    throw new Error(`Traduction introuvable : ${cle} (${langue}).`);
  }
  return valeur;
};

const nomDansUneLangue = (cle: Cle) => (nom: string) =>
  LANGUES.some((langue) => lireCle(langue, cle) === nom);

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
  const composantes = (fond.match(/\d+/g) ?? []).slice(0, 3).map(Number);
  if (composantes.length !== 3) {
    throw new Error(`Couleur de fond de la page illisible : "${fond}"`);
  }
  const moyenne = composantes.reduce((somme, valeur) => somme + valeur, 0) / 3;
  return moyenne > 127 ? "clair" : "sombre";
};

/* ---------- Navigation ---------- */

// Élément vers lequel mène une ancre, ou null. « # » mène en haut de la page.
export const cibleDuLien = (lien: HTMLElement) => {
  const adresse = lien.getAttribute("href");
  if (adresse === null) {
    throw new Error("Ce lien n'a pas d'adresse.");
  }
  const ancre = adresse.slice(1);
  return ancre === "" ? document.body : document.getElementById(ancre);
};

// `hidden: true` : ce bouton n'est visible que sur les écrans étroits, or un test
// ouvre aussi le menu en grande largeur pour en vérifier les liens.
export const ouvrirMenuMobile = () => {
  fireEvent.click(screen.getByRole("button", { name: /drawer|menu/i, hidden: true }));
};

// Échoue si le bouton n'a pas de nom accessible, ou s'il n'est pas unique.
export const boutonFermetureMenu = () =>
  screen.getByRole("button", { name: nomDansUneLangue("menu.close") });
