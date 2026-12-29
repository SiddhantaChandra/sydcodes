"use client";

import { useEffect, useId, useRef } from "react";
import icons from "./icon-data";

// Decorative animated icon; the link or button around it carries the name.
// It takes the text colour, and plays once when that link or button is hovered or focused.
export default function Icon({ name, size = "1em", className }) {
  const ref = useRef(null);
  // Each copy needs its own ids, or one hover would drive every copy.
  const id = "gi" + useId().replace(/[^a-zA-Z0-9]/g, "");

  useEffect(() => {
    const node = ref.current;
    const host = node.closest("a, button") ?? node;
    const play = () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      node.querySelector(`[id="${id}_m"], [id="${id}_a"]`)?.beginElement();
    };
    host.addEventListener("pointerenter", play);
    host.addEventListener("focus", play);
    return () => {
      host.removeEventListener("pointerenter", play);
      host.removeEventListener("focus", play);
    };
  }, [id, name]);

  return (
    <i
      ref={ref}
      data-icon
      aria-hidden="true"
      className={className}
      style={{ width: size, height: size }}
      dangerouslySetInnerHTML={{ __html: icons[name].replaceAll("ICONID", id) }}
    />
  );
}
