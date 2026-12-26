"use client";

import { useEffect, useRef } from "react";
import styles from "./Hero.module.css";

export default function HomeContent({ children }) {
  const content = useRef(null);

  useEffect(() => {
    const root = content.current;
    const hero = root.parentElement.querySelector("." + styles.hero);
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const selector = "." + styles.links + " a";
    let active;
    let frame;

    function reset() {
      cancelAnimationFrame(frame);
      active?.style.removeProperty("transform");
      active = null;
    }

    // One pointer listener for magnetic buttons, without React renders on mousemove.
    function follow(event) {
      const target = event.target.closest(selector);
      if (target !== active) reset();
      if (!target || event.pointerType !== "mouse" || !motion.matches ||
          hero?.dataset.paused === "true") return;
      active = target;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = target.getBoundingClientRect();
        const x = event.clientX - box.left;
        const y = event.clientY - box.top;
        target.style.transform = `translate(${(x-box.width/2)*.12}px,${(y-box.height/2)*.2-3}px)`;
      });
    }

    root.addEventListener("pointermove", follow);
    root.addEventListener("pointerleave", reset);
    motion.addEventListener("change", reset);
    return () => {
      reset();
      root.removeEventListener("pointermove", follow);
      root.removeEventListener("pointerleave", reset);
      motion.removeEventListener("change", reset);
    };
  }, []);

  return <div ref={content} className={styles.content + " mx-auto max-w-6xl px-5 text-slate-300"}>{children}</div>;
}
