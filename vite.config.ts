import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

// reactRouter() provides React support itself (replaces @vitejs/plugin-react)
// and takes over HTML generation from index.html via root.tsx. __BUILD_YEAR__ is
// baked at build time so the footer copyright year is identical in the
// prerendered HTML and after hydration (no year-boundary mismatch).
export default defineConfig({
  define: {
    __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()),
  },
  plugins: [tailwindcss(), reactRouter()],
});
