# SOCRATIS — The Museum of Thinking

> **Don't outsource your judgment. Understand it.**

SOCRATIS is a metacognitive "dialectic mirror" for the UNESCO Youth MIL
Innovation Competition. It is not a chatbot, not a dashboard, not an
answer machine. It is an **interactive museum of your own reasoning** —
a dark gallery with ivory rooms, where your beliefs become an artwork
and the painting changes as you reflect.

The interface is a place to think.

---

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

> Don't run `npm run build` while `npm run dev` is running in the same
> folder — both use `.next`.

---

## The museum — seven rooms (≈ 3–5 minutes)

| Room | Name | The question it asks | Gallery |
| ---- | ---- | -------------------- | ------- |
| 01 | **The Question** | *What do you believe?* — choose a belief, place yourself on a spectrum, say why | Ivory |
| 02 | **The Pause** | *What are you reacting to?* — five meditative questions in near-darkness | Dark |
| 03 | **The Mirror** | *What is shaping your conclusion?* — "SOCRATIS noticed something." Evidence or expectation? | Ivory |
| 04 | **The Atlas** | *What does your reasoning look like?* — the masterpiece: an abstract painting of six values | Dark |
| 05 | **The Fracture** | *Where do your values conflict?* — a kintsugi seam, a choice, then BEFORE / AFTER | Dark |
| 06 | **The Charter** | *What do you want to remember?* — an editable epistemic charter you save for yourself | Ivory |
| 07 | **The Circle** | *How does another's reasoning differ?* — shared values, diverging assumptions, the offline kit | Dark |

Then the gallery closes: **"You still have your own judgment."**

**Guided demo:** `/reflection?demo=1` or the *Guided demo* toggle on the
entrance pre-fills one strong scenario — *"Should governments regulate
generative AI more strictly?"*, 72% against — and walks the whole museum
in about three minutes. No account, no email, no backend.

**Ambience:** a tiny *Ambience* toggle (bottom-right) generates a gallery
room tone with WebAudio. Nothing plays until you ask.

---

## The entrance hall — a painting and a newspaper

The first page is a gallery wall hung with two objects:

- **"Luminous Contrast" — a study after Rothko.** A procedural painting in
  the five colours of the palette — deep indigo `#1B263B` (dominant upper
  field), lavender haze `#8A94A6` (transitional wash), warm ochre `#D9A036`
  (the bridging stripe), vibrant sunflower `#E5B22D` (the glowing lower
  block), pale cream `#EAE3D2` (the feathered rim). Feathered edges, canvas
  tooth, glass vignette, and a slow 28-second breathing loop. It is painted
  by the browser — nothing is an image.
- **The Museum of Thinking — a newspaper.** A broadsheet printed in ink on
  pale cream and hung beside the painting: dateline and masthead
  (Playfair Display, black), double rules, a headline with a drop cap,
  columns, a "SOCRATIS OBSERVES" boxed note, and the printed instruction
  to *begin a reflection*.

Below the entrance hall, the **live floor plan** — a white gallery hall
(`#FAFAFA` studio neutral with paper grain and a faint Martin grid). The
seven rooms hang like framed works, each with its own abstract gradient
cover and a glowing live pulse:

| Room | Cover | Live badge |
| ---- | ----- | ---------- |
| 01 · The Question | twilight blue → misty violet | 🟢 12 reflecting |
| 02 · The Pause | sage → warm beige → moss | 🟢 8 pausing |
| 03 · The Mirror | chrome / pearl / silver with a sweeping shine | 🟢 5 mirroring |
| 04 · The Atlas | coral & amber wash with a geometric grid | 🟢 6 forming |
| 05 · The Fracture | deep slate & magenta with a gold kintsugi seam | 🟢 4 resolved |
| 06 · The Charter | warm cream, ochre, sun-drenched ivory | 🟢 31 written |
| 07 · The Circle | intersecting cyan / rose / amber radials | 🟢 3 circles |

An eighth dark portal card — *ENTER THE MUSEUM* — completes the hall. On
hover each card lifts (`translateY`), its cover slowly scales and
illuminates, and its title deepens to gold. The ambience toggle in the
corner now shows a small live equaliser while the gallery room tone plays.

## What makes it a museum, not a product

- **Two galleries.** The experience alternates between the dark exhibition
  (`#1A1E29` indigo void) and ivory rooms (`#F3F0E8` gallery ivory,
  `#E8E1D4` warm paper, `#14243A` ink blue) — like walking through
  different rooms of an exhibition. One class flips the whole atmosphere.
- **Materiality.** Procedural canvas grain, paper fibres, pigment blooms,
  a soft gallery spotlight, a room-darkening vignette, an Agnes Martin
  grid at 0.22 opacity. Nothing is an image; everything is CSS/SVG.
- **The Atlas is the artwork.** Values are colour fields, evidence is
  paper fragments, assumptions are thin dashed ink lines, emotion is a
  blurred bloom, experience is a translucent layer, tension is a gold
  kintsugi seam. Forms drift on 20–40 second loops with barely-visible
  dust. Hovering a form opens a museum plaque ending in
  *SOCRATIS OBSERVES* — an observation, never a verdict.
- **The map changes.** Room 05 shows the same painting twice — before and
  after the pause. Verified: the Freedom form shrinks, Safety grows, and
  the kintsugi seam between them visibly narrows (0.28 → 0.16 opacity).
  *Your position didn't have to change. Your understanding of it did.*
- **Typography.** Cormorant Garamond for the emotional moments, Inter for
  metadata, Caveat as marginalia ("look again", "the seam"). Extreme
  scale contrast, tiny catalogue notes (*SOCRATIS / ROOM 04 / 2026 ·
  DIGITAL, INTERACTIVE*), museum frame corners on every room.
- **Motion is paint, not software.** Fields breathe over half-minute
  loops; screens dissolve through a veil of paint; a whisper of a custom
  cursor (chalk point → gold ring over interactive things) appears on
  fine pointers only.
- **Microcopy is philosophy.** "Before certainty, there is curiosity."
  "Your reaction is information too." "An assumption can be examined
  without being abandoned." "AI can assist your thinking without becoming
  the authority over it."

## Design principles

- **Productive friction** — the interface is intentionally slower.
- **Never judge** — it reveals patterns; it never says *wrong* or *correct*.
- **Never manipulate** — questions are non-leading; the EVIDENCE /
  EXPECTATION choice is philosophical, not diagnostic.
- **Never reward certainty** — certainty is information, not virtue.
- **Never reduce disagreement to opinion** — the Circle maps the
  *architecture* of disagreement: shared values, divergent assumptions.
- **Never replace the human** — the user generates the conclusion; the
  epistemic charter is theirs to edit and save.

## Ethics

SOCRATIS never claims to detect bias or know *why* you believe something.
It creates a structured interpretation of your responses, surfaces
assumptions worth examining, and invites reflection. **You remain the
authority over your own judgment.**

## Accessibility

The palette is WCAG-validated on both galleries (chalk 13.8:1 on the
dark ground; ink-blue 13.7:1 on ivory; gold 5.7:1 in the light rooms).
Keyboard navigation works throughout (Enter/Space opens an atlas form,
Escape closes it), focus states are gold seams, `prefers-reduced-motion`
is respected, and every room passes axe-core with no serious or critical
violations.

---

## Structure

```
app/
  page.tsx           # the entrance hall + museum floor plan
  reflection/        # the seven-room journey (client-side state machine)
  collective/        # Room 07 standalone
components/
  GalleryRoom        # the unit of the museum — theme, frame, notes
  TextureBackground  # the dark gallery wall (grain, light, blooms, vignette)
  RothkoField        # colour fields — dark, gold, and ivory variants
  BeliefAtlas        # the living reasoning landscape (SVG)
  MuseumLabel        # the plaque beside each form
  Cursor             # the whisper cursor (fine pointers only)
  AmbientSound       # optional WebAudio gallery ambience
  InkButton          # typographic controls with gold lines
  rooms/             # QuestionRoom, PositionRoom, CoolingRoom, MirrorRoom,
                     # AtlasRoom, FractureRoom, CharterRoom, CircleRoom, FinalRoom
lib/
  mockData.ts        # topics, cooling questions, mirror, fracture, charter,
                     # circle + kit data
  reasoningEngine.ts # deterministic local simulation — no backend
```

The Atlas is seeded and deterministic: the same reasoning always draws
the same landscape. Reflection changes the landscape — because in
SOCRATIS, **reflection changes the structure of thought.**

*Built for the UNESCO Youth MIL Innovation Competition.*
