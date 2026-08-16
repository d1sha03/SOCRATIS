/* A dark painted gallery wall. Five layers: the indigo ground,
   canvas grain, a soft spotlight, pigment blooms, and a vignette.
   All procedural — no images, no noise on top of meaning. */

const NOISE_URI = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='260' height='260'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.78' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='260' height='260' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E")`;

export function TextureBackground() {
  return (
    <div aria-hidden className="fixed inset-0 -z-10 pointer-events-none">
      {/* 1 — the indigo ground, painted not filled */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(130% 100% at 50% 0%, #202636 0%, #1A1E29 46%, #161A24 82%, #13161F 100%)",
        }}
      />
      {/* 2 — canvas grain, like tooth under pigment */}
      <div
        className="absolute inset-0 mix-blend-screen opacity-[0.05]"
        style={{ backgroundImage: NOISE_URI, backgroundSize: "260px 260px" }}
      />
      <div
        className="absolute inset-0 mix-blend-multiply opacity-[0.22]"
        style={{ backgroundImage: NOISE_URI, backgroundSize: "260px 260px" }}
      />
      {/* 3 — a gallery spotlight falling from above */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(62% 44% at 50% 22%, rgba(230,184,92,0.055), transparent 68%)",
        }}
      />
      {/* 4 — pigment blooms, barely-there */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(46% 38% at 18% 30%, rgba(138,90,59,0.07), transparent 70%)," +
            "radial-gradient(40% 34% at 84% 62%, rgba(86,97,140,0.06), transparent 70%)," +
            "radial-gradient(34% 30% at 70% 18%, rgba(138,59,76,0.05), transparent 72%)",
        }}
      />
      {/* 5 — the room darkens toward its edges */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 100% at 50% 42%, transparent 55%, rgba(8,10,15,0.5) 100%)",
        }}
      />
    </div>
  );
}
