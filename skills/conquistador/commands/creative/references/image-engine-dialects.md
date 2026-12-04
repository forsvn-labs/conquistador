# Image-Engine Dialects + Composition Craft — speak the engine, compose the frame

**The depth `creative` narrates.** A render-ready prompt that only carries the
brief's spec (aspect, copy, tokens) is *faithful* but *generic* — it transcribes without
knowing how the bound engine actually behaves or how a frame is composed. This file is the
engine intelligence + composition craft the prompt-author injects; the skill cites it
instead of inlining (per-skill body budget). Pair with `references/render-engines.md` (what
turns a prompt into pixels + the headless floor) and `references/realized-surface-grounding.md`
(the surface the dialect references).

Use the controls available in the connected model and endpoint. This specification snapshot
(verified 2026-12-04) covers Midjourney, GPT Image, and the Gemini API. Check the model's
current reference when a connector exposes different controls.

---

## What a strong prompt carries beyond fidelity

1. **Engine dialect** — speak the engine's real controls *and* know its failure modes
   (above all: which engines can render legible in-image text and which cannot).
2. **Composition craft** — the brief's safe zones are *intentional negative space for copy*,
   not crop margins; a focal hierarchy ranks elements; the brand accent is reserved for the
   focal point / CTA, not sprayed.

Fidelity (the critic's original 7 gates) keeps the prompt from lying. Dialect + composition
are what make the rendered asset *good*. Both are now required (critic gates 8–9).

---

## Per-engine dialect

### Midjourney

- Set the aspect ratio with `--ar`. Use `--raw` and a low `--stylize` value when the art must follow a brief closely.
- Use `--sref` for the reference image's style and `--sw` for its influence. For subject references, V7 has `--oref` and `--ow`. On V8.X, use the Edit Model when the connected interface supports it.
- Typeset a required headline or logo after rendering. Check the result against the supplied copy.

### OpenAI GPT Image

Choose an available GPT Image model for generation or edits. Set `size` and `quality` to values the selected model supports. For a cutout, select a model with transparent-background support and request `background: transparent` with PNG or WebP output. Inspect the alpha channel before delivery. DALL·E 3 and `gpt-image-1` have retired from the OpenAI API.

### Google Gemini API

Use an image-capable Gemini model for generation or edits. Include the reference image and describe the change. The response contains image data in a content part. Set the aspect ratio in the image configuration supported by the selected model. Imagen has retired from the Gemini API. For a Vertex AI connection, check the specific model and endpoint it exposes.

### The always-available floor — headless HTML + `@font-face`

- **Deterministic, not a model.** For typography-led / copy-exact / brand-locked slots, author
  the asset as self-contained HTML using `DESIGN.md` tokens + the brand `@font-face` block,
  then screenshot at target aspect → **pixel-exact copy + exact hex**. Full contract +
  font-on-disk prerequisite: `references/render-engines.md`. **Default for copy-critical OG /
  social cards**, where model-rendered text is a liability.

---

## Choosing the engine per slot (decision shortcuts)

| The slot needs… | Reach for | Why |
|---|---|---|
| Pixel-exact / legible copy | Headless HTML with the brand font | Exact, inspectable text |
| To match a realized surface's look | MJ `--sref` the surface, or Gemini edit-by-reference | Style transfer without subject copy |
| A specific product/logo object held across a series | V7 Omni Reference or a reference-image edit | Subject lock, not style lock |
| A photoreal hero, no literal copy | Midjourney with `--raw`, or the connected photo model | Control over composition and styling |
| A transparent-bg or composited element | A GPT Image model with `background: transparent` support | Native alpha output |
| The same scene across a multi-image series, with no reference-lock feature | Any engine, with a fixed scene block | Text-only scene lock |

**Fixed scene block.** Write one block that fixes the scene: dimensions, camera position and
angle, fixed objects and where they stand, window and door positions, floor, ceiling, and light
source. Paste it unchanged into every prompt in the series and change only the part meant to vary,
such as the style. Reject any image in which a fixed element has moved. When a "before" image must
feel relatable, show signs of everyday use, such as personal objects or clutter, not an empty or
derelict room.

When the session is **tool-agnostic** (no bound engine), the prompt-author writes a
renderer-agnostic body **plus** a per-engine hints table covering at least Midjourney /
OpenAI / Google — not a single stub line.

---

## Composition craft (engine-agnostic — every prompt names these)

1. **One focal subject.** Rank elements by size / contrast / placement (focal hierarchy);
   one thing wins the eye first.
2. **Place the focal point** on a rule-of-thirds intersection (or deliberate dead-center for
   an OG card's symmetry).
3. **Compose the safe-zone voids.** The brief's safe zones are *intentional negative space*
   that holds copy — design *around* them; never crop critical content into them.
4. **Leading lines / gaze** direct attention toward the CTA.
5. **Figure-ground contrast** carries the brief's contrast floor — it's compositional, not
   only a color value.
6. **Reserve the brand accent** for the focal point / CTA; brand discipline is *restraint*,
   not saturation.
7. **Depth + balance:** fore / mid / background separation; balance visual weight across the
   frame.

---

## How `creative` consumes this

- The **prompt-author** writes (a) an **Engine Dialect** block tuned to the bound
  `tool_targets.image` — or, tool-agnostic, the per-engine hints table above — and (b) a
  **Composition** note naming the focal hierarchy + which safe-zone void holds which copy
  string.
- The **Realized-Surface Anchor** (now a required prompt section) feeds the dialect: the cited
  surface becomes the `--sref` / reference-image / Gemini edit base. No surface available →
  the explicit fallback line is recorded (never silent), per
  `references/realized-surface-grounding.md`.
- The **critic** checks **presence + specificity** (a named composition strategy + a
  non-stub dialect block for the bound engine), *not* taste — falsifiable, consistent with the
  critic's no-vibes stance.
