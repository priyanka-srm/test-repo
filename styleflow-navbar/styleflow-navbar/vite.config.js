import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: "/test-repo/styleflow-navbar-site/",
  build: {
    outDir: "../../styleflow-navbar-site",
    emptyOutDir: true,
  },
});