# Conquistador

Give your agent a marketing library and a way to run a play one step at a time.
Conquistador is a native MCP server written in Blood. It includes 21 plays,
local search, draft checks, and rubric scoring. Your agent supplies the model.
You decide what to publish, send, or spend.

## Quick start

Download [install.sh](https://github.com/forsvn-labs/conquistador/releases/download/v0.17.1/install.sh)
from the [native release](https://github.com/forsvn-labs/conquistador/releases/tag/v0.17.1)
for Apple silicon Macs or Linux on x86-64 or arm64. Inspect the script and run
these commands in the download folder.

```sh
sh install.sh
"$HOME/.local/bin/conquistador-mcp" --version
```

Add the installed executable to your agent as a stdio server. Use its absolute
path with no arguments. Restart the connection, then ask your agent to
**use Conquistador to plan a launch for your product**.

[Install and configure the server](INSTALL.md) · [Run a play](blood/README.md#run-a-play) · [Move from the earlier CLI](MIGRATION.md)

## Explore

1. `conquistador_brief` selects guidance for your task and facts.
2. `conquistador_workflow` runs a play in order. The agent decides whether
   a conditional step applies and returns a result for each completed step.
3. `conquistador_search`, `conquistador_methods`, `conquistador_files`, and
   `conquistador_read` find and open relevant material.
4. `conquistador_check`, `conquistador_verify`, and `conquistador_score`
   check drafts, receipts, and rubric inputs before human review.

The executable runs locally without a checkout, Node, or Python. It keeps
searches and workflow state in memory. Save results before restarting.

[Tool reference](docs-site/reference/mcp-tools.mdx) · [Release history](CHANGELOG.md)

## Contributing

[Build and test the server](CONTRIBUTING.md) with `make check`.

## License

[MIT](LICENSE) · [Third-party notices](NOTICE.md)
