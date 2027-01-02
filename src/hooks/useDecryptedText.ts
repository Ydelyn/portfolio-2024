import { useEffect, useRef, useState } from "react";

const CARACTERES = "-./*!?#%&@$€()[]{}<>~0123456789abcdefghijklmnopqrstuvwxyz";
const INTERVALLE = 50;

const caractereAleatoire = () => CARACTERES[Math.floor(Math.random() * CARACTERES.length)];

// Les caractères aléatoires recouvrent l'ancien texte de gauche à droite, puis
// laissent place au nouveau dans le même ordre.
const melanger = (ancien: string, nouveau: string, etape: number) => {
  const longueur = Math.max(ancien.length, nouveau.length);

  return Array.from({ length: longueur }, (_, position) => {
    if (position > etape) return ancien.charAt(position);
    if (position < etape - longueur) return nouveau.charAt(position);
    return caractereAleatoire();
  }).join("");
};

// Le premier affichage donne le texte exact : l'animation le traverse ensuite,
// sans jamais le vider. À chaque changement, elle part du texte affiché.
export const useDecryptedText = (texte: string) => {
  const [affiche, setAffiche] = useState(texte);
  const dernierAffiche = useRef(texte);

  useEffect(() => {
    const depart = dernierAffiche.current;
    const derniereEtape = 2 * Math.max(depart.length, texte.length);
    let etape = 0;

    const minuterie = setInterval(() => {
      const termine = etape >= derniereEtape;
      dernierAffiche.current = termine ? texte : melanger(depart, texte, etape);
      setAffiche(dernierAffiche.current);
      if (termine) clearInterval(minuterie);
      etape += 1;
    }, INTERVALLE);

    return () => clearInterval(minuterie);
  }, [texte]);

  return affiche;
};
