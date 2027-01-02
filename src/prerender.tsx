import { renderToStaticMarkup } from "react-dom/server";

import { creerSite } from "./app/creerSite";

// Appelé par scripts/build.mjs, hors navigateur.
export const prerendre = () => {
  // Emotion écrit ses styles au milieu du HTML. Laissés là, il les reprendrait au
  // démarrage ; ils vont donc dans l'en-tête, d'où index.tsx les retire. Hors
  // navigateur, il répète ceux que plusieurs éléments partagent : un seul suffit.
  const styles = new Set<string>();
  const html = renderToStaticMarkup(creerSite())
    .replace(/<style data-emotion="[^"]*">([\s\S]*?)<\/style>/g, (_balise, css: string) => {
      styles.add(css);
      return "";
    })
    // React 19 ajoute devant le HTML un préchargement par image, sans intérêt ici :
    // les images elles-mêmes sont dans la page.
    .replace(/<link rel="preload" as="image"[^>]*>/g, "");

  return { html, css: [...styles].join("") };
};
