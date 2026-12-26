---
name: check
description: "Run the rule-based marketing checker on a file, folder, or URL and fix what it finds."
metadata:
  version: 1.0.0
---

# Check marketing copy

Call `conquistador_check` before handing over a draft. Send one deliverable
at a time as `text`. Read the actual text through an authorized host tool
if the user supplied a file or URL. Never pass the file path as the draft.

Supply the intended `channel`, the `format` (markdown, text, or html),
the factual `context`, and `maxWords` if a word limit applies. Report
errors and warnings. A clean check cannot establish factual accuracy.

## Fix the findings

Work through the findings in order of severity: `error`, then `warning`. `advisory` findings are
optional; fix them when the fix is cheap.

1. **Unsupported claims** (`claim-*`). Use a source the user gave you, or one in `PRODUCT.md` or
   `GROWTH.md`, and put it beside the claim. If no source exists, cut the claim or replace it with
   a specific fact. Never invent a number, source, customer, quote, or deadline to clear a finding.
   If only the user can supply the source, ask in one line.
2. **AI-writing tells** (`ai-*`). Rewrite the sentence with the concrete fact or action. Do not
   swap one stock word for another.
3. **Calls to action** (`cta-*`). Name the action and the result: "Book a 20-minute demo", not
   "Learn more".
4. **Channel limits** (`x-*`, `linkedin-*`, `meta-*`, `email-subject-*`, `rsa-*`). Cut to the
   limit. Keep the benefit and the offer; cut adjectives first.
5. **Email compliance** (`email-*`). Add the unsubscribe link and postal address, or the
   platform's merge tags for them. Remove fake "Re:" and "Fwd:" prefixes.
6. **Link hygiene** (`link-*`). Use https, fill placeholder links, and add `utm_source`,
   `utm_medium`, and `utm_campaign` to campaign links.

## Rerun at most once

After you fix the findings, run the check one more time. Then stop. Report what you fixed and
list the findings you left, each with a reason. Do not loop on the checker.

## Hand off the final text

Use `conquistador_verify` with the exact draft, receipt, and expected inputs.
Keep any accepted exceptions visible. Never claim a clean result if the check
reports blocking findings. Only a signed receipt can authenticate that result.
