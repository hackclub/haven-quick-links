"use client";

import { X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useId } from "react";

import {
  CenterMorphModal,
  CenterMorphModalClose,
  CenterMorphModalContent,
  CenterMorphModalTrigger,
} from "~/components/motion/center-morph-modal";
import { Button } from "~/components/motion/button/base";

/**
 * beUI's Center Morph Modal in Haven colours. Its content only mounts while
 * open, so a video stops the moment it closes and the theme guide always
 * starts from card 1.
 */
export function Modal({
  trigger,
  triggerClassName,
  title,
  wide = false,
  children,
}: {
  trigger: React.ReactNode;
  triggerClassName: string;
  title: string;
  /** Roomier modal, for a video. */
  wide?: boolean;
  children: React.ReactNode;
}) {
  const titleId = useId();
  const reduce = useReducedMotion();

  return (
    <CenterMorphModal>
      <CenterMorphModalTrigger>
        <Button
          variant="ghost"
          pressScale={0.96}
          className={`cursor-pointer ${triggerClassName}`}
        >
          {trigger}
        </Button>
      </CenterMorphModalTrigger>

      <CenterMorphModalContent
        ariaLabel={title}
        // Its built-in close button uses shadcn colour tokens this site doesn't define.
        showCloseButton={false}
        backdropClassName="bg-haven-orange-deep/30"
        className={`text-haven-brown border-haven-yellow border-4 bg-[#fffaf0] text-left ${
          wide
            ? "max-w-[min(56rem,calc((100svh-18rem)*16/9))]"
            : "max-w-[30rem]"
        }`}
      >
        <CenterMorphModalClose>
          <button
            type="button"
            aria-label="Close"
            className="text-haven-brown/60 hover:bg-haven-yellow/40 hover:text-haven-brown absolute top-4 right-4 z-10 grid size-9 cursor-pointer place-items-center rounded-full transition-colors"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </CenterMorphModalClose>

        {/* Scrolls inside so a long modal still fits a short phone. */}
        <div className="max-h-[min(85svh,44rem)] overflow-x-hidden overflow-y-auto px-6 pt-6 pb-6 sm:px-8">
          <div className="flex items-center gap-3 pr-10">
            {/* Daven hops once the panel has unfolded. */}
            <motion.div
              className="shrink-0"
              animate={reduce ? undefined : { y: [0, -12, 0] }}
              transition={{ delay: 0.4, duration: 0.42, ease: ["easeOut", "easeIn"] }}
            >
              <Image
                src="/daven.webp"
                alt=""
                width={108}
                height={108}
                className="size-12"
              />
            </motion.div>
            <h2
              id={titleId}
              className="font-display text-haven-orange-deep text-3xl leading-[0.9] tracking-[-0.05em] sm:text-4xl"
            >
              {title}
            </h2>
          </div>
          {children}
        </div>
      </CenterMorphModalContent>
    </CenterMorphModal>
  );
}
