import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import { defineConfig } from "vite";

import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";
import path from "path";

export default defineConfig({
  appType: "spa",
  base: "/zascal-suite/mood-tracker",
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      injectRegister: "auto",
      manifest: {
        start_url: "/zascal-suite/mood-tracker",
        name: "Zascal's Mood Tracker",
        orientation: "portrait",
        short_name: "Mood",
        background_color: "#242424",
        theme_color: "#242424",
        scope: "/zascal-suite/mood-tracker",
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
