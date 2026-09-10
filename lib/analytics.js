// Thin wrapper over the GA + Clarity tags already loaded in app/layout.js.
// Both are loaded with strategy="afterInteractive", so either may still be
// undefined when an early event fires — hence the optional calls.

export function track(name, params = {}) {
  if (typeof window === "undefined") return;

  try {
    window.gtag?.("event", name, params);
  } catch {
    // Analytics must never break the page it measures.
  }

  try {
    window.clarity?.("event", name);
  } catch {
    // As above.
  }
}
