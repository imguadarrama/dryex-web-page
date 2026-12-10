// Provider-agnostic event tracking. Events go to the GTM dataLayer; GA4, Google Ads,
// Meta Pixel, etc. are configured inside GTM, not in code.

export type CtaLocation =
  | "header"
  | "hero"
  | "projects"
  | "final_cta"
  | "footer"
  | "floating"
  | "not_found";

// Add new events here; params are type-checked at every call site.
export type AnalyticsEvents = {
  whatsapp_click: { cta_location: CtaLocation };
};

export type AnalyticsEvent = keyof AnalyticsEvents;

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function trackEvent<E extends AnalyticsEvent>(
  event: E,
  params: AnalyticsEvents[E],
): void {
  if (typeof window === "undefined") return;
  // Events queued before GTM loads are processed once it does.
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event, ...params });
}
