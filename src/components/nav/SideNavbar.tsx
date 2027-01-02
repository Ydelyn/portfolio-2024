import { useState } from "react";
import { styled } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import { useTranslation } from "react-i18next";

// En dessous de `lg`, NavbarDrawer prend le relais.
const Nav = styled("nav")(({ theme }) => ({
  display: "none",
  position: "fixed",
  flexDirection: "row-reverse",
  top: theme.spacing(15),
  left: theme.spacing(6),
  zIndex: 1000,
  padding: "4px 10px",
  borderLeft: "solid",
  [theme.breakpoints.up("lg")]: { display: "block" },
}));

const Lien = styled("a", { shouldForwardProp: (prop) => prop !== "actif" })<{ actif: boolean }>(
  ({ theme, actif }) => ({
    marginLeft: "10px",
    textDecoration: "none",
    color: actif ? theme.palette.primary.main : undefined,
    fontWeight: actif ? "bold" : undefined,
    "& :hover": { color: theme.palette.overlay.strong },
  })
);

// « # » ramène en haut de la page.
const ENTREES = [
  { href: "#", libelle: "sideNavbar.home" },
  { href: "#works", libelle: "sideNavbar.projects" },
  { href: "#about", libelle: "sideNavbar.about" },
  { href: "#contact", libelle: "sideNavbar.contact" },
] as const;

export const SideNavbar = () => {
  const [activeNav, setActiveNav] = useState<string>("#");
  const { t } = useTranslation("common");

  return (
    <Nav>
      {ENTREES.map(({ href, libelle }) => (
        <Lien
          key={href}
          href={href}
          actif={activeNav === href}
          onClick={() => setActiveNav(href)}
        >
          <Typography>{t(libelle)}</Typography>
        </Lien>
      ))}
    </Nav>
  );
};
