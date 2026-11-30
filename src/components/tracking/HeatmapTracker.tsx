import { useEffect, useRef } from "react";
import { captureUtmParams, isTrackingEnabled } from "../../utils/analytics";

interface ClarityFunction {
  (...args: unknown[]): void;
  q?: unknown[][];
}

export function HeatmapTracker() {
  const initializedRef = useRef(false);

  useEffect(() => {
    if (initializedRef.current || !isTrackingEnabled()) return;

    const clarityId = import.meta.env.VITE_CLARITY_PROJECT_ID as
      | string
      | undefined;
    if (!clarityId || window.clarity) return;

    initializedRef.current = true;

    const clarityFn: ClarityFunction =
      window.clarity ??
      function (...args: unknown[]) {
        (clarityFn.q = clarityFn.q ?? []).push(args);
      };

    window.clarity = clarityFn;

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.clarity.ms/tag/${clarityId.trim()}`;

    const firstScript = document.getElementsByTagName("script")[0];
    firstScript?.parentNode?.insertBefore(script, firstScript);

    const utm = captureUtmParams();
    if (utm.utm_source) {
      clarityFn("set", "traffic_source", utm.utm_source);
    }
  }, []);

  return null;
}
