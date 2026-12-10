"use client";

import { useEffect, useState } from "react";
import { DIAMOND, LETTER_R, SQUARE, WORDMARK } from "./logo-paths";

const SEEN_KEY = "radnor-loader-seen";
const MIN_MS = 1100; // long enough to see the animation once
const MAX_MS = 3500; // never block the site longer than this

/**
 * Branded loading screen, shown once per browser session on the first page load.
 * The gold frame turns around the blue "R" while a bar fills under the wordmark.
 * Repeat visits in the same session skip it (see the inline script in layout.tsx).
 */
export function SiteLoader() {
  const [phase, setPhase] = useState<"show" | "fade" | "gone">("show");

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      // storage blocked: just show the loader once
    }
    // Already seen: CSS hides it before paint; it is removed without waiting.
    const minMs = seen ? 0 : MIN_MS;

    const start = performance.now();
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      const wait = Math.max(0, minMs - (performance.now() - start));
      setTimeout(() => setPhase("fade"), wait);
    };

    if (seen || document.readyState === "complete") setTimeout(finish, 0);
    else window.addEventListener("load", finish, { once: true });
    const safety = setTimeout(finish, MAX_MS);

    return () => {
      window.removeEventListener("load", finish);
      clearTimeout(safety);
    };
  }, []);

  useEffect(() => {
    if (phase !== "fade") return;
    const t = setTimeout(() => setPhase("gone"), 500);
    return () => clearTimeout(t);
  }, [phase]);

  if (phase === "gone") return null;

  return (
    <div
      id="site-loader"
      role="status"
      aria-label="Loading RADNOR"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white transition-opacity duration-500 ${
        phase === "fade" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <svg viewBox="16 16 152 152" className="size-28 sm:size-32" aria-hidden>
        <path d={SQUARE} fill="#1F3F94" className="loader-square" />
        <path d={DIAMOND} fill="#D4A72C" className="loader-diamond" />
        <path d={LETTER_R} fill="#1F3F94" className="loader-letter" />
      </svg>

      <svg viewBox="196 36 316 50" className="mt-6 h-7 sm:h-8" aria-hidden>
        <path d={WORDMARK} fill="#1F3F94" />
      </svg>

      <div className="mt-5 h-0.5 w-44 overflow-hidden rounded-full bg-line">
        <div className="loader-bar h-full rounded-full bg-gold" />
      </div>
    </div>
  );
}
