import type { ReactNode } from "react";
import CssBaseline from "@mui/material/CssBaseline";
import { BrowserRouter, Route, Routes, StaticRouter } from "react-router";

import { ThemeProvider } from "../components/theme/ThemeProvider";
import { Home } from "../pages/Home";
import { PageNotFound } from "../pages/PageNotFound";
import { logCredits } from "../utils/logCredits";

// Le pré-rendu, sans historique de navigation, n'écrit que la page d'accueil.
const Router = ({ children }: { children: ReactNode }) =>
  import.meta.env.SSR ? (
    <StaticRouter location="/">{children}</StaticRouter>
  ) : (
    <BrowserRouter>{children}</BrowserRouter>
  );

export const App = () => {
  if (!import.meta.env.SSR) logCredits();

  return (
    <ThemeProvider>
      <CssBaseline />
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
};
