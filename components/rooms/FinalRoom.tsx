"use client";

/* THE FINAL SCREEN — the gallery at closing time.
   A faint colour field. One sentence. Then the name of the place. */

import { motion } from "framer-motion";
import { RothkoField } from "@/components/RothkoField";
import { InkButton } from "@/components/InkButton";

export function FinalRoom({
  onRestart,
}: {
  onRestart: () => void;
}) {
  return (
    <div
      className="room-dark relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden"
      aria-label="Closing"
    >
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 8, ease: "linear" }}
        className="absolute inset-0"
      >
        <RothkoField dimmed />
      </motion.div>

      <div className="relative z-10 flex flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2.4, delay: 0.6 }}
          className="eyebrow !text-[0.56rem]"
        >
          The gallery closes
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 2.6, delay: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 font-serif font-light text-[clamp(2rem,6vw,4.4rem)] leading-[1.1] text-ink"
        >
          YOU STILL HAVE
          <br />
          YOUR OWN JUDGMENT.
        </motion.h2>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2.2, delay: 3 }}
          className="mt-14"
        >
          <p className="font-serif tracking-[0.3em] text-[1.05rem] text-ink-soft">
            SOCRATIS
          </p>
          <p className="mt-3 text-[0.6rem] uppercase tracking-wide2 text-ink-faint">
            The Museum of Thinking
          </p>
          <p className="mt-6 text-[0.68rem] uppercase tracking-wide2 text-ink-faint max-w-xs mx-auto leading-loose">
            Don&apos;t outsource your judgment.
            <br />
            Understand it.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.8, delay: 4 }}
          className="mt-14 flex flex-wrap items-center justify-center gap-6"
        >
          <InkButton variant="solid" arrow onClick={onRestart}>
            Begin another reflection
          </InkButton>
          <InkButton
            variant="ghost"
            onClick={() => (window.location.href = "/")}
          >
            Return to the entrance
          </InkButton>
        </motion.div>
      </div>
    </div>
  );
}
