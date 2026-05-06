import { defineConfig } from "vite";

export default defineConfig({
  base: "/post-its-gh-pages/", // 👈 clave
  build: {
    outDir: "docs", // 👈 carpeta que va a leer GitHub Pages
  },
});
