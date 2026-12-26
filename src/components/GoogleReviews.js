"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";

export default function GoogleReviews() {
  const container = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = container.current;
    if (!el || shouldLoad) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldLoad]);

  function mountReviews() {
    const widget = container.current;
    if (!widget) return;
    if (!widget.hasChildNodes()) {
      if (typeof window.initializeFeaturableWidget !== "function") {
        setFailed(true);
        return;
      }
      window.initializeFeaturableWidget(widget);
    }

    const root = widget.querySelector(".shadow-wrapper")?.shadowRoot;
    if (!root || root.getElementById("review-avatar-fit")) return;
    const style = document.createElement("style");
    style.id = "review-avatar-fit";
    style.textContent = `
      .review__reviewer-container {
        overflow: hidden;
        border-radius: 50%;
        flex-shrink: 0;
      }
      .review__reviewer-img {
        object-fit: cover;
        font-size: 0;
        color: transparent;
      }
      .review__reviewer-img:not(:last-child),
      .review__reviewer-img:not([src]) {
        visibility: hidden;
      }
    `;
    root.appendChild(style);
  }

  return (
    <div className="min-h-[380px] rounded-2xl">
      <div
        ref={container}
        id="featurable-a76f709e-a0f3-4551-bf72-83e26732187b"
        data-featurable-async=""
      />
      {shouldLoad && (
        <Script
          src="https://featurable.com/assets/bundle.js"
          strategy="lazyOnload"
          charSet="UTF-8"
          onLoad={mountReviews}
          onReady={mountReviews}
          onError={() => setFailed(true)}
        />
      )}
      {failed && (
        <p role="status" className="text-center text-sm text-slate-400">
          Google reviews are temporarily unavailable.
        </p>
      )}
    </div>
  );
}
