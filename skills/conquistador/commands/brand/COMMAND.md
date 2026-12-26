---
name: brand
description: "Define the brand foundation: point of view, voice, messaging, and visual direction."
metadata:
  version: 2.2.0
---

# Create a practical brand foundation

Build a distinctive, usable brand system from product truth. Do not apply FORSVN's house style to a
customer brand.

<!-- playbooks:start -->
## Playbooks for this method

Use the brief to select current-stage resources. Read additional files only when their step or platform applies. Core files are references, not a mandatory reading list.

Core:

- [anti-patterns](references/anti-patterns.md): Brand-System Anti-Patterns. Re-read before any artifact ships. 21 patterns total — organized as: 13 brand…
- [brand-system-method](references/brand-system-method.md): Brand-System Method. brand produces three complementary files — BRAND.md (narrative brand book), DESIGN.md…
- [brand-voice](references/brand-voice.md): Brand Voice & Messaging. Frameworks for defining how a brand speaks, what it says, and how tone shifts…
- [visual-identity](references/visual-identity.md): Visual Identity System. Rules for logo systems, imagery direction, iconography, graphic elements, and…

By step: [ai-slop-detection](references/ai-slop-detection.md), [anti-sycophancy](references/anti-sycophancy.md), [artboard-generation](references/artboard-generation.md), [artifact-templates](references/artifact-templates.md), [assets-inventory](references/assets-inventory.md), [brand-character](references/brand-character.md), [brand-kit-rendering](references/brand-kit-rendering.md), [color-emotion](references/color-emotion.md), [component-patterns](references/component-patterns.md), [component-tokens](references/component-tokens.md), [example-brand](references/example-brand.md), [example-design](references/example-design.md), [frame-direction](references/frame-direction.md), [implementation-rules](references/implementation-rules.md), [narrative-tension](references/narrative-tension.md), [paper-artboard-templates](references/paper-artboard-templates.md), [platform-surfaces](references/platform-surfaces.md), [realized-surface-grounding](references/realized-surface-grounding.md), [thin-critic-rubric](references/thin-critic-rubric.md), [token-architecture](references/token-architecture.md), [token-templates](references/token-templates.md), [typography-psychology](references/typography-psychology.md).

Specialist roles: [accessibility-agent](agents/accessibility-agent.md), [component-token-agent](agents/component-token-agent.md), [critic-agent](agents/critic-agent.md), [personality-agent](agents/personality-agent.md), [strategy-agent](agents/strategy-agent.md), [token-architect-agent](agents/token-architect-agent.md), [visual-agent](agents/visual-agent.md), [voice-agent](agents/voice-agent.md).

Worked examples: [brand-system-walkthrough](references/examples/brand-system-walkthrough.md).

Output formats and fallbacks: [sequential](fallbacks/sequential.md), [format-conventions](references/format-conventions.md).

<!-- playbooks:end -->

## Ground the brand

Infer existing decisions from the product, audience, shipped interface, customer language, and current
materials. Separate what the product proves today from the aspiration it is growing toward.

Define:

- audience and high-friction moment;
- product mechanism and credible change;
- main alternative and useful tension;
- available proof;
- operator or founder personality that can be sustained;
- category conventions worth keeping or rejecting.

Do not turn character priorities into costumes. Build distinction from a defensible mechanism, tension, or point
of view. Decide whether each statement belongs to the founder, company, or product.

## Create the system

Produce:

1. **Brand idea** — one durable organizing thought.
2. **Position and promise** — specific audience, moment, mechanism, and credible outcome.
3. **Point of view** — what the brand believes that changes how it acts.
4. **Message architecture** — primary promise, supporting pillars, proof, objections, and boundaries.
5. **Voice** — three to five behavioral traits, each with “do” and “avoid” examples.
6. **Verbal patterns** — vocabulary to own, language to avoid, naming and CTA behavior.
7. **Creative direction** — visual principles, hierarchy, imagery, motion, and evidence treatment.
8. **Applications** — representative homepage hero, product description, and social introduction.

Keep identity direction implementable without prescribing arbitrary aesthetics. Preserve accessibility,
legibility, localization, and the product's real maturity.

## Quality gate

Run the 5 Tension Dimensions and 4 Critic Questions in
[narrative tension](references/narrative-tension.md) before the system ships. Do not invent struggle,
comeback, or a public persona the operator cannot sustain.

- Replace the name with a competitor. If the system still fits, add product mechanism or evidence.
- Read the voice aloud. If it requires constant performance from the real operator, simplify it.
- Remove unsupported superlatives, false urgency, and borrowed category slogans.
- Check that strategy, copy, visual direction, and product behavior make the same promise.

Run an application acceptance check across the homepage hero, product description, and social
introduction. Verify that each preserves the same promise, proof, voice ownership, hierarchy,
accessibility, localization boundary, and implementable visual or token direction. Mark missing source
assets and provisional choices instead of fabricating them.

Deliver the compact foundation first. Label provisional decisions and name the evidence needed to make
them durable.

Before delivery, load the recovered method instead of paraphrasing it:

- [strategy](agents/strategy-agent.md), [personality](agents/personality-agent.md),
  [voice](agents/voice-agent.md), and [visual](agents/visual-agent.md) for Layer 1;
- [token architect](agents/token-architect-agent.md),
  [component token](agents/component-token-agent.md), and
  [accessibility](agents/accessibility-agent.md) for Layer 2 on a full system;
- [critic](agents/critic-agent.md) for cross-element coherence, narrative quality, and AI-readability;
- [brand-system method](references/brand-system-method.md),
  [format conventions](references/format-conventions.md),
  [narrative tension](references/narrative-tension.md),
  [platform surfaces](references/platform-surfaces.md), and
  [anti-patterns](references/anti-patterns.md) before ship.

If the host cannot run those as separate agents, use [sequential fallback](fallbacks/sequential.md).
Route A produces a compact brand-foundation artifact; Route B adds design specification and asset
inventory sections. `BRAND.md`, `DESIGN.md`, and `ASSETS.md` are portable artifact labels, not
required pre-existing files. Return them inline by default. Use a host-provided durable location only
when it exists and the operator asks for persistence. Declare target platforms before drafting;
if the operator cannot enumerate them, proceed with an explicitly labeled assumed set (see
[sequential fallback](fallbacks/sequential.md)) rather than refusing. Preserve human
`[~]` / `[!]` markers on ASSETS.md re-runs.

No sibling skill, canonical project tree, or hidden runtime is required. Do not invent product claims,
customer evidence, or endorsements. Keep publication and external writes behind explicit approval.
