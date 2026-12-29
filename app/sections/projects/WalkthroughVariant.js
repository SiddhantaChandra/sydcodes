"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Cards, Code, Newspaper, Brain, Plus } from "@phosphor-icons/react";
import { projects } from "./data";
import { ProjectDetails, Screenshot } from "./shared";
import styles from "./Walkthrough.module.css";

const icons = [Cards, Newspaper, Brain];
const count = projects.length;

function Heading() {
  return (
    <header className={styles.intro}>
      <Code aria-hidden weight="light" />
      <motion.h2 aria-label="A look inside my projects" initial="rest" whileInView="shown" viewport={{ amount: 0.2, once: true }}>
        {["A look", "inside my", "projects"].map((line, index) => (
          <span key={line}>
            <motion.span
              variants={{ rest: { y: "105%" }, shown: { y: 0 } }}
              transition={{ duration: 0.72, delay: index * 0.09, ease: [0.16, 1, 0.3, 1] }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </motion.h2>
    </header>
  );
}

function ProjectTitle({ title }) {
  return (
    <h3 aria-label={title} className={styles.title}>
      {title.split(" ").map((word, i) => (
        <Fragment key={word}>
          {i > 0 && " "}
          <span aria-hidden>
            {Array.from(word, (letter, j) => (
              <span key={j} style={{ animationDelay: ((j * 7 + i * 3) % 11) * 21 + "ms" }}>
                {letter}
              </span>
            ))}
          </span>
        </Fragment>
      ))}
    </h3>
  );
}

// Wide captures anchor opposite ends of the two rows. Keep the narrower
// captures at their native aspect ratios, including ZestQuiz's tablet views.
function ProjectGallery({ project, progress, open }) {
  const upper = useTransform(progress, [0, 1], ["0%", "5%"]);
  const lower = useTransform(progress, [0, 1], ["0%", "-5%"]);
  const images = project.images.map((shot, index) =>
    index === 0 || index === project.images.length - 1 ? shot : { ...shot.mobile, alt: shot.alt }
  );

  return (
    <div className={styles.gallery}>
      {[upper, lower].map((x, row) => {
        const shots = images.slice(row * 3, row * 3 + 3);
        const ratio = shots.reduce((total, shot) => total + shot.width / shot.height, 0);
        return (
          <motion.div key={row} className={styles.row} style={{ x, "--ratio": ratio }}>
            {shots.map((shot, index) => (
              <button key={shot.src} type="button" aria-haspopup="dialog"
                style={{ "--aspect": shot.width / shot.height }}
                onClick={() => open({ project: { ...project, images }, frame: row * 3 + index })}>
                <Screenshot shot={shot} alt={shot.alt} />
              </button>
            ))}
          </motion.div>
        );
      })}
    </div>
  );
}

function ProjectTabs({ active, select, progress }) {
  const [vertical, setVertical] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px) and ((min-height: 601px) or (orientation: portrait))");
    const update = () => setVertical(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  function handleKey(event) {
    const next = {
      ArrowDown: (active + 1) % count,
      ArrowRight: (active + 1) % count,
      ArrowUp: (active + count - 1) % count,
      ArrowLeft: (active + count - 1) % count,
      Home: 0,
      End: count - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    event.currentTarget.children[next].focus({ preventScroll: true });
    select(next);
  }

  return (
    <div className={styles.tabs} role="tablist" aria-label="Projects"
      aria-orientation={vertical ? "vertical" : "horizontal"} onKeyDown={handleKey}>
      {projects.map((project, index) => {
        const Icon = icons[index];
        return (
          <button key={project.title} id={`project-tab-${index}`} type="button" role="tab"
            aria-controls="project-view" aria-label={project.title}
            aria-selected={index === active} tabIndex={index === active ? 0 : -1}
            onClick={() => select(index)}>
            <Icon aria-hidden weight="light" />
            <span>{project.tab}</span>
            {index === active && <motion.i className={styles.meter} aria-hidden style={{ "--progress": progress }} />}
          </button>
        );
      })}
    </div>
  );
}

export default function WalkthroughVariant() {
  const track = useRef(null);
  const [active, setActive] = useState(0);
  const [frame, setFrame] = useState(0);
  const [details, setDetails] = useState(null);
  const progress = useMotionValue(0);
  const project = projects[active];
  const Icon = icons[active];

  // Only the progress line and camera move on each tick. React updates at frame boundaries.
  const zoom = useTransform(progress, [0, 0.5, 1], [0.96, 1.035, 0.96]);
  const tilt = useTransform(progress, [0, 1], [4, -4]);

  useEffect(() => {
    const root = track.current;
    let request;
    function update() {
      request = undefined;
      const distance = root.offsetHeight - root.firstElementChild.offsetHeight;
      if (distance <= 0) return;
      const position = Math.max(0, Math.min(1, -root.getBoundingClientRect().top / distance)) * count;
      const index = Math.min(count - 1, Math.floor(position));
      const local = position - index;
      const shots = projects[index].images.length;
      progress.set(local);
      setActive(index);
      setFrame(Math.min(shots - 1, Math.floor(local * shots)));
    }
    function schedule() {
      if (request === undefined) request = requestAnimationFrame(update);
    }
    const observer = new ResizeObserver(schedule);
    observer.observe(root);
    observer.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      cancelAnimationFrame(request);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [progress]);

  function select(index) {
    const root = track.current;
    const distance = root.offsetHeight - root.firstElementChild.offsetHeight;
    if (distance <= 0) {
      setActive(index);
      setFrame(0);
      return;
    }
    // Move the scroll position directly. Scrubbing intervening screenshots during
    // a tab switch would flash several unrelated frames before the selected one.
    const top = window.scrollY + root.getBoundingClientRect().top + distance * (index + 0.025) / count;
    if (window.__lenis) window.__lenis.scrollTo(top, { immediate: true });
    else window.scrollTo({ top, behavior: "instant" });
  }

  return (
    <section id="projects" aria-label="Projects" className={styles.section}>
      <Heading />
      <div className={styles.track} ref={track}>
        <div className={`projects-stage lg:max-w-6xl 2xl:max-w-7xl ${styles.stage}`}>
          <ProjectTabs active={active} select={select} progress={progress} />
          <div role="tabpanel" id="project-view" aria-labelledby={`project-tab-${active}`} className={styles.panel}>
            <div className={styles.counter} aria-hidden>
              <span>{active + 1}</span><span>of {count}</span>
              <Icon weight="light" key={active} />
              <span>{project.type}</span>
            </div>
            <ProjectGallery key={project.title} project={project} progress={progress} open={setDetails} />
            <button className={styles.preview} type="button" onClick={() => setDetails({ project, frame })}
              aria-label={`View ${project.title} screenshots and details`} aria-haspopup="dialog">
              <motion.span className={styles.camera} style={{ scale: zoom, rotateX: tilt }}>
                {project.images.map((shot, i) => (
                  <span key={shot.src} className={styles.shot} data-current={frame === i}>
                    <Screenshot shot={shot} />
                  </span>
                ))}
              </motion.span>
            </button>
            <div className={styles.summary} key={active}>
              <ProjectTitle title={project.title} />
              <p>{project.description}</p>
            </div>
            <div className={styles.actions}>
              <button type="button" aria-haspopup="dialog" onClick={() => setDetails({ project, frame })}>
                Details <Plus aria-hidden />
              </button>
              <a href={project.live} target="_blank" rel="noreferrer">Live site <ArrowUpRight aria-hidden /></a>
            </div>
            <a className={styles.skip} href="#expertise" aria-label="Skip to technical expertise">
              <ArrowDown aria-hidden />
            </a>
          </div>
        </div>
      </div>
      {details && <ProjectDetails {...details} close={() => setDetails(null)} />}
    </section>
  );
}
