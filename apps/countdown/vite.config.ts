import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";
import path from "path";
import { githubPagesSpa } from "@sctg/vite-plugin-github-pages-spa";

export default defineConfig({
  appType: "spa",
  base: "/zascal-suite/countdown",
  plugins: [
    react(),
    githubPagesSpa({
      verbose: false,
    }),
    VitePWA({
      registerType: "autoUpdate",
      injectRegister: "auto",
      manifest: {
        start_url: "/zascal-suite/countdown",
        name: "Zascal's Countdown",
        orientation: "portrait",
        short_name: "Countdown",
        background_color: "#242424",
        theme_color: "#242424",
        scope: "/zascal-suite/countdown",
        handle_links: "preferred",
      },
    }),
    babel({ presets: [reactCompilerPreset()] }),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
});
