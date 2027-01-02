import { alpha, createTheme, responsiveFontSizes } from "@mui/material/styles";
import type { PaletteMode, Theme } from "@mui/material/styles";

import Settings from "../../settings/settings.json";

interface CouleurTexte {
  default: string;
}

// Violet translucide des boutons, au repos (soft) et au survol (strong).
interface VoileViolet {
  soft: string;
  strong: string;
}

declare module "@mui/material/styles" {
  interface Palette {
    foreground: CouleurTexte;
    overlay: VoileViolet;
  }
  interface PaletteOptions {
    foreground: CouleurTexte;
    overlay: VoileViolet;
  }
}

export const { primary, secondary, black, white } = Settings.colors;

const LARGE = 1280;
const GRAND_ECRAN = `@media (min-width:${LARGE}px)`;

const VARIANTES_ADAPTATIVES = [
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "subtitle1",
  "body1",
] as const;

// Sur grand écran, `responsiveFontSizes` n'aligne plus les tailles sur la grille
// de 4 px, contrairement aux autres largeurs : les textes y seraient plus petits
// ou plus grands qu'ils ne l'ont toujours été.
const alignerGrandEcran = (theme: Theme): Theme => {
  const typography = { ...theme.typography };

  VARIANTES_ADAPTATIVES.forEach((variante) => {
    const style = typography[variante];
    const regle = style[GRAND_ECRAN];
    if (typeof regle !== "object" || regle === null || !("fontSize" in regle)) return;

    const grille = 4 / (Number(style.lineHeight) * typography.htmlFontSize);
    const taille = Math.round(Number.parseFloat(String(regle.fontSize)) / grille) * grille;
    typography[variante] = {
      ...style,
      [GRAND_ECRAN]: { fontSize: `${Math.round(taille * 10000) / 10000}rem` },
    };
  });

  return { ...theme, typography };
};

const creerTheme = (mode: PaletteMode) => {
  const clair = mode === "light";
  const fond = clair ? white : black;
  const texte = clair ? black : white;
  const soft = alpha(Settings.colors.overlay, 0.2);
  const strong = alpha(Settings.colors.overlay, 0.7);
  const fondChamp = "rgba(0, 0, 0, 0.09)";

  const theme = createTheme({
    breakpoints: {
      values: { xs: 0, sm: 600, md: 960, lg: LARGE, xl: 1920 },
    },
    palette: {
      mode,
      primary: { main: primary },
      secondary: { main: secondary },
      background: { default: fond, ...(!clair && { paper: "#424242" }) },
      foreground: { default: texte },
      overlay: { soft, strong },
      divider: "rgba(0, 0, 0, 0.12)",
      action: { hover: "rgba(0, 0, 0, 0.04)" },
      ...(clair && { text: { secondary: "rgba(0, 0, 0, 0.54)" } }),
    },
    typography: {
      fontSize: 16,
      htmlFontSize: 16,
      h1: { fontWeight: 500 },
      h2: { fontWeight: 500 },
      h3: { fontWeight: 500 },
      h5: { fontWeight: 500, fontFamily: "Roboto Mono, monospace" },
    },
    // La plupart de ces valeurs rétablissent celles de Material UI v4, sur
    // lesquelles l'apparence du site a été réglée.
    components: {
      MuiCssBaseline: {
        styleOverrides: (theme) => ({
          html: { WebkitTextSizeAdjust: "auto" },
          body: {
            ...theme.typography.body2,
            color: texte,
            backgroundColor: fond,
          },
        }),
      },
      MuiIconButton: {
        styleOverrides: {
          root: ({ theme }) => ({
            backgroundColor: soft,
            boxShadow: theme.shadows[6],
            transition: "all 0.5s ease",
            // Un lien hérite de l'espacement des lettres de la page, pas un bouton.
            letterSpacing: "normal",
            "&:hover": {
              backgroundColor: strong,
              "@media (hover: none)": { backgroundColor: "transparent" },
            },
          }),
          sizeMedium: { padding: 12 },
        },
      },
      MuiFab: {
        styleOverrides: {
          root: {
            width: "2.5rem",
            height: "2.5rem",
            fontSize: "1.25rem",
            zIndex: "auto",
          },
          primary: {
            color: texte,
            backgroundColor: soft,
            transition: "all 0.5s ease !important",
            "&:hover": {
              color: texte,
              backgroundColor: strong,
              "@media (hover: none)": { backgroundColor: primary },
            },
          },
        },
      },
      MuiSpeedDialAction: {
        styleOverrides: {
          fab: {
            color: white,
            backgroundColor: soft,
            transition: "all 0.5s ease",
            margin: "0px",
            marginBottom: "16px",
            "&:hover": { color: white, backgroundColor: strong },
          },
        },
      },
      MuiSpeedDialIcon: {
        styleOverrides: { icon: { fontSize: `${24 / 14}rem` } },
      },
      MuiSvgIcon: {
        styleOverrides: { fontSizeMedium: { fontSize: "1.5rem" } },
      },
      MuiTooltip: {
        defaultProps: { disableInteractive: true },
        styleOverrides: {
          tooltip: ({ theme }) => ({
            fontFamily: "Roboto Mono, monospace",
            backgroundColor: strong,
            color: texte,
            fontSize: 12,
            lineHeight: "1.4em",
            "--_spacing": "24px",
            [theme.breakpoints.up("sm")]: { "--_spacing": "14px" },
          }),
          touch: { fontSize: "1rem", lineHeight: "1.14286em" },
        },
      },
      MuiPaper: {
        styleOverrides: { root: { backgroundImage: "none" } },
      },
      MuiDrawer: {
        styleOverrides: {
          paper: { backgroundColor: clair ? "rgba(255, 255, 255, 0.5)" : "rgba(0, 0, 0, 0.5)" },
        },
      },
      MuiListItemIcon: {
        styleOverrides: { root: { minWidth: 56 } },
      },
      MuiFormLabel: {
        styleOverrides: { root: { lineHeight: 1 } },
      },
      // Les positions ci-dessous sont celles de la taille `small`, seule utilisée.
      MuiInputLabel: {
        styleOverrides: {
          root: {
            whiteSpace: "normal",
            overflow: "visible",
            textOverflow: "clip",
            maxWidth: "none",
          },
          animated: ({ theme }) => ({
            transition: theme.transitions.create(["color", "transform"], {
              duration: theme.transitions.duration.shorter,
              easing: theme.transitions.easing.easeOut,
            }),
          }),
          filled: ({ ownerState }) => ({
            transform: ownerState.shrink
              ? "translate(12px, 7px) scale(0.75)"
              : "translate(12px, 17px) scale(1)",
            maxWidth: "none",
            pointerEvents: "none",
            userSelect: "auto",
          }),
        },
      },
      MuiInputBase: {
        styleOverrides: {
          root: { lineHeight: "1.1876em" },
          input: ({ ownerState }) => (ownerState.multiline ? {} : { height: "1.1876em" }),
        },
      },
      MuiFilledInput: {
        styleOverrides: {
          root: clair
            ? {
                backgroundColor: fondChamp,
                "&:hover": {
                  backgroundColor: "rgba(0, 0, 0, 0.13)",
                  "@media (hover: none)": { backgroundColor: fondChamp },
                },
                "&.Mui-focused": { backgroundColor: fondChamp },
              }
            : {},
          multiline: { padding: "23px 12px 6px" },
          input: ({ ownerState }) =>
            ownerState.multiline ? {} : { paddingTop: 23, paddingBottom: 6 },
        },
      },
    },
  });

  return alignerGrandEcran(responsiveFontSizes(theme));
};

export const LightTheme = creerTheme("light");
export const DarkTheme = creerTheme("dark");
