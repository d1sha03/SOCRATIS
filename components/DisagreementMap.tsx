"use client";

/* ------------------------------------------------------------------ */
/*  THE DISAGREEMENT MAP — the spatial canvas                          */
/*  Fifteen anonymous reflection paths, colour-coded (iridescent       */
/*  violet and warm coral), converging on a white canvas. Hover an     */
/*  axis and the shared assumptions light up in golden kintsugi        */
/*  lines with a soft glow.                                            */
/* ------------------------------------------------------------------ */

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { mulberry32 } from "@/components/atlas/organic";

const W = 1200;
const H = 640;
const CX = 600;
const CY = 320;

interface MapPath {
  d: string;
  axis: number;
  violet: boolean;
}

function buildPaths(): MapPath[] {
  const rand = mulberry32(20260813);
  const list: MapPath[] = [];
  for (let i = 0; i < 15; i++) {
    const axis = i % 4;
    let sx = 0;
    let sy = 0;
    if (axis === 0) {
      sx = 30 + rand() * 120;
      sy = 150 + rand() * 320; // institutional trust — left
    } else if (axis === 1) {
      sx = 1050 + rand() * 120;
      sy = 150 + rand() * 320; // perceived risk — right
    } else if (axis === 2) {
      sx = 180 + rand() * 840;
      sy = 608 + rand() * 22; // evidence — bottom
    } else {
      sx = 180 + rand() * 840;
      sy = 12 + rand() * 20; // shared values — top
    }
    const tx = CX + (rand() - 0.5) * 150;
    const ty = CY + (rand() - 0.5) * 110;
    const c1x = sx + (tx - sx) * 0.42 + (rand() - 0.5) * 120;
    const c1y = sy + (ty - sy) * 0.4 + (rand() - 0.5) * 90;
    const c2x = sx + (tx - sx) * 0.62 + (rand() - 0.5) * 80;
    const c2y = sy + (ty - sy) * 0.6 + (rand() - 0.5) * 60;
    list.push({
      d: `M${sx.toFixed(0)},${sy.toFixed(0)} C${c1x.toFixed(0)},${c1y.toFixed(0)} ${c2x.toFixed(0)},${c2y.toFixed(0)} ${tx.toFixed(0)},${ty.toFixed(0)}`,
      axis,
      violet: i % 2 === 0,
    });
  }
  return list;
}

const AXES = [
  {
    id: 0,
    label: "Institutional Trust",
    caption: "Trust in institutions separates this room — HIGH here, LOW across the hall.",
  },
  {
    id: 1,
    label: "Perceived Risk",
    caption: "The same facts, different alarms — perceived risk runs LOW to HIGH.",
  },
  {
    id: 2,
    label: "Evidence Type",
    caption: "Academic · Personal · News · Experience — four languages of proof.",
  },
  {
    id: 3,
    label: "Shared Values",
    caption: "Safety, Freedom, Fairness — what most of the room is protecting.",
  },
];

const CHIP_CLASSES: Record<number, string> = {
  0: "left-4 top-1/2 -translate-y-1/2",
  1: "right-4 top-1/2 -translate-y-1/2",
  2: "bottom-4 left-1/2 -translate-x-1/2",
  3: "top-4 left-1/2 -translate-x-1/2",
};

export function DisagreementMap() {
  const [hover, setHover] = useState<number | null>(null);
  const paths = useMemo(buildPaths, []);

  const counts = useMemo(() => {
    const c = [0, 0, 0, 0];
    paths.forEach((p) => {
      c[p.axis] += 1;
    });
    return c;
  }, [paths]);

  const setAxis = (id: number | null) => setHover(id);

  return (
    <div
      data-map="disagreement"
      className="relative border border-slate-200 bg-white shadow-sm overflow-hidden"
    >
      {/* a faint grid under the canvas — the structure of thought */}
      <div aria-hidden className="absolute inset-0 martin-grid opacity-25" />

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto relative select-none"
        aria-hidden
      >
        <defs>
          <filter id="gold-glow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="3.5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* the shared ground — a soft gold field where the paths meet */}
        <ellipse
          cx={CX}
          cy={CY}
          rx={300}
          ry={200}
          fill="rgba(201,154,46,0.05)"
        />
        <ellipse
          cx={CX}
          cy={CY}
          rx={210}
          ry={140}
          fill="rgba(201,154,46,0.06)"
        />
        <ellipse
          cx={CX}
          cy={CY}
          rx={330}
          ry={230}
          fill="none"
          stroke="rgba(148,163,184,0.35)"
          strokeWidth="1"
          strokeDasharray="2 8"
        />

        {/* the fifteen paths — violet and coral, translucent */}
        {paths.map((p, i) => {
          const dim = hover !== null && hover !== p.axis;
          const bright = hover !== null && hover === p.axis;
          return (
            <motion.path
              key={`base-${i}`}
              d={p.d}
              fill="none"
              stroke={p.violet ? "#7C6BC4" : "#E2715F"}
              strokeWidth={1.2}
              strokeLinecap="round"
              initial={{ opacity: 0.1 }}
              animate={{ opacity: dim ? 0.05 : bright ? 0.4 : 0.28 }}
              transition={{ duration: 0.6 }}
            />
          );
        })}

        {/* shared assumptions — golden kintsugi lines, drawn on hover */}
        <AnimatePresence>
          {hover !== null &&
            paths
              .filter((p) => p.axis === hover)
              .map((p, i) => (
                <motion.path
                  key={`gold-${hover}-${i}`}
                  d={p.d}
                  fill="none"
                  stroke="#C99A2E"
                  strokeWidth={1.8}
                  strokeDasharray="4 6"
                  strokeLinecap="round"
                  pathLength={1}
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.95 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, delay: i * 0.05 }}
                  filter="url(#gold-glow)"
                />
              ))}
        </AnimatePresence>

        {/* the meeting point — the topic */}
        <circle cx={CX} cy={CY} r={7} fill="#C99A2E" opacity={0.9} />
        <circle
          cx={CX}
          cy={CY}
          r={17}
          fill="none"
          stroke="#C99A2E"
          strokeOpacity={0.4}
          className="breath"
        />
        <text
          x={CX}
          y={CY - 26}
          textAnchor="middle"
          style={{
            fontFamily: "var(--font-inter)",
            fontSize: 15,
            letterSpacing: "0.34em",
            fill: "rgba(9,9,11,0.75)",
          }}
        >
          THE TOPIC
        </text>
      </svg>

      {/* axis chips — hover to light up the shared assumptions */}
      {AXES.map((a) => {
        const active = hover === a.id;
        return (
          <button
            key={a.id}
            type="button"
            aria-pressed={active}
            onMouseEnter={() => setAxis(a.id)}
            onMouseLeave={() => setAxis(null)}
            onFocus={() => setAxis(a.id)}
            onBlur={() => setAxis(null)}
            onClick={() => setAxis(active ? null : a.id)}
            className={`absolute z-10 flex items-center gap-2 rounded-full border px-3 py-1.5 text-[0.56rem] uppercase tracking-[0.18em] transition-all duration-500 cursor-pointer bg-white/90 backdrop-blur-[2px] ${
              CHIP_CLASSES[a.id]
            } ${
              active
                ? "border-[#C99A2E] text-[#09090B] shadow-[0_0_20px_-6px_rgba(201,154,46,0.6)]"
                : "border-slate-200 text-[#475569] hover:border-[#C99A2E]/60 hover:text-[#09090B]"
            }`}
          >
            <span
              aria-hidden
              className={`h-1.5 w-1.5 rounded-full transition-colors duration-500 ${
                active ? "bg-[#C99A2E]" : "bg-slate-300"
              }`}
            />
            {a.label}
            <span aria-hidden className="opacity-70">
              · {counts[a.id]}
            </span>
          </button>
        );
      })}

      {/* caption — announced as the visitor moves between axes */}
      <p
        aria-live="polite"
        className="relative border-t border-slate-100 bg-white/95 px-5 py-3 text-[0.68rem] uppercase tracking-[0.2em] text-[#475569]"
      >
        {hover !== null
          ? AXES[hover].caption
          : "Hover an axis — the shared assumptions light up in gold."}
      </p>

      {/* legend */}
      <div className="relative flex flex-wrap items-center gap-5 border-t border-slate-100 bg-white px-5 py-2.5">
        <span className="flex items-center gap-2 text-[0.56rem] uppercase tracking-[0.2em] text-[#475569]">
          <span aria-hidden className="h-[2px] w-5 rounded bg-[#7C6BC4]" />
          value-driven paths
        </span>
        <span className="flex items-center gap-2 text-[0.56rem] uppercase tracking-[0.2em] text-[#475569]">
          <span aria-hidden className="h-[2px] w-5 rounded bg-[#E2715F]" />
          experience-driven paths
        </span>
        <span className="flex items-center gap-2 text-[0.56rem] uppercase tracking-[0.2em] text-[#475569]">
          <span aria-hidden className="h-[2px] w-5 rounded bg-[#C99A2E]" />
          shared assumption — kintsugi
        </span>
      </div>
    </div>
  );
}
