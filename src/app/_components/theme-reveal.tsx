"use client";

import { useEffect, useState } from "react";

const THEME = "Bounce Back!";
const STORAGE_KEY = "haven-theme-revealed";

// "unknown" until we've checked storage, so a returning visitor never sees the blur flash.
type State = "unknown" | "hidden" | "revealing" | "revealed";

/**
 * The theme, blurred until tapped. Revealed once per browser.
 * The word is always on the page at full size, so nothing moves when it
 * un-blurs. The line under it swaps a hint for `children` (the theme guide
 * link) in place, so the card never changes size either.
 */
export function ThemeReveal({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<State>("unknown");

  useEffect(() => {
    let seen = false;
    try {
      seen = localStorage.getItem(STORAGE_KEY) === "1";
    } catch {} // private mode or blocked storage: just show the blur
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
      <div className="font-display text-banner flex flex-wrap items-center justify-center gap-x-[0.5em] gap-y-[0.3em] leading-none tracking-[-0.04em]">
        <span>The theme is…</span>

        <button
          type="button"
          onClick={reveal}
          disabled={state !== "hidden"}
          aria-label={shown ? `The theme is ${THEME}` : "Reveal the theme"}
          className="group relative cursor-pointer disabled:cursor-default"
        >
          <span
            aria-hidden={!shown}
            aria-live="polite"
            className={`text-haven-orange-deep inline-block px-[0.3em] py-[0.15em] whitespace-pre select-none ${
              state === "unknown"
                ? "frosted invisible"
                : state === "hidden"
                  ? "frosted"
                  : state === "revealing"
                    ? "unblur"
                    : ""
            }`}
          >
            {THEME}
          </span>

          {/* Just a label on the haze: no box, so it reads as a soft blur, not a widget. */}
          {state !== "revealed" && (
            <span
              aria-hidden="true"
              className={`font-body text-haven-brown absolute inset-0 flex items-center justify-center pt-[0.4em] text-[0.5em] tracking-normal transition-transform duration-150 [text-shadow:0_0_6px_#fff,0_0_12px_#fff] group-hover:scale-105 ${
                state === "unknown"
                  ? "opacity-0"
                  : state === "revealing"
                    ? "frost-out"
                    : ""
              }`}
            >
              (tap to reveal)
            </span>
          )}
        </button>
      </div>

      <div className="text-note grid justify-items-center text-center leading-tight">
        <p
          className={`col-start-1 row-start-1 opacity-70 transition-opacity duration-300 ${
            state === "hidden" ? "" : "invisible opacity-0"
          }`}
        >
          What will you make this weekend?
        </p>
        <div
          className={`col-start-1 row-start-1 ${
            state === "revealing"
              ? "fade-up"
              : state === "revealed"
                ? ""
                : "invisible"
          }`}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
