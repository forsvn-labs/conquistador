# Conquistador playbook

## Start

[Install the native server](../INSTALL.md), then add its absolute path to your
agent. Use a plain request such as “Use Conquistador to plan a product launch.”
The plugin also provides shortcuts for common methods.

## Features

### Install for a coding agent

1. Download [install.sh](https://github.com/forsvn-labs/conquistador/releases/download/v0.17.1/install.sh), inspect it and run `sh install.sh` in the download folder.
2. Register the printed path as a stdio command with no arguments.
3. Restart the connection and call `conquistador_methods`.

**Result:** Your agent can use nine tools and four prompts.

**Example:** `Use Conquistador launch for my scheduling app.`

**Tip:** Use `--version` in the terminal to check which executable you installed.

**Limits:** A local session ends when the process exits. Save your results before updates.

### Record your funnel

1. Run `/conquistador init` in your agent. Give the product, paying customer and steps from discovery to purchase.
2. Answer the questions about missing facts. Review `PRODUCT.md` and `GROWTH.md`.

**Result:** Later tasks can read your product facts and funnel instead of asking you again.

**Example:** `/conquistador init` starts the interview. Look for **Funnel** in `GROWTH.md`.

**Tip:** Correct the files before you ask for the next draft.

**Limits:** The agent needs your evidence for rates and customer claims.

### Test a growth target

1. Give `/conquistador funnel` a target, dates, current counts and capacity.
2. Check the required volume at each step against what you can deliver.

**Result:** You see what limits growth and which assumption to test first.

**Example:** `/conquistador funnel Can we add 10 customers in June at 5% trial conversion?` requires 200 trials at that rate.

**Tip:** State how much time remains. Separate measured rates from assumptions.

**Limits:** This is a feasibility check. It cannot predict actual sales.

### Choose a channel

1. Run `/conquistador channels` with your audience, offer, time and budget.
2. Check the proposed test, the signal to watch and the rule for stopping.

**Result:** The agent recommends a channel to test first.

**Example:** `/conquistador channels Reach independent shops with a free trial and two hours a week.`

**Tip:** Include channels you already tried and their results.

**Limits:** A recommendation does not authorize spend.

### Diagnose a change and plan a campaign

1. Run `/conquistador diagnose` with the metric, comparison periods and counts. Check the proposed cause.
2. Use `prioritize` to rank tests, `pricing` for packages or `campaign` for a plan. Prefix each with `/conquistador`.
3. Run `/conquistador measure` to define how to judge the result.

**Result:** Your agent connects a test to a funnel stage and a measure of success.

**Example:** `/conquistador diagnose Trials stayed at 100 per month. Paid upgrades fell from 10 to 5. What should we check first?`

**Tip:** Use `/conquistador launch` to chain positioning, campaign, posts, copy, audit and measurement.

**Limits:** Counts alone cannot establish the cause of a change.

### Draft and review copy

1. Run `/conquistador position` with the buyer, problem and evidence.
2. Use `/conquistador copy` for finished copy or `/conquistador outreach` for a cold email. Give the channel and offer.
3. Run `/conquistador audit` on the result. Verify each claim before you publish or send.

**Result:** You get a draft to review. The first cold email leads with the offer and stays under 75 words.

**Example:** `/conquistador outreach Offer a free inventory checklist to shop owners. Ask if they want a copy.`

**Tip:** Plain requests also work. The plugin exposes `position`, `copy`, `diagnose`, `pricing`, `campaign`, `channels` and `funnel` as standalone skills.

**Limits:** You decide whether to send, publish or spend. A draft is not proof of delivery.

### Check a draft

1. Pass the exact draft and approved facts to `conquistador_check`.
2. Correct unsupported claims and check the final text again.
3. Ask a person to review it. Use `conquistador_verify` to confirm that the receipt matches.

**Result:** The agent can show findings and a receipt for the checked version.

**Example:** `{"text":"Try the booking calendar.","channel":"email","maxWords":120}`

**Tip:** Supply the expected context, channel, and word limit when verifying the receipt.

**Limits:** An unsigned receipt confirms the text match only. A check cannot prove a claim or authorize delivery.
