"use client";

/* ROOM 05 — THE FRACTURE (dark gallery)
   Two fields pull apart; a thin gold seam appears between them.
   The crack is not an error — it is where understanding begins.
   Then BEFORE / AFTER: the same painting, before and after the pause.
   The map changes. That is the whole of the mirror. */

import { useState } from "react";
import { motion } from "framer-motion";
import { FRACTURE } from "@/lib/mockData";
import type { BeliefModel } from "@/lib/types";
import { GalleryRoom } from "@/components/GalleryRoom";
import { InkButton } from "@/components/InkButton";
import { BeliefAtlas } from "@/components/atlas/BeliefAtlas";
import { blobPath } from "@/components/atlas/organic";

const BLOB_A = blobPath(0, 0, 120, 41);
const BLOB_B = blobPath(0, 0, 120, 73);

function TensionArtwork({ resolved }: { resolved: boolean }) {
  return (
    <div aria-hidden className="relative h-[34vh] md:h-[40vh] w-full max-w-3xl mx-auto overflow-hidden">
      <svg viewBox="0 0 800 360" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
        <defs>
          <filter id="fracture-blur" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="18" />
          </filter>
        </defs>
        <motion.g
          initial={{ x: 0 }}
          animate={{ x: resolved ? -70 : -34 }}
          transition={{ duration: 3, ease: [0.22, 1, 0.36, 1] }}
        >
          <path d={BLOB_A} fill="#C89B5A" opacity={0.16} filter="url(#fracture-blur)" />
          <path d={BLOB_A} fill="#C89B5A" fillOpacity={0.13} stroke="#C89B5A" strokeOpacity={0.5} strokeWidth={1.2} />
          <text
            x={0}
            y={190}
            textAnchor="middle"
            style={{ fontFamily: "var(--font-inter)", fontSize: 15, letterSpacing: "0.34em", fill: "rgba(200,155,90,0.9)" }}
          >
            FREEDOM
          </text>
        </motion.g>
        <motion.g
          initial={{ x: 0 }}
          animate={{ x: resolved ? 70 : 34 }}
          transition={{ duration: 3, ease: [0.22, 1, 0.36, 1] }}
        >
          <path d={BLOB_B} fill="#A9714B" opacity={0.16} filter="url(#fracture-blur)" />
          <path d={BLOB_B} fill="#A9714B" fillOpacity={0.13} stroke="#A9714B" strokeOpacity={0.5} strokeWidth={1.2} />
          <text
            x={0}
            y={190}
            textAnchor="middle"
            style={{ fontFamily: "var(--font-inter)", fontSize: 15, letterSpacing: "0.34em", fill: "rgba(169,113,75,0.9)" }}
          >
            SAFETY
          </text>
        </motion.g>
        <motion.line
          x1={400}
          y1={70}
          x2={400}
          y2={290}
          stroke="#D4AF37"
          strokeWidth={1.2}
          strokeDasharray="3 7"
          initial={{ opacity: 0 }}
          animate={{ opacity: resolved ? 0.25 : 0.85 }}
          transition={{ duration: 2, delay: 1 }}
        />
        <motion.circle
          cx={400}
          cy={180}
          r={3}
          fill="#E6B85C"
          initial={{ opacity: 0 }}
          animate={{ opacity: resolved ? 0.15 : 1 }}
          transition={{ duration: 1.6, delay: 1.2 }}
        />
        <text
          x={400}
          y={328}
          textAnchor="middle"
          style={{ fontFamily: "var(--font-caveat)", fontSize: 26, fill: "rgba(212,175,55,0.8)" }}
        >
          the seam
        </text>
      </svg>
    </div>
  );
}

export function FractureRoom({
  demo,
  beforeModel,
  afterModel,
  onDone,
}: {
  demo: boolean;
  beforeModel: BeliefModel;
  afterModel: BeliefModel;
  onDone: () => void;
}) {
  const [protectedValue, setProtectedValue] = useState<string | null>(demo ? "Freedom" : null);
  const [revealed, setRevealed] = useState(false);

  const protect = (v: string) => {
    setProtectedValue(v);
    window.setTimeout(() => setRevealed(true), 1600);
  };

  return (
    <GalleryRoom
      theme="dark"
      room={{ n: "05", title: "The Fracture", question: "Where do your values conflict?" }}
      note={["SOCRATIS / ROOM 05", "THE FRACTURE", "2026 · KINTSUGI"]}
      className="flex flex-col"
    >
      <div className="relative flex-1 flex flex-col px-6 md:px-16 pt-28 md:pt-32 pb-16 max-w-6xl mx-auto w-full">
        {!revealed ? (
          <>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-2xl"
            >
              <p className="eyebrow !text-[0.58rem]">The fracture</p>
              <h1 className="mt-6 font-serif font-light text-[clamp(1.8rem,4.2vw,3rem)] leading-[1.12] text-ink">
                {FRACTURE.tension}
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.6, delay: 0.5 }}
              className="mt-8"
            >
              <TensionArtwork resolved={!!protectedValue} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.9 }}
              className="mt-6"
            >
              <p className="eyebrow !text-[0.58rem] text-center">{FRACTURE.pairQuestion}</p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-10">
                {FRACTURE.pair.map((v) => {
                  const active = protectedValue === v;
                  const color = v === "Freedom" ? "#C89B5A" : "#A9714B";
                  return (
                    <button
                      key={v}
                      onClick={() => protect(v)}
                      aria-pressed={active}
                      className="group relative px-4 py-3 cursor-pointer transition-all duration-700"
                      style={{
                        background: active
                          ? `radial-gradient(70% 80% at 50% 40%, ${color}33, transparent 80%)`
                          : "transparent",
                      }}
                    >
                      <span
                        className={`font-serif font-light text-[clamp(1.8rem,4vw,2.6rem)] transition-all duration-700 ${
                          active ? "italic text-gold" : "text-ink-faint group-hover:text-ink"
                        }`}
                      >
                        {v}
                      </span>
                      {active && (
                        <span
                          aria-hidden
                          className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-px w-14"
                          style={{ background: color }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </>
        ) : (
          <div className="my-auto">
            {/* BEFORE / AFTER — the same painting, changed by looking */}
            <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.6 }}
                className="border border-ink-line bg-gallery-surface/20"
              >
                <div className="px-6 pt-5 pb-2 flex items-baseline justify-between gap-4">
                  <p className="eyebrow !text-[0.56rem]">{FRACTURE.before.label}</p>
                  <p className="font-serif italic text-[0.78rem] text-ink-faint max-w-[160px] text-right">
                    “{FRACTURE.before.text}”
                  </p>
                </div>
                <div className="h-[34vh] lg:h-[42vh]">
                  <BeliefAtlas model={beforeModel} interactive={false} muted calm />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.6, delay: 0.9 }}
                className="border border-gold-seam/30 bg-gallery-surface/20"
              >
                <div className="px-6 pt-5 pb-2 flex items-baseline justify-between gap-4">
                  <p className="eyebrow !text-[0.56rem] text-gold">{FRACTURE.after.label}</p>
                  <p className="font-serif italic text-[0.78rem] text-ink-soft max-w-[170px] text-right">
                    “{FRACTURE.after.text}”
                  </p>
                </div>
                <div className="h-[34vh] lg:h-[42vh]">
                  <BeliefAtlas model={afterModel} interactive={false} muted calm />
                </div>
              </motion.div>
            </div>

            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.8, delay: 1.8, ease: [0.22, 1, 0.36, 1] }}
              className="mt-16 font-serif font-light text-[clamp(1.7rem,4.4vw,3.1rem)] leading-[1.14] text-center text-ink"
            >
              Your position didn&apos;t have to change.
              <br />
              <span className="italic text-gold">
                Your understanding of it did.
              </span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.6, delay: 2.8 }}
              className="mt-6 font-hand text-[1.3rem] text-ink-faint text-center"
              aria-hidden
            >
              the painting changed — the position stayed
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.4, delay: 3.2 }}
              className="mt-12 flex justify-center"
            >
              <InkButton onClick={onDone} arrow>
                Write your charter
              </InkButton>
            </motion.div>
          </div>
        )}
      </div>
    </GalleryRoom>
  );
}
