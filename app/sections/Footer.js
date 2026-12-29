"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUp } from "@phosphor-icons/react";
import CompactScrollItem, { useCompactViewport } from "../components/CompactScrollItem";

import logoLarge from "@/public/logo-large-opt.webp";
import logoShort from "@/public/logo-short.webp";

const navLinks = [
  { id: "home", label: "Home" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "expertise", label: "Expertise" },
  { id: "contact", label: "Contact" },
];

const containerMotion = {
  initial: { opacity: 0, y: 32 },
  whileInView: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
  viewport: { once: true, amount: 0.2 },
};

const itemMotion = {
  initial: { opacity: 0, y: 16 },
  whileInView: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
  viewport: { once: true, amount: 0.2 },
};

export default function Footer() {
  const shouldReduceMotion = useReducedMotion();
  const isCompact = useCompactViewport();
  const disableItemMotion = isCompact || shouldReduceMotion;

  const scrollToTop = () => {
    if (typeof window === "undefined") return;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full border-t border-primary/10 bg-[#121212]">
      <CompactScrollItem
        preset="footer"
        className="section-content mx-auto flex max-w-4xl flex-col gap-6 px-5 py-8 lg:max-w-6xl lg:gap-8 lg:px-6 lg:py-12 2xl:max-w-7xl"
        desktopMotion={{
          initial: shouldReduceMotion ? false : containerMotion.initial,
          whileInView: shouldReduceMotion ? undefined : containerMotion.whileInView,
          viewport: shouldReduceMotion ? undefined : containerMotion.viewport,
        }}
      >
        {/* Desktop: multi-row layout */}
        <div className="flex flex-col gap-6 lg:gap-8">
          {/* Top row: logo, nav, back-to-top */}
          <motion.div
            className="compact-footer-row flex flex-col items-center gap-5 lg:flex-row lg:items-start lg:justify-between"
            initial={disableItemMotion ? false : itemMotion.initial}
            whileInView={disableItemMotion ? undefined : itemMotion.whileInView}
            viewport={disableItemMotion ? undefined : itemMotion.viewport}
            style={isCompact ? { y: 0, opacity: 1 } : undefined}
          >
            {/* Logo */}
            <Link href="#home" aria-label="Back to home" className="shrink-0">
              <Image
                src={logoLarge}
                alt="Siddhanta Chandra Logo"
                className="hidden h-8 w-auto lg:block"
              />
              <Image
                src={logoShort}
                alt="Siddhanta Chandra Logo"
                className="h-8 w-auto lg:hidden"
              />
            </Link>

            {/* Nav links */}
            <nav aria-label="Footer navigation">
              <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 lg:gap-x-7">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <Link
                      href={`#${link.id}`}
                      className="inline-block py-2 text-sm font-semibold text-primary/75 transition-colors duration-200 hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Back to top */}
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="group flex items-center gap-2 rounded-full border border-primary/15 px-4 py-2 text-sm font-semibold text-primary/75 transition-all duration-200 hover:border-primary/50 hover:text-primary"
            >
              Top
              <ArrowUp
                size={14}
                weight="bold"
                className="transition-transform duration-200 group-hover:-translate-y-0.5"
              />
            </button>
          </motion.div>

          {/* Bottom row: copyright */}
          <motion.div
            className="compact-footer-row flex flex-col items-center justify-between gap-3 border-t border-primary/10 pt-6 text-center lg:flex-row lg:text-left"
            initial={disableItemMotion ? false : itemMotion.initial}
            whileInView={disableItemMotion ? undefined : itemMotion.whileInView}
            viewport={disableItemMotion ? undefined : itemMotion.viewport}
            style={isCompact ? { y: 0, opacity: 1 } : undefined}
          >
            <p className="text-xs font-medium text-primary/70">
              © {new Date().getFullYear()} Siddhanta Chandra. All rights reserved.
            </p>
          </motion.div>
        </div>
      </CompactScrollItem>
    </footer>
  );
}
