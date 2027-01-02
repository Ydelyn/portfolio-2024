import { useState } from "react";
import type { HTMLAttributeAnchorTarget } from "react";
import SpeedDial from "@mui/material/SpeedDial";
import SpeedDialAction from "@mui/material/SpeedDialAction";
import SpeedDialIcon from "@mui/material/SpeedDialIcon";
import { styled } from "@mui/material/styles";
import { useTranslation } from "react-i18next";

import Resume from "../../settings/resume.json";

declare module "@mui/material/SpeedDialAction" {
  // Un `href` fait de l'action un lien, mais ses props restent typées comme
  // celles d'un bouton.
  interface SpeedDialActionFabSlotPropsOverrides {
    target?: HTMLAttributeAnchorTarget;
  }
}

// À partir de `md`, SocialIcons prend le relais.
const Conteneur = styled(SpeedDial)(({ theme }) => ({
  position: "fixed",
  top: theme.spacing(6),
  right: theme.spacing(6),
  "& .MuiFab-root": { backdropFilter: "blur(10px)" },
  [theme.breakpoints.up("md")]: { display: "none" },
}));

const Icone = styled("i")(({ theme }) => ({ color: theme.palette.foreground.default }));

export const SpeedDials = () => {
  const [open, setOpen] = useState(false);
  const { t } = useTranslation("common");

  const handleClose = () => setOpen(false);

  return (
    <Conteneur
      ariaLabel={t("speed_dial.aria_label")}
      icon={<SpeedDialIcon />}
      onClose={handleClose}
      onOpen={() => setOpen(true)}
      open={open}
      direction="down"
    >
      {Resume.basics.profiles.map(({ network, url, x_icon }) => (
        <SpeedDialAction
          key={network}
          icon={<Icone className={x_icon} />}
          onClick={handleClose}
          slotProps={{
            tooltip: { title: network },
            fab: { href: url, target: "_blank", rel: "noopener noreferrer" },
          }}
        />
      ))}
    </Conteneur>
  );
};
