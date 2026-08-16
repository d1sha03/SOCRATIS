"use client";

/* ROOM 01 (continued) — WHERE DO YOU STAND? (ivory room)
   A long spectrum, typography not analytics. Then WHY? — ink on paper. */

import { motion } from "framer-motion";
import { GalleryRoom } from "@/components/GalleryRoom";
import { InkButton } from "@/components/InkButton";

export function PositionRoom({
  position,
  why,
  onPosition,
  onWhy,
  onContinue,
}: {
  position: number;
  why: string;
  onPosition: (v: number) => void;
  onWhy: (v: string) => void;
  onContinue: () => void;
}) {
  const label = position < 40 ? "AGAINST" : position > 60 ? "FOR" : "UNDECIDED";
  return (
    <GalleryRoom
      theme="light"
      room={{ n: "01", title: "The Question", question: "Where do you stand?" }}
      note={["SOCRATIS / ROOM 01", "THE QUESTION — CONTINUED", "2026 · DIGITAL, INTERACTIVE"]}
      className="flex flex-col"
    >
      <div className="relative flex-1 flex flex-col px-6 md:px-20 pt-28 md:pt-36 pb-16 max-w-4xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow">Before we begin — where do you stand?</p>
          <h1 className="mt-6 font-serif font-light text-[clamp(2.6rem,6vw,4.4rem)] leading-none text-ink">
            WHERE DO YOU
            <br />
            STAND?
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="mt-16"
        >
          <div className="flex items-baseline justify-between">
            <span className="eyebrow !text-[0.58rem]">Strongly against</span>
            <span className="font-serif text-[clamp(2.4rem,5vw,3.6rem)] leading-none text-ink tabular-nums">
              {position}%
            </span>
            <span className="eyebrow !text-[0.58rem] text-right">Strongly for</span>
          </div>
          <div className="mt-4">
            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={position}
              onChange={(e) => onPosition(Number(e.target.value))}
              className="museum-range"
              aria-label="Your position, from strongly against to strongly for"
            />
            <div className="mt-2 flex justify-between text-[0.56rem] uppercase tracking-[0.26em] text-ink-faint">
              <span>0</span>
              <span>50</span>
              <span>100</span>
            </div>
          </div>
          <p className="mt-3 font-hand text-[1.2rem] text-ink-faint" aria-hidden>
            {label.toLowerCase()}, with {position}% of your certainty behind it
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.7 }}
          className="mt-14"
        >
          <p className="eyebrow !text-[0.58rem]">Why?</p>
          <label htmlFor="why" className="sr-only">
            Why does this position feel reasonable to you?
          </label>
          <textarea
            id="why"
            value={why}
            onChange={(e) => onWhy(e.target.value)}
            rows={3}
            placeholder="Tell us what makes this position feel reasonable to you."
            className="field-ink resize-none mt-3 leading-relaxed"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1 }}
          className="mt-12 flex items-center justify-between"
        >
          <p className="text-[0.6rem] uppercase tracking-[0.24em] text-ink-faint">
            Your reaction is information too.
          </p>
          <InkButton onClick={onContinue} arrow>
            Continue
          </InkButton>
        </motion.div>
      </div>
    </GalleryRoom>
  );
}
