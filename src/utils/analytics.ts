export interface TikTokPixel {
  (...args: unknown[]): void;
  methods?: string[];
  setAndDefer?: (target: Record<string, unknown>, method: string) => void;
  load?: (id: string) => void;
  page?: () => void;
  track?: (event: string, data?: Record<string, unknown>) => void;
  [key: string]: unknown;
}

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
    ttq?: TikTokPixel;
    TiktokAnalyticsObject?: string;
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    clarity?: (...args: unknown[]) => void;
  }
}

export interface UtmParams {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  gclid?: string;
}

const UTM_STORAGE_KEY = "tjp_utm_attribution";

function extractAllUrlParams(): URLSearchParams {
  const merged = new URLSearchParams(window.location.search);

  // parse query params placed after a hash route, e.g. #/ads/youtube?utm_source=youtube
  const hash = window.location.hash;
  const queryIndex = hash.indexOf("?");
  if (queryIndex !== -1) {
    const hashParams = new URLSearchParams(hash.slice(queryIndex + 1));
    hashParams.forEach((value, key) => {
      if (!merged.has(key)) {
        merged.set(key, value);
      }
    });
  }

  return merged;
}

export function captureUtmParams(): UtmParams {
  if (typeof window === "undefined") return {};

  const params = extractAllUrlParams();
  const keys: (keyof UtmParams)[] = [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_content",
    "gclid",
  ];

  const found: UtmParams = {};
  let hasAny = false;

  for (const key of keys) {
    const val = params.get(key);
    if (val) {
      found[key] = val;
      hasAny = true;
    }
  }

  if (hasAny) {
    sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(found));
    return found;
  }

  try {
    const stored = sessionStorage.getItem(UTM_STORAGE_KEY);
    return stored ? (JSON.parse(stored) as UtmParams) : {};
  } catch {
    return {};
  }
}

export function isTrackingEnabled(): boolean {
  return (
    import.meta.env.PROD ||
    import.meta.env.VITE_ENABLE_TRACKING_IN_DEV === "true"
  );
}

export function trackCustomEvent(
  eventName: string,
  params: Record<string, unknown> = {},
): void {
  if (!isTrackingEnabled()) return;

  const attribution = captureUtmParams();
  const payload = { ...attribution, ...params };

  // Google Tag Manager dataLayer
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({
    event: eventName,
    ...payload,
  });

  // Google Analytics 4 / Google Ads gtag
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, payload);
  }

  // Meta Pixel
  if (typeof window.fbq === "function") {
    window.fbq("trackCustom", eventName, payload);
  }

  // TikTok Pixel
  if (window.ttq && typeof window.ttq.track === "function") {
    window.ttq.track(eventName, payload);
  }
}

export function trackCheckoutClick(details: {
  planName: string;
  price: number;
  currency?: string;
  location?: string;
}): void {
  if (!isTrackingEnabled()) return;

  const currency = details.currency ?? "GBP";
  const attribution = captureUtmParams();
  const payload = {
    content_name: details.planName,
    value: details.price,
    currency,
    cta_location: details.location ?? "landing_page",
    ...attribution,
  };

  // Push to GTM dataLayer for Google Ads conversion triggers
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({
    event: "begin_checkout",
    ...payload,
  });

  if (typeof window.fbq === "function") {
    window.fbq("track", "InitiateCheckout", payload);
  }

  if (window.ttq && typeof window.ttq.track === "function") {
    window.ttq.track("InitiateCheckout", payload);
  }

  if (typeof window.gtag === "function") {
    window.gtag("event", "begin_checkout", {
      currency,
      value: details.price,
      transport_type: "beacon",
      items: [
        { item_name: details.planName, price: details.price, quantity: 1 },
      ],
      ...attribution,
    });
  }
}
