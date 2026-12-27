---
name: outreach
description: "Write signal-led outreach sequences, follow-ups, and reply handling."
metadata:
  version: 3.0.0
---

# Write outreach people answer

Lead with the strongest true fact, ask once, and keep the recipient in control. Draft from the
craft first; check the facts after the draft exists.

<!-- playbooks:start -->
## Playbooks for this method

Use the brief to select current-stage resources. Read additional files only when their step or platform applies. Core files are references, not a mandatory reading list.

Core:

- [anti-patterns](references/anti-patterns.md): Outreach failures and repairs. Do not ban ordinary pronouns, greetings, punctuation, or formal language as…
- [cold-email-frameworks](references/frameworks/cold-email-frameworks.md): Outbound craft: cold email and DMs. Write the outbound message a busy stranger reads in seconds and…
- [sequences](references/frameworks/sequences.md): Write a cold email sequence and its follow-ups. Use when a request covers more than one touch. In a…
- [method](references/method.md): Check outreach after drafting. Draft first from the craft reference. Then run this check on the finished…

By step: [email-operations](references/channels/email-operations.md), [email](references/channels/email.md), [imessage](references/channels/imessage.md), [linkedin](references/channels/linkedin.md), [platform-proposals](references/channels/platform-proposals.md), [twitter](references/channels/twitter.md), [copy-validation-rubric](references/copy-validation-rubric.md), [account-program](references/frameworks/account-program.md), [ctas](references/frameworks/ctas.md), [objections](references/frameworks/objections.md), [offers](references/frameworks/offers.md), [outreach-decisions](references/frameworks/outreach-decisions.md), [personalization-signals](references/frameworks/personalization-signals.md), [structures](references/frameworks/structures.md), [community](references/modes/community.md), [creator-sponsorship](references/modes/creator-sponsorship.md), [early-stage](references/modes/early-stage.md), [intro-request](references/modes/intro-request.md), [no-pitch-research](references/modes/no-pitch-research.md), [partnership](references/modes/partnership.md), [saas](references/modes/saas.md), [services](references/modes/services.md), [proof-types](references/proof-types.md).

Specialist roles: [composer](agents/composer.md), [critic](agents/critic.md), [proof-selector](agents/proof-selector.md), [reply-classifier](agents/reply-classifier.md), [reply-composer](agents/reply-composer.md), [signal-analyst](agents/signal-analyst.md), [strategist](agents/strategist.md), [voice-auditor](agents/voice-auditor.md).

Worked examples: [critic-case-sourced-signal-no-pitch](references/examples/critic-case-sourced-signal-no-pitch.md), [critic-case-useful-neutral-template](references/examples/critic-case-useful-neutral-template.md), [critic-case-weak-signal-claim-bearing](references/examples/critic-case-weak-signal-claim-bearing.md), [critic-case-weak-vague-template](references/examples/critic-case-weak-vague-template.md), [missing-signal-neutral-template](references/examples/missing-signal-neutral-template.md), [missing-signal-no-pitch](references/examples/missing-signal-no-pitch.md), [missing-signal-observed-opener](references/examples/missing-signal-observed-opener.md), [missing-signal-weak-template](references/examples/missing-signal-weak-template.md), [pairs-relationships](references/examples/pairs-relationships.md), [pairs-sales](references/examples/pairs-sales.md), [saas-sequence-no-proof](references/examples/saas-sequence-no-proof.md), [sourced-signal-no-pitch](references/examples/sourced-signal-no-pitch.md), [weak-signal-claim-bearing](references/examples/weak-signal-claim-bearing.md), [write-outreach-walkthrough](references/examples/write-outreach-walkthrough.md).

Output formats and fallbacks: [sequential](fallbacks/sequential.md), [format-conventions](references/format-conventions.md).

<!-- playbooks:end -->

## 1. Draft from the craft

Read the craft reference, `cold-email-frameworks` in the Core list above, first. Pick the structure
for the situation: strong signal, no signal, credential-led, give-first, warm, follow-up, or breakup.
Add the matching [channel](references/channels/) and [mode](references/modes/) file. Use
[early-stage](references/modes/early-stage.md) and its
[worked sequence](references/examples/saas-sequence-no-proof.md) when the sender has no publishable
proof, and
[sequences](references/frameworks/sequences.md) for more than one touch. Compare the draft with the
annotated pairs in the worked examples above: `pairs-sales` for sales and `pairs-relationships` for
partner, investor, and reply messages.

Write from the facts the user supplied. If the strongest version needs a fact you do not have,
leave that line out and list the fact as a question for the sender. A signal line at scale is a
merge field fed by a sourced column, with a no-signal version for rows without a source.
For many accounts, channels, or senders, tier the accounts with the
[account program](references/frameworks/account-program.md). For an introduction through a mutual
contact, use the [intro request](references/modes/intro-request.md) mode.

Prepare short reply handling for interested, objection, not now, wrong person, proof question,
unsubscribe, and ambiguous replies with the `objections` playbook listed above.

## 2. Check the finished draft

Run the check, `method` in the Core list above, on the draft: evidence sheet, route, claim boundaries,
signal sources, stop rules, the [message decisions](references/frameworks/outreach-decisions.md),
and the [review rubric](references/copy-validation-rubric.md). Repair a
failed claim by narrowing or deleting it, never by inventing a fact. Then read the repaired draft
against the craft again: a fix must not leave it longer, vaguer, or sender-first.

Routes and labels:

- **Targeted `READY`:** a sourced recipient signal (URL, quote, dated post, or named event with a
  source). A job title or company category is segment, not signal.
- **Sale without a signal:** `READY` with conditional relevance. State the situation as a question
  or an "if"; never say the recipient has the problem.
- **No-pitch research without a signal:** `NEEDS_SIGNAL`. Return a labeled generic template with
  affiliation, research intent, one question about current practice, and freedom to ignore it.
  Use the [no-pitch research](references/modes/no-pitch-research.md) mode. One requested research
  message stays one message, with no follow-up, reply bank, or campaign package.

These labels are editorial. They do not verify targeting and do not grant send permission.

## 3. Deliver

Return:

1. selection signal and exclusions;
2. finished sequence;
3. proof and personalization sources;
4. reply bank;
5. compliance and deliverability checklist;
6. qualified-conversation metric, diagnostics, batch size, and stop rule.

The six-part package applies to claim-bearing outreach or a requested sequence. For one bounded
`no-pitch-research` draft, return the selection signal, finished message, claim boundary, action
boundary, and pre-send gaps.

State the identity, opt-out, suppression, lawful-basis, and platform-policy requirements the
operator must verify. Predefine monitoring for delivered volume, bounce, complaint, unsubscribe,
reply quality, and sender reputation. Stop when deliverability or compliance crosses the boundary
set before sending. Post-send interpretation belongs to `results`; planned metrics are not results.

Do not send, enrich, upload contacts, write to a CRM, or schedule a sequence without explicit
approval for the exact action, final payload, recipient scope, account, and timing.

## Stops

Fail closed and say which stop fired:

- **Missing signal (targeted readiness):** no public, operator-supplied, or permissioned recipient
  observation. Do not write "Saw you…", "Noticed you…", or any observed-person opener. For
  `no-pitch-research`, mark `NEEDS_SIGNAL` and emit the labeled generic template. For a sale, write
  `READY` and continue with conditional framing. Do not mark `NEEDS_SIGNAL` on a sales pass.
- **Fabricated observation:** an observed-person opener without a source is a FAIL even when the
  file also says "placeholder" or "signal missing". A merge field fed by a sourced column, one
  source and date per row, is not a placeholder; a free slot for someone to fill by guess is.
- **Missing proof:** a claim without a verified proof point is blocked. Explicit
  `no-pitch-research` uses no seller proof.
- **External action:** send, enrich, CRM write, upload, and schedule stay behind explicit human
  approval.
- **Human verdict:** a draft is not a send.

## Roles and fallback

Run the roles in this order: [signal-analyst](agents/signal-analyst.md) records what the user
supplied; [strategist](agents/strategist.md) picks the situation, structure, and ask;
[composer](agents/composer.md) drafts from the craft; [proof-selector](agents/proof-selector.md)
checks each claim; [voice-auditor](agents/voice-auditor.md) checks craft and voice;
[critic](agents/critic.md) scores the result. Replies use
[reply-classifier](agents/reply-classifier.md) and [reply-composer](agents/reply-composer.md).
Load [proof types](references/proof-types.md), [copy validation](references/copy-validation-rubric.md),
and [anti-patterns](references/anti-patterns.md) for the check.

If the host cannot run separate agents, use the [sequential fallback](fallbacks/sequential.md).
Write artifacts under `.forsvn/artifacts/mkt/write-outreach/` when that store exists; otherwise
return them inline. Post-send diagnosis belongs to `results`.
