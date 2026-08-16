# SOCRATIS — System Overview & Architecture Summary

> **SOCRATIS — The Museum of Thinking** is a minimal, gallery-inspired
> dialectic mirror that helps people deconstruct their judgment, uncover
> underlying assumptions, and explore the architecture of disagreement —
> without cognitive capture or algorithmic bias.

**Tagline:** *Don't outsource your judgment. Understand it.*

**One-line vision:** An AI that doesn't give you answers — it gives you
better questions, and makes your reasoning visible as an artwork.

---

## Project Vision

As AI becomes more persuasive, the deepest danger is not misinformation —
it is **cognitive capture**: the quiet outsourcing of judgment itself.
SOCRATIS introduces **productive friction**. It slows the visitor down,
shows them what they believe and why, surfaces assumptions worth
examining, and never tells them what to think. **The user remains the
authority over their own judgment.**

The central product metaphor is **the Museum of Thinking**: the user's
reasoning is not displayed as a dashboard — it becomes an artwork. The
judge should feel they walked into a quiet gallery, answered a few
questions, watched the painting change, and realised the painting was
their reasoning.

---

## 1. Core Visual Aesthetic & Theme

### Museum Gallery Atmosphere
- Built on a clean white / light-gray canvas (`#FFFFFF` / `#FAFAFA`)
  for the gallery halls, alternating with the **dark exhibition rooms**
  (`#1B263B` deep indigo, `#252B3A` contemplative grey) — like walking
  between rooms of a physical museum.
- Materiality everywhere: procedural canvas grain, paper fibres, pigment
  blooms, a soft gallery spotlight, and an Agnes Martin grid at ~0.2
  opacity. Nothing is an image; everything is CSS/SVG.

### The Palette (Rothko's Luminous Contrast)
- **Deep Indigo** `#1B263B` — dominant upper field / dark rooms
- **Lavender Haze** `#8A94A6` — transitional washes
- **Warm Ochre** `#D9A036` — the bridging stripe
- **Vibrant Sunflower** `#E5B22D` — glowing lower blocks
- **Pale Cream** `#EAE3D2` — feathered rims, newspaper paper
- Muted slate `#64748B` / `#475569` for metadata on white; crisp black
  `#09090B` for statements.

### Abstract Gradient Cover Blocks
Each room has a high-aspect-ratio, Rothko-inspired abstract
gradient/artwork matching its philosophical theme: deep twilight blues,
Kintsugi gold seams, iridescent chrome, coral-and-amber geometry,
sun-drenched ochre, and intersecting cyan/rose/amber radials.

### Live Room Motion & Spatial Depth
- **Live pulse badges** — breathing green indicators with live counts
  (e.g., `🟢 LIVE INSTALLATION · CODE SC-4821`, `15 thinkers in room`,
  `12 reflecting now`).
- **Spatial hover** — cards lift (`translateY(-4…6px)`), covers slowly
  scale and illuminate, titles deepen to gold.
- **Ambient soundscape** — a WebAudio gallery room tone behind a tiny
  corner toggle with a live equaliser. Never autoplays.
- **A whisper cursor** (fine pointers only): a chalk point that opens
  into a gold ring over interactive things.

### Typography
- **Cormorant Garamond** — the emotional serif moments.
- **Playfair Display (black)** — newspaper mastheads and hall titles.
- **Inter** — metadata, navigation, labels.
- **Caveat** — sparing marginalia ("look again", "the seam").

---

## 2. Museum Architecture (The 7 Rooms)

The reflection journey is a walk through the **anatomy of a belief** —
Room 01 → Room 07, each room asking one question.

| Room | Name | The question it asks | Cover artwork | Gallery |
| ---- | ---- | -------------------- | ------------- | ------- |
| 01 | **The Question** | *What do you believe?* | Deep twilight blue → misty violet | Ivory |
| 02 | **The Pause** | *What are you reacting to?* | Sage → warm beige → muted moss | Dark |
| 03 | **The Mirror** | *What is shaping your conclusion?* | Iridescent chrome / pearl / silver | Ivory |
| 04 | **The Atlas** | *What does your reasoning look like?* | Coral & amber wash + geometric grid | Dark |
| 05 | **The Fracture** | *Where do your values conflict?* | Gold Kintsugi seam on deep slate & magenta | Dark |
| 06 | **The Charter** | *What do you want to remember?* | Sun-drenched cream & ochre | Ivory |
| 07 | **The Circle** | *How does another's reasoning differ?* | Intersecting cyan, rose, amber radials | White gallery |

### The entrance hall (landing)
A deep-indigo gallery wall hung with two objects:
1. **"Luminous Contrast" — a study after Rothko** — a procedural painting
   in the five palette colors (indigo field, lavender wash, ochre stripe,
   sunflower block, cream rim), framed with a gold hairline, breathing on
   a 28-second loop, with a museum plaque.
2. **The Museum of Thinking — a newspaper** — a broadsheet in Playfair
   black on pale cream: dateline, masthead, double rules, drop-cap
   headline (*"Before you change your mind, understand why you believe
   it."*), columns, a *SOCRATIS OBSERVES* boxed note, and the printed
   instruction to begin a reflection.

Below, the **live floor plan** — a white gallery hall of seven framed
room cards (each with its abstract cover + live pulse) and a dark
**ENTER THE MUSEUM** portal card.

### Room details

- **01 · The Question** — "Choose something you actually believe."
  Editorial titles, not cards; a colour field surfaces behind the hovered
  question. Then **WHERE DO YOU STAND?** — a typographic 0–100 spectrum —
  and **WHY?** written like ink on paper.
- **02 · The Pause** — near-empty dark room; five meditative questions,
  one at a time (certainty slider · what would change your mind · which
  value are you protecting · how much is personal experience · strongest
  opposing argument). The selected value becomes a colour field.
- **03 · The Mirror** — *"SOCRATIS noticed something."* The first moment
  the machine reflects instead of answers: **EVIDENCE or EXPECTATION?** —
  a philosophical choice, not a button.
- **04 · The Atlas** — **the masterpiece.** An interactive abstract
  painting: values are colour fields, evidence is paper fragments,
  assumptions are dashed ink lines, emotion is a blurred bloom,
  experience is a translucent layer, tension is a gold kintsugi seam.
  Hovering a form opens a museum plaque ending in *SOCRATIS OBSERVES*.
- **05 · The Fracture** — two fields pull apart, a thin gold seam
  appears; *"Which one would you protect if you could not fully preserve
  both?"* Then **BEFORE / AFTER**: the same painting rendered twice —
  the map visibly changes (Freedom shrinks, Safety grows, the seam
  narrows). *"Your position didn't have to change. Your understanding of
  it did."*
- **06 · The Charter** — a beautiful editable philosophical document —
  **MY EPISTEMIC CHARTER 2026** — saved to localStorage. *SAVE CHARTER*,
  never *download PDF*. The user is the author of their own mind.
- **07 · The Circle** — see §3.

---

## 3. Collective View & Offline Extensions

### Room 07 — the Circle (`/collective`)
A dedicated **white gallery installation room**:
- **Live badge** — `🟢 LIVE INSTALLATION · CODE SC-4821` with a breathing
  indicator, plus an exhibit counter: **15 Thinkers Currently in Room**.
- **Convergence cover** — an abstract, slow-shifting gradient block
  (cyan, muted rose, warm amber) inscribed with the topic question.
- **The Disagreement Map (the spatial canvas)** — fifteen anonymous
  reflection paths as translucent, colour-coded lines (iridescent violet
  and warm coral) converging on a white canvas. Four axes — Institutional
  Trust, Perceived Risk, Evidence Type, Shared Values. **Hovering an
  axis highlights shared assumptions in golden Kintsugi lines with a
  soft ambient glow** and announces a caption. Never exposes individuals.
- **Pedestal value blocks** — Safety, Freedom, Fairness as elevated white
  pedestals with light-bleed backgrounds on hover.
- **The SOCRATIS Circle Kit (cards 01–06)** — Position, Value,
  Assumption, Evidence, Challenge, Perspective — styled as architectural
  archival flashcards with gradient borders, numbered stamps, and a
  reasoning map (VALUE → ASSUMPTION → EVIDENCE → POSITION). The
  low-tech, offline deployment: the same reflection in any classroom,
  library, or workshop in the world.

### Key civic idea
> **Disagreement does not necessarily mean different values. Sometimes it
> means different assumptions.** SOCRATIS maps the architecture of
> disagreement — not the winners of it.

---

## 4. Technical Implementation Stack

| Layer | Choice |
| ----- | ------ |
| Framework | Next.js 14 (App Router), React 18, TypeScript |
| Styling | Tailwind CSS with a dual-theme token system (rgb-var triplets; one class flips dark↔light) |
| Motion | Framer Motion (slow, organic: fades, path-draws, paint veils, breathing loops) |
| Artwork | Hand-rolled SVG/Canvas — Belief Atlas, Disagreement Map, Rothko painting, reasoning paths; procedural CSS noise/grain |
| Fonts | Self-hosted woff2: Cormorant Garamond, Playfair Display, Inter, Caveat |
| State | Client-side only; deterministic seeded engine; no backend, no auth |
| Audio | WebAudio generative gallery room tone (optional toggle, never autoplays) |

### Architecture

```
app/
  page.tsx            # entrance hall (Rothko painting + newspaper) + live floor plan
  reflection/         # the 7-room journey (client state machine) + demo mode
  collective/         # Room 07 standalone (white installation room)
components/
  GalleryRoom         # the room unit — theme, frame, catalogue notes
  MuseumFloorPlan     # the live white gallery hall of room cards
  RothkoPainting      # "Luminous Contrast" — procedural painting
  NewspaperSheet      # the broadsheet
  BeliefAtlas         # the living reasoning landscape (SVG)
  DisagreementMap     # the collective spatial canvas (interactive axes)
  MuseumLabel         # the plaque beside each form ("SOCRATIS OBSERVES")
  Cursor / AmbientSound / InkButton / CatalogueNote
  rooms/              # Question · Position · Cooling · Mirror · Atlas
                      # Fracture · Charter · Circle · Final
lib/
  types.ts            # concepts, rooms map
  mockData.ts         # topics, cooling questions, mirror, fracture,
                      # charter, demo, circle + kit data
  reasoningEngine.ts  # deterministic local simulation (no model, no authority)
```

### The reasoning engine
- Deterministic, seeded, local. The same reasoning always draws the same
  landscape. Reflection *changes* the landscape.
- Keyword-lexicon weighting is deliberately rough — it responds to
  *direction*, never to right or wrong. Answers move weights in small
  steps; nothing is ever final.
- Guided demo (`/reflection?demo=1` or the toggle) pre-fills one strong
  scenario — *"Should governments regulate generative AI more strictly?"*,
  72% against — and completes the museum in ~3 minutes.

### Interaction & motion language
Slow, physical, painterly: pigment blooms, ink spreading, hand-drawn line
tracing, colour-field morphing, paper reveals, paint-veil screen
transitions. Nothing bounces, spins, or explodes. The friction is the
feature — the interface is intentionally slower than normal software.

### Ethics
SOCRATIS never claims to detect bias or know *why* you believe something.
It creates a structured interpretation of your responses, surfaces
assumptions worth examining, and invites reflection. The user generates
the conclusion; the AI only mirrors the reasoning.

### Accessibility & verified quality
- WCAG-conscious contrast on both galleries (chalk 13.8:1 on dark; ink
  `#09090B` ≈ 19:1 on white; muted slate ≥ 4.5:1).
- Keyboard navigation throughout (Enter/Space opens an atlas form,
  Escape closes it; axis chips are focusable), visible gold focus seams,
  semantic HTML, screen-reader labels, `prefers-reduced-motion` honoured.
- Verified by automated QA: full-journey walkthrough, mobile, reduced
  motion, atlas morph (Freedom 1.20 → 1.10, Safety 1.01 → 1.07, seam
  0.28 → 0.16), axe-core clean on every screen (no serious/critical
  WCAG A/AA violations), zero console/hydration errors, production build
  compiles.

### Run it
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production
npm start
```

*Built for the UNESCO Youth MIL Innovation Competition — 2026.*
