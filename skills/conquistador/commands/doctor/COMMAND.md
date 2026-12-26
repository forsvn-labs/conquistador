---
name: doctor
description: "Verify which server the agent is using and report the first failed step."
metadata:
  version: 1.0.0
---

# Check a native connection

Verify which server the agent is using and report the first failed step.

1. Inspect the configured stdio command. Use the absolute path to `conquistador-mcp` with no arguments.
2. Run the same executable with `--version`. Confirm the agent can start that build.
3. Reconnect and check the server name and version from MCP initialization. Expect nine tools and four prompts.
4. Call `conquistador_methods`, then search for `launch`. If local notes are missing, check the server's playbook paths and restart after saving current results.
5. Report what worked. Before changing host settings, explain the change and confirm the user's scope.
