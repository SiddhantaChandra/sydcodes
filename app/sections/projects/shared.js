"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, GithubLogo } from "@phosphor-icons/react";
import { projects, techIcons } from "./data";

export const EASE = [0.16, 1, 0.3, 1];
export const SHOT_RATIO = "1280 / 631";
export const INTRO =
  "Projects that reflect how I build software - scalable backends, polished interfaces, and attention to detail.";

const tagMotion = {
  initial: { opacity: 0, y: 10, scale: 0.92 },
  animate: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.28, ease: EASE } },
  exit: { opacity: 0, y: -8, scale: 0.94, transition: { duration: 0.18, ease: "easeOut" } },
};

// Stays mounted while the project changes: shared tags glide to their new slot,
// the rest drop out or pop in.
export function TechTags({
  tech,
  className = "",
  tagClassName = "border-primary/20 bg-[#1a1a1a] text-primary/90",
  iconsOnly = false,
}) {
  return (
    <ul aria-label="Built with" className={`flex flex-wrap ${iconsOnly ? "gap-1" : "gap-2"} ${className}`}>
      <AnimatePresence initial={false}>
        {tech.map((name) => (
          <motion.li
            key={name}
            layout
            initial={tagMotion.initial}
            animate={tagMotion.animate}
            exit={tagMotion.exit}
            className={`inline-flex items-center gap-1.5 rounded-full border text-xs font-medium ${
              iconsOnly ? "p-[3px]" : "px-3 py-1.5"
            } ${tagClassName}`}
          >
            <Image
              src={`/icons-tech/${techIcons[name]}`}
              alt={iconsOnly ? name : ""}
              width={14}
              height={14}
              className="h-3.5 w-3.5 shrink-0"
            />
            {iconsOnly ? null : name}
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}

const linkBase =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border px-5 text-sm font-medium transition-colors duration-300";
const linkTones = {
  dark: {
    live: "border-accent bg-accent text-white hover:bg-[#a82728]",
    code: "border-primary/40 text-primary hover:border-primary hover:bg-primary/10",
  },
  ink: {
    live: "border-[#0f0f0f] bg-[#0f0f0f] text-primary hover:bg-[#2a2a2a]",
    code: "border-[#0f0f0f]/60 text-[#0f0f0f] hover:border-[#0f0f0f] hover:bg-[#0f0f0f]/10",
  },
};

export function ProjectLinks({ project, tone = "dark", className = "" }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {project.live ? (
        <a
          href={project.live}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${project.title} live site`}
          className={`${linkBase} ${linkTones[tone].live}`}
        >
          Live
          <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
        </a>
      ) : null}
      {project.github ? (
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          aria-label={`${project.title} on GitHub`}
          className={`${linkBase} ${linkTones[tone].code}`}
        >
          <GithubLogo size={16} weight="fill" aria-hidden="true" />
          GitHub
        </a>
      ) : null}
    </div>
  );
}

export function Highlights({ project, className = "" }) {
  return (
    <ul className={`list-disc space-y-2 pl-5 ${className}`}>
      {project.highlights.map((highlight) => (
        <li key={highlight}>{highlight}</li>
      ))}
    </ul>
  );
}


// Text buttons that switch project. `idle` keeps contrast on any ground.
export function ProjectTabs({ active, onSelect, className = "", activeClassName, idleClassName }) {
  return (
    <div role="group" aria-label="Choose a project" className={`flex flex-wrap items-center font-oswald font-medium ${className}`}>
      {projects.map((project, index) => (
        <button
          key={project.title}
          type="button"
          aria-pressed={index === active}
          onClick={() => onSelect(index)}
          className={`min-h-11 cursor-pointer text-left transition-colors duration-300 ${
            index === active ? activeClassName : idleClassName
          }`}
        >
          {project.title}
        </button>
      ))}
    </div>
  );
}

export function scrollToY(top) {
  if (window.__lenis) window.__lenis.scrollTo(top);
  else window.scrollTo({ top });
}

