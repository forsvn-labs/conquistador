---
name: connect
description: "Find a host tool that can supply the requested data or action."
metadata:
  version: 1.0.0
---

# Connect the user’s services

Find a host tool that can supply the requested data or action.

Read [Connect accounts](../../methods/connect-accounts.md) and the relevant
[capability recipe](../../integrations/README.md). Use the host's connected
Executor tools. Verify one bounded read when authorized. If a capability is
unavailable, continue from supplied facts and identify what is missing.
Never collect credentials in chat. Ask for explicit approval before each write.
