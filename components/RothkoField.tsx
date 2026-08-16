"use client";

/* Rothko-inspired colour fields for the dark gallery.
   Large masses, soft boundaries, emotional colour relationships.
   Fields surface slowly, like pigment dissolving in the dark. */

interface Field {
  x: string;
  y: string;
  w: string;
  h: string;
  color: string;
  opacity: number;
  blur: number;
  delay: number;
  dur: number;
  rounded: string;
}

const FIELDS: Field[] = [
  {
    x: "-4%",
    y: "12%",
    w: "46%",
    h: "36%",
    color: "#2E3A5C",
    opacity: 0.3,
    blur: 110,
    delay: 0.6,
    dur: 32,
    rounded: "50% 50% 54% 46% / 58% 44% 56% 42%",
  },
  {
    x: "36%",
    y: "-10%",
    w: "42%",
    h: "32%",
    color: "#8A5A3B",
    opacity: 0.16,
    blur: 130,
    delay: 1.4,
    dur: 36,
    rounded: "46% 54% 44% 56% / 48% 52% 48% 52%",
  },
  {
    x: "50%",
    y: "40%",
    w: "40%",
    h: "38%",
    color: "#56618C",
    opacity: 0.17,
    blur: 120,
    delay: 2.1,
    dur: 40,
    rounded: "56% 44% 58% 42% / 44% 58% 42% 56%",
  },
  {
    x: "6%",
    y: "56%",
    w: "38%",
    h: "32%",
    color: "#8A3B4C",
    opacity: 0.14,
    blur: 115,
    delay: 2.8,
    dur: 34,
    rounded: "52% 48% 46% 54% / 54% 46% 56% 44%",
  },
  {
    x: "62%",
    y: "68%",
    w: "32%",
    h: "28%",
    color: "#7A7D6B",
    opacity: 0.1,
    blur: 105,
    delay: 3.4,
    dur: 38,
    rounded: "46% 54% 52% 48% / 52% 48% 58% 42%",
  },
];

/* A rarer, warmer composition — for the moments of insight */
const GOLD_FIELDS: Field[] = [
  {
    x: "10%",
    y: "18%",
    w: "40%",
    h: "34%",
    color: "#C89B5A",
    opacity: 0.13,
    blur: 120,
    delay: 0.4,
    dur: 34,
    rounded: "52% 48% 50% 50% / 54% 46% 54% 46%",
  },
  {
    x: "48%",
    y: "34%",
    w: "38%",
    h: "36%",
    color: "#2E3A5C",
    opacity: 0.24,
    blur: 125,
    delay: 1.2,
    dur: 38,
    rounded: "48% 52% 46% 54% / 50% 50% 48% 52%",
  },
  {
    x: "30%",
    y: "56%",
    w: "36%",
    h: "30%",
    color: "#8A3B4C",
    opacity: 0.11,
    blur: 110,
    delay: 2,
    dur: 36,
    rounded: "54% 46% 56% 44% / 46% 54% 44% 56%",
  },
];

/* The ivory rooms — soft, daylight fields */
const LIGHT_FIELDS: Field[] = [
  {
    x: "8%",
    y: "10%",
    w: "42%",
    h: "40%",
    color: "#D9C9A3",
    opacity: 0.32,
    blur: 130,
    delay: 0.5,
    dur: 36,
    rounded: "50% 50% 54% 46% / 56% 44% 54% 46%",
  },
  {
    x: "48%",
    y: "20%",
    w: "38%",
    h: "34%",
    color: "#C4B49A",
    opacity: 0.24,
    blur: 140,
    delay: 1.3,
    dur: 40,
    rounded: "46% 54% 46% 54% / 50% 50% 46% 54%",
  },
  {
    x: "30%",
    y: "52%",
    w: "44%",
    h: "36%",
    color: "#B8A48E",
    opacity: 0.18,
    blur: 150,
    delay: 2,
    dur: 38,
    rounded: "54% 46% 52% 48% / 46% 54% 52% 48%",
  },
  {
    x: "62%",
    y: "58%",
    w: "34%",
    h: "32%",
    color: "#A9B7C9",
    opacity: 0.16,
    blur: 130,
    delay: 2.7,
    dur: 42,
    rounded: "48% 52% 50% 50% / 54% 46% 48% 52%",
  },
];

export function RothkoField({
  className = "",
  dimmed = false,
  gold = false,
  light = false,
}: {
  className?: string;
  dimmed?: boolean;
  /** the warmer composition, for moments of insight */
  gold?: boolean;
  /** the ivory-room composition */
  light?: boolean;
}) {
  const fields = light ? LIGHT_FIELDS : gold ? GOLD_FIELDS : FIELDS;
  return (
    <div
      aria-hidden
      className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}
      style={{ opacity: dimmed ? 0.5 : 1 }}
    >
      {fields.map((f, i) => (
        <div
          key={i}
          className="absolute rothko-field breath"
          style={{
            left: f.x,
            top: f.y,
            width: f.w,
            height: f.h,
            borderRadius: f.rounded,
            background: f.color,
            filter: `blur(${f.blur}px)`,
            opacity: f.opacity,
            animationDelay: `${f.delay}s`,
            animationDuration: `${f.dur}s`,
            willChange: "transform, opacity",
          }}
        />
      ))}
    </div>
  );
}
