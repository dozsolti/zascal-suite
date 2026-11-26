import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  base: "/zascal-suite/countdown",
  plugins: [
    react(),
    VitePWA({ registerType: "autoUpdate", injectRegister: "auto" }),
    babel({ presets: [reactCompilerPreset()] }),
    tailwindcss(),
  ],
});
