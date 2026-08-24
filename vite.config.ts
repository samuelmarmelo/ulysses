import { defineConfig } from "vite";
import path from "path";

const port = Number(process.env.PORT ?? "3000");
const basePath = process.env.BASE_PATH ?? "/";
const allowedHosts = (process.env.ALLOWED_HOSTS ?? "localhost,127.0.0.1")
  .split(",")
  .map((host) => host.trim())
  .filter(Boolean);

export default defineConfig({
  base: basePath,
  root: path.resolve(import.meta.dirname),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist"),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: path.resolve(import.meta.dirname, "index.html"),
        privacidade: path.resolve(import.meta.dirname, "politica-de-privacidade.html"),
        termos: path.resolve(import.meta.dirname, "termos-de-uso.html"),
        cookies: path.resolve(import.meta.dirname, "politica-de-cookies.html"),
      },
    },
  },
  server: {
    port,
    strictPort: true,
    host: "0.0.0.0",
    allowedHosts,
  },
  preview: {
    port,
    host: "0.0.0.0",
    allowedHosts,
  },
});
