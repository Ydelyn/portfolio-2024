import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  server: { port: 3000 },
  build: {
    outDir: "build",
    assetsDir: "static",
    assetsInlineLimit: 10000,
  },
  test: {
    environment: "jsdom",
    include: ["src/**/*.test.{ts,tsx}"],
    setupFiles: ["./src/setupTests.ts"],
    // Le site complet est lourd à interroger par rôle dans jsdom.
    testTimeout: 30000,
  },
});
