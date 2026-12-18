import { type RouteConfig, index, layout, route } from "@react-router/dev/routes";

// Phase 0: minimal route set (Home + dynamic Insights article) under the visual
// Layout, to validate prerendering. The full route table is translated in a
// later phase. Paths are relative to appDirectory (src/app).
export default [
  layout("components/Layout.tsx", [
    index("pages/Home.tsx"),
    route("insights/:slug", "pages/InsightArticle.tsx"),
  ]),
] satisfies RouteConfig;
