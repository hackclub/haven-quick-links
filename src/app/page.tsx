import type { IconType } from "react-icons";
import { SiGodotengine } from "react-icons/si";
import {
  TbBrandGithub,
  TbBrandSlack,
  TbCampfire,
  TbUpload,
} from "react-icons/tb";
import Image from "next/image";

import { ButtonLink } from "~/components/motion/button/base";

import { Modal } from "./_components/modal";
import { PromptDeck } from "./_components/prompt-deck";
import { ThemeReveal } from "./_components/theme-reveal";

const modalButton =
  "flex h-auto w-full items-center justify-between gap-3 rounded-2xl px-5 py-4 font-display text-2xl leading-none tracking-[-0.04em]";

const godot = (
  <>
    <p className="mt-2 text-lg leading-snug">
      Godot is free, tiny and made for games. Two steps and you’re in:
    </p>
    <ol className="mt-5 flex flex-col gap-3">
      <li>
        <ButtonLink
          pressScale={0.97}
          href="https://godotengine.org/download/"
          target="_blank"
          rel="noreferrer"
          className={`${modalButton} bg-haven-orange-deep hover:bg-haven-orange-deep text-white shadow-[0_4px_0_#b8400f]`}
        >
          <span>
            <span className="mr-2 opacity-70">1</span>Download Godot
          </span>
          <span aria-hidden="true">↓</span>
        </ButtonLink>
      </li>
      <li>
        <ButtonLink
          pressScale={0.97}
          href="https://docs.godotengine.org/en/stable/getting_started/first_2d_game/index.html"
          target="_blank"
          rel="noreferrer"
          className={`${modalButton} border-haven-yellow text-haven-brown hover:text-haven-brown border-2 bg-white shadow-[0_4px_0_var(--color-haven-yellow)] hover:bg-white`}
        >
          <span>
            <span className="mr-2 opacity-50">2</span>Make your first game
          </span>
          <span aria-hidden="true">→</span>
        </ButtonLink>
      </li>
    </ol>
    <p className="mt-5 text-center text-sm opacity-70">
      Stuck on the tutorial? Grab an organizer, they love this stuff ♡
    </p>
  </>
);

const github = (
  <>
    <p className="mt-2 text-lg leading-snug">
      Never pushed code before? This walks you through it start to finish.
    </p>
    <div className="border-haven-yellow mt-4 aspect-video overflow-hidden rounded-2xl border-2 bg-black">
      <iframe
        src="https://www.youtube-nocookie.com/embed/vpRkAoCqX3o?autoplay=1&rel=0"
        title="How to push your code to GitHub"
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
        className="size-full"
      />
    </div>
    <p className="mt-3 text-center text-sm opacity-70">
      Video not loading?{" "}
      <a
        href="https://www.youtube.com/watch?v=vpRkAoCqX3o"
        target="_blank"
        rel="noreferrer"
        className="underline underline-offset-2"
      >
        Watch it on YouTube
      </a>
    </p>
  </>
);

// Ways in, not ideas: we'd rather not see 1,000 copies of the same game.
const prompts: [string, string][] = [
  [
    "Twist it",
    "What if the thing bouncing is the player, the level or time itself? What about the setting? A bouncy castle? Inside a pillow?",
  ],
  [
    "Make it personal",
    "Who has had to bounce back from something? Make recovering the thing you play. What about respawning?",
  ],
  [
    "Flip it",
    "What if bouncing back is the problem? A puzzle about trying to get out of a loop?",
  ],
  [
    "Pick a verb",
    "Rebound, recover, return, reflect, retry. Build everything around one.",
  ],
  ["Look around", "Pick the third object you see. How does it bounce back?"],
];

// Shown only after every prompt, for anyone still stuck.
const ideas = [
  "A platformer where you can’t jump, only bounce off enemies.",
  "A boomerang hero where you have to use the boomerang swing back to kill enemies!",
  "A horror game inside of a bouncy castle… no fall damage but crazy chases!",
];

const themeGuide = (
  <>
    <p className="mt-2 text-lg leading-snug">
      No wrong answers. Here’s a spark to get you going:
    </p>
    <PromptDeck prompts={prompts} ideas={ideas} />
  </>
);

type Tile = {
  title: string;
  icon: IconType;
  body: string;
  glow?: boolean;
} & (
  | { href: string }
  | { modal: { title: string; content: React.ReactNode; wide?: boolean } }
);

const links: Tile[] = [
  {
    title: "Join Slack",
    icon: TbBrandSlack,
    body: "Free programs, events & more!",
    href: "https://hackclub.com/slack/",
  },
  {
    title: "Submit game",
    icon: TbUpload,
    body: "You need to submit for your T‑Shirt!",
    href: "https://hack.club/submit",
    glow: true,
  },
  {
    title: "Get Godot",
    icon: SiGodotengine,
    body: "A free and easy-to-learn game engine!",
    modal: { title: "Let’s make a game!", content: godot },
  },
  {
    title: "Publish Your Code",
    icon: TbBrandGithub,
    body: "A quick video if you’ve never done it",
    modal: { title: "Publish Your Code", content: github, wide: true },
  },
  {
    title: "Past games",
    icon: TbCampfire,
    body: "Hundreds of games from Campfire",
    href: "https://ember.hackclub.com",
  },
];

const contacts = [
  ["haven@hackclub.com", "mailto:haven@hackclub.com"],
  ["+1 855-625-HACK", "tel:+18556254225"],
  ["safety@hackclub.com", "mailto:safety@hackclub.com"],
];

const tile =
  "flex h-full w-full flex-col items-center justify-center gap-0 rounded-[1.25rem] px-[var(--tile-px)] py-[var(--tile-py)] text-center";
// beUI's Button supplies the spring press and hover lift; these are just Haven colours.
const liveTile = `${tile} h-full text-haven-brown bg-white/85 shadow-[0_0_6px_rgba(255,208,89,0.8)] hover:bg-white hover:text-haven-brown`;
// The one tile that matters most at the end of the jam: a gold ring and halo.
const goldTile = `${tile} h-full text-haven-brown gold-glow bg-white hover:bg-white hover:text-haven-brown`;

export default function Home() {
  return (
    <div className="relative">
      {/* The thin yellow frame around haven.hackclub.com */}
      <div
        aria-hidden="true"
        className="border-haven-yellow pointer-events-none fixed inset-2 z-10 rounded-md border-2 sm:inset-3"
      />

      <main className="relative z-[1] mx-auto flex min-h-svh w-[min(100%-2.5rem,var(--content-w))] flex-col items-center justify-center gap-[var(--gap)] py-[var(--page-py)]">
        <header className="text-hero flex items-center justify-center gap-[0.4em]">
          <Image
            src="/logo.webp"
            alt="Hack Club Haven"
            width={762}
            height={491}
            priority
            className="h-[var(--logo-h)] w-auto drop-shadow-[0_2px_6px_rgba(237,86,21,0.5)]"
          />
          <h1 className="font-display leading-[0.85] tracking-[-0.05em] whitespace-nowrap text-white [text-shadow:0_0_4px_var(--color-haven-orange-deep)]">
            Quick links
          </h1>
        </header>

        <ThemeReveal>
          Need ideas?{" "}
          <Modal
            trigger="Read our theme guide"
            // Reset the button's own size, so it sits inline like a text link.
            triggerClassName="text-haven-orange-deep hover:text-haven-brown h-auto gap-0 rounded-none px-0 align-baseline font-[inherit] text-[length:inherit] leading-[inherit] underline underline-offset-2 hover:bg-transparent"
            title="Theme guide"
          >
            {themeGuide}
          </Modal>
        </ThemeReveal>

        {/* Flex-wrap, not grid, so an odd last row sits centered. */}
        <ul className="flex w-full flex-wrap justify-center gap-[var(--tile-gap)]">
          {links.map((link, i) => {
            // On phones the odd one out spans the row, so its icon fits beside the title.
            const spans = i === links.length - 1;
            const inner = (
              <>
                {/* Phones: icon above the title, so narrow tiles don't squeeze it. Wider: icon beside it. */}
                <span
                  className={`font-display flex items-center text-[length:min(var(--text-tile),11cqi)] sm:text-[length:min(var(--text-tile),10cqi)] justify-center leading-none tracking-[-0.04em] whitespace-nowrap sm:flex-row sm:gap-[0.3em] ${spans ? "flex-row gap-[0.3em]" : "flex-col gap-[0.2em]"}`}
                >
                  <link.icon
                    aria-hidden="true"
                    className={`size-[0.85em] shrink-0 sm:size-[0.9em] sm:translate-y-[0.08em] ${spans ? "translate-y-[0.08em]" : ""}`}
                  />
                  {link.title}
                </span>
                <span className="text-small mt-[0.3em] block leading-tight text-balance opacity-80">
                  {link.body}
                </span>
              </>
            );
            return (
              <li
                key={link.title}
                className={`[container-type:inline-size] sm:basis-[calc(33.333%-var(--tile-gap)*2/3)] ${spans ? "basis-full" : "basis-[calc(50%-var(--tile-gap)/2)]"}`}
              >
                {"modal" in link ? (
                  <Modal
                    trigger={inner}
                    triggerClassName={liveTile}
                    title={link.modal.title}
                    wide={link.modal.wide}
                  >
                    {link.modal.content}
                  </Modal>
                ) : (
                  <ButtonLink
                    variant="ghost"
                    pressScale={0.96}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className={link.glow ? goldTile : liveTile}
                  >
                    {inner}
                  </ButtonLink>
                )}
              </li>
            );
          })}
        </ul>

        <div className="text-note max-w-[34em] rounded-[1.25rem] bg-white/70 px-[1.2em] py-[0.9em] text-center leading-snug text-balance">
          <p>
            Stuck? Grab an organizer or ask a volunteer!
            <span className="mt-[0.25em] block text-[0.9em]">
              Hack Club is a safe space for everyone. Our events follow the{" "}
              <a
                href="https://hackclub.com/conduct/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-haven-orange-deep underline underline-offset-2"
              >
                Code of Conduct
              </a>
              {" ♡"}
            </span>
          </p>
          <p className="border-haven-brown/15 mt-[0.6em] flex flex-col items-center gap-x-2 border-t pt-[0.6em] text-[0.85em] sm:flex-row sm:justify-center">
            {contacts.map(([label, href], i) => (
              <span key={label} className="whitespace-nowrap">
                {i > 0 && (
                  <span
                    aria-hidden="true"
                    className="mr-2 hidden opacity-50 sm:inline"
                  >
                    ~
                  </span>
                )}
                <a
                  href={href}
                  className="hover:text-haven-orange-deep underline underline-offset-2"
                >
                  {label}
                </a>
              </span>
            ))}
          </p>
        </div>
      </main>

      <Image
        src="/hedgehog.webp"
        alt=""
        width={422}
        height={308}
        className="pointer-events-none absolute right-[4vw] bottom-2 hidden h-[var(--hedgehog-h)] w-auto sm:block"
      />
    </div>
  );
}
