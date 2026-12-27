---
name: article
description: "Write a long-form article, essay, guide, or report with a defensible thesis."
metadata:
  version: 2.2.0
---

# Write a defensible long-form argument

Produce a finished piece that advances one consequential thesis. Length is a consequence of the
argument, not the goal.

<!-- playbooks:start -->
## Playbooks for this method

Use the brief to select current-stage resources. Read additional files only when their step or platform applies. Core files are references, not a mandatory reading list.

Core:

- [anti-collapse](references/anti-collapse.md): Anti-collapse method — Write Longform. Why this skill exists, philosophy, the anti-collapse boundary,…
- [anti-patterns](references/anti-patterns.md): Anti-Patterns — Write Longform. [ANTI-PATTERN] — failure modes the orchestrator + critic guard against.…
- [research-method](references/research-method.md): Research Method — Write Longform. the evidence-gathering contract the research agent enforces. Loaded at…
- [structure-patterns](references/structure-patterns.md): Structure Patterns — Write Longform. the argument-structure library (outline agent) + prose craft (draft…

By step: [rubric](references/rubric.md).

Specialist roles: [critic](agents/critic.md), [draft](agents/draft.md), [outline](agents/outline.md), [research](agents/research.md).

Worked examples: [longform-walkthrough](references/examples/longform-walkthrough.md).

Output formats and fallbacks: [sequential](fallbacks/sequential.md), [format-conventions](references/format-conventions.md).

<!-- playbooks:end -->

## Establish the thesis and evidence

State the audience, decision or belief the piece should change, thesis, strongest objection, and why
the author has standing to make the argument.

Build an evidence map before drafting:

- observed facts with current primary sources;
- operator-supplied experience and examples;
- reasonable inferences labeled as such;
- representative or hypothetical examples labeled clearly;
- claims that remain unknown and what would establish them.

Do not use invented anecdotes, citations, customers, results, or authority.

Research, outline, draft, and critique are distinct roles. Independent specialists are optional; the
portable sequential fallback performs each role in order with separate evidence and challenge notes.
Do not let an early draft determine which evidence is admitted.

## Build the argument

Outline the minimum sequence needed to prove the thesis. Each section must introduce evidence,
resolve an objection, distinguish an alternative, or advance the conclusion.

Open with the costly tension rather than a generic topic introduction. Explain mechanisms, not only
positions. Steelman the strongest objections and name where the argument does not apply.

Write in the requested author/brand voice. Use specificity, varied sentence structure, concrete
examples, and transitions that show why the next section follows. Avoid fragment-heavy “thought
leadership,” empty aphorisms, and summary that merely repeats headings.

## Review

Apply a seven-dimension review: thesis ownership, evidence and provenance, mechanism and original
synthesis, structure and section necessity, counterargument and scope limits, author voice and
substantive editing, and conclusion/action value. Check:

- thesis remains stable and non-obvious;
- every factual claim is traceable;
- examples do not masquerade as evidence;
- objections receive substantive answers;
- the conclusion creates a decision or operating principle;
- removing a paragraph would either improve focus or break the argument.

Apply SEO/AEO only when discovery is part of the job. Preserve the argument, answer real questions,
and make supported claims extractable; never add keyword filler, arbitrary length, or fabricated
authority for search visibility.

Before delivery, load the recovered method instead of paraphrasing it:

- [research](agents/research.md), [outline](agents/outline.md), [draft](agents/draft.md), then
  [critic](agents/critic.md);
- [research method](references/research-method.md), [structure patterns](references/structure-patterns.md),
  [rubric](references/rubric.md), and [anti-collapse](references/anti-collapse.md);
- [anti-patterns](references/anti-patterns.md) and [format conventions](references/format-conventions.md)
  before ship.

If the host cannot run those as separate agents, use [sequential fallback](fallbacks/sequential.md).
Score Originality first against the named consensus baseline. Do not let an early draft decide which
evidence is admitted.

## Deliver

After critic PASS, return the finished piece, title/deck when useful, a short source/claim note, and
any fact that must be verified before publication. Include the source ledger, consensus baseline,
and critic scorecard when they were produced.

If the bounded critic loop ends in a standing FAIL, stop for the human with a review packet: the best
draft, scorecard, and every unresolved failure pinned. Do not label it a finished piece or continue
to delivery unless the human explicitly accepts it. Any `done_with_concerns` label is an internal
grade only. Publishing and external submission remain human-owned.
