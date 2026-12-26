"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import styles from "./Hero.module.css";

const reducedMotion = "(prefers-reduced-motion: reduce)";
function watchMotion(notify) {
  const media = window.matchMedia(reducedMotion);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
}
function prefersReducedMotion() { return window.matchMedia(reducedMotion).matches; }
function serverPreference() { return false; }

export default function HeroMotion({ children }) {
  const hero = useRef(null);
  const reduced = useSyncExternalStore(watchMotion, prefersReducedMotion, serverPreference);
  const [manualPause, setPaused] = useState(null);
  const paused = manualPause ?? false;

  useEffect(() => {
    const root = hero.current;
    const scene = root.querySelector("." + styles.scene);
    const media = window.matchMedia("(min-width: 901px) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let frame;
    function move(event) {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const bounds = root.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - .5;
        const y = (event.clientY - bounds.top) / bounds.height - .5;
        scene.style.transform = `translate3d(${x * 30}px,${y * 24}px,0) rotateY(${x * 12}deg) rotateX(${-y * 10}deg)`;
      });
    }
    function reset() {
      cancelAnimationFrame(frame);
      scene.style.transform = "";
    }
    function sync() {
      reset();
      root.removeEventListener("pointermove", move);
      if (media.matches && !paused) root.addEventListener("pointermove", move);
    }
    const observer = new IntersectionObserver(([entry]) => {
      root.toggleAttribute("data-offscreen", !entry.isIntersecting);
    });
    observer.observe(root);
    sync();
    media.addEventListener("change", sync);
    root.addEventListener("pointerleave", reset);
    return () => {
      reset();
      observer.disconnect();
      media.removeEventListener("change", sync);
      root.removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", reset);
    };
  }, [paused]);

  return <section ref={hero} className={styles.hero} data-paused={paused}
    data-motion-override={manualPause === false && reduced ? "" : undefined}>
    {children}
    <button className={styles.pause} type="button" onClick={() => setPaused(!paused)}
      aria-label={paused ? "Play homepage animations" : "Pause homepage animations"}>
      {paused ? "▶" : "Ⅱ"}
    </button>
  </section>;
}
