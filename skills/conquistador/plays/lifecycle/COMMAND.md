# Run a lifecycle campaign

Use for activation, onboarding, retention, re-engagement, or other behavior-triggered
communication.

<!-- playbooks:start -->
## Playbooks for this play

Use the brief to select current-stage resources. Read additional files only when their step or platform applies. Core files are references, not a mandatory reading list.

Core:

- [anti-patterns](references/anti-patterns.md): Anti-Patterns — Design Lifecycle. [ANTI-PATTERN] — failure modes the orchestrator + critic guard against.…
- [copy-rules](references/copy-rules.md): Copy Rules — Design Lifecycle. the per-step copy contract the copy agent enforces. Loaded at Layer-2 copy…
- [flow-patterns](references/flow-patterns.md): Flow Patterns — Design Lifecycle. the per-flow-type pattern library the flow-architect draws on. Each…
- [rubric](references/rubric.md): Rubric — Design Lifecycle (6 dimensions). the critic's quantitative scoring contract. Loaded at critic…

By step: [measurement](references/measurement.md).

Specialist roles: [copy](agents/copy.md), [critic](agents/critic.md), [flow-architect](agents/flow-architect.md), [measurement](agents/measurement.md).

Worked examples: [lifecycle-walkthrough](references/examples/lifecycle-walkthrough.md).

Output formats and fallbacks: [format-conventions](references/format-conventions.md).

<!-- playbooks:end -->

1. Use `campaign` to define one lifecycle job, behavioral entry event, progress events, branches,
   suppression, exit, and primary behavioral signal.
2. Use `copy` for the smallest finished message set that advances the next missing condition.
   Load [copy lifecycle sequences](../../commands/copy/references/lifecycle-sequences.md) for one-job-per-touch abandoned-cart,
   post-purchase, and win-back copy patterns. Read the lifecycle playbooks in
   [lifecycle/](./) (flow architect, copy rules, measurement) for
   trigger, suppression, and activation design.
3. Use `measure` to evaluate transition behavior; opens are diagnostics, not the outcome.

Every message must be justified by current state. Do not fill a calendar, repeat a completed action,
or expose sensitive product data in notifications. Include consent, frequency, control group or
comparison where feasible, and recovery from stale or conflicting state.

Run `audit` on the finished package before the Review Packet.

End with one terminal Review Packet for final human review: event contract, finished messages,
suppression/exit rules, measurement and stop conditions, and one next action.
