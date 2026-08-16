"use client";

/* ------------------------------------------------------------------ */
/*  ROOM 07 — THE CIRCLE (white gallery installation)                  */
/*  A dedicated, ambient installation room: live badge, a slow         */
/*  gradient cover of converging perspectives, pedestal values, an     */
/*  interactive disagreement map, and the archival Circle Kit.         */
/* ------------------------------------------------------------------ */

import { motion } from "framer-motion";
import { CIRCLE, KIT_CARDS, REASONING_MAP } from "@/lib/mockData";
import { InkButton } from "@/components/InkButton";
import { DisagreementMap } from "@/components/DisagreementMap";

const NOISE_URI = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='240' height='240' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E")`;

const VALUE_COLORS: Record<string, string> = {
  Safety: "#A9714B",
  Freedom: "#C89B5A",
  Fairness: "#B06274",
};

const KIT_COLORS = ["#C99A2E", "#7C6BC4", "#E2715F", "#67A7A0", "#B06274", "#A9714B"];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[0.58rem] uppercase tracking-[0.3em] text-[#475569]">
      {children}
    </p>
  );
}

/* ---------- the convergence cover — cyan, rose, amber ---------- */

function ConvergenceCover() {
  return (
    <div
      className="relative overflow-hidden border border-slate-200 bg-white shadow-sm"
      style={{ aspectRatio: "24 / 10" }}
      aria-hidden
    >
      {/* base wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, #F4FAFA 0%, #F6F4F8 45%, #FBF6EE 100%)",
        }}
      />
      {/* the three perspectives, slowly converging */}
      <div
        className="absolute -left-[8%] -top-[35%] h-[130%] w-[60%] rothko-field"
        style={{
          background:
            "radial-gradient(60% 60% at 50% 50%, rgba(125,211,208,0.55), transparent 70%)",
          filter: "blur(42px)",
          animationDuration: "30s",
        }}
      />
      <div
        className="absolute -right-[6%] -top-[20%] h-[120%] w-[55%] rothko-field"
        style={{
          background:
            "radial-gradient(58% 58% at 50% 50%, rgba(226,138,158,0.5), transparent 70%)",
          filter: "blur(44px)",
          animationDuration: "36s",
          animationDelay: "1.6s",
        }}
      />
      <div
        className="absolute left-[18%] -bottom-[45%] h-[120%] w-[70%] rothko-field"
        style={{
          background:
            "radial-gradient(62% 62% at 50% 50%, rgba(240,196,106,0.5), transparent 70%)",
          filter: "blur(40px)",
          animationDuration: "40s",
          animationDelay: "3s",
        }}
      />
      {/* paper grain & glass */}
      <div
        className="absolute inset-0 mix-blend-multiply opacity-[0.06]"
        style={{ backgroundImage: NOISE_URI, backgroundSize: "240px 240px" }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(80% 70% at 50% 30%, rgba(255,255,255,0.18), transparent 65%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{ boxShadow: "inset 0 0 60px rgba(15,23,42,0.14)" }}
      />

      {/* the inscription over the artwork */}
      <div className="absolute inset-x-0 bottom-0 px-6 py-5 md:px-10 md:py-8">
        <p className="text-[0.56rem] uppercase tracking-[0.3em] text-[#475569]">
          Convergence of perspectives · live installation
        </p>
        <p className="mt-2 font-serif italic text-[clamp(1.05rem,2.4vw,1.6rem)] leading-snug text-[#09090B] max-w-2xl">
          “{CIRCLE.topic}”
        </p>
        <p className="mt-2 text-[0.56rem] uppercase tracking-[0.24em] text-[#64748B]">
          {CIRCLE.code} · {CIRCLE.participants} thinkers · aggregated, anonymous
        </p>
      </div>
    </div>
  );
}

/* ---------- the pedestal value blocks ---------- */

function Pedestal({ name }: { name: string }) {
  const color = VALUE_COLORS[name] ?? "#C99A2E";
  return (
    <div className="group relative overflow-hidden rounded-sm border border-slate-200 bg-white px-6 py-8 shadow-sm transition-all duration-700 hover:-translate-y-1 hover:shadow-md">
      <div
        aria-hidden
        className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
        style={{
          background: `radial-gradient(75% 65% at 50% 28%, ${color}1F, transparent 78%)`,
        }}
      />
      <div className="relative">
        <span
          aria-hidden
          className="block h-1.5 w-8"
          style={{ background: color, opacity: 0.8 }}
        />
        <p className="mt-4 font-newspaper font-bold text-[1.35rem] leading-tight text-[#09090B]">
          {name}
        </p>
        <p className="mt-1.5 font-serif italic text-[0.9rem] text-[#475569]">
          carried by most of the room
        </p>
      </div>
    </div>
  );
}

/* ---------- the archival kit card ---------- */

function KitCard({ n, name, line, color }: {
  n: string;
  name: string;
  line: string;
  color: string;
}) {
  return (
    <div
      className="rounded-sm p-px shadow-sm transition-transform duration-700 hover:-translate-y-1"
      style={{
        background: `linear-gradient(135deg, ${color}55, rgba(148,163,184,0.25) 45%, rgba(148,163,184,0.4))`,
      }}
    >
      <div className="relative h-full bg-white px-5 py-6">
        {/* the numbered stamp */}
        <span
          aria-hidden
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border bg-white"
          style={{ borderColor: `${color}88` }}
        >
          <span className="font-newspaper font-black text-[0.8rem] text-[#09090B]">
            {n}
          </span>
        </span>
        <p className="pr-10 font-newspaper font-bold text-[1.02rem] leading-tight text-[#09090B]">
          {name}
        </p>
        <p className="mt-2 font-hand text-[1.05rem] text-[#475569]">{line}</p>
      </div>
    </div>
  );
}

/* ---------- the room ---------- */

export function CircleRoom({
  onNext,
}: {
  onNext: () => void;
}) {
  return (
    <section
      id="circle-room"
      className="room-light relative overflow-hidden"
      aria-label="Room 07 — The Circle. How does another person's reasoning differ from yours?"
    >
      {/* the white gallery wall */}
      <div aria-hidden className="absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #FFFFFF 0%, #FAFAFA 55%, #F6F5F1 100%)",
          }}
        />
        <div className="paper-grain opacity-60" />
        <div className="martin-grid opacity-40" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(120% 80% at 50% 0%, rgba(201,154,46,0.04), transparent 60%)",
          }}
        />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-6 md:px-14 py-20 md:py-28">
        {/* room marker + catalogue note */}
        <div className="flex items-start justify-between gap-8">
          <div>
            <p className="text-[0.58rem] uppercase tracking-[0.3em] text-[#475569]">
              Room 07
            </p>
            <p className="mt-1 font-serif italic text-[0.88rem] text-[#64748B]">
              The Circle — How does another&apos;s reasoning differ?
            </p>
          </div>
          <p className="text-right text-[0.55rem] uppercase tracking-[0.26em] leading-loose text-[#64748B]">
            <span className="block">SOCRATIS / ROOM 07</span>
            <span className="block">THE CIRCLE · 2026</span>
            <span className="block">AGGREGATED, ANONYMOUS</span>
          </p>
        </div>

        {/* live room badge + exhibit counter */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <span className="flex items-center gap-2.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-[0.58rem] uppercase tracking-[0.22em] text-[#09090B] shadow-sm">
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="live-ping absolute inline-flex h-full w-full rounded-full bg-[#5B9A6B]" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#5B9A6B]" />
            </span>
            Live installation · code {CIRCLE.code}
          </span>
          <span className="flex items-baseline gap-2 text-[0.62rem] uppercase tracking-[0.22em] text-[#475569]">
            <span className="font-newspaper font-black text-[1.15rem] text-[#09090B]">
              {CIRCLE.participants}
            </span>
            thinkers currently in room
          </span>
        </motion.div>

        {/* title */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8"
        >
          <h1 className="font-newspaper font-black text-[clamp(2.4rem,5.6vw,4.2rem)] leading-[0.95] text-[#09090B]">
            SOCRATIS CIRCLE
          </h1>
          <p className="mt-3 font-serif italic text-[clamp(1rem,2.2vw,1.25rem)] text-[#475569]">
            “Different conclusions. Shared humanity.”
          </p>
        </motion.div>

        {/* the convergence cover */}
        <motion.div
          initial={{ opacity: 0, scale: 0.995 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10"
        >
          <ConvergenceCover />
        </motion.div>

        {/* WHAT WE SHARE — pedestals */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16"
        >
          <SectionLabel>What we share — without realizing it</SectionLabel>
          <h2 className="mt-4 font-newspaper font-black text-[clamp(1.5rem,3.4vw,2.2rem)] text-[#09090B]">
            The values most of the room is protecting
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {CIRCLE.share.map((v) => (
              <Pedestal key={v} name={v} />
            ))}
          </div>
          <p className="mt-6 font-hand text-[1.2rem] text-[#64748B]" aria-hidden>
            {CIRCLE.sharedLine}
          </p>
        </motion.section>

        {/* THE DISAGREEMENT MAP */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-20"
        >
          <SectionLabel>Where reasoning diverges — the spatial canvas</SectionLabel>
          <h2 className="mt-4 font-newspaper font-black text-[clamp(1.5rem,3.4vw,2.2rem)] text-[#09090B]">
            Fifteen paths. One topic.
          </h2>
          <p className="mt-3 max-w-2xl text-[0.92rem] leading-relaxed text-[#475569]">
            Each anonymous reflection is a thread. They converge on the topic
            and diverge along four axes — institutional trust, perceived risk,
            evidence, and the values beneath the position.
          </p>
          <div className="mt-6">
            <DisagreementMap />
          </div>

          {/* the line + facilitator */}
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <div>
              <p className="font-serif italic text-[clamp(1.1rem,2.4vw,1.45rem)] leading-snug text-[#09090B]">
                “{CIRCLE.narrative}”
              </p>
              <p className="mt-4 text-[0.86rem] leading-relaxed text-[#64748B]">
                Disagreement does not necessarily mean different values.
                Sometimes it means different assumptions — and the map shows
                exactly where they part.
              </p>
            </div>
            <div className="border-l-2 border-[#C99A2E]/60 pl-6 self-start">
              <p className="text-[0.58rem] uppercase tracking-[0.28em] text-[#475569]">
                For the facilitator
              </p>
              <p className="mt-3 font-serif italic text-[1.05rem] leading-snug text-[#09090B]">
                {CIRCLE.facilitator}
              </p>
            </div>
          </div>
        </motion.section>

        {/* THE CIRCLE KIT — archival cards */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-20"
        >
          <SectionLabel>Offline — no technology required</SectionLabel>
          <h2 className="mt-4 font-newspaper font-black text-[clamp(1.5rem,3.4vw,2.2rem)] text-[#09090B]">
            The SOCRATIS Circle Kit
          </h2>
          <p className="mt-3 max-w-2xl text-[0.92rem] leading-relaxed text-[#475569]">
            A museum education kit, a philosophy notebook, archival material —
            the same reflection in any classroom, library, or youth workshop
            in the world. Six cards, one map.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {KIT_CARDS.map((c, i) => (
              <KitCard
                key={c.name}
                n={String(i + 1).padStart(2, "0")}
                name={c.name}
                line={c.line}
                color={KIT_COLORS[i % KIT_COLORS.length]}
              />
            ))}
          </div>

          {/* the reasoning map */}
          <div className="mt-8 border border-slate-200 bg-white px-6 py-7 shadow-sm">
            <SectionLabel>The reasoning map</SectionLabel>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3">
              {REASONING_MAP.map((step, i) => (
                <span key={step} className="flex items-center gap-4">
                  <span className="font-newspaper font-bold text-[clamp(1.15rem,2.6vw,1.6rem)] text-[#09090B]">
                    {step}
                  </span>
                  {i < REASONING_MAP.length - 1 && (
                    <span aria-hidden className="text-[#C99A2E] text-[0.95rem]">
                      ↓
                    </span>
                  )}
                </span>
              ))}
            </div>
            <p className="mt-4 text-[0.8rem] text-[#64748B] max-w-lg leading-relaxed">
              One position, walked backwards to the value underneath it — in a
              room, on paper, with other people.
            </p>
          </div>
        </motion.section>

        {/* close */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4 }}
          className="mt-20 flex flex-col items-center gap-6 text-center"
        >
          <p className="text-[0.56rem] uppercase tracking-[0.28em] text-[#64748B]">
            A soft room tone plays from the corner of the screen
          </p>
          <InkButton onClick={onNext} arrow>
            Leave the museum
          </InkButton>
        </motion.div>
      </div>
    </section>
  );
}
