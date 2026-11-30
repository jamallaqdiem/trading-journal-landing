// src/components/tracking/ScrollTracker.tsx
import { useEffect, useRef } from "react";
import { isTrackingEnabled, trackCustomEvent } from "../../utils/analytics";

const MILESTONES = [25, 50, 75, 90] as const;

export function ScrollTracker() {
  const firedMilestonesRef = useRef<Set<number>>(new Set());

  useEffect(() => {
    if (!isTrackingEnabled()) return;

    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

      if (docHeight <= 0) return;

      const percentScrolled = Math.round((scrollTop / docHeight) * 100);

      for (const milestone of MILESTONES) {
        if (
          percentScrolled >= milestone &&
          !firedMilestonesRef.current.has(milestone)
        ) {
          firedMilestonesRef.current.add(milestone);
          trackCustomEvent("scroll_depth", {
            percent: milestone,
          });
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return null;
}
