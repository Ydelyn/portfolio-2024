import { createContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { ThemeProvider as MuiThemeProvider } from "@mui/material/styles";
import type { PaletteMode } from "@mui/material/styles";

import { DarkTheme, LightTheme } from "./Themes";

interface ThemeContextValue {
  theme: PaletteMode;
  toggleTheme: () => void;
}

// Sans ThemeProvider : thème sombre, comme au pré-rendu, et aucune bascule.
export const ThemeContext = createContext<ThemeContextValue>({
  theme: "dark",
  toggleTheme: () => {},
});

const prefereSombre = () => {
  // Selon sa version, Node fournit ou non localStorage : tester aussi window.
  if (typeof window === "undefined" || typeof localStorage === "undefined") return true;

  const choixEnregistre = localStorage.getItem("dark");
  if (choixEnregistre !== null) return Boolean(JSON.parse(choixEnregistre));

  return Boolean(window.matchMedia?.("(prefers-color-scheme: dark)").matches);
};

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<PaletteMode>(() => (prefereSombre() ? "dark" : "light"));

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  useEffect(() => {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem("dark", JSON.stringify(theme === "dark"));
    }
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <MuiThemeProvider theme={theme === "light" ? LightTheme : DarkTheme}>
        {children}
      </MuiThemeProvider>
    </ThemeContext.Provider>
  );
};
