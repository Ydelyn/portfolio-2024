import { useContext } from "react";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import IconButton from "@mui/material/IconButton";
import { styled } from "@mui/material/styles";
import Tooltip from "@mui/material/Tooltip";
import Zoom from "@mui/material/Zoom";
import { useTranslation } from "react-i18next";

import { ThemeContext } from "./ThemeProvider";

const Bouton = styled(IconButton)(({ theme }) => ({
  position: "fixed",
  bottom: theme.spacing(6),
  right: theme.spacing(6),
  height: "2.5rem",
  width: "2.5rem",
  zIndex: 1500,
  backdropFilter: "blur(10px)",
}));

export const ThemeToggle = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { t } = useTranslation("common");

  return (
    <Tooltip
      title={t("theme_toggle.aria_label")}
      placement="right"
      slots={{ transition: Zoom }}
    >
      <Bouton color="inherit" onClick={toggleTheme} aria-label={t("theme_toggle.aria_label")}>
        {theme === "light" ? <DarkModeIcon /> : <LightModeIcon />}
      </Bouton>
    </Tooltip>
  );
};
