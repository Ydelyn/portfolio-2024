import "i18next";
import type common from "./components/i18n/translations/en/common.json";

// Une clé de traduction absente du fichier anglais est refusée à la compilation.
declare module "i18next" {
  interface CustomTypeOptions {
    resources: { common: typeof common };
  }
}
