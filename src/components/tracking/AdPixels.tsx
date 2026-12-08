import { useEffect, useRef } from "react";
import {
  captureUtmParams,
  isTrackingEnabled,
  type TikTokPixel,
} from "../../utils/analytics";

interface FbqFunction {
  (...args: unknown[]): void;
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  push: FbqFunction;
  loaded: boolean;
  version: string;
}

function createFbqQueue(): FbqFunction {
  const queue: unknown[][] = [];

  const fn = (...args: unknown[]) => {
    if (fbq.callMethod) {
      fbq.callMethod(...args);
    } else {
      queue.push(args);
    }
  };

  const fbq = fn as FbqFunction;
  fbq.queue = queue;
  fbq.loaded = true;
  fbq.version = "2.0";
  fbq.push = fbq;

  return fbq;
}

function initMetaPixel(pixelId: string): void {
  if (!pixelId || window.fbq) return;

  const fbqFn = createFbqQueue();
  window.fbq = fbqFn;
  if (!window._fbq) window._fbq = fbqFn;

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(script);

  fbqFn("init", pixelId);
  fbqFn("track", "PageView");
}

function initTikTokPixel(pixelId: string): void {
  if (!pixelId || window.ttq) return;

  window.TiktokAnalyticsObject = "ttq";

  const queue: unknown[][] = [];
  const ttqFn = ((...args: unknown[]) => {
    queue.push(args);
  }) as TikTokPixel;

  const methods = [
    "page",
    "track",
    "identify",
    "instances",
    "debug",
    "on",
    "off",
    "once",
    "ready",
    "alias",
    "group",
    "enableCookie",
    "disableCookie",
  ];

  ttqFn.methods = methods;
  ttqFn.setAndDefer = (target: Record<string, unknown>, method: string) => {
    target[method] = (...args: unknown[]) => {
      queue.push([method, ...args]);
    };
  };

  for (const method of methods) {
    ttqFn.setAndDefer(ttqFn, method);
  }

  ttqFn.load = (id: string) => {
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://analytics.tiktok.com/i18n/pixel/events.js?sdkid=${id}&lib=ttq`;
    document.head.appendChild(script);
  };

  window.ttq = ttqFn;
  ttqFn.load(pixelId);
  ttqFn.page?.();
}

function initGoogleAnalytics(measurementId: string): void {
  if (!measurementId || typeof window.gtag === "function") return;

  const dataLayer = (window.dataLayer = window.dataLayer ?? []);
  const gtagFn = (...args: unknown[]) => {
    dataLayer.push(args);
  };
  window.gtag = gtagFn;

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(script);

  gtagFn("js", new Date());
  gtagFn("config", measurementId);
}

function initGoogleTagManager(gtmId: string): void {
  if (!gtmId || document.getElementById("gtm-script")) return;

  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({
    "gtm.start": new Date().getTime(),
    event: "gtm.js",
  });

  const script = document.createElement("script");
  script.id = "gtm-script";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${gtmId}`;
  document.head.appendChild(script);
}

export function AdPixels() {
  const initializedRef = useRef(false);

  useEffect(() => {
    if (initializedRef.current || !isTrackingEnabled()) return;
    initializedRef.current = true;

    captureUtmParams();

    const metaId = import.meta.env.VITE_META_PIXEL_ID as string | undefined;
    const tiktokId = import.meta.env.VITE_TIKTOK_PIXEL_ID as string | undefined;
    const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined;
    const gtmId =
      (import.meta.env.VITE_GTM_ID as string | undefined) ?? "GTM-M4GBKZ4X";

    if (metaId) initMetaPixel(metaId.trim());
    if (tiktokId) initTikTokPixel(tiktokId.trim());
    if (gaId) initGoogleAnalytics(gaId.trim());
    if (gtmId) initGoogleTagManager(gtmId.trim());
  }, []);

  return null;
}
