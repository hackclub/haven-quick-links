"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";

import { Button } from "~/components/motion/button/base";

// Underdamped on purpose: cards land with a little bounce, like the theme.
const BOUNCE = { type: "spring", stiffness: 520, damping: 22, mass: 0.7 } as const;

/**
 * Idea prompts one card at a time, always from the first. After the last
 * prompt it offers a final card of actual game ideas. Cards are flicked
 * away and dealt in, tilting the way you're going.
 */
export function PromptDeck({
  prompts,
  ideas,
}: {
  prompts: [string, string][];
  ideas: string[];
}) {
  // dir: 1 deals the next card in from the right, -1 brings one back from the left.
  const [[current, dir], setDeck] = useState([0, 1]);
  const reduce = useReducedMotion();
  const last = prompts.length - 1;
  const onIdeas = current > last;

  const card =
    "col-start-1 row-start-1 flex origin-bottom flex-col justify-center rounded-2xl border-2 border-haven-yellow bg-white px-5 py-4 shadow-[0_4px_0_var(--color-haven-yellow)]";
  const deal = {
    enter: (d: number) =>
      reduce ? { opacity: 0 } : { opacity: 0, x: 48 * d, rotate: 5 * d },
    center: { opacity: 1, x: 0, rotate: 0 },
    exit: (d: number) =>
      reduce ? { opacity: 0 } : { opacity: 0, x: -48 * d, rotate: -5 * d },
  };
  const cardMotion = {
    custom: dir,
    variants: deal,
    initial: "enter",
    animate: "center",
    exit: "exit",
    transition: { x: BOUNCE, rotate: BOUNCE, opacity: { duration: 0.15 } },
  };

  return (
    <div className="mt-4">
      {/* Every prompt sits invisibly in one grid cell, so the deck is as tall as
          the longest prompt and never jumps between cards. */}
      <div className="grid">
        {!onIdeas &&
          prompts.map(([title, body]) => (
            <div key={title} aria-hidden="true" className={`${card} invisible`}>
              <p className="font-display text-2xl leading-none">{title}</p>
              <p className="mt-2 text-lg leading-snug">{body}</p>
            </div>
          ))}
        <AnimatePresence mode="popLayout" initial={false} custom={dir}>
          {onIdeas ? (
            <motion.div
              key="ideas"
              {...cardMotion}
              className={card}
            >
              <p className="font-display text-haven-orange-deep text-2xl leading-none tracking-[-0.04em]">
                Some ideas ✦
              </p>
              <ul className="mt-2 flex flex-col gap-1 text-base leading-snug sm:gap-1.5 sm:text-lg">
                {ideas.map((idea) => (
                  <li key={idea} className="flex gap-2">
                    <span aria-hidden="true" className="text-haven-orange-deep">
                      •
                    </span>
                    {idea}
                  </li>
                ))}
              </ul>
              <p className="border-haven-yellow/60 mt-3 border-t pt-2 text-sm opacity-70">
                Try to mix these together for your game!
              </p>
            </motion.div>
          ) : (
            <motion.div
              key={current}
              {...cardMotion}
              className={card}
            >
              <p className="font-display text-haven-orange-deep text-2xl leading-none tracking-[-0.04em]">
                {prompts[current]![0]}
              </p>
              <p className="mt-2 text-lg leading-snug">
                {prompts[current]![1]}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-5 flex items-center gap-3">
        {/* A fixed-size slot, so the counter doesn't shift when the arrow appears. */}
        <div className="size-10 shrink-0">
          <AnimatePresence initial={false}>
            {current > 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.6 }}
                transition={BOUNCE}
              >
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setDeck([current - 1, -1])}
                  aria-label="Previous card"
                  className="border-haven-yellow text-haven-orange-deep hover:bg-haven-yellow/30 hover:text-haven-orange-deep size-10 cursor-pointer rounded-full border-2 bg-white text-xl"
                >
                  ←
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <span
          className="text-sm whitespace-nowrap opacity-60"
          aria-live="polite"
        >
          {onIdeas ? "Ideas!" : `${current + 1} of ${prompts.length}`}
        </span>
        <Button
          onClick={() => setDeck(onIdeas ? [0, -1] : [current + 1, 1])}
          className="bg-haven-orange-deep font-display hover:bg-haven-orange-deep ml-auto h-auto cursor-pointer rounded-full px-5 py-2.5 text-xl leading-none tracking-[-0.04em] whitespace-nowrap text-white shadow-[0_4px_0_#b8400f]"
        >
          {onIdeas
            ? "Start over ↺"
            : current === last
              ? "Want ideas? ✦"
              : "Next one →"}
        </Button>
      </div>
    </div>
  );
}
