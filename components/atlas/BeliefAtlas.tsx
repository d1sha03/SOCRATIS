"use client";

/* ------------------------------------------------------------------ */
/*  THE BELIEF ATLAS — a living abstract painting of a person's        */
/*  reasoning. Values are colour fields, evidence is paper fragments,  */
/*  assumptions are thin ink lines, emotion is a bloom, experience is  */
/*  a translucent layer, and tension is a gold kintsugi seam.          */
/* ------------------------------------------------------------------ */

import { useEffect, useMemo, useRef, useState, useId } from "react";
import { useReducedMotion } from "framer-motion";
import type { BeliefModel, ConceptId } from "@/lib/types";
import { CONCEPT_MAP, CONCEPTS } from "@/lib/mockData";
import { blobPath, clamp, mulberry32 } from "./organic";
import { MuseumLabel } from "@/components/MuseumLabel";

const UNIT = 100; // unit blob radius

interface Geo {
  w: number;
  h: number;
  you: { x: number; y: number };
  base: Record<ConceptId, { x: number; y: number }>;
  fragments: { x: number; y: number; rot: number; text: string }[];
  assumptionLines: { a: ConceptId; b: ConceptId; label: string }[];
  blooms: { x: number; y: number; r: number; color: string }[];
  layers: { x: number; y: number; rx: number; ry: number; color: string }[];
  marginalia: { x: number; y: number; text: string; rot: number }[];
}

const LANDSCAPE: Geo = {
  w: 1200,
  h: 780,
  you: { x: 600, y: 400 },
  base: {
    freedom: { x: 872, y: 196 },
    safety: { x: 372, y: 168 },
    privacy: { x: 918, y: 548 },
    fairness: { x: 288, y: 368 },
    innovation: { x: 452, y: 626 },
    community: { x: 762, y: 662 },
  },
  fragments: [
    { x: 296, y: 236, rot: -6, text: "a study · 2025" },
    { x: 952, y: 300, rot: 5, text: "expert opinion" },
    { x: 688, y: 726, rot: -3, text: "a memory" },
    { x: 404, y: 508, rot: 4, text: "news report" },
  ],
  assumptionLines: [
    { a: "freedom", b: "safety", label: "regulation = overreach" },
    { a: "innovation", b: "community", label: "institutions can be trusted" },
  ],
  blooms: [
    { x: 356, y: 130, r: 120, color: "#8A3B4C" },
    { x: 884, y: 160, r: 130, color: "#C89B5A" },
  ],
  layers: [
    { x: 320, y: 390, rx: 280, ry: 220, color: "#56618C" },
    { x: 820, y: 400, rx: 260, ry: 210, color: "#8A5A3B" },
  ],
  marginalia: [
    { x: 214, y: 470, text: "values", rot: -8 },
    { x: 560, y: 108, text: "assumptions", rot: 3 },
    { x: 470, y: 520, text: "evidence", rot: -4 },
    { x: 848, y: 252, text: "emotion", rot: 6 },
    { x: 730, y: 748, text: "experience", rot: -5 },
  ],
};

const PORTRAIT: Geo = {
  w: 780,
  h: 1200,
  you: { x: 390, y: 600 },
  base: {
    freedom: { x: 596, y: 160 },
    safety: { x: 172, y: 200 },
    privacy: { x: 612, y: 860 },
    fairness: { x: 168, y: 740 },
    innovation: { x: 248, y: 1030 },
    community: { x: 556, y: 1052 },
  },
  fragments: [
    { x: 158, y: 320, rot: -6, text: "a study · 2025" },
    { x: 620, y: 300, rot: 5, text: "expert opinion" },
    { x: 430, y: 1130, rot: -3, text: "a memory" },
    { x: 200, y: 880, rot: 4, text: "news report" },
  ],
  assumptionLines: [
    { a: "freedom", b: "safety", label: "regulation = overreach" },
    { a: "innovation", b: "community", label: "institutions can be trusted" },
  ],
  blooms: [
    { x: 160, y: 170, r: 120, color: "#8A3B4C" },
    { x: 610, y: 140, r: 130, color: "#C89B5A" },
  ],
  layers: [
    { x: 200, y: 640, rx: 260, ry: 260, color: "#56618C" },
    { x: 620, y: 660, rx: 250, ry: 250, color: "#8A5A3B" },
  ],
  marginalia: [
    { x: 140, y: 860, text: "values", rot: -8 },
    { x: 300, y: 120, text: "assumptions", rot: 3 },
    { x: 230, y: 940, text: "evidence", rot: -4 },
    { x: 660, y: 220, text: "emotion", rot: 6 },
    { x: 480, y: 1150, text: "experience", rot: -5 },
  ],
};

const DRIFT: Record<ConceptId, { f: number; p: number; a: number }> = {
  freedom: { f: 0.055, p: 1.7, a: 11 },
  safety: { f: 0.07, p: 3.9, a: 9 },
  privacy: { f: 0.045, p: 5.2, a: 12 },
  fairness: { f: 0.065, p: 0.6, a: 10 },
  innovation: { f: 0.05, p: 2.8, a: 9 },
  community: { f: 0.06, p: 4.4, a: 8 },
};

const UNIT_OUTER = blobPath(0, 0, UNIT, 91);
const UNIT_INNER = blobPath(0, 0, UNIT * 0.58, 917);

interface LiveNode {
  x: number;
  y: number;
  r: number;
  o: number;
}

interface ParticleSpec {
  x: number;
  y: number;
  r: number;
  o: number;
  ph: number;
  gold: boolean;
}

function makeParticles(geo: Geo, seed: number): ParticleSpec[] {
  const rand = mulberry32(seed);
  const list: ParticleSpec[] = [];
  for (let i = 0; i < 56; i++) {
    list.push({
      x: 30 + rand() * (geo.w - 60),
      y: 30 + rand() * (geo.h - 60),
      r: 0.5 + rand() * 1.1,
      o: 0.04 + rand() * 0.14,
      ph: rand() * Math.PI * 2,
      gold: rand() > 0.82,
    });
  }
  return list;
}

export function BeliefAtlas({
  model,
  interactive = true,
  muted = false,
  spread = 0,
  emphasis,
  calm = false,
  className = "",
}: {
  model: BeliefModel;
  interactive?: boolean;
  muted?: boolean;
  spread?: number;
  emphasis?: ConceptId[];
  calm?: boolean;
  className?: string;
}) {
  const [selected, setSelected] = useState<ConceptId | null>(null);
  const [portrait, setPortrait] = useState(false);
  const reduce = useReducedMotion() ?? false;
  const fid = useId().replace(/:/g, "");

  const wrapRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const labelRef = useRef<HTMLDivElement | null>(null);
  const rootRef = useRef<SVGGElement | null>(null);
  const nodeRefs = useRef<Partial<Record<ConceptId, SVGGElement | null>>>({});
  const lineRefs = useRef<Partial<Record<ConceptId, SVGPathElement | null>>>(
    {},
  );
  const fragRefs = useRef<(SVGGElement | null)[]>([]);
  const fragLabelRefs = useRef<(SVGTextElement | null)[]>([]);
  const assumptionRefs = useRef<(SVGPathElement | null)[]>([]);
  const assumptionLabelRefs = useRef<(SVGTextElement | null)[]>([]);
  const particleRefs = useRef<(SVGCircleElement | null)[]>([]);
  const bloomRefs = useRef<(SVGEllipseElement | null)[]>([]);
  const layerRefs = useRef<(SVGEllipseElement | null)[]>([]);
  const seamRef = useRef<SVGPathElement | null>(null);
  const seamDotRef = useRef<SVGCircleElement | null>(null);
  const seamLabelRef = useRef<SVGTextElement | null>(null);

  const live = useRef<Record<ConceptId, LiveNode>>(
    {} as Record<ConceptId, LiveNode>,
  );
  const pTarget = useRef({ px: 0, py: 0 });
  const pCur = useRef({ px: 0, py: 0 });
  const mountTime = useRef(0);
  const raf = useRef<number | null>(null);
  const selectedRef = useRef<ConceptId | null>(null);
  const geoRef = useRef<Geo>(LANDSCAPE);
  geoRef.current = portrait ? PORTRAIT : LANDSCAPE;

  const particles = useMemo(
    () => makeParticles(portrait ? PORTRAIT : LANDSCAPE, 20260812),
    [portrait],
  );

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const apply = () => setPortrait(mq.matches);
    apply();
    mq.addEventListener?.("change", apply);
    return () => mq.removeEventListener?.("change", apply);
  }, []);

  if (!live.current[CONCEPTS[0].id]) {
    for (const c of CONCEPTS) {
      live.current[c.id] = {
        x: LANDSCAPE.base[c.id].x,
        y: LANDSCAPE.base[c.id].y,
        r: 80,
        o: 0,
      };
    }
  }

  const spreadRef = useRef(spread);
  spreadRef.current = spread;

  useEffect(() => {
    selectedRef.current = selected;
    positionLabel();
  }, [selected]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const onPointer = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      pTarget.current.px = clamp(
        ((e.clientX - r.left) / r.width - 0.5) * 2,
        -1,
        1,
      );
      pTarget.current.py = clamp(
        ((e.clientY - r.top) / r.height - 0.5) * 2,
        -1,
        1,
      );
    };
    if (!reduce) {
      wrap.addEventListener("pointermove", onPointer, { passive: true });
      wrap.addEventListener("pointerleave", () => {
        pTarget.current.px = 0;
        pTarget.current.py = 0;
      });
    }
    return () => {
      wrap.removeEventListener("pointermove", onPointer);
    };
  }, [reduce]);

  const unitPaths = useMemo(
    () => ({
      outer: blobPath(0, 0, UNIT, 91),
      inner: blobPath(0, 0, UNIT * 0.6, 917),
    }),
    [],
  );

  function toContainer(vx: number, vy: number) {
    const svg = svgRef.current;
    const geo = geoRef.current;
    if (!svg) return { x: vx, y: vy };
    const r = svg.getBoundingClientRect();
    const s = Math.min(r.width / geo.w, r.height / geo.h);
    const ox = (r.width - geo.w * s) / 2;
    const oy = (r.height - geo.h * s) / 2;
    return { x: ox + vx * s, y: oy + vy * s };
  }

  function positionLabel() {
    const sel = selectedRef.current;
    const label = labelRef.current;
    const wrap = wrapRef.current;
    if (!sel || !label || !wrap) return;
    const node = live.current[sel];
    if (!node) return;
    const p = toContainer(node.x, node.y);
    const wr = wrap.getBoundingClientRect();
    const px = clamp(p.x, 190, Math.max(190, wr.width - 190));
    const py = clamp(p.y, 140, Math.max(140, wr.height - 150));
    label.style.left = `${px}px`;
    label.style.top = `${py}px`;
    label.style.transform =
      py < 230
        ? "translate(-50%, 26px)"
        : "translate(-50%, calc(-100% - 22px))";
  }

  const seam = useMemo(() => {
    const w = model.weights;
    let pair: [ConceptId, ConceptId] | null = null;
    let diff = 0;
    for (let i = 0; i < CONCEPTS.length; i++) {
      for (let j = i + 1; j < CONCEPTS.length; j++) {
        const d = Math.abs(w[CONCEPTS[i].id] - w[CONCEPTS[j].id]);
        if (d > diff) {
          diff = d;
          pair = [CONCEPTS[i].id, CONCEPTS[j].id];
        }
      }
    }
    return pair ? { a: pair[0], b: pair[1], diff } : null;
  }, [model.weights]);

  /* the slow loop */
  useEffect(() => {
    if (reduce) return;

    const weights = model.weights;
    const step = (now: number) => {
      if (!mountTime.current) mountTime.current = now;
      const t = (now - mountTime.current) / 1000;
      const easeIn = clamp(t / 1.6, 0, 1);
      const geo = geoRef.current;
      const YOU = geo.you;

      for (const c of CONCEPTS) {
        const id = c.id;
        const base = geo.base[id];
        const dr = DRIFT[id];
        const w = weights[id];

        const dx = base.x - YOU.x;
        const dy = base.y - YOU.y;
        const len = Math.hypot(dx, dy) || 1;
        const ux = dx / len;
        const uy = dy / len;
        const sp = spreadRef.current;

        const tx = base.x + ux * sp * 110 + Math.sin(t * dr.f + dr.p) * dr.a;
        const ty =
          base.y +
          uy * sp * 110 +
          Math.cos(t * dr.f * 0.83 + dr.p * 1.7) * dr.a * 0.7;

        const tr = calm ? 66 + w * 58 : 56 + w * 74;

        let to = calm ? 0.2 + w * 0.2 : 0.14 + w * 0.3;
        if (emphasis && emphasis.length) {
          to = emphasis.includes(id) ? Math.min(0.9, to * 1.5) : to * 0.45;
        }
        if (muted) to *= 0.6;
        to = clamp(to, 0.05, 0.9);

        const n = live.current[id];
        n.x += (tx - n.x) * 0.035;
        n.y += (ty - n.y) * 0.035;
        n.r += (tr - n.r) * 0.045;
        n.o += (to - n.o) * 0.05;
        n.o = Math.max(n.o, 0.001);

        const g = nodeRefs.current[id];
        if (g) {
          g.setAttribute(
            "transform",
            `translate(${n.x.toFixed(1)} ${n.y.toFixed(1)}) scale(${(n.r / UNIT).toFixed(4)})`,
          );
          g.style.opacity = String((easeIn * n.o).toFixed(4));
        }

        const line = lineRefs.current[id];
        if (line) {
          const ex = YOU.x + ux * 26;
          const ey = YOU.y + uy * 26;
          const sx = n.x - ux * n.r;
          const sy = n.y - uy * n.r;
          const mx = (ex + sx) / 2 + -uy * 26;
          const my = (ey + sy) / 2 + ux * 26;
          line.setAttribute(
            "d",
            `M${ex.toFixed(1)},${ey.toFixed(1)} Q${mx.toFixed(1)},${my.toFixed(1)} ${sx.toFixed(1)},${sy.toFixed(1)}`,
          );
          line.style.opacity = String((easeIn * 0.2).toFixed(3));
        }
      }

      /* paper fragments — evidence drifting near values */
      geo.fragments.forEach((f, i) => {
        const el = fragRefs.current[i];
        if (!el) return;
        const wob = Math.sin(t * 0.05 + i * 2.1) * 5;
        const wob2 = Math.cos(t * 0.04 + i * 1.4) * 4;
        el.setAttribute(
          "transform",
          `translate(${(f.x + wob).toFixed(1)} ${(f.y + wob2).toFixed(1)}) rotate(${(f.rot + Math.sin(t * 0.03 + i) * 2).toFixed(1)})`,
        );
        el.style.opacity = String((easeIn * 0.8).toFixed(3));
      });

      /* assumption lines — drawn from the live nodes */
      geo.assumptionLines.forEach((al, i) => {
        const path = assumptionRefs.current[i];
        const label = assumptionLabelRefs.current[i];
        const a = live.current[al.a];
        const b = live.current[al.b];
        if (!path || !label || !a || !b) return;
        const mx = (a.x + b.x) / 2;
        const my = (a.y + b.y) / 2;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const len = Math.hypot(dx, dy) || 1;
        const ox = (-dy / len) * 18;
        const oy = (dx / len) * 18;
        path.setAttribute(
          "d",
          `M${a.x.toFixed(1)},${a.y.toFixed(1)} Q${(mx + ox).toFixed(1)},${(my + oy).toFixed(1)} ${b.x.toFixed(1)},${b.y.toFixed(1)}`,
        );
        path.style.opacity = String((easeIn * 0.28).toFixed(3));
        label.setAttribute("x", String(mx + ox));
        label.setAttribute("y", String(my + oy - 6));
        label.style.opacity = String((easeIn * 0.55).toFixed(3));
      });

      /* emotion blooms & experience layers breathe */
      geo.blooms.forEach((_, i) => {
        const el = bloomRefs.current[i];
        if (!el) return;
        el.style.opacity = String(
          (easeIn * (0.1 + 0.05 * Math.sin(t * 0.08 + i * 2))).toFixed(3),
        );
      });
      geo.layers.forEach((_, i) => {
        const el = layerRefs.current[i];
        if (!el) return;
        el.style.opacity = String(
          (easeIn * (0.06 + 0.03 * Math.sin(t * 0.06 + i * 2.4))).toFixed(3),
        );
      });

      /* particles */
      for (let i = 0; i < particles.length; i++) {
        const el = particleRefs.current[i];
        if (!el) continue;
        const p = particles[i];
        el.setAttribute(
          "cx",
          String((p.x + Math.sin(t * 0.035 + p.ph) * 16).toFixed(1)),
        );
        el.setAttribute(
          "cy",
          String((p.y + Math.cos(t * 0.03 + p.ph * 1.3) * 12).toFixed(1)),
        );
        el.style.opacity = String(
          (easeIn * p.o * (0.7 + 0.3 * Math.sin(t * 0.12 + p.ph))).toFixed(3),
        );
      }

      /* the kintsugi seam */
      if (seam && seamRef.current) {
        const a = live.current[seam.a];
        const b = live.current[seam.b];
        const ddx = b.x - a.x;
        const ddy = b.y - a.y;
        const dist = Math.hypot(ddx, ddy) || 1;
        const ux = ddx / dist;
        const uy = ddy / dist;
        const sx = a.x + ux * a.r;
        const sy = a.y + uy * a.r;
        const ex = b.x - ux * b.r;
        const ey = b.y - uy * b.r;
        const mx = (sx + ex) / 2 + -uy * 40;
        const my = (sy + ey) / 2 + ux * 40;
        seamRef.current.setAttribute(
          "d",
          `M${sx.toFixed(1)},${sy.toFixed(1)} Q${mx.toFixed(1)},${my.toFixed(1)} ${ex.toFixed(1)},${ey.toFixed(1)}`,
        );
        const op = clamp(seam.diff * 1.5, 0.05, 0.55) * (muted ? 0.5 : 1);
        seamRef.current.style.opacity = String((easeIn * op).toFixed(3));
        if (seamDotRef.current) {
          seamDotRef.current.setAttribute("cx", mx.toFixed(1));
          seamDotRef.current.setAttribute("cy", my.toFixed(1));
          seamDotRef.current.style.opacity = String((easeIn * op * 1.2).toFixed(3));
        }
        if (seamLabelRef.current) {
          seamLabelRef.current.setAttribute("x", String(mx + 8));
          seamLabelRef.current.setAttribute("y", String(my - 6));
          seamLabelRef.current.style.opacity = String((easeIn * 0.5).toFixed(3));
        }
      }

      pCur.current.px += (pTarget.current.px - pCur.current.px) * 0.03;
      pCur.current.py += (pTarget.current.py - pCur.current.py) * 0.03;
      rootRef.current?.setAttribute(
        "transform",
        `translate(${(pCur.current.px * 20).toFixed(1)} ${(pCur.current.py * 15).toFixed(1)})`,
      );

      positionLabel();
      raf.current = requestAnimationFrame(step);
    };

    raf.current = requestAnimationFrame(step);
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce, muted, calm, emphasis, model.weights]);

  /* static placement (reduced motion) */
  useEffect(() => {
    if (!reduce) return;
    const geo = geoRef.current;
    for (const c of CONCEPTS) {
      const id = c.id;
      const base = geo.base[id];
      const w = model.weights[id];
      const r = calm ? 66 + w * 58 : 56 + w * 74;
      const o = calm ? 0.2 + w * 0.2 : 0.14 + w * 0.3;
      const g = nodeRefs.current[id];
      if (g) {
        g.setAttribute(
          "transform",
          `translate(${base.x} ${base.y}) scale(${(r / UNIT).toFixed(4)})`,
        );
        g.style.opacity = String(o);
      }
      const line = lineRefs.current[id];
      if (line) {
        line.setAttribute("d", `M${geo.you.x},${geo.you.y} L${base.x},${base.y}`);
        line.style.opacity = "0.2";
      }
      live.current[id] = { x: base.x, y: base.y, r, o };
    }
    particles.forEach((p, i) => {
      const el = particleRefs.current[i];
      if (!el) return;
      el.setAttribute("cx", String(p.x));
      el.setAttribute("cy", String(p.y));
      el.style.opacity = String(p.o);
    });
    positionLabel();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce, calm, muted, model.weights]);

  const select = (id: ConceptId | null) => {
    if (!interactive) return;
    setSelected(id);
  };

  const handleKey = (e: React.KeyboardEvent, id: ConceptId) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      select(id);
    }
    if (e.key === "Escape") select(null);
  };

  const geo = geoRef.current;
  const YOU = geo.you;
  const ariaDesc = `A field of six values — freedom, safety, privacy, fairness, innovation and community — weighted by your reasoning so far, with fragments of evidence, lines of assumption, emotion and experience. ${CONCEPT_MAP[model.strongestValue].name} currently carries the most weight.`;

  return (
    <div
      ref={wrapRef}
      className={`relative w-full h-full ${interactive ? "" : "pointer-events-none"} ${className}`}
      style={{ minHeight: "0" }}
    >
      <p className="sr-only">{ariaDesc}</p>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${geo.w} ${geo.h}`}
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-full select-none"
        data-atlas="belief"
        onPointerDown={(e) => {
          if (e.target === e.currentTarget && selected) select(null);
        }}
      >
        <defs>
          <filter id={`${fid}-blur`} x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="16" />
          </filter>
          <filter id={`${fid}-bloom`} x="-120%" y="-120%" width="340%" height="340%">
            <feGaussianBlur stdDeviation="42" />
          </filter>
        </defs>

        <g ref={rootRef}>
          {/* experience — translucent layers */}
          {geo.layers.map((l, i) => (
            <ellipse
              key={`layer-${i}`}
              ref={(el) => {
                layerRefs.current[i] = el;
              }}
              cx={l.x}
              cy={l.y}
              rx={l.rx}
              ry={l.ry}
              fill={l.color}
              style={{ opacity: 0 }}
            />
          ))}

          {/* emotion — soft blooms */}
          {geo.blooms.map((b, i) => (
            <ellipse
              key={`bloom-${i}`}
              ref={(el) => {
                bloomRefs.current[i] = el;
              }}
              cx={b.x}
              cy={b.y}
              rx={b.r}
              ry={b.r}
              fill={b.color}
              filter={`url(#${fid}-bloom)`}
              style={{ opacity: 0 }}
            />
          ))}

          {/* the room the reasoning happens in */}
          <ellipse
            cx={YOU.x}
            cy={YOU.y}
            rx={215}
            ry={215}
            fill="rgba(230,184,92,0.035)"
            className="breath"
          />
          <ellipse
            cx={YOU.x}
            cy={YOU.y}
            rx={portrait ? 300 : 320}
            ry={portrait ? 300 : 320}
            fill="none"
            stroke="rgba(234,234,234,0.08)"
            strokeWidth="1"
            strokeDasharray="2 7"
          />

          {/* drifting dust */}
          <g>
            {particles.map((p, i) => (
              <circle
                key={i}
                ref={(el) => {
                  particleRefs.current[i] = el;
                }}
                r={p.r}
                fill={p.gold ? "#E6B85C" : "#EAEAEA"}
                style={{ opacity: 0 }}
              />
            ))}
          </g>

          {/* evidence — paper fragments */}
          {geo.fragments.map((f, i) => (
            <g
              key={`frag-${i}`}
              ref={(el) => {
                fragRefs.current[i] = el;
              }}
              style={{ opacity: 0 }}
            >
              <rect
                x={-58}
                y={-16}
                width={116}
                height={32}
                rx={2}
                fill="rgba(37,43,58,0.9)"
                stroke="rgba(234,234,234,0.28)"
                strokeWidth="0.8"
              />
              <text
                ref={(el) => {
                  fragLabelRefs.current[i] = el;
                }}
                x={0}
                y={3}
                textAnchor="middle"
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontSize: 15,
                  fontStyle: "italic",
                  fill: "rgba(234,234,234,0.85)",
                }}
              >
                {f.text}
              </text>
            </g>
          ))}

          {CONCEPTS.map((c) => (
            <g key={c.id}>
              <path
                ref={(el) => {
                  lineRefs.current[c.id] = el;
                }}
                fill="none"
                stroke="rgba(234,234,234,0.85)"
                strokeWidth="1"
                pathLength={1}
                className="line-draw"
              />
              <g
                ref={(el) => {
                  nodeRefs.current[c.id] = el;
                }}
                role={interactive ? "button" : undefined}
                tabIndex={interactive ? 0 : undefined}
                aria-label={
                  interactive
                    ? `${c.name} — influence on your reasoning: ${c.influence.toLowerCase()}`
                    : undefined
                }
                aria-pressed={interactive ? selected === c.id : undefined}
                className={`atlas-node ${interactive ? "cursor-pointer outline-none" : ""}`}
                onClick={() => select(selected === c.id ? null : c.id)}
                onKeyDown={(e) => handleKey(e, c.id)}
                onFocus={() => select(c.id)}
                style={{ opacity: 0 }}
              >
                <circle
                  r={168}
                  fill="transparent"
                  pointerEvents="all"
                  className={interactive ? "cursor-pointer" : ""}
                />
                <path
                  d={unitPaths.outer}
                  fill={c.color}
                  opacity={0.2}
                  filter={`url(#${fid}-blur)`}
                />
                <path
                  d={unitPaths.outer}
                  fill={c.color}
                  fillOpacity={0.14}
                  stroke={c.color}
                  strokeOpacity={0.55}
                  strokeWidth={1.1}
                  vectorEffect="non-scaling-stroke"
                />
                <path d={unitPaths.inner} fill={c.color} fillOpacity={0.18} />
                <path
                  d={unitPaths.outer}
                  className="seam-ring"
                  fill="none"
                  stroke="#E6B85C"
                  strokeWidth={1.2}
                  vectorEffect="non-scaling-stroke"
                  style={{ opacity: 0, transition: "opacity 0.7s" }}
                />
                {emphasis && emphasis.includes(c.id) && (
                  <path
                    d={unitPaths.outer}
                    className="gold-bloom"
                    fill="none"
                    stroke="#E6B85C"
                    strokeWidth={1.4}
                    vectorEffect="non-scaling-stroke"
                    style={{ opacity: 0.35 }}
                  />
                )}
              </g>
            </g>
          ))}

          {/* assumptions — thin ink lines between values */}
          {geo.assumptionLines.map((al, i) => (
            <g key={`assumption-${i}`} className="pointer-events-none">
              <path
                ref={(el) => {
                  assumptionRefs.current[i] = el;
                }}
                fill="none"
                stroke="rgba(234,234,234,0.6)"
                strokeWidth="0.8"
                strokeDasharray="1 5"
                style={{ opacity: 0 }}
              />
              <text
                ref={(el) => {
                  assumptionLabelRefs.current[i] = el;
                }}
                textAnchor="middle"
                style={{
                  fontFamily: "var(--font-caveat)",
                  fontSize: 24,
                  fill: "rgba(234,234,234,0.75)",
                }}
              >
                {al.label}
              </text>
            </g>
          ))}

          {/* marginalia — the categories, handwritten */}
          {geo.marginalia.map((m, i) => (
            <text
              key={`margin-${i}`}
              x={m.x}
              y={m.y}
              transform={`rotate(${m.rot} ${m.x} ${m.y})`}
              textAnchor="middle"
              style={{
                fontFamily: "var(--font-caveat)",
                fontSize: 26,
                fill: "rgba(142,150,165,0.55)",
              }}
            >
              {m.text}
            </text>
          ))}

          {/* YOU — the centre of the landscape */}
          <g
            transform={`translate(${YOU.x} ${YOU.y}) scale(0.42)`}
            className="pointer-events-none"
          >
            <path d={UNIT_OUTER} fill="#EAEAEA" fillOpacity={0.06} />
            <path d={UNIT_INNER} fill="#E6B85C" fillOpacity={0.12} />
          </g>
          <text
            x={YOU.x}
            y={YOU.y + 6}
            textAnchor="middle"
            className="pointer-events-none"
            style={{
              fontFamily: "var(--font-inter)",
              fontSize: 21,
              letterSpacing: "0.42em",
              fill: "rgba(234,234,234,0.85)",
            }}
          >
            YOU
          </text>

          {/* the kintsugi seam */}
          {seam && (
            <g className="pointer-events-none">
              <path
                ref={seamRef}
                fill="none"
                stroke="#D4AF37"
                strokeWidth="1"
                strokeDasharray="3 7"
                pathLength={1}
                className="gold-draw"
                style={{ opacity: 0 }}
              />
              <circle
                ref={seamDotRef}
                r={2.2}
                fill="#E6B85C"
                style={{ opacity: 0 }}
              />
              <text
                ref={seamLabelRef}
                textAnchor="start"
                style={{
                  fontFamily: "var(--font-inter)",
                  fontSize: 11,
                  letterSpacing: "0.22em",
                  fill: "rgba(212,175,55,0.9)",
                }}
              >
                A SEAM — TWO VALUES PULL APART
              </text>
            </g>
          )}
        </g>
      </svg>

      {selected && interactive && (
        <div
          ref={labelRef}
          className="absolute z-10 pointer-events-none"
          style={{ left: 0, top: 0, willChange: "transform" }}
        >
          <MuseumLabel concept={CONCEPT_MAP[selected]} model={model} />
        </div>
      )}

      {!muted && (
        <p className="absolute bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap text-[0.56rem] tracking-[0.3em] uppercase text-ink-faint pointer-events-none">
          Values are fields · Evidence is paper · Assumptions are lines
        </p>
      )}
    </div>
  );
}
