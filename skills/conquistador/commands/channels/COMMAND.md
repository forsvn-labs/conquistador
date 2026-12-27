---
name: channels
description: "Choose the marketing channel to test next, with current evidence for it."
metadata:
  version: 2.3.0
---

# Research a channel decision

Choose where and how to operate from evidence, fit, and capacity—not popularity.

<!-- playbooks:start -->
## Playbooks for this method

Use the brief to select current-stage resources. Read additional files only when their step or platform applies. Core files are references, not a mandatory reading list.

Core:

- [anti-patterns](references/anti-patterns.md): Platform Evidence Research — Anti-Patterns. Load when: critic-agent fires (5-rubric gate) OR a re-dispatch…
- [channel-evidence-method](references/channel-evidence-method.md): Channel Evidence Method. Social, SEO, short-form, and evaluation skills make recommendations about…
- [creator-channel-fit](references/creator-channel-fit.md): Creator Channel Fit. Load when: a plan considers paying creators or influencers with an existing audience…
- [evidence-protocol](references/evidence-protocol.md): Platform Evidence Research — Evidence Protocol. Load when: any agent intakes, tags, validates, or reasons…

By step: [confidence-labeling](references/confidence-labeling.md), [growth-doctrine](references/growth-doctrine.md), [instagram](references/platforms/instagram.md), [linkedin](references/platforms/linkedin.md), [tiktok](references/platforms/tiktok.md), [x](references/platforms/x.md), [youtube](references/platforms/youtube.md), [scoring-rubrics](references/scoring-rubrics.md).

Specialist roles: [benchmark-agent](agents/benchmark-agent.md), [critic-agent](agents/critic-agent.md), [evidence-intake-agent](agents/evidence-intake-agent.md), [recommendation-agent](agents/recommendation-agent.md), [synthesis-agent](agents/synthesis-agent.md).

Worked examples: [platform-evidence-walkthrough](references/examples/platform-evidence-walkthrough.md).

Output formats and fallbacks: [sequential](fallbacks/sequential.md), [format-conventions](references/format-conventions.md).

<!-- playbooks:end -->

## Define the decision

Name the product, audience, outcome, candidate channels, time horizon, operator capacity, and what
would change the choice. A channel audit without a decision becomes a fact dump.

## Keep evidence types separate

Collect and label:

- owned/account performance with source, window, sample, and comparable format;
- operator-supplied experience and constraints;
- current primary platform documentation and policy;
- current observed examples or manual sampling;
- third-party benchmarks with population and comparability;
- inference and unknowns.

Use freshness appropriate to the claim. Reverify volatile formats, ranking signals, policy, pricing,
and platform features at execution time. Owned results can guide account-specific choices without
overriding brand, safety, or channel-fit floors.

## Compare fit

For each channel assess:

- audience habitat and intent;
- native format and value delivered in-channel;
- proof available;
- distribution/access advantage;
- feedback speed;
- production and participation capacity;
- destination readiness;
- safety, policy, and reputation risk;
- primary outcome and realistic diagnostics.

Before you compare channels, run these checks:

- **Sales motion.** Match the motion to deal size and customer value. Large deals need
  relationship selling, often founder-led. Mid-size deals need a small sales team that starts where
  the pain is sharpest and expands inside the account. Low-price, broad products need advertising,
  content, or another one-to-many channel. Treat a referral loop as a channel only when normal use
  of the product invites other people.
- **Dead zone.** When the price is too low to pay for a salesperson and the buyers are too scattered
  for broad reach to pay back, say so in the plan. Do not hide the gap behind a channel list.
- **Existing demand.** Show evidence that buyers already search for or ask about this category.
  Without it, rank intent-capture channels (search ads, SEO) low and prefer awareness, community,
  creator, or referral channels.
- **Creators.** When creators or influencers are a candidate, apply
  [creator channel fit](references/creator-channel-fit.md) before you rank them.

For each test candidate, also record setup time, time until the result can be read, and whether you
can stop or change the test while it runs. A cheap test that cannot be read inside the decision
window ranks lower.

Recommend one primary channel and at most one secondary channel until a channel works at an
acceptable cost. Do not spread a small budget across many channels.

Include a veto: when the product should not use the channel.

State the reversal evidence that would change the recommendation and a revisit trigger tied to new
owned results, platform change, capacity, or destination readiness—not merely the passage of time.
Add a new channel when the working channel shows saturation, such as rising unit cost or falling
response from the same audience.

## Route elsewhere

This command chooses channels from evidence; it does not own the downstream work. Include it when the
ask is which channel(s) to operate and with what role, format, and first test. Hand off when the ask
moves past the choice:

- Budget math across chosen channels → `budget`.
- Turning a channel choice into a dated campaign plan → `campaign`.
- Reading performance after launch → `measure`.

Measuring owned accounts is this command's job; discovering what works in the wild belongs to
`ideas`, and positioning questions belong to `position`.

## Deliver

Return:

1. decision and evidence boundary;
2. owned-evidence readout;
3. public evidence with source/freshness notes;
4. focused channel comparison;
5. recommended channel, role, format, and first test;
6. channels to defer and why;
7. next evidence, reversal evidence, revisit trigger, and date.

Before delivery, load the recovered method instead of paraphrasing it:

- [evidence intake](agents/evidence-intake-agent.md) per in-scope platform, then
  [benchmark](agents/benchmark-agent.md);
- [synthesis](agents/synthesis-agent.md) and [recommendation](agents/recommendation-agent.md);
- [critic](agents/critic-agent.md) against the five provenance rubrics;
- [evidence protocol](references/evidence-protocol.md),
  [scoring rubrics](references/scoring-rubrics.md),
  [confidence labeling](references/confidence-labeling.md),
  the matching [platform schema](references/platforms/), and
  [anti-patterns](references/anti-patterns.md) before ship.

If the host cannot run those as separate agents, use [sequential fallback](fallbacks/sequential.md).
Write the evidence artifact under `.forsvn/artifacts/mkt/research-channel/` when that store exists;
otherwise deliver it inline in the reply. Coverage flags gate
recommendations: MEASURED normal, PARTIAL capped at confidence M, NO_EVIDENCE recommend nothing.
Gaps are findings — never pad them with guesses.

Do not publish, contact communities, access private analytics, or change live channel settings without
explicit approval.
