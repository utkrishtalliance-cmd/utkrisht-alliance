import { Outlet } from "react-router";
import { Suspense } from "react";
import { Navigation } from "./Navigation";
import { Footer } from "./Footer";
import { SiteTexture } from "./SiteTexture";
import { ScrollProgress } from "./ScrollProgress";
import { CursorGlow } from "./CursorGlow";
import { metaDescriptorsFor } from "../seo";

// Single source of per-route head metadata. Layout is the parent route in every
// match chain, so its `meta` export covers every page by pathname — rendered
// into the prerendered static HTML and refreshed on client navigation. Leaf
// routes intentionally do not export `meta`.
export function meta({ location }: { location: { pathname: string } }) {
  return metaDescriptorsFor(location.pathname);
}

export function Layout() {
  return (
    <div className="min-h-screen bg-[#0A0F1A] text-white">
      <SiteTexture />
      <ScrollProgress />
      <CursorGlow />
      <Navigation />
      <main>
        {/* min-h-screen fallback keeps the navy canvas (no white flash) and
            holds the footer in place while a route's chunk loads. */}
        <Suspense fallback={<div className="min-h-screen" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
export default Layout;
