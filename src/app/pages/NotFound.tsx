import { Link } from "react-router";

// Catch-all page for unmatched routes. The Layout route's `meta` export emits a
// noindex head for any pathname it doesn't recognise (see seo.ts `lookup`), so
// junk URLs are not indexed — no per-component meta handling needed here.
export function NotFound() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-32">
      <div className="text-center max-w-xl">
        <p className="u-eyebrow mb-5">Error 404</p>
        <h1 className="text-5xl md:text-7xl mb-6 tracking-tight">Page not found</h1>
        <p className="text-gray-400 text-lg leading-relaxed mb-10">
          The page you’re looking for doesn’t exist or has moved. Let’s get you
          back to the rooms where luxury lives.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link to="/" className="u-btn u-btn--primary">
            Back to home
          </Link>
          <Link to="/contact" className="u-btn u-btn--outline">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}

export default NotFound;
