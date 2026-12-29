import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "@phosphor-icons/react";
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

// Full-screen view of a project's screenshots, and nothing else.
export function PictureViewer({ project, frame, close }) {
  const dialog = useRef(null);
  const [index, setIndex] = useState(frame);
  const shot = project.images[index];
  const count = project.images.length;
  const step = (delta) => setIndex((current) => (current + delta + count) % count);
  const start = useRef(null);
  const swiped = useRef(false);

  // A mostly sideways drag steps through the pictures: left for next, right for previous.
  function endSwipe(event) {
    const from = start.current;
    start.current = null;
    if (!from || from.id !== event.pointerId) return;
    const dx = event.clientX - from.x;
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(event.clientY - from.y)) return;
    swiped.current = true;
    step(dx < 0 ? 1 : -1);
  }

  useEffect(() => {
    const node = dialog.current;
    // Lock the page on <html> only. Locking <body> as well breaks the pinned
    // sections, and the page behind the viewer jumps.
    const root = document.documentElement;
    const overflow = root.style.overflow;
    const lenis = window.__lenis;
    lenis?.stop();
    root.style.overflow = "hidden";
    node.showModal();
    return () => {
      root.style.overflow = overflow;
      lenis?.start();
    };
  }, []);

  return (
    <dialog ref={dialog} className={styles.viewer} data-lenis-prevent
      aria-label={`${project.title} screenshots`} onClose={close}
      onPointerDown={(event) => {
        swiped.current = false;
        // A second finger means a pinch, not a swipe.
        start.current = event.isPrimary ? { id: event.pointerId, x: event.clientX, y: event.clientY } : null;
      }}
      onPointerUp={endSwipe}
      onPointerCancel={() => { start.current = null; }}
      onDragStart={(event) => event.preventDefault()}
      onClick={(event) => {
        // A mouse drag ends in a click too; it mustn't also close the viewer.
        if (swiped.current) return;
        // A tap anywhere but the picture or a button closes the viewer.
        if (!event.target.closest("img, button")) dialog.current.close();
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") step(-1);
        if (event.key === "ArrowRight") step(1);
      }}>
      <button className={styles.close} type="button" aria-label="Close" onClick={() => dialog.current.close()}><X /></button>
      <div className={styles.stageShot}>
        <Screenshot shot={shot} alt={shot.alt || `${project.title} screenshot ${index + 1}`} />
      </div>
      <div className={styles.controls}>
        <button aria-label="Previous screenshot" type="button" onClick={() => step(-1)}><ArrowLeft /></button>
        <span aria-live="polite">{index + 1} / {count}</span>
        <button aria-label="Next screenshot" type="button" onClick={() => step(1)}><ArrowRight /></button>
      </div>
    </dialog>
  );
}
