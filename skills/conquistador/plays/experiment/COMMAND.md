# Run a measured growth experiment

Use for a campaign or growth initiative that must learn across bounded cycles.

<!-- playbooks:start -->
## Playbooks for this play

Use the brief to select current-stage resources. Read additional files only when their step or platform applies. Core files are references, not a mandatory reading list.

Core:

- [anti-patterns](references/anti-patterns.md): Run Pipeline — Anti-Patterns. Load at critique time (Layer 2) and before any stage transition.
- [eval-only-mode](references/eval-only-mode.md): Run Pipeline — Eval-Only Mode (loop-workspace scaffold). Load when: the invocation is --eval-only or an…
- [pipeline-spec](references/pipeline-spec.md): Pipeline Spec — the staged closed-loop runtime. The contract for run-pipeline: the stage model, the gate…

Specialist roles: [critic-agent](agents/critic-agent.md), [eval-loop-critic-agent](agents/eval-loop-critic-agent.md), [loop-architect-agent](agents/loop-architect-agent.md), [metric-designer-agent](agents/metric-designer-agent.md), [pipeline-architect-agent](agents/pipeline-architect-agent.md), [scope-guard-agent](agents/scope-guard-agent.md).

Worked examples: [closed-loop-walkthrough](references/examples/closed-loop-walkthrough.md).

<!-- playbooks:end -->

1. Use `campaign` to fix one segment, hypothesis, intervention, primary signal, guardrails,
   scope, kill switch, and stop rule.
2. Use the relevant creation outcome, such as `outreach`, for Cycle 1.
3. Use `measure` to decide keep, revise, or stop from actual results.
4. Change one hypothesis for Cycle 2 only when Cycle 1 evidence supports continuing.

Read the loop playbooks in [experiment/](./) (loop
architect, metric designer, scope guard, eval-loop critic, pipeline spec). Do not paraphrase them.

Each run starts from the same recorded baseline and contract so retries do not drift. A safety,
compliance, or below-threshold kill switch ends the initiative rather than triggering another round.
Never promote a two-cycle observation into a universal rule. Optional persistence is one approved
Markdown record, not a manifest, graph, router, database, or background process.

End with one terminal Review Packet for final human review: current evidence, decision, bounded
learning proposal, remaining uncertainty, and one next action.
