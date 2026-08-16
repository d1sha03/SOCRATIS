"use client";

/* A whisper of a custom cursor — a small chalk point that lags a few
   frames behind the pointer, opening into a gold ring over interactive
   things. Fine pointers only; touch and reduced-motion users get the
   native cursor. The native cursor is hidden, so nothing is duplicated. */

import { useEffect, useRef, useState } from "react";

export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    setEnabled(true);
    document.body.classList.add("museum-cursor");

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const target = { x: pos.x, y: pos.y };
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
    };
    const onOver = (e: PointerEvent) => {
      const t = e.target as HTMLElement | null;
      const interactive = !!t?.closest(
        "a, button, [role='button'], input, textarea, label, [tabindex]",
      );
      if (ringRef.current) {
        ringRef.current.style.opacity = interactive ? "1" : "0";
        ringRef.current.style.width = interactive ? "26px" : "18px";
        ringRef.current.style.height = interactive ? "26px" : "18px";
      }
    };
    const onDown = () => {
      if (dotRef.current) dotRef.current.style.transform = "scale(0.55)";
    };
    const onUp = () => {
      if (dotRef.current) dotRef.current.style.transform = "scale(1)";
    };

    const loop = () => {
      pos.x += (target.x - pos.x) * 0.22;
      pos.y += (target.y - pos.y) * 0.22;
      if (dotRef.current)
        dotRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`;
      if (ringRef.current)
        ringRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.body.classList.remove("museum-cursor");
    };
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden className="fixed inset-0 z-[90] pointer-events-none">
      <div
        ref={dotRef}
        className="absolute top-0 left-0 w-[5px] h-[5px] rounded-full"
        style={{
          background: "rgb(var(--ink))",
          opacity: 0.85,
          willChange: "transform",
        }}
      />
      <div
        ref={ringRef}
        className="absolute top-0 left-0 rounded-full border"
        style={{
          width: 18,
          height: 18,
          borderColor: "rgb(var(--gold) / 0.8)",
          opacity: 0,
          transition: "opacity 0.4s ease, width 0.4s ease, height 0.4s ease",
          willChange: "transform, opacity",
        }}
      />
    </div>
  );
}
