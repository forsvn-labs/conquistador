---
workflow: launch
label: Launch a product or feature
replaces: "launch, launch-product, gtm, position-to-campaign"
chain:
  - { skill: position, when: "no accepted positioning in PRODUCT.md or GROWTH.md" }
  - { skill: campaign }
  - { skill: social, for: "channel-native launch posts and listing" }
  - { skill: copy, for: "launch page and email" }
  - { skill: creative, when: "the launch needs gallery or media assets" }
  - { skill: campaign, mode: run-of-show, legacy: event, when: "the launch has timed people, rooms, demos, or live dependencies" }
  - { skill: audit, for: "pre-ship review of the finished package" }
  - { skill: measure }
---

# Launch a product or feature

Deliver one finished launch package for named channels: the bet, every asset ready to use, and
the signal that decides keep, change, or stop. Choose your own order inside each step.

## Launch steps and hand-offs

Run each step with its skill. A skill that is not installed as its own skill runs as
`/conquistador <skill>`, or through `conquistador_brief`. Skip a step whose condition is false.

| Step | Skill | Run when | Must hand on |
|---|---|---|---|
| 1 | `position` | No accepted positioning in `PRODUCT.md` or `GROWTH.md` | Audience, costly moment, promise, proof, main objection |
| 2 | `campaign` | Always | Qualified outcome, funnel stage and metric, channel roles, sequence, asset list, owners |
| 3 | `social` | Always | Channel-native listing and posts for each named channel, reply bank |
| 4 | `copy` | Always | Launch page and launch email, paste-ready |
| 5 | `creative` | The launch needs gallery or media assets | Briefs or assets that show only real product behavior |
| 6 | `campaign`, run of show (today `/conquistador event`) | Timed people, rooms, demos, or live dependencies | Run of show with owners and fallbacks |
| 7 | `audit` | Always | Ranked fixes on the finished package, applied |
| 8 | `measure` | Always | Signal, window, and keep, change, or stop rule |

Every step starts from the hand-off of the steps before it. Do not repeat discovery that an
earlier step finished.

## First campaign

For `gtm` or `position-to-campaign`, use the first-campaign mode. Carry one primary asset through these five steps.

1. `position` supplies the audience, promise, proof and main objection.
2. `campaign` chooses the first campaign and its qualified outcome.
3. `copy` produces the finished primary asset.
4. `audit` checks the assembled work and ranks the fixes.
5. `measure` names the first qualified signal and the condition for reversing the decision.

## Acceptance checks

Run these on the whole package before handoff. Do not print them.

- One message spine (audience, problem, promise, proof, offer, action) runs through every
  asset; each channel has one job, one funnel stage, and one metric.
- Every claim traces to the user's facts or to a sourced step output. No fake engagement,
  testimonials, or numbers.
- Current platform rules were checked for each named channel.
- The package is complete for every named channel; nothing says "TBD" without an owner.

## Approvals

Nothing is sent, published, posted, scheduled, spent, or uploaded without the user's explicit
approval for that exact action. Approval governs actions; it adds nothing to the deliverable.
