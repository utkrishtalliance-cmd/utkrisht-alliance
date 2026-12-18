// Lightweight client-side SEO: per-route <title> + meta description + canonical
// + Open Graph/Twitter overrides. This SPA has no SSR, so social crawlers (which
// do not run JS) read the STATIC tags in index.html — those cover the brand for
// any shared link. This module additionally keeps the browser tab, accessibility
// tree, and JS-rendering crawlers (e.g. Googlebot) correct per page. Per-page
// social previews would require prerendering/SSR — a later enhancement.

export const SITE = {
  name: "Utkrisht Alliance",
  url: "https://www.utkrishtalliance.com",
  defaultTitle: "Utkrisht Alliance — Curating Luxury Experiences | Toronto",
  defaultDescription:
    "Utkrisht Alliance is a Toronto-based luxury media & events house. We create and own the rooms where luxury brands meet discerning, high-value audiences — across Canada and the wider world.",
  ogImage: "https://www.utkrishtalliance.com/og-image.jpg",
};

type Meta = { title: string; description: string };

// Keyed by exact pathname. Titles follow "<Page> — Utkrisht Alliance".
const PAGE_META: Record<string, Meta> = {
  "/": {
    title: SITE.defaultTitle,
    description: SITE.defaultDescription,
  },
  "/about": {
    title: "About — Utkrisht Alliance",
    description:
      "The vision behind Utkrisht Alliance — a Toronto-based luxury media & events house that builds and owns the rooms where brands meet discerning audiences.",
  },
  "/approach": {
    title: "How We Work — Utkrisht Alliance",
    description:
      "Our method, in four moments — Discover, Design, Produce, Amplify. One integrated team from first idea to final amplification.",
  },
  "/services": {
    title: "Services — Utkrisht Alliance",
    description:
      "Brand strategy, experiential events, exhibitions, media production, PR and more — end-to-end solutions for luxury brands.",
  },
  "/services/brand-strategy": {
    title: "Brand Strategy & Consulting — Utkrisht Alliance",
    description:
      "Market entry, positioning, luxury audience insight and competitive benchmarking for premium brands.",
  },
  "/services/experiential-events": {
    title: "Experiential Events — Utkrisht Alliance",
    description:
      "Runway shows, live entertainment and VIP experiences that captivate high-value audiences.",
  },
  "/services/corporate-events": {
    title: "Corporate & Bespoke Events — Utkrisht Alliance",
    description:
      "End-to-end production of conferences, award galas and private events, to a single exacting standard.",
  },
  "/services/brand-activations": {
    title: "Brand Activations & Product Launches — Utkrisht Alliance",
    description:
      "Launch moments, pop-ups and activations that make a new product the talk of the room.",
  },
  "/services/exhibitions": {
    title: "Exhibitions & Trade Platforms — Utkrisht Alliance",
    description:
      "Professional showcases, expositions and B2B platforms that drive real business results.",
  },
  "/services/media-production": {
    title: "Media & Production — Utkrisht Alliance",
    description:
      "Ad films, brand photography, aftermovies and digital content that elevate your brand story.",
  },
  "/services/pr-partnerships": {
    title: "PR & Partnerships — Utkrisht Alliance",
    description:
      "Media relations, influencer collaborations and strategic alliances that amplify your reach.",
  },
  "/services/website-development": {
    title: "Website Development — Utkrisht Alliance",
    description:
      "Custom luxury websites, commerce and booking — built fast and found first across search and AI.",
  },
  "/services/social-media": {
    title: "Social Media Marketing — Utkrisht Alliance",
    description:
      "Content, paid media and community management that drive brand awareness and engagement.",
  },
  "/services/licensing-franchising": {
    title: "Licensing & Franchising — Utkrisht Alliance",
    description:
      "Global brand licensing and franchising — a two-way bridge carrying Indian brands to the world and world brands into India.",
  },
  "/services/advertising": {
    title: "Advertisement — Utkrisht Alliance",
    description:
      "360° advertising across digital, out-of-home, broadcast, print, search and video.",
  },
  "/signature-experiences": {
    title: "Signature Experiences — Utkrisht Alliance",
    description:
      "Our curated event properties — fashion, beauty, arts, luxury real estate, spirits, brand showcases and private networking.",
  },
  "/events": {
    title: "Events — Utkrisht Alliance",
    description:
      "Our founding season: a curated calendar of luxury events across fashion, real estate, spirits, art and private networking.",
  },
  "/partner": {
    title: "Partner With Us — Utkrisht Alliance",
    description:
      "Founding-season partnership and sponsorship positions for brands seeking discerning, high-value luxury audiences.",
  },
  "/insights": {
    title: "Insights — Utkrisht Alliance",
    description:
      "Perspectives on luxury, culture and the audiences that matter, from the Utkrisht Alliance team.",
  },
  "/creators": {
    title: "Creators — Utkrisht Alliance",
    description:
      "An invitation for content creators and influencers to collaborate with Utkrisht Alliance on curated assignments.",
  },
  "/careers": {
    title: "Careers — Utkrisht Alliance",
    description:
      "Join our founding team — internships and early-career roles in design, media & production, advertising and creative.",
  },
  "/contact": {
    title: "Contact — Utkrisht Alliance",
    description:
      "Get in touch with Utkrisht Alliance to discuss partnerships, exhibiting, or bringing your brand to our founding season.",
  },
  "/request-roster": {
    title: "Request the Roster — Utkrisht Alliance",
    description:
      "Brands and agencies: request the Utkrisht Alliance influencer and creator roster, curated to your category. Tell us about your brand and campaign and we'll send the roster that fits.",
  },
  "/brand-showcases": {
    title: "Brand Showcases — Utkrisht Alliance",
    description:
      "Immersive brand showcases and activations staged before a curated luxury audience.",
  },
  "/fashion-shows": {
    title: "Fashion Shows — Utkrisht Alliance",
    description:
      "Curated runway showcases for couture houses, emerging designers, and jewellery and lifestyle labels.",
  },
  "/arts-architecture": {
    title: "Arts & Architecture — Utkrisht Alliance",
    description:
      "A curated stage for fine art, design and luxury living — for painters, designers and the luxury-home world.",
  },
  "/luxury-real-estate": {
    title: "Luxury Real Estate — Utkrisht Alliance",
    description:
      "Curated property expositions presenting exceptional residences to qualified high-net-worth buyers.",
  },
  "/whisky-spirits": {
    title: "Whisky & Spirits Salons — Utkrisht Alliance",
    description:
      "Intimate curated salons of rare single malts and small-batch spirits for collectors and connoisseurs.",
  },
  "/networking-events": {
    title: "Invite-Only Networking — Utkrisht Alliance",
    description:
      "Private, invitation-only evenings for a vetted circle of high-net-worth guests, hosted with discretion.",
  },
  "/beauty-grooming": {
    title: "Beauty & Grooming — Utkrisht Alliance",
    description:
      "Curated multi-brand showcases for beauty, grooming, fragrance and wellness houses — presented to a mix of high-net-worth guests and beauty & lifestyle creators.",
  },
  "/travel-leisure": {
    title: "Travel & Leisure — Utkrisht Alliance",
    description:
      "Curated showcases for luxury travel, hospitality and gastronomy houses — resorts, hotels, cruise, private aviation, bespoke travel and fine dining — presented to high-net-worth travellers and lifestyle creators.",
  },
  "/watches-jewellery": {
    title: "Watches & Jewellery — Utkrisht Alliance",
    description:
      "Curated salons for fine watchmaking and jewellery maisons — timepieces, high jewellery and rare stones, presented in private viewings to collectors and creators.",
  },
  "/luxury-automotive": {
    title: "Luxury Automotive — Utkrisht Alliance",
    description:
      "Curated showcases for luxury and performance marques — reveals, static displays and drive experiences for high-net-worth buyers and lifestyle creators.",
  },
  "/wellness-longevity": {
    title: "Wellness & Longevity — Utkrisht Alliance",
    description:
      "Curated showcases for luxury wellness, longevity and aesthetic houses — spas, clinics, movement and nutrition brands, experienced by a discerning audience.",
  },
  "/weddings": {
    title: "Luxury Weddings — Utkrisht Alliance",
    description:
      "A curated luxury wedding showcase — venues, planners, designers, florists and caterers, presented to couples and families planning a celebration without compromise.",
  },
  "/live-entertainment": {
    title: "Live Entertainment & Shows — Utkrisht Alliance",
    description:
      "Curated live entertainment — music, comedy and stage productions for a discerning audience, with a platform for talent and the brands who host the night.",
  },
  "/privacy": {
    title: "Privacy Policy — Utkrisht Alliance",
    description:
      "How Utkrisht Alliance collects, uses and protects the personal information you share with us.",
  },
  "/brand": {
    title: "Brand Assets — Utkrisht Alliance",
    description:
      "Logos, colours, typography and usage guidelines for designers, press and partners of Utkrisht Alliance.",
  },
  "/terms": {
    title: "Terms of Use — Utkrisht Alliance",
    description: "The terms governing your use of the Utkrisht Alliance website.",
  },
};

// The Insights article page (code-split) injects its own title/description here
// on mount, so the full article data stays out of the main bundle. metaFor reads
// it for any /insights/<slug> path; it is cleared on unmount.
let articleMeta: Meta | null = null;
export function setArticleMeta(meta: Meta | null) {
  articleMeta = meta;
}

export function metaFor(pathname: string): Meta & { canonical: string } {
  const meta =
    PAGE_META[pathname] ??
    (pathname.startsWith("/insights/")
      ? articleMeta ?? {
          title: "Insights — Utkrisht Alliance",
          description: SITE.defaultDescription,
        }
      : { title: SITE.defaultTitle, description: SITE.defaultDescription });
  return { ...meta, canonical: SITE.url + pathname };
}

// Sets/updates a <meta> (by name or property) in <head>, creating it if absent.
function setMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(
    `meta[${attr}="${key}"]`
  );
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

// When the catch-all (NotFound) route is mounted it flips this on (and off on
// unmount). Layout's effect runs after the route's effect, so applyPageMeta sees
// the flag and emits a noindex 404 head instead of the default page head.
let notFound = false;
export function setNotFound(value: boolean) {
  notFound = value;
}

export function applyPageMeta(pathname: string) {
  if (notFound) {
    const title = "Page not found — Utkrisht Alliance";
    const description =
      "This page doesn’t exist. Explore Utkrisht Alliance’s services, signature experiences and events.";
    document.title = title;
    setMeta("name", "description", description);
    setMeta("name", "robots", "noindex, follow");
    setCanonical(`${SITE.url}${pathname}`);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", `${SITE.url}${pathname}`);
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
    return;
  }
  const { title, description, canonical } = metaFor(pathname);
  document.title = title;
  setMeta("name", "description", description);
  setMeta("name", "robots", "index, follow");
  setCanonical(canonical);
  setMeta("property", "og:title", title);
  setMeta("property", "og:description", description);
  setMeta("property", "og:url", canonical);
  setMeta("name", "twitter:title", title);
  setMeta("name", "twitter:description", description);
}
