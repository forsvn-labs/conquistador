---
name: docs
description: "Write reader-first product guides, DevRel explanations, and technical references from verified sources."
metadata:
  version: 1.3.2
---

# Write technical documentation

Produce documentation its audience can use against the current system, not prose inferred from names.

<!-- playbooks:start -->
## Playbooks for this method

Use the brief to select current-stage resources. Read additional files only when their step or platform applies. Core files are references, not a mandatory reading list.

Core:

- [anti-patterns](references/anti-patterns.md): Docs-Writing — Anti-Patterns. Load when: critic-agent fires (Step 4 in Dispatch Protocol), or any moment…
- [doc-template](references/doc-template.md): Visual walkthrough template. Use for a product guide or tutorial. Adapt to the reader's task; omit…
- [docs-writing-method](references/docs-writing-method.md): Docs Writing Method. A codebase is not documented when it has a README — it's documented when a new team…
- [intake-prompts](references/intake-prompts.md): Docs-Writing — intake Prompts. Load when: intake step fires. Choose Warm Start (audience + type inferable)…

By step: [artifact-paths](references/artifact-paths.md), [audit](references/modes/audit.md), [release-notes](references/modes/release-notes.md), [ship-log](references/modes/ship-log.md), [sync](references/modes/sync.md), [report-template](references/report-template.md), [ship-log-template](references/ship-log-template.md).

Specialist roles: [audience-profiler-agent](agents/audience-profiler-agent.md), [concept-extractor-agent](agents/concept-extractor-agent.md), [critic-agent](agents/critic-agent.md), [scanner-agent](agents/scanner-agent.md), [staleness-checker-agent](agents/staleness-checker-agent.md), [writer-agent](agents/writer-agent.md).

Worked examples: [api-readme-walkthrough](references/examples/api-readme-walkthrough.md).

Output formats and fallbacks: [sequential](fallbacks/sequential.md).

<!-- playbooks:end -->

## Establish audience, mode, and provenance

Name the reader, job, document type, scope, source of truth, and whether the task is creation, a scoped
update, ship snapshot, release draft, or read-only staleness audit. Inspect repository instructions,
existing human docs and history, code, config, schemas, API definitions, tests, examples, and relevant
git diff before editing.

Never overwrite or rename human-authored documentation merely to create a versioned artifact. Preserve
voice, provenance, intentional exceptions, and unrelated content; state the intended diff.

## Write to the reader

For an unspecified audience, default to a product user or non-technical teammate. Do not infer
technical fluency from the implementation language. A developer relations guide also starts
with the reader's goal; add API details only when the reader needs to integrate something.

Lead with what the reader can accomplish and when to use it. Address the reader as "you,"
use active verbs and concrete examples, and preserve their approved brand voice. Replace
internal names and jargon with visible behavior. Define an unavoidable technical term on first
use. Keep exact UI labels, commands, settings, and API fields intact so the guide stays usable.
Avoid promotional claims, filler introductions, and explanations of the writing process.

For a procedural guide, explain one complete task: prerequisites, actions, expected result,
and recovery from a likely failure. Keep implementation details in an optional reference unless they change a reader's
choice. For example, prefer "Connect your account so you can import contacts" over
"Initialize the OAuth integration to hydrate contact entities."

## Make the guide easy to scan and follow

For tutorials and product guides, show the finished result early. Build around reader questions:
"Where do I start?", "What do I select?", "Did it work?", and "How do I recover?" Use a short
instruction, the relevant visual, and one expected result. Put the visual beside its step,
not in a gallery at the end. Remove prose that repeats what an annotated image already explains.
Keep commands and essential instructions selectable; readers must not have to copy text from an image.

Capture real product screens for navigation, unfamiliar controls, meaningful state changes,
and success or recovery. Use Cap when available, or the host's supported capture tool. Record
short interactions when sequence, motion, or timing is the point; include a poster frame and
text steps so the guide works without playback. Never require video to understand the task.
Do not add a screenshot quota to reference docs or small edits.

Use safe sample data and capture only the task window. Retain the original capture; place
arrows, highlights, and numbered callouts in an editable overlay. Match numbers to the nearby
steps. Crop irrelevant chrome without hiding orientation, errors, or prerequisites. Keep labels
readable at the document's displayed size and do not use color as the only cue. Never generate
or redraw a UI screenshot as evidence of real product behavior. Label fixture captures, mockups,
and conceptual diagrams. If capture is unavailable, identify the exact missing shots and keep
the document marked as a draft; a placeholder is not a completed visual.

Keep each asset's source, capture date, product version/state, and reproduction steps in an
asset manifest or nearby source comment. Add useful alt text and a caption explaining what to
notice. Keep media portable with the document; verify embeds and links in its destination.
Re-capture a changed screen instead of quietly retaining stale evidence.

Before delivery, inspect the rendered document at normal reading size and a narrow width.
Check clipped labels, tiny screenshots, callout placement, contrast, playback, and asset paths.
Walk the task from the document alone and verify its success and recovery instructions. State
which checks were actually performed. Human task completion is the quality verdict; a format
check or the presence of images cannot establish usefulness.

## Explain flows visually

Include a diagram when a sequence, decision, system boundary, or handoff is easier to understand
visually. Prefer [Pele](https://pele.run/) to render Mermaid source as SVG. Keep the editable Mermaid
source with the diagram. Use the destination's supported format when specified. Check Pele
compatibility for the chosen syntax before rendering. If Pele is unavailable, deliver Mermaid
source and a numbered text flow, and report that SVG rendering remains pending.
Label nodes with actions and familiar product names. Show who acts, what moves between steps,
and the relevant failure or recovery branch. Keep the diagram focused on one reader question.
Explain the same flow in adjacent text for readers who cannot view the diagram.

Save Mermaid source as a `.mmd` file. Use a renderer provided by the host
when available. Choose a new output path for revisions. Otherwise return the
source and mark rendering as pending.

Derive arrows and labels from verified behavior. Do not invent automatic sends, permissions,
or integrations. Check the rendered diagram when a renderer is available; otherwise state that
rendering is unverified. A diagram does not establish that the underlying workflow was tested.

## Extract technical truth

Trace each important statement to implementation or explicit authority. Document prerequisites,
defaults, valid values, inputs, outputs, errors, failure/recovery, security boundaries, and unsupported
behavior. Treat source, config, tests, and generated schemas as different evidence streams and resolve
conflicts rather than voting.

Runnable examples include setup, exact command or request, representative input, expected output, and
failure behavior. Claim that an example compiles or runs only when it was executed in the stated
environment; otherwise mark verification pending and provide the exact check.

## Write for the selected mode

- Company/product knowledge reference: overview, audiences, product relationships, comparisons,
  evidence and current sources. Preserve its reference purpose; do not force setup steps or
  silently turn revision into a positioning exercise. Use relevant annotated product captures
  and a Pele relationship or decision map where they clarify the material.
- README/setup: fastest correct path, prerequisites, verification, common failure, and next depth.
- API/config: contract, auth, valid values, examples, errors, compatibility, and security.
- Architecture/decision: context, constraints, decision, alternatives, consequences, and triggers.
- Runbook/migration/incident: preflight, owners, steps, signals, stop/rollback, recovery, and evidence.
- Ship/release: exact code/config/version delta and honest support boundary; never promotional inflation.
- Read-only staleness audit: location, evidence, materiality, confidence, and repair route, prioritizing
  security, data loss, setup, and operational risk.

## Deliver

Return the finished documentation or exact patch, source/evidence note, checks executed, unresolved or
stale claims, and acceptance criteria for the reader's job. Draft releases and changelogs, but never
publish a release, change external docs, or mutate infrastructure without explicit approval.

## Load only what this document needs

This method is sufficient for an ordinary guide or scoped edit. Do not load the reference
collection, role files, or a review pipeline before delivery. Read a mode reference only for
its requested mode: [sync](references/modes/sync.md), [audit](references/modes/audit.md),
[release notes](references/modes/release-notes.md), or [ship log](references/modes/ship-log.md).
Use the [doc template](references/doc-template.md) only when a longer guide needs structure.
Historical role and method files are optional resources for explicitly requested deeper work;
they do not require delegation or additional reads for an ordinary document.

Prefer the user's existing documentation destination. Use
`.forsvn/artifacts/product/write-technical-docs/` only for otherwise unassigned durable artifacts.
