---
command: results
mode: video
description: "Evaluate an actual published or rendered short-form video against its brief, platform reality, audience response, and business signal, then produce a bounded next brief. Use after real output or performance evidence exists. Not for scripting a new video from scratch or authorizing publication."
metadata:
  version: 2.1.0
---

# Evaluate short-form output

Review the actual output and observed platform results, not only the concept, script, or storyboard.

<!-- playbooks:start -->
## Playbooks for this mode

Use the brief to select current-stage resources. Read additional files only when their step or platform applies. Core files are references, not a mandatory reading list.

Core:

- [anti-patterns](video/references/anti-patterns.md): Short-Form Eval — Anti-Patterns. Load when: critic agent fires (4-rubric gate) OR re-dispatch heuristic…
- [hook-archetypes](video/references/hook-archetypes.md): Opening choices for a useful short-form artifact. Start with the viewer's task and the evidence available…
- [rubric](video/references/rubric.md): Short-Form Eval Rubric — v0.1 (Provisional). Provisional rubric. Mandatory revision after cycle 2-3. The…
- [shortform-eval-method](video/references/shortform-eval-method.md): Short-Form Eval Playbook. The short-form pipeline produces hypotheses (briefs) and ships them as posts.…

Platform packs (read the one for each platform in the task): [CONTRACT](video/references/platform-intelligence/CONTRACT.md), [facebook](video/references/platform-intelligence/facebook.md), [founder-demo](video/references/platform-intelligence/founder-demo.md), [linkedin-launch](video/references/platform-intelligence/linkedin-launch.md), [linkedin](video/references/platform-intelligence/linkedin.md), [motion-background](video/references/platform-intelligence/motion-background.md), [newsletter](video/references/platform-intelligence/newsletter.md), [producthunt](video/references/platform-intelligence/producthunt.md), [reddit](video/references/platform-intelligence/reddit.md), [reels](video/references/platform-intelligence/reels.md), [shorts](video/references/platform-intelligence/shorts.md), [showhn](video/references/platform-intelligence/showhn.md), [tiktok](video/references/platform-intelligence/tiktok.md), [ugc](video/references/platform-intelligence/ugc.md), [x-launch](video/references/platform-intelligence/x-launch.md), [x](video/references/platform-intelligence/x.md), [youtube](video/references/platform-intelligence/youtube.md).

Specialist roles: [critic-agent](video/agents/critic-agent.md), [eval-runner-agent](video/agents/eval-runner-agent.md), [hook-strength-agent](video/agents/hook-strength-agent.md), [pattern-extractor-agent](video/agents/pattern-extractor-agent.md).

Worked examples: [shortform-eval-cycle-walkthrough](video/references/examples/shortform-eval-cycle-walkthrough.md).

Output formats and fallbacks: [sequential](video/fallbacks/sequential.md), [format-conventions](video/references/format-conventions.md).

<!-- playbooks:end -->

## Establish the evidence boundary

Record the platform, format, published or rendered asset, original brief, audience, distribution
conditions, date and observation window, comparable baseline, retention curve, engagement, qualified
action, and downstream signal supplied. Missing data stays unknown.

If no actual output exists, return an acceptance rubric. If output exists without mature performance
data, review execution now and defer performance conclusions to a dated observation window.

## Four-dimension review

1. **Brief fidelity:** Does the actual output express the intended audience, problem, mechanism,
   proof, and action without inventing claims?
2. **Attention and comprehension:** Do opening frames, pacing, spoken and on-screen language, visual
   hierarchy, and sound-off behavior make the argument understandable?
3. **Platform reality:** Did crop, safe zones, duration, captioning, encoding, distribution, or the
   platform's audience context change what viewers experienced?
4. **Outcome quality:** What do retention, completion, saves, comments, clicks, qualified actions,
   and downstream behavior show? Treat vanity engagement as diagnostic rather than the goal.

Compare the actual asset with the brief and evidence side by side. Identify confounders such as paid
boost, creator distribution, timing, a changed caption, small reach, or an incomparable audience.
Do not attribute an outcome to the creative when distribution or measurement can explain it.

## Produce the next brief

Return:

- evidence boundary and confidence;
- four-dimension findings with timecodes or concrete frames where possible;
- what to keep, change, and stop;
- one falsifiable learning;
- a bounded next brief that changes one consequential variable;
- observation window, primary outcome, guardrails, and reversal condition.

Write the cycle report under the host's durable artifacts directory (for example
`.forsvn/artifacts/mkt/evaluate-shortform/`) when one exists; otherwise return it inline. The
evaluator recommends; it does not publish, edit a live post, or approve release. Keep those actions
behind explicit human review.

Before delivery, load the recovered method instead of paraphrasing it:

- [hook-strength](video/agents/hook-strength-agent.md) and [eval-runner](video/agents/eval-runner-agent.md) in
  parallel against the brief, the observed opening, and the matching platform pack by exact file
  from [platform intelligence](video/references/platform-intelligence/CONTRACT.md):
  [facebook](../../../measure/references/platform-intelligence/facebook.md),
  [founder-demo](../../../measure/references/platform-intelligence/founder-demo.md),
  [linkedin](../../../measure/references/platform-intelligence/linkedin.md),
  [linkedin-launch](../../../measure/references/platform-intelligence/linkedin-launch.md),
  [motion-background](../../../measure/references/platform-intelligence/motion-background.md),
  [newsletter](../../../measure/references/platform-intelligence/newsletter.md),
  [producthunt](../../../measure/references/platform-intelligence/producthunt.md),
  [reddit](../../../measure/references/platform-intelligence/reddit.md),
  [reels](../../../measure/references/platform-intelligence/reels.md),
  [shorts](../../../measure/references/platform-intelligence/shorts.md),
  [showhn](../../../measure/references/platform-intelligence/showhn.md),
  [tiktok](../../../measure/references/platform-intelligence/tiktok.md),
  [ugc](../../../measure/references/platform-intelligence/ugc.md),
  [x](../../../measure/references/platform-intelligence/x.md),
  [x-launch](../../../measure/references/platform-intelligence/x-launch.md),
  [youtube](../../../measure/references/platform-intelligence/youtube.md);
- [pattern-extractor](video/agents/pattern-extractor-agent.md) for one atomic pattern-log entry;
- [critic](video/agents/critic-agent.md) against [rubric](video/references/rubric.md) and
  [anti-patterns](video/references/anti-patterns.md);
- [hook archetypes](../../../video/references/hook-archetypes.md),
  [format conventions](video/references/format-conventions.md), and
  [shortform eval method](video/references/shortform-eval-method.md).

If the host cannot run those as separate agents, use [sequential fallback](video/fallbacks/sequential.md).
The critic PASS is an internal quality gate on the evaluation itself; it is not a human verdict on
the video and never authorizes publication or live edits.

Composition, storyboard, and production briefs belong to `video`. This mode
scores what already shipped.
