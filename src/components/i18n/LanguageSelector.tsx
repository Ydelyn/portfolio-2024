import { useState } from "react";
import IconButton from "@mui/material/IconButton";
import { styled } from "@mui/material/styles";
import Tooltip from "@mui/material/Tooltip";
import Zoom from "@mui/material/Zoom";
import { useTranslation } from "react-i18next";

const Bouton = styled(IconButton)(({ theme }) => ({
  position: "fixed",
  bottom: theme.spacing(13),
  right: theme.spacing(6),
  height: "2.5rem",
  width: "2.5rem",
  zIndex: 1500,
  backdropFilter: "blur(10px)",
  "@media (max-width: 768px)": {
    bottom: theme.spacing(6),
    right: theme.spacing(13),
  },
}));

const Code = styled("p")({ fontSize: "1.25rem" });

export const LanguageSelector = () => {
  const [language, setLanguage] = useState<"en" | "fr">("en");
  const { i18n, t } = useTranslation("common");
  const autreLangue = language === "en" ? "fr" : "en";

  const toggleLanguage = () => {
    setLanguage(autreLangue);
    i18n.changeLanguage(autreLangue);
  };

  return (
    <Tooltip
      title={t("language_selector.aria_label")}
      placement="right"
      slots={{ transition: Zoom }}
    >
      <Bouton
        color="inherit"
        onClick={toggleLanguage}
        aria-label={t("language_selector.aria_label")}
      >
        <Code>{autreLangue.toUpperCase()}</Code>
      </Bouton>
    </Tooltip>
  );
};
