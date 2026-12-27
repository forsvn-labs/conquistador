# Move to the native MCP server

The native distribution contains one local stdio executable. Install the
build for your operating system and CPU. Set the MCP command to the absolute
path of `conquistador-mcp` with no arguments. Remove an earlier Node or npx
launcher from the same client to avoid duplicate tools.

Keep your product facts, growth notes, and playbooks. Pass relevant facts as
`context` to the brief and draft checker. Save active work before reconnecting.
Session tokens do not transfer between processes.

| Earlier task | Native equivalent |
| --- | --- |
| Select a method | Call `conquistador_brief` with the task. |
| Run a play | Start `conquistador_workflow` with a play name and follow each step. |
| Review a file | Read it through the host, call `conquistador_check` on the text, then show the exact draft to a person. |
| Verify a check | Call `conquistador_verify` with the expected inputs. Keep the signing key in the server environment. |
| Import the JavaScript API | Start the executable in your app and use an MCP stdio client. |
| Connect external services | Configure integrations and permissions in the host. |

The native executable does not serve HTTP, manage accounts, install hooks,
or run a separate desktop app. It does not replace the hosted OAuth service.
If you need those older interfaces, keep the existing installation while you
migrate. The [last source with the JavaScript adapters](https://github.com/forsvn-labs/conquistador/tree/d4ec1815ee423670a4835777d082999c92390f2e)
remains available. Existing registry releases and live deployments are unchanged.
Open-ended routing, document parsing, and some rule exceptions can differ.
Check representative drafts and plays before changing a production connection.
