import { render } from "react-dom";

import { creerSite } from "./app/creerSite";
import "./index.css";

const racine = document.getElementById("root");
if (!racine) {
  throw new Error("Élément #root introuvable dans index.html.");
}

render(creerSite(), racine);

// Styles du HTML pré-rendu, que `render` vient de remplacer (voir scripts/build.mjs).
document.getElementById("styles-prerendu")?.remove();
