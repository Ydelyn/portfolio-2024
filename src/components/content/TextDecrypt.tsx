import { useDecryptedText } from "../../hooks/useDecryptedText";

export const TextDecrypt = ({ text }: { text: string }) => {
  const affiche = useDecryptedText(text);

  // L'espace insécable finale compte dans la largeur : elle fixe le centrage des titres.
  return (
    <p>
      {affiche}
      {"\u00a0"}
    </p>
  );
};
