"use client";

/* ROOM 02 — THE PAUSE (dark gallery, almost empty)
   Five questions, one at a time, in silence. The friction is the point.
   The selected value becomes a colour field. */

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { COOLING_QUESTIONS } from "@/lib/mockData";
import type { ConceptId } from "@/lib/types";
import { GalleryRoom } from "@/components/GalleryRoom";
import { InkButton } from "@/components/InkButton";
import { CONCEPT_MAP } from "@/lib/mockData";

const ROMAN = ["I", "II", "III", "IV", "V"];

export interface CoolingAnswers {
  certainty: number;
  mindChange: string;
  value: string | null;
  experience: number;
  opposing: string;
}

export function CoolingRoom({
  demo,
  initial,
  onDone,
}: {
  demo: boolean;
  initial: CoolingAnswers;
  onDone: (answers: CoolingAnswers) => void;
}) {
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState<CoolingAnswers>(initial);
  const textRef = useRef<HTMLTextAreaElement | null>(null);

  const q = COOLING_QUESTIONS[qIndex];
  const isLast = qIndex === COOLING_QUESTIONS.length - 1;

  const patch = (p: Partial<CoolingAnswers>) => setAnswers((a) => ({ ...a, ...p }));

  const valueToConcept = (v: string): ConceptId =>
    v.toLowerCase() as ConceptId;

  const canContinue = () => {
    switch (q.id) {
      case "certainty":
      case "experience":
        return true;
      case "mindChange":
        return answers.mindChange.trim().length > 0;
      case "value":
        return !!answers.value;
      case "opposing":
        return answers.opposing.trim().length > 0;
      default:
        return true;
    }
  };

  const next = () => {
    if (!canContinue()) {
      textRef.current?.focus();
      return;
    }
    if (!isLast) setQIndex(qIndex + 1);
    else onDone(answers);
  };

  /* demo: prefill the whole sequence */
  useEffect(() => {
    if (!demo) return;
    // values are already in `initial` for the demo; nothing else to do
  }, [demo, initial]);

  return (
    <GalleryRoom
      theme="dark"
      room={{ n: "02", title: "The Pause", question: "What are you reacting to?" }}
      note={["SOCRATIS / ROOM 02", "THE PAUSE", "2026 · SILENT"]}
      className="flex flex-col"
    >
      <div className="relative flex-1 flex flex-col px-6 md:px-20 pt-28 md:pt-32 pb-16 max-w-3xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4 }}
          className="flex items-baseline justify-between"
        >
          <p className="eyebrow !text-[0.56rem]">
            Pause — {ROMAN[qIndex]} / V
          </p>
          <p className="font-serif italic text-[0.8rem] text-ink-faint">
            observe before you conclude
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={q.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-16"
          >
            <h2 className="font-serif font-light text-[clamp(2rem,4.8vw,3.4rem)] leading-[1.1] text-ink">
              {q.label}
            </h2>
            <p className="mt-4 text-ink-faint text-[0.85rem] leading-relaxed max-w-md">
              {q.hint}
            </p>

            {/* certainty */}
            {q.id === "certainty" && (
              <div className="mt-12">
                <span
                  className="font-serif text-[2.6rem] text-gold tabular-nums"
                  aria-live="polite"
                >
                  {answers.certainty}
                </span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={1}
                  value={answers.certainty}
                  onChange={(e) => patch({ certainty: Number(e.target.value) })}
                  className="museum-range mt-6"
                  aria-label="How certain are you, from zero to one hundred"
                />
                <div className="flex justify-between text-[0.56rem] uppercase tracking-[0.24em] text-ink-faint mt-1">
                  <span>0 · uncertain</span>
                  <span>100 · certain</span>
                </div>
              </div>
            )}

            {/* mind change */}
            {q.id === "mindChange" && (
              <div className="mt-12">
                <textarea
                  ref={textRef}
                  value={answers.mindChange}
                  onChange={(e) => patch({ mindChange: e.target.value })}
                  rows={2}
                  placeholder="Take a moment…"
                  className="field-ink resize-none"
                />
              </div>
            )}

            {/* value — typographic words that become fields */}
            {q.id === "value" && (
              <div className="mt-12">
                <div
                  className="flex flex-wrap gap-x-8 gap-y-5"
                  role="radiogroup"
                  aria-label="Which value are you protecting?"
                >
                  {q.options!.map((opt) => {
                    const active = answers.value === opt;
                    const color = CONCEPT_MAP[valueToConcept(opt)].color;
                    return (
                      <button
                        key={opt}
                        role="radio"
                        aria-checked={active}
                        onClick={() => patch({ value: opt })}
                        className="relative px-4 py-3 transition-colors duration-700 cursor-pointer group"
                        style={{
                          background: active
                            ? `radial-gradient(70% 80% at 50% 40%, ${color}33, transparent 80%)`
                            : "transparent",
                        }}
                      >
                        <span
                          className={`font-serif font-light text-[clamp(1.4rem,3.4vw,2.2rem)] transition-all duration-700 ${
                            active ? "italic text-gold" : "text-ink-faint group-hover:text-ink"
                          }`}
                        >
                          {opt}
                        </span>
                        {active && (
                          <span
                            aria-hidden
                            className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-px w-12"
                            style={{ background: color }}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* experience */}
            {q.id === "experience" && (
              <div className="mt-12">
                <span
                  className="font-serif text-[2.2rem] text-gold tabular-nums"
                  aria-live="polite"
                >
                  {answers.experience}
                </span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={1}
                  value={answers.experience}
                  onChange={(e) => patch({ experience: Number(e.target.value) })}
                  className="museum-range mt-6"
                  aria-label="How much of your position comes from personal experience"
                />
                <div className="flex justify-between text-[0.56rem] uppercase tracking-[0.24em] text-ink-faint mt-1">
                  <span>0 · from reading</span>
                  <span>100 · from living</span>
                </div>
              </div>
            )}

            {/* opposing argument */}
            {q.id === "opposing" && (
              <div className="mt-12">
                <textarea
                  ref={textRef}
                  value={answers.opposing}
                  onChange={(e) => patch({ opposing: e.target.value })}
                  rows={2}
                  placeholder="State it fairly…"
                  className="field-ink resize-none"
                />
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-auto pt-16 flex items-center justify-between">
          <button
            onClick={() => (qIndex > 0 ? setQIndex(qIndex - 1) : null)}
            className={`text-[0.6rem] uppercase tracking-wide2 text-ink-faint hover:text-ink transition-colors duration-500 cursor-pointer ${
              qIndex === 0 ? "invisible" : ""
            }`}
          >
            ← Back
          </button>
          <InkButton onClick={next} arrow>
            {isLast ? "The pause ends" : "Continue"}
          </InkButton>
        </div>
      </div>
    </GalleryRoom>
  );
}
