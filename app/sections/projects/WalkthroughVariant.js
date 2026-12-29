"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "framer-motion";
import { projects } from "./data";
import { EASE, Highlights, INTRO, ProjectLinks, ProjectTabs, SHOT_RATIO, TechTags, scrollToY } from "./shared";

// Full width, then a pair, then full width again; a leftover single goes full width.
const isWide = (index, total) => index % 3 === 0 || (index % 3 === 1 && index === total - 1);

const rise = {
  hidden: { opacity: 0, y: 32 },
  shown: (delay) => ({ opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE, delay } }),
};
const settle = {
  hidden: { scale: 1.08 },
  shown: (delay) => ({ scale: 1, transition: { duration: 0.9, ease: EASE, delay } }),
};

// Fades and lifts its content the first time it scrolls into view. Reduced motion keeps only the fade.
function Reveal({ delay = 0, children, ...props }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div {...props} custom={delay} variants={rise} initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.15 }}>
        {children}
      </motion.div>
    </MotionConfig>
  );
}

export default function WalkthroughVariant() {
  const chapterRefs = useRef([]);
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();
  const project = projects[active];

  // The active project is whichever chapter crosses the middle of the screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(chapterRefs.current.indexOf(entry.target));
        });
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    chapterRefs.current.forEach((chapter) => observer.observe(chapter));
    return () => observer.disconnect();
  }, []);

  const goTo = (index) => {
    const top = chapterRefs.current[index].getBoundingClientRect().top + window.scrollY;
    scrollToY(top - 88);
  };

  return (
    // Desktop only: the background eases into the active project's tint.
    <section
      id="projects"
      style={{ "--tint": project.tint }}
      className="relative w-full bg-[#0a0a0a] pt-28 pb-20 lg:bg-(--tint) lg:pb-28 lg:transition-colors lg:duration-700"
    >
      <Reveal className="mb-8 px-5 lg:mb-14 lg:flex lg:items-end lg:gap-[4vw] lg:pl-[max(3rem,calc((100vw-84rem)/2))]">
        <h2 className="section-title lg:w-[max(20rem,27vw)] lg:shrink-0">Projects</h2>
        <p className="mt-4 max-w-md text-base text-primary/80 lg:mt-0">{INTRO}</p>
      </Reveal>
      <div className="px-5 lg:grid lg:grid-cols-[minmax(20rem,27vw)_minmax(0,1fr)] lg:gap-[4vw] lg:pr-0 lg:pl-[max(3rem,calc((100vw-84rem)/2))]">
        <div className="hidden lg:block">
          <div className="sticky top-22 flex min-h-[calc(100dvh-7rem)] flex-col">
            <ProjectTabs
              active={active}
              onSelect={goTo}
              className="gap-x-5 text-lg [@media(max-height:800px)]:*:min-h-9"
              activeClassName="text-primary underline decoration-accent decoration-2 underline-offset-8"
              idleClassName="text-primary/60 hover:text-primary"
            />
            <AnimatePresence initial={false} mode="wait">
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } }}
                exit={{ opacity: 0, y: reduceMotion ? 0 : -12, transition: { duration: 0.15 } }}
                className="mt-4"
              >
                <p className="text-xl leading-snug font-medium text-primary [@media(max-height:800px)]:text-lg">{project.description}</p>
                <Highlights project={project} className="mt-4 text-[0.9375rem] leading-normal text-primary/80 marker:text-accent [@media(max-height:800px)]:space-y-1.5 [@media(max-height:800px)]:text-sm" />
                <ProjectLinks project={project} className="mt-5" />
              </motion.div>
            </AnimatePresence>
            <TechTags
              tech={project.tech}
              className="mt-auto min-h-30 content-start pt-6 [@media(max-height:800px)]:gap-1.5 [@media(max-height:800px)]:pt-4"
              tagClassName="border-primary/20 bg-[#1a1a1a] text-primary/90 [@media(max-height:800px)]:px-2 [@media(max-height:800px)]:py-1"
            />
          </div>
        </div>

        {/* Phones keep one tray of icons under the navbar that reshuffles per chapter. */}
        <div className="sticky top-19 z-20 -mx-5 mb-6 bg-[#0a0a0a] px-5 py-2.5 lg:hidden">
          <TechTags tech={project.tech} iconsOnly />
        </div>

        <div className="space-y-20 lg:space-y-32">
          {projects.map((chapter, chapterIndex) => (
            <article
              key={chapter.title}
              aria-label={chapter.title}
              ref={(node) => {
                chapterRefs.current[chapterIndex] = node;
              }}
            >
              <Reveal>
                <h3 className="mb-4 font-oswald text-4xl leading-none font-semibold text-balance text-primary uppercase lg:mb-6 lg:text-[clamp(3rem,5vw,5.5rem)] lg:tracking-[-0.015em]">
                  {chapter.title}
                </h3>
              </Reveal>
              <Reveal className="mb-6 lg:hidden">
                <p className="text-lg leading-snug font-medium text-primary">{chapter.description}</p>
                <Highlights project={chapter} className="mt-4 text-[0.9375rem] leading-relaxed text-primary/80 marker:text-accent" />
                <p className="mt-4 text-sm leading-relaxed text-primary/75">Built with {chapter.tech.join(", ")}.</p>
                <ProjectLinks project={chapter} className="mt-5" />
              </Reveal>
              <div className="grid grid-cols-2 gap-2 lg:gap-3">
                {chapter.images.map((image, index) => (
                  <Reveal
                    key={image.src}
                    // The right-hand shot of a pair follows the left one.
                    delay={index % 3 === 2 ? 0.1 : 0}
                    className={`relative overflow-hidden rounded-lg bg-[#1a1a1a] lg:rounded-r-none ${
                      isWide(index, chapter.images.length) ? "col-span-2" : "lg:odd:rounded-r-lg"
                    }`}
                    style={{ aspectRatio: SHOT_RATIO }}
                  >
                    <motion.div custom={index % 3 === 2 ? 0.1 : 0} variants={settle} className="absolute inset-0">
                      <Image
                        src={image}
                        alt={`${chapter.title} screenshot ${index + 1}`}
                        fill
                        unoptimized
                        loading="lazy"
                        className="object-cover object-top"
                      />
                    </motion.div>
                  </Reveal>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
