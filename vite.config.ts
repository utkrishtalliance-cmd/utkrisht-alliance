import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

// Phase 0: reactRouter() replaces @vitejs/plugin-react (it provides React
// support itself) and takes over HTML generation from index.html via root.tsx.
// The sitemap plugin is temporarily omitted during the spike; it will be
// reinstated (or folded into prerender()) in a later phase.
export default defineConfig({
  plugins: [tailwindcss(), reactRouter()],
});
