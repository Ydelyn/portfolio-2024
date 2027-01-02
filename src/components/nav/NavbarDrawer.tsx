import { useState } from "react";
import type { ReactNode } from "react";
import CloseIcon from "@mui/icons-material/Close";
import MenuIcon from "@mui/icons-material/Menu";
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import { styled } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import { useTranslation } from "react-i18next";
import { GrProjects } from "react-icons/gr";
import { IoIosContact, IoMdHome } from "react-icons/io";
import { SiAboutdotme } from "react-icons/si";

import Resume from "../../settings/resume.json";

// À partir de `lg`, SideNavbar prend le relais.
const Nav = styled("nav")(({ theme }) => ({
  display: "block",
  position: "fixed",
  top: theme.spacing(6),
  right: theme.spacing(13),
  zIndex: 1000,
  backdropFilter: "blur(10px)",
  borderRadius: "50%",
  [theme.breakpoints.up("lg")]: { display: "none" },
}));

const BoutonOuvrir = styled(IconButton)(({ theme }) => ({
  padding: 8,
  transition: theme.transitions.create("background-color", {
    duration: theme.transitions.duration.shortest,
  }),
  "&:hover": {
    backgroundColor: theme.palette.overlay.strong,
    "@media (hover: none)": { backgroundColor: theme.palette.overlay.strong },
  },
}));

const BoutonFermer = styled(IconButton)(({ theme }) => ({
  padding: 8,
  marginLeft: "-23px",
  marginBottom: theme.spacing(2),
  color: theme.palette.foreground.default,
  boxShadow: "none",
  backgroundColor: "transparent",
  "&:hover": { backgroundColor: "transparent" },
}));

const Contenu = styled("div")({
  backgroundColor: "transparent",
  backdropFilter: "blur(10px)",
  padding: "15px 40px",
  height: "100vh",
});

const Icone = styled(ListItemIcon)(({ theme }) => ({
  "& > *": { color: theme.palette.primary.main, fontSize: "1.5rem" },
}));

interface EntreeProps {
  href: string;
  icone: ReactNode;
  libelle: string;
  externe?: boolean;
  onClick: () => void;
}

const Entree = ({ href, icone, libelle, externe = false, onClick }: EntreeProps) => (
  <ListItemButton
    href={href}
    target={externe ? "_blank" : undefined}
    rel={externe ? "noopener noreferrer" : undefined}
    onClick={onClick}
  >
    <Icone aria-hidden>{icone}</Icone>
    <Typography sx={{ color: "foreground.default" }}>{libelle}</Typography>
  </ListItemButton>
);

export const NavbarDrawer = () => {
  const [open, setOpen] = useState(false);
  const { t } = useTranslation("common");

  const fermer = () => setOpen(false);

  return (
    <Nav>
      <BoutonOuvrir color="inherit" aria-label={t("menu.open")} onClick={() => setOpen(true)}>
        <MenuIcon />
      </BoutonOuvrir>

      <Drawer
        anchor="right"
        open={open}
        onClose={fermer}
        slotProps={{ paper: { "aria-label": t("menu.label") } }}
      >
        <Contenu>
          <BoutonFermer aria-label={t("menu.close")} onClick={fermer}>
            <CloseIcon />
          </BoutonFermer>

          <Divider sx={{ mb: 2 }} />

          <Box sx={{ mb: 2 }}>
            <Entree
              href="#home"
              icone={<IoMdHome />}
              libelle={t("sideNavbar.home")}
              onClick={fermer}
            />
            <Entree
              href="#works"
              icone={<GrProjects />}
              libelle={t("sideNavbar.projects")}
              onClick={fermer}
            />
            <Entree
              href="#about"
              icone={<SiAboutdotme />}
              libelle={t("sideNavbar.about")}
              onClick={fermer}
            />
            <Entree
              href="#contact"
              icone={<IoIosContact />}
              libelle={t("sideNavbar.contact")}
              onClick={fermer}
            />
          </Box>

          <Divider sx={{ mb: 2 }} />

          <Box sx={{ mb: 2 }}>
            {Resume.basics.profiles.map(({ network, url, x_icon }) => (
              <Entree
                key={network}
                href={url}
                icone={<i className={x_icon} />}
                libelle={network}
                externe
                onClick={fermer}
              />
            ))}
          </Box>
        </Contenu>
      </Drawer>
    </Nav>
  );
};
