"use client";

import React, { useEffect, useRef } from "react";
import {
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import HeroText from "../components/Hero/HeroText";
import HeroScene from "../components/Hero/HeroScene";

const Hero = () => {
  const heroRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const scrollProgress = useMotionValue(0);

  const smoothScroll = useSpring(scrollProgress, {
    stiffness: 70,
    damping: 20,
    mass: 0.55,
  });

  const textScrollY = useTransform(smoothScroll, [-1, 1], [-10, 10]);
  const textScrollRotate = useTransform(smoothScroll, [-1, 1], [-0.15, 0.15]);

  const sceneScrollY = useTransform(smoothScroll, [-1, 1], [-4, 4]);

  useEffect(() => {
    if (prefersReducedMotion) {
      scrollProgress.set(0);
      return;
    }

    const updateScrollProgress = () => {
      if (!heroRef.current) {
        return;
      }

      const rect = heroRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 1;
      const heroCenter = rect.top + rect.height / 2;
      const viewportCenter = viewportHeight / 2;
      const distance = (viewportHeight + rect.height) / 2;
      const nextProgress = (viewportCenter - heroCenter) / distance;

      scrollProgress.set(Math.max(-1, Math.min(1, nextProgress)));
    };

    updateScrollProgress();
    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    window.addEventListener("resize", updateScrollProgress);

    return () => {
      window.removeEventListener("scroll", updateScrollProgress);
      window.removeEventListener("resize", updateScrollProgress);
    };
  }, [prefersReducedMotion, scrollProgress]);

  const textParallax = prefersReducedMotion
    ? undefined
    : { y: textScrollY, rotate: textScrollRotate };
  const sceneParallax = prefersReducedMotion ? undefined : { y: sceneScrollY };

  return (
    <section
      ref={heroRef}
      className="relative overflow-x-clip bg-[#171310]"
      id="home"
    >
      {/* Keep the original WebPs intact. The road covers the lower 12% at 16:9. */}
      <picture className="hero-backdrop pointer-events-none absolute inset-x-0 top-0 select-none">
        <img
          src="/scene/hero/background-1920x949.webp"
          srcSet="/scene/hero/background-1280x633.webp 1280w,
                  /scene/hero/background-1920x949.webp 1920w,
                  /scene/hero/background-2560x1265.webp 2560w,
                  /scene/hero/background-3840x1898.webp 3840w"
          sizes="(min-aspect-ratio: 16/9) 100vw, 178vh"
          alt=""
          fetchPriority="high"
          className="h-full w-full object-cover object-[59%_center] sm:object-center"
        />
      </picture>
      <HeroText parallaxStyle={textParallax} />
      <HeroScene parallaxStyle={sceneParallax} />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-32 bg-linear-to-b from-transparent to-background" />
    </section>
  );
};

export default Hero;
