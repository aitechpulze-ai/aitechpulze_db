"use client";

import Script from "next/script";
import { useRef, useState } from "react";

export default function GoogleReviews() {
  const container = useRef(null);
  const [failed, setFailed] = useState(false);

  function mountReviews() {
    // The bundle scans the DOM once. Client-side navigation creates a new container.
    const widget = container.current;
    if (!widget) return;
    if (!widget.hasChildNodes()) {
      if (typeof window.initializeFeaturableWidget !== "function") {
        setFailed(true);
        return;
      }
      window.initializeFeaturableWidget(widget);
    }

    // Featurable keeps the failed image beside the initial in its shadow DOM.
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
      <Script
        src="https://featurable.com/assets/bundle.js"
        strategy="afterInteractive"
        charSet="UTF-8"
        onLoad={mountReviews}
        onReady={mountReviews}
        onError={() => setFailed(true)}
      />
      {failed && <p role="status" className="text-center text-sm text-slate-400">Google reviews are temporarily unavailable.</p>}
    </div>
  );
}
