"use client";

/* ------------------------------------------------------------------ */
/*  THE MUSEUM OF THINKING — the landing.                              */
/*  An entrance hall: a breathing field, one statement, and a map      */
/*  of the seven rooms. It never explains; it invites.                 */
/* ------------------------------------------------------------------ */

import Link from "next/link";
import { motion } from "framer-motion";
import { InkButton } from "@/components/InkButton";
import { RothkoPainting } from "@/components/RothkoPainting";
import { NewspaperSheet } from "@/components/NewspaperSheet";
import { MuseumFloorPlan } from "@/components/MuseumFloorPlan";

const NOISE_URI = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.78' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='240' height='240' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E")`;

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export default function Landing() {
  return (
    <main>
      {/* gallery signage */}
      <header className="fixed top-0 inset-x-0 z-40 bg-gallery/85 backdrop-blur-[2px] px-6 md:px-10 py-5 flex items-center justify-between border-b border-ink-line/60">
        <Link
          href="/"
          className="font-serif text-[1.1rem] tracking-[0.3em] text-ink"
        >
          SOCRATIS
        </Link>
        <nav
          aria-label="Gallery floor plan"
          className="flex items-center gap-6 md:gap-9"
        >
          <Link
            href="/reflection"
            className="text-[0.6rem] uppercase tracking-wide2 text-ink-faint hover:text-gold transition-colors duration-500"
          >
            Reflect
          </Link>
          <Link
            href="#museum"
            className="text-[0.6rem] uppercase tracking-wide2 text-ink-faint hover:text-gold transition-colors duration-500"
          >
            Museum
          </Link>
          <Link
            href="/collective"
            className="text-[0.6rem] uppercase tracking-wide2 text-ink-faint hover:text-gold transition-colors duration-500"
          >
            Circle
          </Link>
        </nav>
      </header>

      {/* ---------------- THE ENTRANCE HALL ---------------- */}
      <section className="relative min-h-[100svh] flex flex-col overflow-hidden">
        {/* the gallery wall — deep indigo, painted not filled */}
        <div aria-hidden className="absolute inset-0">
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(130% 100% at 50% 0%, #1B263B 0%, #161D2C 48%, #10141F 100%)",
            }}
          />
          <div
            className="absolute inset-0 mix-blend-screen opacity-[0.05]"
            style={{ backgroundImage: NOISE_URI, backgroundSize: "260px 260px" }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(58% 42% at 50% 20%, rgba(217,160,54,0.07), transparent 70%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(120% 100% at 50% 42%, transparent 52%, rgba(6,8,13,0.6) 100%)",
            }}
          />
        </div>

        {/* the wall holds the painting and the newspaper side by side */}
        <div className="relative flex-1 grid lg:grid-cols-[1.02fr_0.98fr] gap-10 lg:gap-14 items-center px-6 md:px-12 lg:px-16 pt-28 lg:pt-24 pb-16 max-w-[1400px] mx-auto w-full">
          {/* the broadsheet, hung left */}
          <div className="order-2 lg:order-1 lg:pr-2">
            <NewspaperSheet onBegin={() => (window.location.href = "/reflection")} />
          </div>

          {/* the painting, hung right */}
          <div className="order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 2.4, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <RothkoPainting className="max-w-2xl mx-auto w-full" />
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, delay: 3.4 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 text-ink-faint"
          aria-hidden
        >
          <span className="block text-[0.8rem] tracking-[0.3em]">↓</span>
        </motion.div>
      </section>

      {/* ---------------- THE MUSEUM — LIVE FLOOR PLAN ---------------- */}
      <MuseumFloorPlan />

      {/* ---------------- THE IDEA ---------------- */}
      <section className="relative px-6 md:px-20 py-28 md:py-40 border-t border-ink-line">
        <div className="max-w-3xl">
          <motion.p {...reveal()} className="eyebrow">
            The idea
          </motion.p>
          <motion.h2
            {...reveal(0.1)}
            className="mt-8 font-serif font-light text-[clamp(2rem,4.8vw,3.4rem)] leading-[1.1] text-ink"
          >
            AI shouldn&apos;t think for us.
            <br />
            <span className="italic text-gold">
              It should help us understand our own thinking.
            </span>
          </motion.h2>
          <motion.div
            {...reveal(0.25)}
            className="mt-10 space-y-6 text-ink-soft text-[1rem] leading-relaxed max-w-xl"
          >
            <p>
              As AI becomes better at persuasion, the deepest danger is not
              misinformation — it is cognitive capture: the quiet outsourcing
              of judgment itself.
            </p>
            <p>
              SOCRATIS is a dialectic mirror. It introduces productive
              friction — it slows you down, shows you what you believe and
              why, and lets you decide. It never answers for you. It makes
              your reasoning visible, so that you — not an algorithm — remain
              the authority over your own judgment.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ---------------- THE CIRCLE ---------------- */}
      <section className="relative px-6 md:px-20 py-28 md:py-40 border-t border-ink-line">
        <div className="max-w-3xl">
          <motion.p {...reveal()} className="eyebrow">
            Room 07 — the circle
          </motion.p>
          <motion.h2
            {...reveal(0.1)}
            className="mt-8 font-serif font-light text-[clamp(2rem,4.8vw,3.4rem)] leading-[1.1] text-ink"
          >
            Different conclusions.
            <br />
            <span className="italic text-gold">Shared humanity.</span>
          </motion.h2>
          <motion.p
            {...reveal(0.2)}
            className="mt-8 font-serif italic text-[clamp(1.1rem,2.6vw,1.5rem)] text-ink-soft leading-relaxed max-w-2xl"
          >
            SOCRATIS maps the architecture of disagreement — not the winners
            of disagreement. A classroom can argue about the structure of
            thinking, never the identity of the thinker.
          </motion.p>
          <motion.div {...reveal(0.3)} className="mt-12">
            <Link href="/collective">
              <InkButton variant="ghost" arrow>
                Enter the circle
              </InkButton>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ---------------- THE UNESCO PRINCIPLE ---------------- */}
      <section className="relative px-6 md:px-20 py-32 md:py-44 border-t border-ink-line">
        <div className="max-w-3xl mx-auto text-center">
          <motion.p {...reveal()} className="eyebrow">
            The principle we build on
          </motion.p>
          <motion.blockquote
            {...reveal(0.15)}
            className="mt-10 font-serif font-light text-[clamp(1.4rem,3.8vw,2.5rem)] leading-[1.25] text-ink"
          >
            “Media and Information Literacy is not only knowing whether
            information is true. It is understanding how we form judgments in
            the first place.”
          </motion.blockquote>
          <motion.p
            {...reveal(0.3)}
            className="mt-10 text-[0.66rem] uppercase tracking-wide2 text-ink-faint"
          >
            Teach people <span className="text-ink">HOW</span> to think — not{" "}
            <span className="text-ink">WHAT</span> to think.
          </motion.p>
          <motion.div
            {...reveal(0.4)}
            className="mt-14 flex flex-wrap items-center justify-center gap-6"
          >
            <Link href="/reflection">
              <InkButton variant="solid" arrow>
                Begin a reflection
              </InkButton>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ---------------- COLOPHON ---------------- */}
      <footer className="px-6 md:px-10 py-10 border-t border-ink-line flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <p className="font-serif text-[0.9rem] tracking-[0.28em] text-ink">
          SOCRATIS
        </p>
        <p className="text-[0.66rem] text-ink-faint max-w-md leading-relaxed">
          The Museum of Thinking. A prototype for the UNESCO Youth MIL
          Innovation Competition. AI can assist your thinking without
          becoming the authority over it.
        </p>
        <p className="text-[0.56rem] uppercase tracking-wide2 text-ink-faint">
          Don&apos;t outsource your judgment. Understand it.
        </p>
      </footer>
    </main>
  );
}
