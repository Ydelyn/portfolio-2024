import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import jsxA11y from "eslint-plugin-jsx-a11y";
import reactHooks from "eslint-plugin-react-hooks";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig(
  globalIgnores(["build/", "node_modules/", ".claude/"]),
  js.configs.recommended,
  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    extends: [jsxA11y.flatConfigs.recommended],
    plugins: { "react-hooks": reactHooks },
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    rules: {
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
    },
  },
  { files: ["**/*.{ts,tsx}"], extends: [tseslint.configs.recommended] },
  {
    // Composants pas encore convertis : mêmes tolérances que Create React App.
    files: ["**/*.{js,jsx}"],
    rules: { "no-unused-vars": ["error", { args: "none", varsIgnorePattern: "^React$" }] },
  },
  { files: ["scripts/**", "*.config.*"], languageOptions: { globals: globals.node } }
);
