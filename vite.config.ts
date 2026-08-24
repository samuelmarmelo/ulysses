import { defineConfig } from "vite";
import path from "node:path";

export default defineConfig({
  root: path.resolve(import.meta.dirname),
  publicDir: "public",
  build: {
    outDir: path.resolve(import.meta.dirname, "dist"),
    emptyOutDir: true,
    sourcemap: false,
    rollupOptions: {
      input: {
        main: path.resolve(import.meta.dirname, "index.html"),
        privacidade: path.resolve(import.meta.dirname, "politica-de-privacidade.html"),
        termos: path.resolve(import.meta.dirname, "termos-de-uso.html"),
        cookies: path.resolve(import.meta.dirname, "politica-de-cookies.html"),
      },
    },
  },
});
