import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

// Build-time sitemap + prerender path source. Derives every indexable URL from
// the router's data files (services, insights, experience verticals) and feature
// flags, so new content and flag changes are reflected without hand-editing.
// react-router.config.ts uses buildEntries() for both prerender() and the
// sitemap, keeping one source of truth. Paths use the canonical www origin (the
// apex 308-redirects to www), matching <link rel="canonical"> in seo.ts and the
// Sitemap line in public/robots.txt.

const ORIGIN = "https://www.utkrishtalliance.com";

export type Entry = { path: string; changefreq: string; priority: string };

// Stable top-level pages, not derived from data files. When you add a new
// standalone indexable page to routes.ts, add it here. The data-driven sections
// below (services, insights, experience verticals) are auto-derived.
const STATIC_PAGES: Entry[] = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/about", changefreq: "monthly", priority: "0.7" },
  { path: "/approach", changefreq: "monthly", priority: "0.6" },
  { path: "/services", changefreq: "monthly", priority: "0.8" },
  { path: "/signature-experiences", changefreq: "monthly", priority: "0.9" },
  { path: "/events", changefreq: "weekly", priority: "0.9" },
  { path: "/partner", changefreq: "monthly", priority: "0.9" },
  { path: "/insights", changefreq: "weekly", priority: "0.6" },
  { path: "/creators", changefreq: "monthly", priority: "0.6" },
  { path: "/careers", changefreq: "monthly", priority: "0.5" },
  { path: "/arts-architecture", changefreq: "monthly", priority: "0.8" },
  { path: "/request-roster", changefreq: "monthly", priority: "0.7" },
  { path: "/contact", changefreq: "yearly", priority: "0.7" },
  { path: "/brand", changefreq: "yearly", priority: "0.3" },
  { path: "/privacy", changefreq: "yearly", priority: "0.3" },
  { path: "/terms", changefreq: "yearly", priority: "0.3" },
];

// Pull every `slug: "..."` from a data file (services, insights).
const slugsFrom = (file: string): string[] =>
  [...readFileSync(file, "utf8").matchAll(/slug:\s*["']([^"']+)["']/g)].map(
    (m) => m[1]
  );

// Top-level keys of the SEGMENTS record are the only ones indented two spaces.
const segmentKeysFrom = (file: string): string[] =>
  [...readFileSync(file, "utf8").matchAll(/^ {2}"([a-z0-9-]+)":\s*\{/gm)].map(
    (m) => m[1]
  );

const flagOn = (src: string, name: string): boolean =>
  new RegExp(`${name}\\s*=\\s*true`).test(src);

// Every indexable entry, feature flags honoured. `root` is the repo root.
export function buildEntries(root: string): Entry[] {
  const data = (f: string) => resolve(root, "src/app/data", f);
  const flags = readFileSync(resolve(root, "src/app/featureFlags.ts"), "utf8");
  const showMedia = flagOn(flags, "SHOW_MEDIA_PAGE");
  const showNetworking = flagOn(flags, "SHOW_NETWORKING");

  const entries: Entry[] = [...STATIC_PAGES];
  if (showMedia)
    entries.push({ path: "/media", changefreq: "monthly", priority: "0.6" });

  // Experience verticals (SegmentPage), minus any gated off by a feature flag.
  for (const key of segmentKeysFrom(data("segments.ts"))) {
    if (key === "networking-events" && !showNetworking) continue;
    entries.push({ path: `/${key}`, changefreq: "monthly", priority: "0.8" });
  }
  // Service detail pages: /services/<slug>.
  for (const slug of slugsFrom(data("servicesData.ts")))
    entries.push({
      path: `/services/${slug}`,
      changefreq: "monthly",
      priority: "0.7",
    });
  // Insight articles: /insights/<slug>.
  for (const slug of slugsFrom(data("insights.ts")))
    entries.push({
      path: `/insights/${slug}`,
      changefreq: "monthly",
      priority: "0.6",
    });

  // De-dupe by path, first occurrence wins (static pages take precedence).
  const seen = new Set<string>();
  return entries.filter((e) => (seen.has(e.path) ? false : seen.add(e.path)));
}

function toXml(entries: Entry[]): string {
  const lastmod = new Date().toISOString().slice(0, 10);
  const urls = entries
    .map(
      (e) =>
        `  <url><loc>${ORIGIN}${e.path}</loc><lastmod>${lastmod}</lastmod>` +
        `<changefreq>${e.changefreq}</changefreq><priority>${e.priority}</priority></url>`
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

// Write build/client/sitemap.xml. Called from react-router.config.ts buildEnd.
export function writeSitemap(root: string): void {
  const entries = buildEntries(root);
  const out = resolve(root, "build/client", "sitemap.xml");
  writeFileSync(out, toXml(entries));
  // eslint-disable-next-line no-console
  console.log(`[ua-sitemap] wrote ${entries.length} URLs to build/client/sitemap.xml`);
}
