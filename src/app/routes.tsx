import { createBrowserRouter, redirect } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Approach } from "./pages/Approach";
import { Careers } from "./pages/Careers";
import { Services } from "./pages/Services";
import { Events } from "./pages/Events";
import { Partner } from "./pages/Partner";
import { Media } from "./pages/Media";
import { Insights } from "./pages/Insights";
import { InsightArticle } from "./pages/InsightArticle";
import { Contact } from "./pages/Contact";
import { RequestRoster } from "./pages/RequestRoster";
import { Creators } from "./pages/Creators";
import { ArtsArchitecture } from "./pages/ArtsArchitecture";
import { Privacy } from "./pages/Privacy";
import { Terms } from "./pages/Terms";
import { Brand } from "./pages/Brand";
import { SignatureExperiences } from "./pages/SignatureExperiences";
import { ServiceDetail } from "./components/ServiceDetail";
import { LicensingFranchising } from "./pages/LicensingFranchising";
import { SegmentPage } from "./components/SegmentPage";
import { SEGMENTS } from "./data/segments";
import { SHOW_MEDIA_PAGE, SHOW_NETWORKING } from "./featureFlags";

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
    ],
  },
]);
