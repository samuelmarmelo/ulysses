import { defineConfig } from "vite";
import path from "node:path";

export default defineConfig({
  root: path.resolve(import.meta.dirname),
  publicDir: "public",
  server: {
    allowedHosts: [".manus.computer"],
  },
  build: {
    outDir: path.resolve(import.meta.dirname, "dist"),
    emptyOutDir: true,
    sourcemap: false,
    rollupOptions: {
      input: {
        main: path.resolve(import.meta.dirname, "index.html"),
        frota: path.resolve(import.meta.dirname, "frota/index.html"),
        operacao: path.resolve(import.meta.dirname, "operacao/index.html"),
        turismo: path.resolve(import.meta.dirname, "turismo/index.html"),
        sobre: path.resolve(import.meta.dirname, "sobre/index.html"),
        ulog: path.resolve(import.meta.dirname, "ulog-apoio-terrestre/index.html"),
        privacidade: path.resolve(import.meta.dirname, "politica-de-privacidade.html"),
        termos: path.resolve(import.meta.dirname, "termos-de-uso.html"),
        cookies: path.resolve(import.meta.dirname, "politica-de-cookies.html"),
        "mapa-do-site": path.resolve(import.meta.dirname, "mapa-do-site.html"),
        "frota-bote-caveirao": path.resolve(import.meta.dirname, "frota/bote-caveirao/index.html"),
        "frota-dona-laura-viii": path.resolve(import.meta.dirname, "frota/dona-laura-viii/index.html"),
        "frota-oceanic-32": path.resolve(import.meta.dirname, "frota/oceanic-32/index.html"),
        "frota-rinter-ii": path.resolve(import.meta.dirname, "frota/rinter-ii/index.html"),
        "frota-caveirao-iii": path.resolve(import.meta.dirname, "frota/caveirao-iii/index.html"),
        "frota-caveirao-ii": path.resolve(import.meta.dirname, "frota/caveirao-ii/index.html"),
        "frota-ulysses-iii": path.resolve(import.meta.dirname, "frota/ulysses-iii/index.html"),
        "frota-ulysses-iv": path.resolve(import.meta.dirname, "frota/ulysses-iv/index.html"),
        "frota-ulysses-v": path.resolve(import.meta.dirname, "frota/ulysses-v/index.html"),
      },
    },
  },
});
