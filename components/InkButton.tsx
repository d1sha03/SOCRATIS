"use client";

/* The gallery control — not a SaaS button.
   A thin line that slowly extends on hover, text that shifts a millimetre.
   Gold behaves as light, never as decoration. */

import { forwardRef } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface InkButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "gold" | "ghost" | "solid" | "paper";
  size?: "lg" | "md";
  arrow?: boolean;
}

const VARIANTS = {
  gold:
    "text-gold border border-gold/45 hover:border-gold hover:bg-gold/[0.06] hover:shadow-[0_0_30px_-8px_rgba(230,184,92,0.35)]",
  ghost:
    "text-ink-faint hover:text-ink border border-transparent hover:border-ink-line",
  solid:
    "text-gallery-deep bg-gold border border-gold hover:bg-ochre hover:border-ochre",
  paper:
    "text-[#1B263B] border border-[#1B263B]/50 hover:bg-[#1B263B] hover:text-[#EAE3D2] hover:border-[#1B263B]",
} as const;

const SIZES = {
  lg: "px-10 py-4 text-[0.7rem]",
  md: "px-7 py-3 text-[0.66rem]",
} as const;

export const InkButton = forwardRef<HTMLButtonElement, InkButtonProps>(
  function InkButton(
    { variant = "gold", size = "lg", arrow = false, className = "", children, ...rest },
    ref,
  ) {
    const reduce = useReducedMotion();
    return (
      <motion.button
        ref={ref}
        whileTap={reduce ? undefined : { scale: 0.985 }}
        className={[
          "group relative inline-flex items-center justify-center gap-3 uppercase tracking-wide2",
          "transition-colors duration-700 ease-slow cursor-pointer select-none",
          VARIANTS[variant],
          SIZES[size],
          className,
        ].join(" ")}
        {...(rest as object)}
      >
        <span className="relative z-10 transition-transform duration-700 ease-slow group-hover:translate-x-0.5">
          {children}
        </span>
        {arrow && (
          <span
            aria-hidden
            className="relative z-10 inline-block transition-transform duration-700 ease-slow group-hover:translate-x-1"
          >
            →
          </span>
        )}
      </motion.button>
    );
  },
);
