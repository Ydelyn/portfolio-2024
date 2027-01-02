import { styled } from "@mui/material/styles";

import { LogoLink } from "../components/logo/LogoLink";
import { Content } from "../components/content/Content";
import DisplacementSphere from "../components/background/DisplacementSphere";
import { ThemeToggle } from "../components/theme/ThemeToggle";
import { Resume } from "../components/resume/Resume";
import { SocialIcons } from "../components/content/SocialIcons";
import { SpeedDials } from "../components/speedDial/SpeedDial";
import { SideNavbar } from "../components/nav/SideNavbar";
import { NavbarDrawer } from "../components/nav/NavbarDrawer";
import { Works } from "../components/works/Works";
import { About } from "../components/about/About";
import { Contact } from "../components/contact/Contact";
import { LanguageSelector } from "../components/i18n/LanguageSelector";

const Accueil = styled("div")({
  display: "flex",
  flexDirection: "column",
  minHeight: "100vh",
});

export const Home = () => (
  <>
    <Accueil id="home">
      <DisplacementSphere />
      <LogoLink />
      <NavbarDrawer />
      <Content />
      <ThemeToggle />
      <LanguageSelector />
      <SocialIcons />
      <SpeedDials />
      <Resume />
    </Accueil>
    <SideNavbar />
    <Works />
    <About />
    <Contact />
  </>
);
