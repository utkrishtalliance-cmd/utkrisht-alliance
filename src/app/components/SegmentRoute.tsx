import { useLocation, Navigate } from "react-router";
import { SegmentPage } from "./SegmentPage";
import { SEGMENTS } from "../data/segments";
import { SHOW_NETWORKING } from "../featureFlags";

// One route module for the whole family of "Signature Experience" segment pages
// (/fashion-shows, /whisky-spirits, …). routes.ts registers each segment slug
// against this module with an explicit id; the content is selected from the URL
// so there is no per-segment wrapper file. Each slug == its SEGMENTS key.
export default function SegmentRoute() {
  const { pathname } = useLocation();
  const key = pathname.replace(/^\/+/, "").replace(/\/+$/, "");

  // Invite-only networking is gated off: redirect to Signature Experiences
  // (mirrors the old router loader redirect). Excluded from prerender too.
  if (key === "networking-events" && !SHOW_NETWORKING) {
    return <Navigate to="/signature-experiences" replace />;
  }

  const content = SEGMENTS[key];
  if (!content) {
    return <Navigate to="/signature-experiences" replace />;
  }

  return <SegmentPage content={content} />;
}
