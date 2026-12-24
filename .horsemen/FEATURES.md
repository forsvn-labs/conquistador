# Conquistador playbook

## Start

Use Node 22.18 or later and a coding agent you have signed in to. In your
project folder, run `npx conquistador@latest` or `bunx conquistador@latest`.
Review the install, then run `/conquistador init` **in the agent**. Check the
funnel in `GROWTH.md` before you ask for a draft.

See the [usage guide](../docs/USAGE.md), [command and play reference](../docs/README-REFERENCE.md),
[install routes](../INSTALL.md) and [illustrated guides](https://conquistador.app/docs).

## Features

### Install for a coding agent

1. Run `npx conquistador@latest install`. In **Agents**, press Space to select agents and Enter to continue.
2. In **Review**, press `o` for **More options**. Choose project scope if you want the install here only.
3. Confirm **Install**. In **Done**, follow the start command for your agent.

**Result:** The terminal lists each install and its checks. A failed step does not cancel the others.

**Example:** `npx conquistador@latest --providers=codex --scope=project --dry-run` prints the project plan without writing files.

**Tip:** For scripts, inspect `--json` output. Use `-y` to apply a reviewed plan.

**Limits:** The installer supports [16 agents](../INSTALL.md#install). Without a terminal or `-y`, a normal install prints the plan and exits with code 2.

### Choose a skill, plugin or local server

1. For a single skill folder, run `npx conquistador@latest skills`. For a native plugin, run `npx conquistador@latest plugins`.
2. Review the target and confirm. For a local MCP client instead, set the server command to `npx` and its arguments to `conquistador@latest` and `mcp`.
3. Reopen the agent or refresh the client's tool list.

**Result:** The agent exposes Conquistador, or the MCP client lists tools such as `conquistador_brief`.

**Example:** `npx conquistador@latest mcp` waits for protocol requests on standard input.

**Tip:** Use the [standalone MCP guide](../INSTALL.md#standalone-mcp) if your client needs a configuration file.

**Limits:** Skills add no hooks or MCP server. Native plugins support Claude Code, Codex, Grok, Cursor and Copilot CLI.

### Update, repair or remove an install

1. Run `npx conquistador@latest` again to open the manager.
2. For repairs, choose **Check and repair** on the home menu.
3. To update or remove one install, open **Settings** → **Installed items**.
   Select an item and press Enter to check its path and scope.
4. Press `u` to update or `r` to remove. Check which agents share the folder before you confirm.

**Result:** The manager shows the outcome for each selected item.

**Example:** `npx conquistador@latest doctor --fix` attempts repairs. Use `npx conquistador@latest update` or `npx conquistador@latest remove` for the other actions.

**Tip:** From **Installed items**, press Esc to return to the home menu. Use `--plain` for line prompts.

**Limits:** Removing a shared skill can affect several agents.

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

1. Save the text as `draft.md`. Run `npx conquistador@latest check --channel email --max-words 74 draft.md`.
2. Fix the reported claims, wording, links or channel issues. Run the check again.

**Result:** The terminal shows the line, rule and suggested fix. Exit 2 means findings. Exit 1 means a target could not be scanned.

**Example:** `npx conquistador@latest check --max-words 5 README.md` reports `over-word-limit` for this project's README.

**Tip:** Run `conquistador check --rules` with the installed CLI for the [rule list](../docs/CHECK.md). For MCP, use `conquistador_check` with `maxWords`.

**Limits:** The rules use no model. They cannot verify every claim. A waiver cannot remove the word limit.

### Connect a hosted agent

1. Add `https://mcp.forsvn.com/mcp` in the client. Sign in with OAuth or use a named API key.
2. For a key, install the CLI with `npm i -g conquistador`, run `conquistador login`, then `conquistador keys create ci-bot`.
3. Save the key when it appears. Configure the client and refresh its tools.

**Result:** The client lists the hosted tools. `conquistador keys list` shows key names and use dates.

**Example:** `conquistador keys revoke ci-bot` stops that key only.

**Tip:** Give each agent, app or job its own key. See [installation](../INSTALL.md) before you log out.

**Limits:** A key appears only once. Finish sign-in before you change keys. Concurrent writes can lose a change.

### Add tools to a server app

1. Run `npm i @forsvn/conquistador` in the app folder.
2. Import `createConquistador`. Register its `tools` and `instructions` with the agent. Pass requests to `callTool`.

**Result:** Calls return `content` and, where available, `structuredContent`. Check `isError` before using a result.

**Example:** `node --input-type=module -e 'import {createConquistador} from "@forsvn/conquistador"; console.log(createConquistador().tools.length)'` prints `8` in 0.16.1.

**Tip:** See the [app guide](../docs/APP-INTEGRATION.md) for a `conquistador_brief` call or an MCP mount with `@forsvn/conquistador/mcp`.

**Limits:** Your app provides authentication, context, model access and approval.

### Check a proposed method

1. In a source checkout, follow [Distill](../docs/DISTILL.md) to prepare private notes. Compare each request with its intended command.
2. Run the route check. Review missing targets and mismatches separately. Check dated facts before proposing a change.

**Result:** The route report shows where a request takes the wrong path. The freshness check flags overdue or invalid dates.

**Example:** `node tools/distill.mjs routes --notes ./notes` checks a prepared notes folder. `node tools/freshness.mjs` checks the bundled methods.

**Tip:** Use the [review intervals](../docs/META-WATCH.md#5-check-freshness) to decide which sources to revisit.

**Limits:** Keep notes outside public source. Routing does not measure writing quality. Changes to craft rules need human comparisons.
