import type { ReactNode } from "react";
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import "@fontsource-variable/bodoni-moda";
import "@fontsource/pt-sans/400.css";
import "@fontsource/pt-sans/700.css";
import "../styles/index.css";

// Organization + WebSite structured data — static in the document head so it is
// in the served HTML for every crawler (ported from index.html). Per-page schema
// (Article etc.) will be added via each route's meta() in a later phase.
const ORG_JSONLD = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.utkrishtalliance.com/#organization",
      name: "Utkrisht Alliance",
      url: "https://www.utkrishtalliance.com/",
      logo: "https://www.utkrishtalliance.com/favicon-512.png",
      image: "https://www.utkrishtalliance.com/og-image.jpg",
      description:
        "Utkrisht Alliance is a Toronto-based luxury media & events house. We create and own the rooms where luxury brands meet discerning, high-value audiences — across Canada and the wider world.",
      email: "info@utkrishtalliance.com",
      telephone: "+1-877-770-0321",
      address: {
        "@type": "PostalAddress",
        streetAddress: "717 Mohawk Road",
        addressLocality: "Ancaster",
        addressRegion: "ON",
        postalCode: "L9G 2X1",
        addressCountry: "CA",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+1-877-770-0321",
        email: "info@utkrishtalliance.com",
        contactType: "customer service",
        areaServed: ["CA", "US", "IN", "GB"],
        availableLanguage: ["en"],
      },
      sameAs: [
        "https://www.instagram.com/utkrishtalliance/",
        "https://www.facebook.com/utkrishtalliance",
        "https://www.tiktok.com/@utkrishtalliance",
        "https://www.pinterest.com/utkrishtalliance/",
        "https://www.linkedin.com/company/utkrisht-alliance/",
        "https://www.youtube.com/@UtkrishtAlliance",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://www.utkrishtalliance.com/#website",
      url: "https://www.utkrishtalliance.com/",
      name: "Utkrisht Alliance",
      inLanguage: "en",
      publisher: { "@id": "https://www.utkrishtalliance.com/#organization" },
    },
  ],
});

const GA_INLINE = `window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', 'G-WXMH833QDJ');`;

// Root document shell — replaces index.html. React Router calls this Layout to
// wrap every route (note: distinct from the app's visual Layout in
// components/Layout.tsx, which supplies the nav/footer chrome).
export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="p:domain_verify" content="f88dc80675ee31867645874bbd7f766f" />
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-WXMH833QDJ"
        />
        <script dangerouslySetInnerHTML={{ __html: GA_INLINE }} />
        <meta name="theme-color" content="#000000" />
        {/* Invariant Open Graph / Twitter tags (same on every page). Per-page
            og:title, og:description, og:url and the twitter title/description are
            emitted by each route's meta() — see seo.ts metaDescriptorsFor. */}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Utkrisht Alliance" />
        <meta property="og:image" content="https://www.utkrishtalliance.com/og-image.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Utkrisht Alliance — luxury events" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://www.utkrishtalliance.com/og-image.jpg" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: ORG_JSONLD }}
        />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <style dangerouslySetInnerHTML={{ __html: "html,body{background:#000}" }} />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}
