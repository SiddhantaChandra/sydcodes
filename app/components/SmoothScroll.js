"use client";

import { useEffect } from "react";
import Lenis from "lenis";

const SmoothScroll = ({ children }) => {
  useEffect(() => {
    const compact = window.matchMedia("(max-width: 1023.98px)");
    let animationFrameId;

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
      syncTouch: compact.matches,
      syncTouchLerp: 0.075,
      touchInertiaExponent: 1.7,
      allowNestedScroll: true,
    });
    window.__lenis = lenis;

    const raf = (time) => {
      lenis.raf(time);
      animationFrameId = requestAnimationFrame(raf);
    };

    const updateTouch = () => {
      lenis.options.syncTouch = compact.matches;
      // End any touch inertia at the current position when changing layouts.
      lenis.scrollTo(lenis.actualScroll, { immediate: true });
    };

    lenis.on("scroll", ({ scroll, progress, velocity, direction, limit }) => {
      window.dispatchEvent(
        new CustomEvent("lenis:scroll", {
          detail: { scroll, progress, velocity, direction, limit },
        }),
      );
    });
    animationFrameId = requestAnimationFrame(raf);
    compact.addEventListener("change", updateTouch);

    return () => {
      compact.removeEventListener("change", updateTouch);
      cancelAnimationFrame(animationFrameId);
      if (window.__lenis === lenis) window.__lenis = undefined;
      lenis.destroy();
    };
  }, []);

  return children;
};

export default SmoothScroll;
