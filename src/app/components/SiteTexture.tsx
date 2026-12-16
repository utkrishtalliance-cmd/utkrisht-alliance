/**
 * Site-wide film grain. A single fixed, non-interactive layer so every page
 * reads as a lit surface rather than flat navy. Kept very subtle.
 */
export function SiteTexture() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] u-grain-bg"
    />
  );
}
