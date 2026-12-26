# Connect accounts when the task needs them

Start the requested outcome. Connect an account only when live data or a live action would make
the result better, or when the user asks to connect their stack. Do not open with a tool
questionnaire.

Conquistador names capabilities (`crm.read`, `ads.read`, `email.send`). The user connects the
services they already use in Executor. Executor holds the credentials outside the agent and
exposes the tools.

## Connect

1. Inspect authorized integrations in the host. Prefer the available Executor MCP tools.
2. If a provider is missing, use the host's connection settings. Ask the user to complete provider sign-in there if necessary.
3. Select the narrowest tool from the [capability recipes](../integrations/README.md). Verify a bounded read, then continue the task under the [setup rules](../standards/setup.md#use-live-data-through-executor).

## Keep these rules

- Never ask for keys, tokens, or passwords in chat. Never copy them into commands or files.
- A connection does not authorize a write. Before each send, publish, spend, or data change, show
  the exact payload and get the user's explicit approval.
- Discovery is not proof. A capability is verified only after one read returns a result.
