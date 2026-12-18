import {
  type RouteConfig,
  index,
  layout,
  route,
} from "@react-router/dev/routes";

// Experience-vertical pages (SegmentPage), all served by one module
// (components/SegmentRoute.tsx) selected by pathname. networking-events stays
// registered so a direct hit can client-redirect when the flag is off.
const SEGMENT_SLUGS = [
  "fashion-shows",
  "luxury-real-estate",
  "networking-events",
  "brand-showcases",
  "whisky-spirits",
  "beauty-grooming",
  "travel-leisure",
  "watches-jewellery",
  "luxury-automotive",
  "wellness-longevity",
  "weddings",
  "live-entertainment",
] as const;

// All routes live under the visual Layout (nav + footer chrome), which also
// supplies the per-route head metadata via its `meta` export. Paths are relative
// to appDirectory (src/app).
export default [
  layout("components/Layout.tsx", [
    index("pages/Home.tsx"),
    route("about", "pages/About.tsx"),
    route("approach", "pages/Approach.tsx"),

    route("services", "pages/Services.tsx"),
    // Specific service page wins over the :slug catch (RR ranks by specificity).
    route("services/licensing-franchising", "pages/LicensingFranchising.tsx"),
    route("services/:slug", "components/ServiceDetail.tsx"),

    route("signature-experiences", "pages/SignatureExperiences.tsx"),
    route("events", "pages/Events.tsx"),
    route("partner", "pages/Partner.tsx"),
    route("media", "pages/Media.tsx"),

    route("insights", "pages/Insights.tsx"),
    route("insights/:slug", "pages/InsightArticle.tsx"),

    route("creators", "pages/Creators.tsx"),
    route("careers", "pages/Careers.tsx"),
    route("arts-architecture", "pages/ArtsArchitecture.tsx"),

    ...SEGMENT_SLUGS.map((slug) =>
      route(slug, "components/SegmentRoute.tsx", { id: `segment/${slug}` })
    ),

    route("contact", "pages/Contact.tsx"),
    route("request-roster", "pages/RequestRoster.tsx"),
    route("privacy", "pages/Privacy.tsx"),
    route("terms", "pages/Terms.tsx"),
    route("brand", "pages/Brand.tsx"),

    route("*", "pages/NotFound.tsx"),
  ]),
] satisfies RouteConfig;
