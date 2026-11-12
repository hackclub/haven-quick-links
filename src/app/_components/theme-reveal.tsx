"use client";

import { useEffect, useState } from "react";

const THEME = "Bounce Back!";
const STORAGE_KEY = "haven-theme-revealed";

// "unknown" until we've checked storage, so a returning visitor never sees the cover flash.
type State = "unknown" | "hidden" | "revealing" | "revealed";

/**
 * A gold pill that flips over to show the theme. Revealed once per browser.
 * Both faces share one grid cell, so the pill is already the theme's size and
 * nothing on the page moves when it flips. The line under it swaps a hint for
 * `children` (the theme guide link) in place, so the card never changes size.
 */
export function ThemeReveal({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<State>("unknown");

  useEffect(() => {
    let seen = false;
    try {
      seen = localStorage.getItem(STORAGE_KEY) === "1";
    } catch {} // private mode or blocked storage: just show the cover
    setState(seen ? "revealed" : "hidden");
  }, []);

  const reveal = () => {
    setState("revealing");
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch {}
  };

  const shown = state === "revealing" || state === "revealed";

  return (
    <div className="flex w-full flex-col items-center gap-[0.45em] rounded-[1.25rem] bg-white/85 px-[1em] py-[0.6em] shadow-[0_0_6px_rgba(255,208,89,0.8)]">
      <div className="flex flex-wrap items-center justify-center gap-x-[0.5em] gap-y-[0.3em] font-display text-banner leading-none tracking-[-0.04em]">
        <span>The theme is…</span>

        <button
          type="button"
          onClick={reveal}
          disabled={state !== "hidden"}
          aria-label={shown ? `The theme is ${THEME}` : "Reveal the theme"}
          className="group grid cursor-pointer disabled:cursor-default"
        >
          {/* A flat flip (squash shut, swap, spring open), not a 3D one: backface-visibility
              is unreliable in Safari and let the cover text show through mirrored. */}
          <span
            aria-live="polite"
            className={`grid ${state === "revealing" ? "flip" : ""}`}
          >
            {/* Cover */}
            <span
              aria-hidden={shown}
              className={`sheen relative col-start-1 row-start-1 flex items-center justify-center overflow-hidden rounded-full bg-gradient-to-b from-haven-yellow to-[#fba71f] px-[0.6em] text-[0.55em] tracking-normal text-haven-brown shadow-[0_3px_0_#d9850f] group-hover:brightness-105 ${
                state === "hidden" ? "" : state === "revealing" ? "flip-out" : "opacity-0"
              }`}
            >
              ✦ tap to reveal ✦
            </span>

            {/* Theme */}
            <span
              aria-hidden={!shown}
              className={`col-start-1 row-start-1 whitespace-pre px-[0.15em] py-[0.1em] text-haven-orange-deep ${
                state === "revealing" ? "flip-in" : state === "revealed" ? "" : "opacity-0"
              }`}
            >
              {[...THEME].map((char, i) => (
                <span
                  key={i}
                  className={`inline-block ${state === "revealing" ? "bounce-in" : ""}`}
                  style={{ animationDelay: `${280 + i * 55}ms` }}
                >
                  {char}
                </span>
              ))}
            </span>
          </span>
        </button>
      </div>

      <div className="grid justify-items-center text-center text-note leading-tight">
        <p
          className={`col-start-1 row-start-1 opacity-70 transition-opacity duration-300 ${
            state === "hidden" ? "" : "invisible opacity-0"
          }`}
        >
          Tap the gold to find out what you’re making!
        </p>
        <div
          className={`col-start-1 row-start-1 ${
            state === "revealing" ? "fade-up" : state === "revealed" ? "" : "invisible"
          }`}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
