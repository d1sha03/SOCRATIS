"use client";

/* ------------------------------------------------------------------ */
/*  THE MUSEUM — LIVE FLOOR PLAN                                       */
/*  A white gallery hall: seven rooms hung like framed works, each     */
/*  with its own abstract gradient cover, a live pulse, and a quiet    */
/*  lift on hover. The eighth cell is the entrance portal.             */
/* ------------------------------------------------------------------ */

import Link from "next/link";
import { motion } from "framer-motion";
import { ROOMS } from "@/lib/types";

const NOISE_URI = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='240' height='240' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E")`;

/* the live gallery — deterministic, populated, never empty */
const LIVE: Record<string, { status: string; label: string }> = {
  question: { status: "Live", label: "12 reflecting" },
  cooling: { status: "Live", label: "8 pausing" },
  mirror: { status: "Active", label: "5 mirroring" },
  atlas: { status: "Live", label: "6 forming" },
  fracture: { status: "Today", label: "4 resolved" },
  charter: { status: "Today", label: "31 written" },
  circle: { status: "Open", label: "3 circles" },
};

/* ---------- the cover artworks — one abstract gradient per room ---------- */

function CoverArt({ id }: { id: string }) {
  const common = "absolute inset-0";
  switch (id) {
    case "question":
      return (
        <>
          <div
            className={common}
            style={{
              background:
                "linear-gradient(180deg, #1B263B 0%, #34395C 55%, #6B5B8E 100%)",
            }}
          />
          <div
            className={common}
            style={{
              background:
                "radial-gradient(55% 45% at 72% 20%, rgba(217,160,54,0.22), transparent 70%)",
            }}
          />
          <div
            className={common}
            style={{
              background:
                "radial-gradient(60% 50% at 28% 72%, rgba(138,148,166,0.3), transparent 72%)",
            }}
          />
        </>
      );
    case "cooling":
      return (
        <>
          <div
            className={common}
            style={{
              background:
                "linear-gradient(180deg, #A8B8A2 0%, #C9CDB6 52%, #E3D9C0 100%)",
            }}
          />
          <div
            className={common}
            style={{
              background:
                "radial-gradient(50% 42% at 50% 30%, rgba(246,243,234,0.6), transparent 72%)",
            }}
          />
          <div
            className={common}
            style={{
              background:
                "radial-gradient(45% 40% at 22% 80%, rgba(107,112,92,0.28), transparent 70%)",
            }}
          />
        </>
      );
    case "mirror":
      return (
        <>
          <div
            className={common}
            style={{
              background:
                "linear-gradient(160deg, #F4F2ED 0%, #DCDEE2 52%, #B9C0C9 100%)",
            }}
          />
          <div
            className={common}
            style={{
              background:
                "radial-gradient(55% 48% at 50% 46%, rgba(255,255,255,0.85), transparent 68%)",
            }}
          />
          <div
            className={`${common} shine-sweep`}
            style={{
              background:
                "linear-gradient(115deg, transparent 32%, rgba(255,255,255,0.9) 48%, transparent 62%)",
            }}
          />
        </>
      );
    case "atlas":
      return (
        <>
          <div
            className={common}
            style={{
              background:
                "linear-gradient(160deg, #E8A187 0%, #E5B22D 60%, #EAC978 100%)",
            }}
          />
          <div
            className={common}
            style={{
              background:
                "radial-gradient(60% 55% at 30% 30%, rgba(255,247,230,0.55), transparent 70%)",
            }}
          />
          <div
            className={`${common} opacity-40`}
            style={{
              backgroundImage:
                "repeating-linear-gradient(0deg, rgba(27,38,59,0.14) 0 1px, transparent 1px 28px)," +
                "repeating-linear-gradient(90deg, rgba(27,38,59,0.14) 0 1px, transparent 1px 28px)",
            }}
          />
        </>
      );
    case "fracture":
      return (
        <>
          <div
            className={common}
            style={{
              background:
                "linear-gradient(165deg, #2F3440 0%, #3E2A3C 48%, #7A2E4A 100%)",
            }}
          />
          <div
            className={common}
            style={{
              background:
                "radial-gradient(42% 34% at 50% 50%, rgba(212,175,55,0.2), transparent 70%)",
            }}
          />
          {/* the kintsugi seam — the crack where understanding begins */}
          <div
            aria-hidden
            className="absolute left-[-14%] right-[-14%] top-1/2 h-[3px] bg-[#D4AF37]"
            style={{
              transform: "rotate(-24deg)",
              boxShadow: "0 0 28px rgba(212,175,55,0.85)",
            }}
          />
          <div
            aria-hidden
            className="absolute left-[38%] top-1/2 h-[2px] w-[24%] bg-[#D4AF37]"
            style={{
              transform: "rotate(-24deg) translateY(16px)",
              boxShadow: "0 0 18px rgba(212,175,55,0.6)",
            }}
          />
        </>
      );
    case "charter":
      return (
        <>
          <div
            className={common}
            style={{
              background:
                "linear-gradient(180deg, #F5ECD8 0%, #EADFC4 55%, #E3D3B4 100%)",
            }}
          />
          <div
            className={common}
            style={{
              background:
                "radial-gradient(58% 48% at 66% 26%, rgba(200,155,90,0.4), transparent 70%)",
            }}
          />
          <div
            className={common}
            style={{
              background:
                "radial-gradient(40% 36% at 30% 78%, rgba(255,250,238,0.8), transparent 70%)",
            }}
          />
        </>
      );
    case "circle":
      return (
        <>
          <div className={common} style={{ background: "#FAF8F2" }} />
          <div
            className={common}
            style={{
              background:
                "radial-gradient(42% 42% at 28% 28%, rgba(127,182,178,0.6), transparent 70%)",
            }}
          />
          <div
            className={common}
            style={{
              background:
                "radial-gradient(42% 42% at 72% 40%, rgba(217,138,150,0.55), transparent 70%)",
            }}
          />
          <div
            className={common}
            style={{
              background:
                "radial-gradient(42% 42% at 50% 78%, rgba(229,178,45,0.55), transparent 70%)",
            }}
          />
          <div
            className={common}
            style={{
              background:
                "radial-gradient(30% 26% at 50% 50%, rgba(255,255,255,0.9), transparent 70%)",
            }}
          />
        </>
      );
    default:
      return <div className={common} style={{ background: "#E5E2DA" }} />;
  }
}

/* ---------- the room card ---------- */

function RoomCard({ id, n, title, question, index }: {
  id: string;
  n: string;
  title: string;
  question: string;
  index: number;
}) {
  const live = LIVE[id] ?? { status: "Live", label: "occupied" };
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 1, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        href="/reflection"
        aria-label={`Room ${n} — ${title}. ${question}. Live: ${live.label}. Enter the museum.`}
        className="group flex h-full flex-col overflow-hidden rounded-[2px] border border-[#E6E2D8] bg-white shadow-[0_10px_30px_-20px_rgba(27,38,59,0.28)] transition-all duration-700 ease-slow hover:-translate-y-1.5 hover:border-[#D9D2C0] hover:shadow-[0_28px_60px_-28px_rgba(27,38,59,0.42)]"
      >
        {/* the cover — framed artwork */}
        <div className="relative overflow-hidden" style={{ aspectRatio: "4 / 5" }}>
          <div
            aria-hidden
            className="absolute inset-0 transition-transform duration-[1400ms] ease-slow group-hover:scale-[1.05]"
          >
            <div className="absolute inset-0 pigment-drift" style={{ animationDuration: "26s" }}>
              <CoverArt id={id} />
              {/* canvas tooth */}
              <div
                className="absolute inset-0 mix-blend-multiply opacity-[0.08]"
                style={{ backgroundImage: NOISE_URI, backgroundSize: "220px 220px" }}
              />
              {/* room light falling on the glass */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(70% 55% at 50% 26%, rgba(255,255,255,0.12), transparent 62%)",
                }}
              />
              {/* glass vignette */}
              <div
                className="absolute inset-0"
                style={{ boxShadow: "inset 0 0 44px rgba(6,8,12,0.4)" }}
              />
              {/* hover illumination */}
              <div
                className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-45"
                style={{
                  background:
                    "radial-gradient(60% 55% at 50% 40%, rgba(255,255,255,0.5), transparent 70%)",
                }}
              />
            </div>
          </div>

          {/* the live badge */}
          <span className="absolute right-3 top-3 flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-[0.54rem] uppercase tracking-[0.2em] text-[#1B263B] shadow-sm backdrop-blur-[2px]">
            <span className="relative flex h-1.5 w-1.5" aria-hidden>
              <span className="live-ping absolute inline-flex h-full w-full rounded-full bg-[#5B9A6B]" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#5B9A6B]" />
            </span>
            {live.status} — {live.label}
          </span>
        </div>

        {/* the plaque */}
        <div className="flex flex-1 flex-col border-t border-[#EDEAE0] px-5 py-4">
          <div className="flex items-baseline justify-between gap-3">
            <p className="font-newspaper font-black text-[1.02rem] leading-tight text-[#1B263B] transition-colors duration-500 group-hover:text-[#7A5822]">
              {title}
            </p>
            <span className="font-serif italic text-[0.78rem] text-[#5C6378]">
              {n}
            </span>
          </div>
          <p className="mt-1 font-serif italic text-[0.88rem] leading-snug text-[#6E748A]">
            {question}
          </p>
          <span
            aria-hidden
            className="mt-3 block h-px w-0 bg-[#7A5822]/70 transition-all duration-700 group-hover:w-full"
          />
        </div>
      </Link>
    </motion.div>
  );
}

/* ---------- the entrance portal — the eighth cell ---------- */

function EnterPortal() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        href="/reflection"
        aria-label="Enter the museum — begin a reflection"
        className="group relative flex h-full min-h-[320px] flex-col items-center justify-center overflow-hidden rounded-[2px] border border-[#1B263B]/20 bg-[#1B263B] px-6 py-10 text-center shadow-[0_10px_30px_-20px_rgba(27,38,59,0.4)] transition-all duration-700 ease-slow hover:-translate-y-1.5 hover:shadow-[0_28px_60px_-28px_rgba(27,38,59,0.55)]"
      >
        {/* a faint field behind the portal */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-60 transition-opacity duration-700 group-hover:opacity-90"
          style={{
            background:
              "radial-gradient(70% 60% at 50% 34%, rgba(217,160,54,0.22), transparent 70%)," +
              "radial-gradient(60% 55% at 50% 78%, rgba(138,148,166,0.16), transparent 70%)",
          }}
        />
        <div
          aria-hidden
          className="absolute inset-0 mix-blend-screen opacity-[0.06]"
          style={{ backgroundImage: NOISE_URI, backgroundSize: "220px 220px" }}
        />
        {/* a slow gold ring */}
        <span
          aria-hidden
          className="absolute h-36 w-36 rounded-full border border-[#D4AF37]/40 transition-transform duration-[1600ms] ease-slow group-hover:scale-110"
        />
        <span
          aria-hidden
          className="absolute h-36 w-36 rounded-full border border-[#D4AF37]/20 transition-transform duration-[1600ms] ease-slow group-hover:scale-90"
        />
        <div className="relative">
          <p className="text-[0.56rem] uppercase tracking-[0.3em] text-[#EAE3D2]/70">
            You are here
          </p>
          <p className="mt-4 font-newspaper font-black text-[clamp(1.4rem,2.6vw,1.9rem)] leading-tight text-[#EAE3D2]">
            ENTER
            <br />
            THE MUSEUM
          </p>
          <p className="mt-3 font-serif italic text-[0.9rem] text-[#8A94A6]">
            step into Room 01
          </p>
          <span
            aria-hidden
            className="mt-5 inline-block text-[1.2rem] text-[#D9A036] transition-transform duration-700 group-hover:translate-x-1.5"
          >
            →
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

/* ---------- the hall ---------- */

export function MuseumFloorPlan() {
  return (
    <section
      id="museum"
      className="room-light relative overflow-hidden"
      aria-label="The museum — live floor plan"
    >
      {/* the white gallery wall */}
      <div aria-hidden className="absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #FCFCFA 0%, #FAFAF8 55%, #F5F4EF 100%)",
          }}
        />
        <div className="paper-grain opacity-60" />
        <div className="martin-grid opacity-50" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(120% 80% at 50% 0%, rgba(217,160,54,0.05), transparent 60%)",
          }}
        />
      </div>

      <div className="relative px-6 md:px-20 py-24 md:py-36">
        {/* hall signage */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <div className="flex items-center gap-3">
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="live-ping absolute inline-flex h-full w-full rounded-full bg-[#5B9A6B]" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#5B9A6B]" />
            </span>
            <p className="text-[0.58rem] uppercase tracking-[0.3em] text-[#6E748A]">
              The museum is open — 31 reflections today
            </p>
          </div>
          <div className="mt-4 space-y-[3px] max-w-md">
            <div className="h-[3px] w-full bg-[#1B263B]/70" />
            <div className="h-px w-full bg-[#1B263B]/30" />
          </div>
          <h2 className="mt-6 font-newspaper font-black text-[clamp(1.9rem,4.6vw,3.2rem)] leading-[1.02] text-[#1B263B]">
            Seven rooms.
            <br />
            One anatomy of a belief.
          </h2>
          <p className="mt-5 font-serif italic text-[1.02rem] text-[#6E748A] max-w-xl leading-relaxed">
            Every room is occupied — each visitor reflecting alone, in their
            own time. Walk the hall. Step into whichever room calls to you.
          </p>
        </motion.div>

        {/* the hall — seven framed rooms + the entrance portal */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {ROOMS.map((r, i) => (
            <RoomCard
              key={r.id}
              id={r.id}
              n={r.n}
              title={r.title}
              question={r.question}
              index={i}
            />
          ))}
          <EnterPortal />
        </div>

        {/* hall footnote */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, delay: 0.4 }}
          className="mt-12 text-center text-[0.56rem] uppercase tracking-[0.28em] text-[#5C6378]"
        >
          Room tone — a soft ambience — is available in the corner of the
          screen
        </motion.p>
      </div>
    </section>
  );
}
