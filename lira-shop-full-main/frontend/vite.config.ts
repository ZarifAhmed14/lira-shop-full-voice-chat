import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

export default defineConfig(({ mode }) => ({
  base: "./",

  // Render static build doesn't need dev server settings.
  // Keeping server config minimal avoids host issues during local dev.
  server: {
    host: true,
    port: 3000,
  },

  plugins:
    mode === "development"
      ? [react(), componentTagger()]
      : [react()],

  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));

