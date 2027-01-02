import { useContext } from "react";

import logoDark from "../../assets/apple-touch-icon-dark.png";
import logoHover from "../../assets/apple-touch-icon-hover.png";
import logoLight from "../../assets/apple-touch-icon-light.png";
import { ThemeContext } from "../theme/ThemeProvider";

import "./Logo.css";

export const Logo = () => {
  const { theme } = useContext(ThemeContext);

  return (
    <div className="logo">
      <img
        className="logo-main"
        src={theme === "light" ? logoDark : logoLight}
        width="50px"
        alt=""
      />
      <img className="logo-hover" src={logoHover} width="50px" alt="" />
    </div>
  );
};
