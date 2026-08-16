"use client";

/* ROOM 03 — THE MIRROR (ivory room)
   "SOCRATIS noticed something." The first moment the machine does not
   answer — it reflects. EVIDENCE / EXPECTATION: philosophical choices,
   not buttons. */

import { useState } from "react";
import { motion } from "framer-motion";
import { MIRROR } from "@/lib/mockData";
import { GalleryRoom } from "@/components/GalleryRoom";
import { InkButton } from "@/components/InkButton";

export function MirrorRoom({
  demo,
  onChoice,
  onContinue,
}: {
  demo: boolean;
  onChoice: (choice: "evidence" | "expectation") => void;
  onContinue: () => void;
}) {
  const [choice, setChoice] = useState<"evidence" | "expectation" | null>(
    demo ? "expectation" : null,
  );

  const pick = (c: "evidence" | "expectation") => {
    setChoice(c);
    onChoice(c);
  };

  return (
    <GalleryRoom
      theme="light"
      room={{ n: "03", title: "The Mirror", question: "What is shaping your conclusion?" }}
      note={["SOCRATIS / ROOM 03", "THE MIRROR", "2026 · DIGITAL, INTERACTIVE"]}
      className="flex flex-col"
    >
      <div className="relative flex-1 flex flex-col px-6 md:px-20 pt-28 md:pt-36 pb-16 max-w-3xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow !text-[0.58rem]">The dialogue pauses</p>
          <h1 className="mt-6 font-serif font-light text-[clamp(1.9rem,4.4vw,3.2rem)] leading-[1.1] text-ink">
            {MIRROR.heading}
          </h1>
          <p className="mt-8 font-serif italic text-[clamp(1.15rem,2.6vw,1.55rem)] leading-relaxed text-ink-soft max-w-2xl">
            “{MIRROR.statement}”
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="mt-12"
        >
          <p className="eyebrow !text-[0.58rem]">{MIRROR.question}</p>
          <div className="mt-6 grid sm:grid-cols-2 gap-px bg-ink-line border border-ink-line max-w-2xl">
            {MIRROR.choices.map((c) => {
              const active = choice === c.id;
              return (
                <button
                  key={c.id}
                  onClick={() => pick(c.id as "evidence" | "expectation")}
                  aria-pressed={active}
                  className={`text-left px-7 py-8 transition-all duration-700 cursor-pointer ${
                    active
                      ? "bg-gallery-raised text-ink"
                      : "bg-gallery text-ink-soft hover:bg-gallery-raised/60"
                  }`}
                >
                  <span
                    className={`block font-serif text-[1.6rem] ${
                      active ? "italic text-gold" : ""
                    }`}
                  >
                    {c.label}
                  </span>
                  <span className="mt-2 block text-[0.78rem] text-ink-faint leading-relaxed">
                    {c.sub}
                  </span>
                  {active && (
                    <span
                      aria-hidden
                      className="mt-4 block h-px w-10 bg-gold/70 transition-all duration-700"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </motion.div>

        {choice && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.4, delay: 0.3 }}
            className="mt-8 font-hand text-[1.25rem] text-ink-faint"
            aria-live="polite"
          >
            {MIRROR.followUp}
          </motion.p>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.8 }}
          className="mt-auto pt-14 flex items-center justify-between"
        >
          <p className="text-[0.6rem] uppercase tracking-[0.24em] text-ink-faint max-w-[240px]">
            An assumption can be examined without being abandoned.
          </p>
          <InkButton onClick={onContinue} arrow disabled={!choice} className={choice ? "" : "opacity-35 pointer-events-none"}>
            Examine the assumption
          </InkButton>
        </motion.div>
      </div>
    </GalleryRoom>
  );
}
