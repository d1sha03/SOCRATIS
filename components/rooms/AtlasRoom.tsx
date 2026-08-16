"use client";

/* ROOM 04 — THE ATLAS (dark exhibition)
   The user's reasoning becomes an artwork. Values are fields, evidence
   is paper, assumptions are lines, emotion is a bloom, experience is a
   layer. Hover a form for its museum label. */

import { motion } from "framer-motion";
import type { BeliefModel } from "@/lib/types";
import { GalleryRoom } from "@/components/GalleryRoom";
import { BeliefAtlas } from "@/components/atlas/BeliefAtlas";
import { InkButton } from "@/components/InkButton";

export function AtlasRoom({
  model,
  onNext,
}: {
  model: BeliefModel;
  onNext: () => void;
}) {
  return (
    <GalleryRoom
      theme="dark"
      room={{ n: "04", title: "The Atlas", question: "What does your reasoning look like?" }}
      note={[
        "SOCRATIS / BELIEF ATLAS",
        "STUDY 03 — UNTITLED REASONING LANDSCAPE",
        "GENERATED THROUGH REFLECTION · 2026",
      ]}
      className="flex flex-col"
    >
      <div className="relative flex-1 flex flex-col px-6 md:px-14 pt-28 md:pt-32 pb-10">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <h1 className="font-serif font-light text-[clamp(2rem,4.8vw,3.4rem)] leading-[1.05] text-ink">
            This is what your reasoning looks like.
          </h1>
          <p className="mt-4 text-ink-soft text-[0.92rem] max-w-lg leading-relaxed">
            Move through the forms. Each one carries part of how you arrived
            at your position. Nothing here has been judged — it has been
            mapped.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.8, delay: 0.5 }}
          className="flex-1 mt-6 h-[52vh] lg:h-[58vh] relative"
        >
          <BeliefAtlas model={model} interactive />
          <motion.p
            aria-hidden
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2, delay: 2.6 }}
            className="absolute top-1 right-6 md:right-12 font-hand text-[1.1rem] text-ink-faint/80 pointer-events-none"
          >
            look again
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1 }}
          className="flex items-center justify-between mt-4"
        >
          <p className="text-[0.58rem] tracking-[0.24em] uppercase text-ink-faint hidden sm:block">
            Hover a form · press Enter or Space to open its label
          </p>
          <InkButton onClick={onNext} arrow>
            Enter the fracture
          </InkButton>
        </motion.div>
      </div>
    </GalleryRoom>
  );
}
