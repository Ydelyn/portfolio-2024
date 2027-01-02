import IconButton from "@mui/material/IconButton";
import { styled } from "@mui/material/styles";
import type { SxProps, Theme } from "@mui/material/styles";
import Tooltip from "@mui/material/Tooltip";
import Zoom from "@mui/material/Zoom";

import Resume from "../../settings/resume.json";

// En dessous de `md`, SpeedDials prend le relais. Le choix se fait en CSS, car
// le HTML pré-rendu ne connaît pas la largeur de l'écran.
const Conteneur = styled("div")(({ theme }) => ({
  display: "none",
  position: "fixed",
  top: theme.spacing(6),
  right: theme.spacing(6),
  [theme.breakpoints.up("md")]: { display: "block" },
}));

const Icone = styled("i")({ fontSize: "1.25rem" });

const styleLien: SxProps<Theme> = {
  display: "flex",
  // L'icône, plus haute que la zone de contenu, s'aligne sur son bord supérieur.
  alignItems: "flex-start",
  height: "2.5rem",
  width: "2.5rem",
  mb: 2,
};

export const SocialIcons = () => (
  <Conteneur>
    {Resume.basics.profiles.map(({ network, url, username, x_icon }) => (
      <Tooltip
        key={network}
        title={username}
        placement="left"
        slots={{ transition: Zoom }}
        describeChild
      >
        <IconButton
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          color="inherit"
          aria-label={network}
          sx={styleLien}
        >
          <Icone className={x_icon} />
        </IconButton>
      </Tooltip>
    ))}
  </Conteneur>
);
