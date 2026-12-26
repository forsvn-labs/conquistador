# Create an app preview video

Use for a screenshot sequence, store preview, founder demo, or short app interaction story.

<!-- playbooks:start -->
## Playbooks for this play

Use the brief to select current-stage resources. Read additional files only when their step or platform applies. Core files are references, not a mandatory reading list.

Core:

- [anti-patterns](references/anti-patterns.md): Anti-Patterns. Re-read before any output ships. Five sub-critic clusters (Grounding / Component Focus /…
- [interaction-grammar](references/interaction-grammar.md): Interaction Grammar. Loaded by interaction-storyboard-agent and motion-spec-agent. The canonical…
- [platform-specs](references/platform-specs.md): Platform Specs. Loaded by platform-format-agent and interaction-storyboard-agent. Canonical hard rules per…

Specialist roles: [critic-agent](agents/critic-agent.md), [flow-slicer-agent](agents/flow-slicer-agent.md), [intake-validator-agent](agents/intake-validator-agent.md), [interaction-storyboard-agent](agents/interaction-storyboard-agent.md), [motion-spec-agent](agents/motion-spec-agent.md), [platform-format-agent](agents/platform-format-agent.md).

Worked examples: [app-preview-walkthrough](references/examples/app-preview-walkthrough.md).

Output formats and fallbacks: [format-conventions](references/format-conventions.md).

<!-- playbooks:end -->

1. Use `flow` when the source interaction, platform surfaces, and recovery states are not
   already approved.
2. Use `creative` to select one feature story and specify shots, motion, crop, cursor, captions,
   privacy, delivery formats, and acceptance.
3. Use the [video-production](../../methods/video-production.md) method for real capture, edit, sound-off comprehension, safe zones,
   encoding, and actual-output verification.

Read the preview playbooks in [trailer/](./) (flow slicer,
interaction storyboard, motion spec, platform format, interaction grammar). Do not paraphrase them.

Use real shipped UI or an explicitly labeled representative prototype. Never invent screens,
interactions, notifications, data, performance, or product states. Prefer a legible component-level
story over an unstructured full-screen tour.

Run `audit` on the finished package before the Review Packet.

End with one terminal Review Packet for final human review: story bet, shot sequence, production-ready
specification, truth/privacy boundary, and one next action.
