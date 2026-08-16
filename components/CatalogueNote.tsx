/* Tiny museum catalogue details — like the caption card beside an artwork.
   "SOCRATIS / BELIEF ATLAS / STUDY 03 — 2026 — DIGITAL, INTERACTIVE"
   Subtle. Never a gimmick. */

export function CatalogueNote({
  lines,
  className = "",
}: {
  lines: string[];
  className?: string;
}) {
  return (
    <p
      className={`text-[0.58rem] uppercase tracking-[0.26em] leading-loose text-ink-muted ${className}`}
    >
      {lines.map((l) => (
        <span key={l} className="block">
          {l}
        </span>
      ))}
    </p>
  );
}
