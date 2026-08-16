"use client";

/* A museum plaque — the card you read beside an artwork.
   Restrained typography, a thin gold seam, an observation that
   maps without judging. */

import type { BeliefModel, ConceptMeta } from "@/lib/types";
import { CONCEPTS } from "@/lib/mockData";
import { motion } from "framer-motion";

export function MuseumLabel({
  concept,
  model,
}: {
  concept: ConceptMeta;
  model: BeliefModel;
}) {
  const w = model.weights[concept.id];

  /* an observation, never a verdict: how this value sits among the others */
  const others = CONCEPTS.filter((c) => c.id !== concept.id)
    .map((c) => ({ c, w: model.weights[c.id] }))
    .sort((a, b) => b.w - a.w);
  const top = others[0];
  let observation: string;
  if (others.every((o) => w >= o.w)) {
    observation = `${concept.name} currently carries more weight than ${top.c.name} in your reasoning.`;
  } else {
    observation = `${top.c.name} currently carries more weight than ${concept.name} in your reasoning.`;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 6 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none w-[276px] bg-gallery-surface/95 border border-ink-line shadow-label p-5"
      role="region"
      aria-label={`${concept.name} — influence on your reasoning`}
    >
      <div className="h-px w-8 bg-gold/70" aria-hidden />
      <div className="mt-4 flex items-baseline justify-between gap-3">
        <h3
          className="font-serif text-[1.5rem] leading-none font-medium"
          style={{ color: concept.color }}
        >
          {concept.name}
        </h3>
        <span
          className="inline-block w-1.5 h-1.5 rounded-full"
          style={{ background: concept.color, opacity: 0.9 }}
          aria-hidden
        />
      </div>
      <p className="mt-1.5 font-serif italic text-[0.95rem] text-ink-soft">
        {concept.tagline}
      </p>

      <div className="mt-4 pt-3 border-t border-ink-line">
        <p className="eyebrow !text-[0.58rem] !tracking-[0.26em]">
          Influence on your reasoning
        </p>
        <p className="mt-1 font-serif text-[1.1rem]">{concept.influence}</p>
      </div>

      <div className="mt-4">
        <p className="eyebrow !text-[0.58rem] !tracking-[0.26em]">
          Connected to
        </p>
        <ul className="mt-1.5 space-y-1">
          {concept.connections.map((c) => (
            <li
              key={c}
              className="text-[0.8rem] text-ink-soft flex items-baseline gap-2"
            >
              <span
                aria-hidden
                className="inline-block w-1.5 h-px self-center"
                style={{ background: concept.color, opacity: 0.7 }}
              />
              {c}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-4">
        <div className="h-px w-full bg-ink-line" role="presentation" aria-hidden>
          <div
            className="h-px bg-gold/80 transition-all duration-1000"
            style={{ width: `${Math.round(w * 100)}%` }}
          />
        </div>
        <p className="mt-1.5 text-[0.58rem] tracking-[0.22em] uppercase text-ink-faint">
          Weight in your reasoning
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-gold-seam/25">
        <p className="eyebrow !text-[0.55rem] !tracking-[0.26em] text-gold/80">
          SOCRATIS observes
        </p>
        <p className="mt-1.5 font-serif italic text-[0.95rem] leading-snug text-ink-soft">
          {observation}
        </p>
      </div>
    </motion.div>
  );
}
