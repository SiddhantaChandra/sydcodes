import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { GithubLogo } from "@phosphor-icons/react";
import Icon from "../../components/Icon";
import styles from "./Walkthrough.module.css";

export function Screenshot({ shot, alt = "" }) {
  return (
    <picture>
      {shot.mobile && (
        <source media="(max-width: 767px)" srcSet={shot.mobile.src}
          width={shot.mobile.width} height={shot.mobile.height} />
      )}
      <Image src={shot.src} width={shot.width} height={shot.height} unoptimized alt={alt} />
    </picture>
  );
}

export function ProjectDetails({ project, frame, close }) {
  const dialog = useRef(null);
  const [index, setIndex] = useState(frame);
  const shot = project.images[index];
  const count = project.images.length;
  const step = (delta) => setIndex((current) => (current + delta + count) % count);

  useEffect(() => {
    const node = dialog.current;
    const overflow = document.body.style.overflow;
    const lenis = window.__lenis;
    lenis?.stop();
    document.body.style.overflow = "hidden";
    node.showModal();
    return () => {
      document.body.style.overflow = overflow;
      lenis?.start();
    };
  }, []);

  return (
    <dialog ref={dialog} className={styles.details} data-lenis-prevent
      aria-labelledby="project-details-title" onClose={close}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current.close();
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") step(-1);
        if (event.key === "ArrowRight") step(1);
      }}>
      <div>
        <header>
          <h3 id="project-details-title">{project.title}</h3>
          <button type="button" aria-label="Close details" onClick={() => dialog.current.close()}><Icon name="close" /></button>
        </header>
        <Screenshot shot={shot} alt={shot.alt || `${project.title} screenshot ${index + 1}`} />
        <div className={styles.controls}>
          <button aria-label="Previous screenshot" type="button" onClick={() => step(-1)}><Icon name="arrow-left" /></button>
          <span aria-live="polite">{index + 1} / {count}</span>
          <button aria-label="Next screenshot" type="button" onClick={() => step(1)}><Icon name="arrow-right" /></button>
        </div>
        <p>{project.description}</p>
        <nav aria-label="Project links">
          <a href={project.live} target="_blank" rel="noreferrer">Live site <Icon name="arrow-up-right" /></a>
          {project.github && <a href={project.github} target="_blank" rel="noreferrer"><GithubLogo /> GitHub</a>}
        </nav>
        <ul>{project.highlights.map((text) => <li key={text}>{text}</li>)}</ul>
        <p><strong>Built with</strong> {project.tech.join(", ")}.</p>
      </div>
    </dialog>
  );
}
