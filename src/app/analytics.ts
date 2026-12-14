// Thin, safe wrapper around the GA4 gtag.js tag loaded in index.html
// (measurement ID G-WXMH833QDJ). Every call is a no-op when gtag isn't
// present — blocked by an ad blocker, during tests, or before the script
// loads — so analytics can never throw into a form submission or a click.

type GtagParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(name: string, params: GtagParams = {}): void {
  try {
    window.gtag?.("event", name, params);
  } catch {
    // Swallow — tracking must never break the UI flow that triggered it.
  }
}
