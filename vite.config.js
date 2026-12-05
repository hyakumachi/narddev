import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  build: { rollupOptions: { input: ["index.html", "projects/index.html", "certificates/index.html"] } },
  plugins: [react(), tailwindcss()],
});
