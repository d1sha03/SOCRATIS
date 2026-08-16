"use client";

/* ------------------------------------------------------------------ */
/*  GALLERY ROOM — the unit of the Museum of Thinking.                 */
/*  Every screen is a room: a theme (dark exhibition or ivory room),   */
/*  a room number and title, catalogue notes, and the artwork wall.    */
/* ------------------------------------------------------------------ */

import { motion } from "framer-motion";
import { RothkoField } from "@/components/RothkoField";

interface RoomMeta {
  n: string;
  title: string;
  question?: string;
}

export function GalleryRoom({
  theme = "dark",
  room,
  note,
  children,
  className = "",
  showCorners = true,
}: {
  theme?: "dark" | "light";
  room: RoomMeta;
  note?: string[];
  children: React.ReactNode;
  className?: string;
  showCorners?: boolean;
}) {
  const isLight = theme === "light";
  return (
    <section
      className={`relative min-h-screen overflow-hidden ${
        isLight ? "room-light" : "room-dark"
      } ${className}`}
      aria-label={`Room ${room.n} — ${room.title}`}
    >
      {/* the wall */}
      {isLight && (
        <div aria-hidden className="absolute inset-0">
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(120% 90% at 50% 0%, #F7F4EC 0%, #F3F0E8 52%, #ECE6D8 100%)",
            }}
          />
          <div className="paper-grain" />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(55% 40% at 78% 16%, rgba(200,155,90,0.10), transparent 70%)," +
                "radial-gradient(45% 38% at 16% 62%, rgba(168,130,100,0.08), transparent 70%)," +
                "radial-gradient(50% 42% at 60% 85%, rgba(122,96,120,0.06), transparent 72%)",
            }}
          />
          <RothkoField light className="opacity-60" />
        </div>
      )}

      {/* museum frame corners */}
      {showCorners && (
        <div aria-hidden className="pointer-events-none absolute inset-6 md:inset-8 hidden sm:block">
          <span className="absolute top-0 left-0 w-6 h-6 border-t border-l border-gold-seam/30" />
          <span className="absolute top-0 right-0 w-6 h-6 border-t border-r border-gold-seam/30" />
          <span className="absolute bottom-0 left-0 w-6 h-6 border-b border-l border-gold-seam/30" />
          <span className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-gold-seam/30" />
        </div>
      )}

      {/* room marker, top-left */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.2 }}
        className="absolute top-6 md:top-8 left-6 md:left-10 z-10 pointer-events-none"
      >
        <p className="text-[0.58rem] uppercase tracking-[0.3em] text-ink-faint">
          Room {room.n}
        </p>
        <p className="mt-1 font-serif italic text-[0.85rem] text-ink-soft/80">
          {room.title}
          {room.question && <span className="text-ink-faint"> — {room.question}</span>}
        </p>
      </motion.div>

      {/* catalogue note, top-right */}
      {note && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="absolute top-6 md:top-8 right-6 md:right-10 z-10 text-right pointer-events-none"
        >
          <p className="text-[0.55rem] uppercase tracking-[0.26em] leading-loose text-ink-muted">
            {note.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </p>
        </motion.div>
      )}

      {children}
    </section>
  );
}
