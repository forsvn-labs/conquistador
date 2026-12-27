# Review a rendered creative asset

Use to review an actual rendered image, graphic, carousel frame, share card, or similar
asset.

<!-- playbooks:start -->
## Playbooks for this play

Use the brief to select current-stage resources. Read additional files only when their step or platform applies. Core files are references, not a mandatory reading list.

Core:

- [anti-patterns](references/anti-patterns.md): Asset-Eval Anti-Patterns. Re-read before any cycle artifact ships. Each row names the pattern, why it…
- [evaluation-loop-rubric](references/evaluation-loop-rubric.md): Evaluation-Loop Rubric — shared frame for the evaluate-* eval-loop critics. Why this is shared: the three…
- [rubric](references/rubric.md): Asset-Eval Rubric (v0.1). 7-dimension rubric for post-render visual-asset evaluation. Used by…

Specialist roles: [critic-agent](agents/critic-agent.md), [diagnosis-agent](agents/diagnosis-agent.md), [metric-ingest-agent](agents/metric-ingest-agent.md), [recommendation-agent](agents/recommendation-agent.md).

Worked examples: [asset-eval-cycle-walkthrough](references/examples/asset-eval-cycle-walkthrough.md).

Output formats and fallbacks: [format-conventions](references/format-conventions.md).

<!-- playbooks:end -->

1. Use `creative` to recover the approved communication job and acceptance criteria.
2. Use `convert` to diagnose the real rendered asset—not its prompt—across brief fidelity,
   message hierarchy, brand, legibility, accessibility, and render defects.
3. Use the [artifact-hygiene](../../methods/artifact-hygiene.md) method to verify the selected variant, file identity, dimensions,
   provenance, and regeneration boundary.

Read the asset-eval playbooks in [qa/](./) (metric
ingest, diagnosis, recommendation, critic). Do not paraphrase them.

Review one selected variant at a time and require the actual asset plus source brief. Separate strategic
brief failure from execution/render failure. Preserve what works; never infer deletion or cleanup
authority from a review verdict.

End with one terminal Review Packet for final human review: actual-output verdict, blocking/material
findings, what survives, exact re-render instructions, and one next action.
