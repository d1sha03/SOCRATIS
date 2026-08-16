"use client";

/* ROOM 06 — THE CHARTER (warm paper room)
   A beautiful, editable philosophical document. "SAVE CHARTER" —
   never "download PDF". The user is the author of their own mind. */

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CHARTER_DEFAULT } from "@/lib/mockData";
import { GalleryRoom } from "@/components/GalleryRoom";
import { InkButton } from "@/components/InkButton";

const STORAGE_KEY = "socratis-charter";

export function CharterRoom({
  onNext,
}: {
  onNext: () => void;
}) {
  const [lines, setLines] = useState<string[]>(CHARTER_DEFAULT);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length) setLines(parsed);
      }
    } catch {
      /* ignore */
    }
  }, []);

  const save = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
      setSaved(true);
      window.setTimeout(() => setSaved(false), 4000);
    } catch {
      setSaved(true);
    }
  };

  return (
    <GalleryRoom
      theme="light"
      room={{ n: "06", title: "The Charter", question: "What do you want to remember about your thinking?" }}
      note={["SOCRATIS / ROOM 06", "THE EPISTEMIC CHARTER", "2026 · THE USER IS THE AUTHOR"]}
      className="flex flex-col"
    >
      <div className="relative flex-1 flex flex-col px-6 md:px-20 pt-28 md:pt-32 pb-16 max-w-3xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow !text-[0.58rem]">A document you write for yourself</p>
          <h1 className="mt-5 font-serif font-light text-[clamp(2.2rem,5vw,3.6rem)] leading-none text-ink">
            MY EPISTEMIC
            <br />
            CHARTER
          </h1>
          <p className="mt-3 font-serif italic text-[1.05rem] text-ink-faint">
            2026 — a small contract between you and your future reasoning
          </p>
        </motion.div>

        {/* the document */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 border border-ink-line bg-gallery-raised shadow-paper px-7 py-8 md:px-12 md:py-10 relative"
        >
          <div aria-hidden className="paper-grain" />
          <div className="relative space-y-6">
            {lines.map((line, i) => (
              <div key={i} className="flex items-baseline gap-4">
                <span className="font-serif italic text-[0.85rem] text-ink-faint w-6 shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <label htmlFor={`charter-line-${i}`} className="sr-only">
                  Charter line {i + 1}
                </label>
                <input
                  id={`charter-line-${i}`}
                  value={line}
                  onChange={(e) => {
                    const next = [...lines];
                    next[i] = e.target.value;
                    setLines(next);
                    setSaved(false);
                  }}
                  className="w-full bg-transparent border-0 border-b border-ink-line/60 focus:border-gold font-serif text-[clamp(1.05rem,2.4vw,1.35rem)] leading-snug text-ink transition-colors duration-700 outline-none"
                />
              </div>
            ))}
            <div className="flex items-baseline gap-4">
              <span className="font-serif italic text-[0.85rem] text-ink-faint w-6 shrink-0">
                —
              </span>
              <button
                onClick={() => setLines([...lines, ""])}
                className="font-serif italic text-[1.05rem] text-ink-faint hover:text-ink transition-colors duration-500 cursor-pointer"
              >
                + add a line
              </button>
            </div>
          </div>
          <p className="relative mt-8 pt-5 border-t border-ink-line text-[0.62rem] uppercase tracking-[0.24em] text-ink-faint">
            I remain the authority over my own judgment
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.8 }}
          className="mt-10 flex flex-wrap items-center gap-6"
        >
          <button
            onClick={save}
            className="relative text-[0.7rem] uppercase tracking-wide2 text-ink border border-ink/50 px-8 py-4 hover:border-ink transition-colors duration-700 cursor-pointer"
          >
            {saved ? "Saved" : "Save charter"}
            {saved && (
              <span
                aria-hidden
                className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-px w-16 bg-gold"
              />
            )}
          </button>
          <p className="font-hand text-[1.15rem] text-ink-faint" aria-hidden>
            {saved ? "kept for you — nothing is sent anywhere" : "it belongs to you"}
          </p>
          <div className="ml-auto">
            <InkButton onClick={onNext} arrow>
              Enter the circle
            </InkButton>
          </div>
        </motion.div>
      </div>
    </GalleryRoom>
  );
}
