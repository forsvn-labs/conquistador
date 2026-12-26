# Create a landing page

Use when the user needs a complete page argument and implementation-ready handoff.

<!-- playbooks:start -->
## Playbooks for this play

Use the brief to select current-stage resources. Read additional files only when their step or platform applies. Core files are references, not a mandatory reading list.

Core:

- [anti-patterns](references/anti-patterns.md): Brief review failures. The section writer owns clear answers and claim boundaries. The conversion critic…
- [core-principles](references/conversion/core-principles.md): Build a page argument from known facts. Start with the visitor's task, the offer that exists today, the…
- [conversion-principles](references/conversion-principles.md): Landing-page review method. Version: landing-decision-review-v1. This is an original local review…
- [design-handoff-prompting](references/design-handoff-prompting.md): Design-Handoff Prompting — Opening-Prompt Protocol. The opening prompt to a design tool sets the quality…

By step: [implementation-checklist](references/conversion/implementation-checklist.md), [social-proof-trust](references/conversion/social-proof-trust.md), [testing-optimization](references/conversion/testing-optimization.md), [ux-design](references/conversion/ux-design.md), [visitor-decisions](references/conversion/visitor-decisions.md), [failure-modes](references/failure-modes.md), [handoff-formats](references/handoff-formats.md), [hypothesis-rubric](references/hypothesis-rubric.md), [section-templates](references/section-templates.md), [surface-rhythm](references/surface-rhythm.md).

Specialist roles: [architecture-agent](agents/architecture-agent.md), [asset-slot-agent](agents/asset-slot-agent.md), [brand-anchor-agent](agents/brand-anchor-agent.md), [brand-voice-critic-agent](agents/brand-voice-critic-agent.md), [conversion-critic-agent](agents/conversion-critic-agent.md), [evidence-anchor-agent](agents/evidence-anchor-agent.md), [handoff-agent](agents/handoff-agent.md), [hypothesis-agent](agents/hypothesis-agent.md), [section-spec-agent](agents/section-spec-agent.md).

Worked examples: [desktop-stack-test](references/examples/desktop-stack-test.md), [unresolved-stack](references/examples/unresolved-stack.md), [examples](references/examples.md).

Output formats and fallbacks: [format-conventions](references/format-conventions.md).

<!-- playbooks:end -->

1. Use `position` when audience, costly moment, promise, mechanism, proof, objection, or
   alternatives remain unresolved.
2. Use `copy` for the complete section argument and final copy.
3. Use `creative` for hierarchy, real or labeled-representative asset slots, responsive behavior,
   states, accessibility, and build acceptance.
4. Use `convert` to verify the decision path and define one discriminating test.
5. Use the [share-card-verification](../../methods/share-card-verification.md) method when the live or staged page must render correctly when
   shared.

Step 2 is a pass-through: write the copy in your own judgment from the user's facts, then run only
the facts check: remove claims the facts do not support, keep fair inferences, and add nothing (no hedges, no source text, no disclaimers). A sales page or sales letter uses the `copy` long-form method instead. The
landing method below shapes structure, the build brief, and the test. Its LP checks may remove an
unsupported claim or fix a misleading action; they do not rewrite the copy or add text to it.

Load the landing method under [landing/](./) (architecture,
hypothesis, section spec, conversion critic, visitor decisions) and its versioned review contract.

Match the method to the requested delivery mode. A bounded inline request may return the
page argument, section copy, responsive build brief, claim boundary, and first test in the terminal
Review Packet. It does not require project brand files, a 250-line artifact, companion handoff files,
or approval of intermediate hypotheses. Treat supplied brand facts and semantic token names as the
available brand source; label missing visual values and real assets instead of inventing them. Use the
full file-oriented method only when the user asks for persistent artifacts or an execution handoff.
Use the evidence-bound page argument and one useful test in either mode. The retired formula-based
rubric does not apply; use `landing-decision-review-v1` and preserve UNKNOWN checks.
Do not choose a web framework, emit `index.html`, or write a companion implementation prompt. If a later
implementation handoff is requested and no stack is verified, label the stack unresolved.

Every section must advance the same decision spine. Do not invent customers, metrics, compatibility,
product behavior, or decorative proof. Keep implementation and live deployment behind explicit scope.

Run `audit` on the finished package before the Review Packet.

End with one terminal Review Packet for final human review: strategic bet, finished copy, build brief,
claim boundary, first test, and one next action. Review is advisory for a bounded brief. Explicit
approval remains required before implementation, publication, deployment, or another external action.
