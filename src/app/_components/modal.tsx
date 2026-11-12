"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";

/** A trigger button plus a native <dialog>: focus trap, Esc to close and top-layer stacking for free. */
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
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  // Content mounts only while open, so a video stops playing the moment the modal closes.
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setOpen(true);
          dialog.current?.showModal();
        }}
        className={`cursor-pointer ${triggerClassName}`}
      >
        {trigger}
      </button>

      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        onClose={() => setOpen(false)}
        // A click that lands on the dialog itself (not its content) is a backdrop click.
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className={`pop-in m-auto ${wide ? "w-[min(100%-2rem,56rem,calc((100svh-18rem)*16/9))]" : "w-[min(100%-2rem,30rem)]"} max-w-none overflow-visible text-left rounded-[1.75rem] border-4 border-haven-yellow bg-[#fffaf0] p-0 text-haven-brown backdrop:bg-haven-orange-deep/40 backdrop:backdrop-blur-sm`}
      >
        <Image
          src="/daven.webp"
          alt=""
          width={108}
          height={108}
          className="wiggle absolute -top-14 left-6 w-20"
        />
        <button
          type="button"
          onClick={() => dialog.current?.close()}
          aria-label="Close"
          className="absolute top-3 right-3 z-10 grid size-10 cursor-pointer place-items-center rounded-full text-3xl leading-none text-haven-brown/60 hover:bg-haven-yellow/40 hover:text-haven-brown"
        >
          ×
        </button>

        {/* Scrolls inside so a long modal still fits a short phone; the hedgehog stays outside it. */}
        <div className="max-h-[min(85svh,44rem)] overflow-y-auto px-6 pt-8 pb-6 sm:px-8">
          <h2
            id={titleId}
            className="pr-8 font-display text-4xl leading-[0.9] tracking-[-0.05em] text-haven-orange-deep"
          >
            {title}
          </h2>
          {open && children}
        </div>
      </dialog>
    </>
  );
}
