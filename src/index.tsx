import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";

import { creerSite } from "./app/creerSite";
import "./index.css";

const racine = document.getElementById("root");
if (!racine) {
  throw new Error("Élément #root introuvable dans index.html.");
}

// Exporté pour que les tests puissent démonter le site.
export const site = createRoot(racine);

// Affichage synchrone : sans lui, les styles du pré-rendu seraient retirés avant
// que le site ait remplacé son HTML.
flushSync(() => site.render(creerSite()));

// Voir scripts/build.mjs.
document.getElementById("styles-prerendu")?.remove();
