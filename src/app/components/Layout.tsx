import { Outlet } from "react-router";
import { Suspense, useEffect } from "react";
import { useLocation } from "react-router";
import { Navigation } from "./Navigation";
import { Footer } from "./Footer";
import { SiteTexture } from "./SiteTexture";
import { ScrollProgress } from "./ScrollProgress";
import { CursorGlow } from "./CursorGlow";
import { applyPageMeta } from "../seo";

export function Layout() {
  const location = useLocation();

  // Scroll to top + refresh SEO metadata (title/description/canonical/OG) on
  // every route change.
  useEffect(() => {
    window.scrollTo(0, 0);
    applyPageMeta(location.pathname);
  }, [location.pathname]);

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
