import { createGenerateClassName, ServerStyleSheets } from "@material-ui/core/styles";
import { renderToStaticMarkup } from "react-dom/server";

import { creerSite } from "./app/creerSite";
import { purgerMetadonnees } from "./app/HelmetMeta";

// Appelé par scripts/build.mjs, hors navigateur.
export const prerendre = () => {
  // Préfixe propre au pré-rendu : sans lui, ses classes numérotées (jss1, jss2…)
  // désigneraient d'autres éléments une fois le site rendu dans le navigateur.
  const feuilles = new ServerStyleSheets({
    serverGenerateClassName: createGenerateClassName({ seed: "prerendu" }),
  });
  const rendu = renderToStaticMarkup(feuilles.collect(creerSite()));
  purgerMetadonnees();

  // Emotion (Material UI v5) écrit ses styles au milieu du HTML. Laissés là, il
  // les reprendrait au démarrage et les placerait avant ceux de la v4, ce qui
  // changerait l'ordre de priorité entre les deux.
  let stylesEmotion = "";
  const html = rendu.replace(
    /<style data-emotion="[^"]*">([\s\S]*?)<\/style>/g,
    (_balise, css: string) => {
      stylesEmotion += css;
      return "";
    }
  );

  return { html, css: `${feuilles.toString()}\n${stylesEmotion}` };
};
