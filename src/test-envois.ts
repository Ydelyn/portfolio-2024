/*
 * Messages transmis au service d'envoi simulé. Module à part : setupTests.ts y
 * écrit, test-utils.tsx y lit, et le premier ne peut pas importer le second,
 * qui charge le site.
 */
export type Message = Record<string, FormDataEntryValue>;

const envois: Message[] = [];

// Les valeurs sont lues au moment de l'appel, car le formulaire peut être vidé
// ensuite. La réponse n'arrive jamais : ces tests ne disent rien de ce que le
// site affiche avant, après ou sans réponse.
export const simulerEnvoi = (args: unknown[]) => {
  const formulaire = args.find((arg) => arg instanceof HTMLFormElement);
  if (!formulaire) {
    throw new Error("Aucun formulaire transmis au service d'envoi.");
  }
  envois.push(Object.fromEntries(new FormData(formulaire)));
  return new Promise<never>(() => {});
};

// Valeurs transmises au service d'envoi, un objet par message.
export const messagesEnvoyes = () => [...envois];

export const oublierEnvois = () => {
  envois.length = 0;
};
