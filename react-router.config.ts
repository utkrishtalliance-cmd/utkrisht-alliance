import type { Config } from "@react-router/dev/config";
import { insights } from "./src/app/data/insights";

// Phase 0 spike config. ssr:false = no server runtime (static output, same as
// today's SPA). prerender() lists the paths to generate static HTML for at build.
// Phase 0 prerenders only Home + the dynamic Insights article route to validate
// the pipeline end-to-end (incl. a Vercel preview) before converting all routes.
export default {
  appDirectory: "src/app",
  ssr: false,
  async prerender() {
    return ["/", ...insights.map((a) => `/insights/${a.slug}`)];
  },
} satisfies Config;
