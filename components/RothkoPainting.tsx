"use client";

/* ------------------------------------------------------------------ */
/*  "LUMINOUS CONTRAST" — a study after Rothko                         */
/*  A procedural painting in the five colours of the palette:          */
/*    Deep Indigo #1B263B — dominant upper field                       */
/*    Lavender Haze #8A94A6 — transitional wash                         */
/*    Warm Ochre #D9A036 — the bridging stripe                         */
/*    Vibrant Sunflower #E5B22D — the glowing lower block              */
/*    Pale Cream #EAE3D2 — the feathered rim                           */
/*  Feathered edges, canvas grain, slow breathing. Nothing is an       */
/*  image — it is painted by the browser, and it lives.                */
/* ------------------------------------------------------------------ */

const NOISE_URI = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='240' height='240' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E")`;

export function RothkoPainting({
  className = "",
}: {
  className?: string;
}) {
  return (
    <figure
      className={`relative ${className}`}
      aria-label="A painting — Luminous Contrast, a study after Rothko. A deep indigo field above a glowing sunflower field, with a thin ochre seam between them."
    >
      {/* the frame — dark gallery moulding with a gold hairline */}
      <div
        className="relative bg-[#141821] p-3 md:p-4 shadow-[0_50px_120px_-40px_rgba(0,0,0,0.9)]"
        style={{
          border: "1px solid rgba(234,227,210,0.18)",
          outline: "1px solid rgba(217,160,54,0.35)",
          outlineOffset: "4px",
        }}
      >
        <div
          className="relative overflow-hidden"
          style={{ aspectRatio: "4 / 3" }}
        >
          {/* the canvas breathes as one body */}
          <div className="absolute inset-0 pigment-drift" aria-hidden>
            {/* lavender haze — the transitional wash behind the blocks */}
            <div
              className="absolute -inset-[6%]"
              style={{
                background:
                  "radial-gradient(52% 46% at 50% 42%, #8A94A6 0%, rgba(138,148,166,0.35) 46%, transparent 74%)",
                filter: "blur(26px)",
                opacity: 0.5,
              }}
            />
            {/* deep indigo — the dominant upper field */}
            <div
              className="absolute -inset-x-[4%] -top-[6%] h-[64%]"
              style={{
                background:
                  "linear-gradient(180deg, #1B263B 0%, #243250 68%, rgba(36,50,80,0.0) 100%)",
                filter: "blur(18px)",
                opacity: 0.96,
              }}
            />
            {/* warm ochre — the bridging stripe */}
            <div
              className="absolute left-[-6%] right-[-6%] h-[7%]"
              style={{
                top: "58.5%",
                background: "#D9A036",
                filter: "blur(10px)",
                opacity: 0.85,
                boxShadow: "0 0 60px 18px rgba(217,160,54,0.45)",
              }}
            />
            {/* vibrant sunflower — the dominant lower block, glowing */}
            <div
              className="absolute -inset-x-[4%] -bottom-[8%] h-[52%]"
              style={{
                background:
                  "radial-gradient(70% 90% at 50% 38%, #E5B22D 0%, #E5B22D 34%, rgba(229,178,45,0.35) 72%, transparent 100%)",
                filter: "blur(16px)",
                opacity: 0.98,
              }}
            />
            {/* pale cream — the feathered rim at the base */}
            <div
              className="absolute inset-x-0 bottom-0 h-[16%]"
              style={{
                background:
                  "linear-gradient(180deg, rgba(234,227,210,0) 0%, rgba(234,227,210,0.65) 58%, #EAE3D2 100%)",
                filter: "blur(5px)",
              }}
            />
            {/* an ink shadow where the two fields meet */}
            <div
              className="absolute left-0 right-0 h-[6%]"
              style={{
                top: "60%",
                background:
                  "linear-gradient(180deg, transparent, rgba(20,24,33,0.55), transparent)",
                filter: "blur(9px)",
                opacity: 0.6,
              }}
            />
          </div>

          {/* canvas tooth */}
          <div
            aria-hidden
            className="absolute inset-0 mix-blend-multiply opacity-[0.14]"
            style={{ backgroundImage: NOISE_URI, backgroundSize: "240px 240px" }}
          />
          <div
            aria-hidden
            className="absolute inset-0 mix-blend-screen opacity-[0.05]"
            style={{ backgroundImage: NOISE_URI, backgroundSize: "240px 240px" }}
          />
          {/* vertical brush strokes, barely there */}
          <div
            aria-hidden
            className="absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(90deg, rgba(10,12,18,0.9) 0px, rgba(10,12,18,0.9) 1px, transparent 1px, transparent 7px)",
            }}
          />
          {/* the room's light falling on the glass */}
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(70% 55% at 50% 30%, rgba(255,255,255,0.09), transparent 60%)",
            }}
          />
          {/* glass edge vignette */}
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              boxShadow:
                "inset 0 0 60px rgba(6,8,12,0.55), inset 0 0 6px rgba(6,8,12,0.5)",
            }}
          />
        </div>
      </div>

      {/* the plaque beside the artwork */}
      <figcaption className="mt-4 flex items-baseline justify-between gap-6 border-t border-ink-line/60 pt-3">
        <p className="text-[0.56rem] uppercase tracking-[0.28em] leading-loose text-ink-faint">
          <span className="block">SOCRATIS — STUDY AFTER ROTHKO</span>
          <span className="block">&ldquo;LUMINOUS CONTRAST&rdquo; · 2026</span>
        </p>
        <p className="font-hand text-[1.05rem] text-ink-faint whitespace-nowrap">
          look again, slowly
        </p>
      </figcaption>
    </figure>
  );
}
