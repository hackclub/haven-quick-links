"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

import { TextReveal } from "~/components/motion/text-reveal";
import { EASE_OUT } from "~/lib/ease";

const THEME = "Bounce Back!";
const STORAGE_KEY = "haven-theme-revealed";

// "unknown" until we've checked storage, so a returning visitor never sees the blur flash.
type State = "unknown" | "hidden" | "revealing" | "revealed";

/**
 * The theme, blurred until tapped, then revealed with beUI's TextReveal.
 * Revealed once per browser. The blurred word and the revealed one take the
 * same space, and the line under it swaps a hint for `children` (the theme
 * guide link) in place, so nothing on the page moves.
 */
export function ThemeReveal({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<State>("unknown");
  const reduce = useReducedMotion();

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
  const fade = { duration: 0.3, ease: EASE_OUT };

  return (
    <div className="flex w-full flex-col items-center gap-[0.45em] rounded-[1.25rem] bg-white/85 px-[1em] py-[0.6em] shadow-[0_0_6px_rgba(255,208,89,0.8)]">
      <div className="font-display text-banner flex flex-wrap items-center justify-center gap-x-[0.5em] gap-y-[0.3em] leading-none tracking-[-0.04em]">
        <span>The theme is…</span>

        <button
          type="button"
          onClick={reveal}
          disabled={state !== "hidden"}
          aria-label={shown ? `The theme is ${THEME}` : "Reveal the theme"}
          className="group relative grid cursor-pointer disabled:cursor-default"
        >
          {/* Both faces share one grid cell, so the button never changes size. */}
          <span
            aria-hidden="true"
            className={`frosted text-haven-orange-deep col-start-1 row-start-1 px-[0.3em] py-[0.15em] whitespace-pre select-none ${
              state === "hidden" ? "" : "invisible"
            }`}
          >
            {THEME}
          </span>

          {state === "revealing" && (
            <TextReveal
              text={THEME}
              split="char"
              stagger={0.035}
              blur={10}
              className="text-haven-orange-deep col-start-1 row-start-1 px-[0.3em] py-[0.15em]"
            />
          )}
          {state === "revealed" && (
            <span className="text-haven-orange-deep col-start-1 row-start-1 px-[0.3em] py-[0.15em] whitespace-pre">
              {THEME}
            </span>
          )}

          <AnimatePresence>
            {state === "hidden" && (
              <motion.span
                aria-hidden="true"
                exit={{ opacity: 0, filter: reduce ? "none" : "blur(4px)" }}
                transition={fade}
                className="font-body text-haven-brown pointer-events-none absolute inset-0 flex items-center justify-center pt-[0.4em] text-[0.5em] tracking-normal [text-shadow:0_0_6px_#fff,0_0_12px_#fff]"
              >
                (tap to reveal)
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>

      <div className="text-note grid justify-items-center text-center leading-tight">
        <p
          className={`col-start-1 row-start-1 opacity-70 ${
            state === "hidden" ? "" : "invisible"
          }`}
        >
          What will you make this weekend?
        </p>
        {shown ? (
          <motion.div
            initial={state === "revealing" ? { opacity: 0, y: 6 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...fade, delay: reduce ? 0 : 0.45 }}
            className="col-start-1 row-start-1"
          >
            {children}
          </motion.div>
        ) : (
          // Holds the link's space before the reveal, so the card never grows.
          <div aria-hidden="true" className="invisible col-start-1 row-start-1">
            {children}
          </div>
        )}
      </div>
    </div>
  );
}
