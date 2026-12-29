"use client";

import { useEffect, useRef } from "react";
import styles from "./Walkthrough.module.css";

// "Eyes" by Samed Çetin, https://lottiefiles.com/free-animation/eyes-tocnms9MjP
export default function Eyes() {
  const ref = useRef(null);

  useEffect(() => {
    let animation;
    let observer;
    let cancelled = false;

    // Loaded on demand so the player stays out of the first page load.
    import("lottie-web/build/player/lottie_light").then(({ default: lottie }) => {
      if (cancelled) return;
      animation = lottie.loadAnimation({
        container: ref.current,
        renderer: "svg",
        loop: true,
        autoplay: false,
        path: "/lottie/eyes.json",
        // Crop the square artboard down to the two eyes.
        rendererSettings: { viewBoxSize: "215 384 1572 1232" },
      });
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) animation.play();
        else animation.pause();
      });
      observer.observe(ref.current);
    });

    return () => {
      cancelled = true;
      observer?.disconnect();
      animation?.destroy();
    };
  }, []);

  return <span ref={ref} className={styles.eyes} />;
}
