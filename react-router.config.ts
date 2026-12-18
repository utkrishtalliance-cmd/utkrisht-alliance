import type { Config } from "@react-router/dev/config";
import { buildEntries, writeSitemap } from "./scripts/sitemap";

// Framework-mode config. ssr:false = no server runtime (static output, like the
// old SPA). prerender() lists every path to generate static HTML for at build;
// buildEnd writes the sitemap. Both derive from scripts/sitemap buildEntries so
// paths and the sitemap stay in sync (feature flags honoured there).
export default {
  appDirectory: "src/app",
  ssr: false,
  async prerender() {
    return buildEntries(process.cwd()).map((e) => e.path);
  },
  async buildEnd() {
    writeSitemap(process.cwd());
  },
} satisfies Config;
