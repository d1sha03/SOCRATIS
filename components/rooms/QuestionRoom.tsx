"use client";

/* ROOM 01 — THE QUESTION (ivory room)
   "Choose something you actually believe." Editorial titles, not cards.
   A colour field surfaces behind the hovered question. */

import { motion } from "framer-motion";
import { TOPICS } from "@/lib/mockData";
import { GalleryRoom } from "@/components/GalleryRoom";
import { InkButton } from "@/components/InkButton";

const FIELD_COLORS = [
  "radial-gradient(60% 70% at 30% 40%, rgba(200,155,90,0.22), transparent 75%)",
  "radial-gradient(60% 70% at 60% 40%, rgba(168,130,100,0.20), transparent 75%)",
  "radial-gradient(60% 70% at 40% 50%, rgba(122,96,120,0.18), transparent 75%)",
  "radial-gradient(60% 70% at 50% 35%, rgba(122,125,107,0.18), transparent 75%)",
];

export function QuestionRoom({
  selected,
  demo,
  onSelect,
  onContinue,
}: {
  selected: string | null;
  demo: boolean;
  onSelect: (t: string) => void;
  onContinue: () => void;
}) {
  return (
    <GalleryRoom
      theme="light"
      room={{ n: "01", title: "The Question", question: "What do you believe?" }}
      note={["SOCRATIS / ROOM 01", "THE QUESTION", "2026 · DIGITAL, INTERACTIVE"]}
      className="flex flex-col"
    >
      <div className="relative flex-1 flex flex-col px-6 md:px-20 pt-28 md:pt-36 pb-16 max-w-5xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="font-serif font-light text-[clamp(2.2rem,5vw,3.8rem)] leading-[1.05] text-ink">
            Choose something you
            <br />
            actually believe.
          </h1>
          <p className="mt-5 text-ink-soft text-[0.95rem] max-w-md leading-relaxed">
            We&apos;re not testing what you know.
            <br />
            We&apos;re examining how you reason.
          </p>
        </motion.div>

        <div className="mt-14" aria-label="Questions to reflect on">
          {TOPICS.map((t, i) => {
            const active = selected === t.title;
            return (
              <motion.button
                key={t.title}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => onSelect(t.title)}
                aria-pressed={active}
                className={`group relative w-full text-left border-b border-ink-line py-7 cursor-pointer transition-colors duration-700 overflow-hidden ${
                  active ? "text-ink" : "text-ink-soft hover:text-ink"
                }`}
              >
                {/* colour field behind the hovered question */}
                <span
                  aria-hidden
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-[1.2s] pointer-events-none"
                  style={{ background: FIELD_COLORS[i % FIELD_COLORS.length] }}
                />
                <span className="relative flex items-baseline justify-between gap-6">
                  <span className="flex items-baseline gap-5">
                    <span className="eyebrow !text-[0.58rem] w-10 shrink-0 text-ink-faint">
                      {String(i + 1).padStart(2, "0")} — {t.category}
                    </span>
                    <span
                      className={`font-serif font-light text-[clamp(1.25rem,2.8vw,1.9rem)] leading-tight transition-all duration-700 ${
                        active
                          ? "italic translate-x-1"
                          : "group-hover:italic group-hover:translate-x-1"
                      }`}
                    >
                      “{t.title}”
                    </span>
                  </span>
                  {t.recommended && (
                    <span className="shrink-0 flex items-center gap-2 text-[0.56rem] uppercase tracking-wide2 text-ink-muted">
                      <span aria-hidden className="w-1.5 h-1.5 rounded-full bg-gold" />
                      {demo ? "prefilled for the demo" : "recommended"}
                    </span>
                  )}
                </span>
              </motion.button>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="mt-14 flex items-center justify-between"
        >
          <p className="font-hand text-[1.15rem] text-ink-faint" aria-hidden>
            anything you hold works
          </p>
          <InkButton
            onClick={onContinue}
            arrow
            disabled={!selected}
            className={selected ? "" : "opacity-35 pointer-events-none"}
          >
            Continue
          </InkButton>
        </motion.div>
      </div>
    </GalleryRoom>
  );
}
