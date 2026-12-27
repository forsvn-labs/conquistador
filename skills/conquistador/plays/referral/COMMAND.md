# Build a referral loop

Use when the user wants referral, invitation, or sharing-led growth.

<!-- playbooks:start -->
## Playbooks for this play

Use the brief to select current-stage resources. Read additional files only when their step or platform applies. Core files are references, not a mandatory reading list.

Core:

- [anti-patterns](references/anti-patterns.md): Anti-Patterns — Design Referral. [ANTI-PATTERN] — failure modes the orchestrator + critic guard against.…
- [incentive-economics](references/incentive-economics.md): Incentive Economics — Design Referral. the CPAU + payback contract the incentive-economist enforces.…
- [loop-models](references/loop-models.md): Loop Models — Design Referral. the loop-type library + the K-factor and cycle-time math the loop-architect…
- [rubric](references/rubric.md): Rubric — Design Referral (6 dimensions). the critic's quantitative scoring contract. Loaded at critic…

Specialist roles: [critic](agents/critic.md), [incentive-economist](agents/incentive-economist.md), [loop-architect](agents/loop-architect.md), [mechanic-copy](agents/mechanic-copy.md).

Worked examples: [referral-walkthrough](references/examples/referral-walkthrough.md).

Output formats and fallbacks: [format-conventions](references/format-conventions.md).

<!-- playbooks:end -->

1. Use `measure` to establish retained behavior before recommending an incentive.
2. Use `campaign` to define sender and recipient value, trigger, loop steps, K-factor/cycle-time
   model, economics, and a bounded first test.
3. Use `copy` for the invite, recipient expectation, disclosures, and recovery messages.

Read the referral playbooks in [referral/](./) (loop architect,
incentive economist, mechanic copy, K-factor rubric). Do not paraphrase them.

Refuse a rewarded loop when retention evidence is weak. Prefer product-native sharing utility before
cash or discount rewards. Cover self-referral, duplicate accounts, automation, privacy, rate limits,
reward timing, revocation, and support burden before scaling.

Run `audit` on the finished package before the Review Packet.

End with one terminal Review Packet for final human review: launch/no-launch decision, retention gate,
loop and economics, abuse controls, validation plan, and one next action.
