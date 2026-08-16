"use client";

/* ------------------------------------------------------------------ */
/*  THE MUSEUM OF THINKING — the newspaper sheet                       */
/*  A broadsheet, printed in ink on pale cream, hung on the gallery    */
/*  wall beside the painting. Masthead, rules, dateline, a headline    */
/*  with a drop cap, columns, and one instruction: begin a reflection. */
/* ------------------------------------------------------------------ */

import { motion } from "framer-motion";
import { InkButton } from "@/components/InkButton";

export function NewspaperSheet({
  onBegin,
}: {
  onBegin: () => void;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.6, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="relative bg-[#EAE3D2] text-[#1B263B] shadow-[0_60px_140px_-50px_rgba(0,0,0,0.85)]"
      aria-label="The Museum of Thinking — a newspaper"
    >
      {/* paper tooth */}
      <div aria-hidden className="paper-grain opacity-70" />

      <div className="relative px-6 py-7 md:px-9 md:py-9">
        {/* dateline row */}
        <div className="flex items-baseline justify-between text-[0.56rem] uppercase tracking-[0.26em] text-[#1B263B]/70">
          <span>SOCRATIS — EST. 2026</span>
          <span className="hidden sm:block">VOL. I — NO. 04</span>
          <span>PRICE: ONE REFLECTION</span>
        </div>
        <div className="mt-2 h-px w-full bg-[#1B263B]" />

        {/* masthead */}
        <h2 className="mt-4 text-center font-newspaper font-black leading-[0.95] tracking-[0.06em] text-[clamp(1.9rem,4.6vw,3.4rem)]">
          THE MUSEUM OF THINKING
        </h2>
        <p className="mt-1.5 text-center font-serif italic text-[0.82rem] tracking-[0.08em] text-[#1B263B]/75">
          The interface for thinking about your thinking
        </p>

        {/* double rule — thick over thin, like a broadsheet */}
        <div className="mt-4 space-y-[3px]">
          <div className="h-[3px] w-full bg-[#1B263B]" />
          <div className="h-px w-full bg-[#1B263B]" />
        </div>

        {/* kicker */}
        <p className="mt-5 text-[0.62rem] uppercase tracking-[0.3em] text-[#1B263B]/70">
          Reflection · Opinion — A dialectic mirror
        </p>

        {/* the headline, with a drop cap */}
        <div className="mt-3">
          <h1 className="font-newspaper font-black leading-[1.02] text-[clamp(2rem,4.8vw,3.6rem)]">
            <span className="float-left mr-3 mt-1 font-newspaper text-[2.4em] leading-[0.78]">
              B
            </span>
            <span>
              efore you change your mind,{" "}
              <em className="font-medium">understand why you believe it.</em>
            </span>
          </h1>
        </div>

        {/* deck */}
        <p className="mt-4 font-serif italic text-[1.02rem] leading-snug text-[#1B263B]/80">
          AI is becoming better at persuasion. The deeper danger is not
          misinformation — it is cognitive capture: the quiet outsourcing of
          judgment itself. SOCRATIS is a museum of that judgment.
        </p>

        {/* the story, set in columns */}
        <div className="mt-5 sm:columns-2 sm:gap-8">
          <p className="text-[0.8rem] leading-relaxed text-[#1B263B]/85">
            Walk the seven rooms. Choose a belief, place yourself on the
            spectrum, then pause. SOCRATIS does not tell you what to think —
            it shows you what you believe, and why. Your values become colour
            fields. Your assumptions become ink lines. A contradiction
            becomes a gold seam.
          </p>
          <p className="mt-3 text-[0.8rem] leading-relaxed text-[#1B263B]/85">
            In Room 05 the painting changes before your eyes — not because
            your position moved, but because your understanding of it did.
            You leave with an epistemic charter: a small contract you write
            for your own future reasoning.
          </p>
        </div>

        {/* observed — a boxed note */}
        <div className="mt-5 border-y border-[#1B263B]/40 py-3">
          <p className="text-[0.62rem] uppercase tracking-[0.28em] text-[#7A5822]">
            Socratis observes
          </p>
          <p className="mt-1.5 font-serif italic text-[0.9rem] leading-snug text-[#1B263B]/80">
            “An assumption is carrying more weight than you noticed. That is
            not an error — it is a door.”
          </p>
        </div>

        {/* the call to action — printed instruction */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-5">
          <InkButton
            variant="paper"
            arrow
            onClick={onBegin}
            className="!text-[0.72rem]"
          >
            Begin a reflection
          </InkButton>
          <p className="text-[0.56rem] uppercase tracking-[0.24em] text-[#1B263B]/80 leading-loose text-right">
            Your answers belong to you.
            <br />
            Socratis does not tell you what to believe.
          </p>
        </div>

        {/* colophon rule */}
        <div className="mt-6 space-y-[3px]">
          <div className="h-px w-full bg-[#1B263B]" />
          <div className="h-[3px] w-full bg-[#1B263B]" />
        </div>
        <p className="mt-3 text-center font-newspaper font-bold tracking-[0.14em] text-[0.78rem] uppercase">
          Don&apos;t outsource your judgment. Understand it.
        </p>
      </div>
    </motion.article>
  );
}
