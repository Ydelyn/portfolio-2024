import i18next from "i18next";
import { I18nextProvider } from "react-i18next";

import { App } from "./App";
import en from "../components/i18n/translations/en/common.json";
import fr from "../components/i18n/translations/fr/common.json";

export const traductions = { en, fr };

// Partagé par le navigateur, le pré-rendu et les tests. L'instance i18next est
// neuve à chaque appel : la langue choisie ne passe pas d'un affichage à l'autre.
export const creerSite = () => {
  const i18n = i18next.createInstance();
  i18n.init({
    interpolation: { escapeValue: false }, // React échappe déjà les valeurs.
    lng: "en",
    resources: { en: { common: en }, fr: { common: fr } },
  });

  return (
    <I18nextProvider i18n={i18n}>
      <App />
    </I18nextProvider>
  );
};
