// Per-route head metadata (title, description, canonical, Open Graph, Twitter),
// emitted as React Router meta descriptors. In framework mode these render into
// the prerendered static HTML, so non-JS crawlers and AI answer engines see the
// correct per-page metadata with no client-side patching. The visual Layout
// route (components/Layout.tsx) exports `meta` and delegates to
// metaDescriptorsFor, so this one module covers every route by pathname.

import type { MetaDescriptor } from "react-router";
import { insights } from "./data/insights";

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
    title: "Whisky & Spirits Festival — Utkrisht Alliance",
    description:
      "A festival-scale tasting of rare single malts and small-batch spirits for collectors and connoisseurs.",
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

// Resolve title + description for a pathname. Static, service and segment pages
// are keyed by full path in PAGE_META; /insights/<slug> is looked up from the
// insights data; anything else is treated as a 404 (noindex).
function lookup(pathname: string): {
  title: string;
  description: string;
  index: boolean;
} {
  const base = PAGE_META[pathname];
  if (base) return { ...base, index: true };

  if (pathname.startsWith("/insights/")) {
    const slug = decodeURIComponent(
      pathname.slice("/insights/".length).replace(/\/+$/, "")
    );
    const article = insights.find((a) => a.slug === slug);
    if (article) {
      return {
        title: `${article.title} — Utkrisht Alliance`,
        description: article.excerpt,
        index: true,
      };
    }
    // Unknown slug → the page redirects to /insights; mark noindex.
    return {
      title: "Insights — Utkrisht Alliance",
      description: SITE.defaultDescription,
      index: false,
    };
  }

  // Unknown path (catch-all / 404).
  return {
    title: "Page not found — Utkrisht Alliance",
    description:
      "This page doesn’t exist. Explore Utkrisht Alliance’s services, signature experiences and events.",
    index: false,
  };
}

// Build the React Router meta descriptor list for a pathname. Rendered into the
// static HTML <head> at prerender time, and kept correct on client navigation.
// Invariant tags (og:image, og:type, og:site_name, twitter:card, twitter:image)
// live statically in root.tsx, so they are intentionally not repeated here.
export function metaDescriptorsFor(pathname: string): MetaDescriptor[] {
  // Prerender passes directory-style paths with a trailing slash ("/about/");
  // client navigation passes none ("/about"). Normalise so PAGE_META lookups
  // and the canonical URL match in both cases (root "/" is left as-is).
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  const { title, description, index } = lookup(path);
  const canonical = SITE.url + path;
  return [
    { title },
    { name: "description", content: description },
    { name: "robots", content: index ? "index, follow" : "noindex, follow" },
    { tagName: "link", rel: "canonical", href: canonical },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: canonical },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
  ];
}
