import { lazy } from "react";
import { createBrowserRouter, redirect } from "react-router";
import { Layout } from "./components/Layout";
import { SEGMENTS } from "./data/segments";
import { SHOW_MEDIA_PAGE, SHOW_NETWORKING } from "./featureFlags";

// Pages are code-split: each becomes its own chunk, loaded on demand behind the
// <Suspense> boundary in Layout. This keeps the initial bundle small so the
// first paint happens fast. Pages use named exports, so map them to `default`.
const Home = lazy(() => import("./pages/Home").then((m) => ({ default: m.Home })));
const About = lazy(() => import("./pages/About").then((m) => ({ default: m.About })));
const Approach = lazy(() => import("./pages/Approach").then((m) => ({ default: m.Approach })));
const Careers = lazy(() => import("./pages/Careers").then((m) => ({ default: m.Careers })));
const Services = lazy(() => import("./pages/Services").then((m) => ({ default: m.Services })));
const Events = lazy(() => import("./pages/Events").then((m) => ({ default: m.Events })));
const Partner = lazy(() => import("./pages/Partner").then((m) => ({ default: m.Partner })));
const Media = lazy(() => import("./pages/Media").then((m) => ({ default: m.Media })));
const Insights = lazy(() => import("./pages/Insights").then((m) => ({ default: m.Insights })));
const InsightArticle = lazy(() => import("./pages/InsightArticle").then((m) => ({ default: m.InsightArticle })));
const Contact = lazy(() => import("./pages/Contact").then((m) => ({ default: m.Contact })));
const RequestRoster = lazy(() => import("./pages/RequestRoster").then((m) => ({ default: m.RequestRoster })));
const Creators = lazy(() => import("./pages/Creators").then((m) => ({ default: m.Creators })));
const ArtsArchitecture = lazy(() => import("./pages/ArtsArchitecture").then((m) => ({ default: m.ArtsArchitecture })));
const Privacy = lazy(() => import("./pages/Privacy").then((m) => ({ default: m.Privacy })));
const Terms = lazy(() => import("./pages/Terms").then((m) => ({ default: m.Terms })));
const Brand = lazy(() => import("./pages/Brand").then((m) => ({ default: m.Brand })));
const SignatureExperiences = lazy(() => import("./pages/SignatureExperiences").then((m) => ({ default: m.SignatureExperiences })));
const ServiceDetail = lazy(() => import("./components/ServiceDetail").then((m) => ({ default: m.ServiceDetail })));
const LicensingFranchising = lazy(() => import("./pages/LicensingFranchising").then((m) => ({ default: m.LicensingFranchising })));
const SegmentPage = lazy(() => import("./components/SegmentPage").then((m) => ({ default: m.SegmentPage })));
const NotFound = lazy(() => import("./pages/NotFound").then((m) => ({ default: m.NotFound })));

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "approach", Component: Approach },
      { path: "services", Component: Services },
      { path: "services/licensing-franchising", Component: LicensingFranchising },
      { path: "services/:slug", Component: ServiceDetail },
      { path: "signature-experiences", Component: SignatureExperiences },
      { path: "events", Component: Events },
      { path: "partner", Component: Partner },
      {
        path: "media",
        ...(SHOW_MEDIA_PAGE
          ? { Component: Media }
          : { loader: () => redirect("/") }),
      },
      { path: "insights", Component: Insights },
      { path: "insights/:slug", Component: InsightArticle },
      { path: "creators", Component: Creators },
      { path: "careers", Component: Careers },
      { path: "arts-architecture", Component: ArtsArchitecture },
      { path: "fashion-shows", element: <SegmentPage content={SEGMENTS["fashion-shows"]} /> },
      { path: "luxury-real-estate", element: <SegmentPage content={SEGMENTS["luxury-real-estate"]} /> },
      {
        path: "networking-events",
        ...(SHOW_NETWORKING
          ? { element: <SegmentPage content={SEGMENTS["networking-events"]} /> }
          : { loader: () => redirect("/signature-experiences") }),
      },
      { path: "brand-showcases", element: <SegmentPage content={SEGMENTS["brand-showcases"]} /> },
      { path: "whisky-spirits", element: <SegmentPage content={SEGMENTS["whisky-spirits"]} /> },
      { path: "beauty-grooming", element: <SegmentPage content={SEGMENTS["beauty-grooming"]} /> },
      { path: "travel-leisure", element: <SegmentPage content={SEGMENTS["travel-leisure"]} /> },
      { path: "watches-jewellery", element: <SegmentPage content={SEGMENTS["watches-jewellery"]} /> },
      { path: "luxury-automotive", element: <SegmentPage content={SEGMENTS["luxury-automotive"]} /> },
      { path: "wellness-longevity", element: <SegmentPage content={SEGMENTS["wellness-longevity"]} /> },
      { path: "weddings", element: <SegmentPage content={SEGMENTS["weddings"]} /> },
      { path: "live-entertainment", element: <SegmentPage content={SEGMENTS["live-entertainment"]} /> },
      { path: "contact", Component: Contact },
      { path: "request-roster", Component: RequestRoster },
      { path: "privacy", Component: Privacy },
      { path: "terms", Component: Terms },
      { path: "brand", Component: Brand },
      { path: "*", Component: NotFound },
    ],
  },
]);
