"use client";

import { useState } from "react";

/**
 * Idea prompts one card at a time, always from the first. After the last
 * prompt it offers a final card of actual game ideas.
 */
export function PromptDeck({
  prompts,
  ideas,
}: {
  prompts: [string, string][];
  ideas: string[];
}) {
  const [current, setCurrent] = useState(0);
  const last = prompts.length - 1;
  const onIdeas = current > last;

  const card =
    "col-start-1 row-start-1 flex flex-col justify-center rounded-2xl border-2 border-haven-yellow bg-white px-5 py-4 shadow-[0_4px_0_var(--color-haven-yellow)]";
  const shown = (i: number) => (i === current ? "deal-in" : "invisible");

  return (
    <div className="mt-4">
      {/* Prompt cards share one grid cell, so the deck is as tall as the longest prompt and never jumps. */}
      <div className={onIdeas ? "hidden" : "grid"}>
        {prompts.map(([title, body], i) => (
          <div
            key={title}
            aria-hidden={i !== current}
            className={`${card} ${shown(i)}`}
          >
            <p className="font-display text-haven-orange-deep text-2xl leading-none tracking-[-0.04em]">
              {title}
            </p>
            <p className="mt-2 text-lg leading-snug">{body}</p>
          </div>
        ))}
      </div>
      {onIdeas && (
        <div className={`${card} deal-in`}>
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
          <p className="mt-3 border-t border-haven-yellow/60 pt-2 text-sm opacity-70">
            Try to mix these together for your game!
          </p>
        </div>
      )}

      <div className="mt-5 flex items-center gap-3">
        <button
          type="button"
          onClick={() => setCurrent((c) => c - 1)}
          aria-label="Previous card"
          className={`border-haven-yellow text-haven-orange-deep hover:bg-haven-yellow/30 grid size-10 shrink-0 cursor-pointer place-items-center rounded-full border-2 bg-white text-xl transition duration-150 hover:-translate-x-0.5 ${
            current > 0 ? "fade-in" : "invisible"
          }`}
        >
          ←
        </button>
        <span
          className="text-sm whitespace-nowrap opacity-60"
          aria-live="polite"
        >
          {onIdeas ? "Ideas!" : `${current + 1} of ${prompts.length}`}
        </span>
        <button
          type="button"
          onClick={() => setCurrent((c) => (onIdeas ? 0 : c + 1))}
          className="bg-haven-orange-deep font-display ml-auto cursor-pointer rounded-full px-5 py-2.5 text-xl leading-none tracking-[-0.04em] whitespace-nowrap text-white shadow-[0_4px_0_#b8400f] transition-transform duration-150 hover:-translate-y-0.5 hover:-rotate-2 active:translate-y-1 active:shadow-none"
        >
          {onIdeas
            ? "Start over ↺"
            : current === last
              ? "Want ideas? ✦"
              : "Next one →"}
        </button>
      </div>
    </div>
  );
}
