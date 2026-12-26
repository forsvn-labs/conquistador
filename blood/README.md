# Run the Blood scoring pilot

Use this local MCP to try the first part of the Conquistador rewrite. Blood
evaluates the scores an agent supplies to `conquistador_score`. The agent
still reads the rubric and judges the draft. Node handles the MCP session,
parses the Markdown, and runs the other seven tools.

## Start from a source checkout

Use Node 24, Blood 0.0.19, and Bun 1.4.3. From the repository root, run
the [project setup](../.horsemen/ANATOMY.md#run) once. Then run these commands.

```sh
cd blood
bun install --frozen-lockfile --ignore-scripts
bun run check
node server.mjs
```

The server waits for JSON-RPC messages on standard input. To connect an
agent, use `node` as its stdio command and the absolute path to
`blood/server.mjs` as its only argument. Switch the argument back to
`mcp/server.mjs` to use the JavaScript evaluator.

## Check compatibility

From this directory, run `bun run check` after changing Blood code. It checks,
tests, lints, and builds the scorer before running the comparison suite.
To rerun only the MCP session against the current build, use
`bun test parity.test.mjs -t opt-in --timeout 30000`.

The [tests](parity.test.mjs) compare the two servers' tool and prompt lists,
then submit complete, missing, and invalid scores for every bundled variant.
They also compare individual reports, including threshold values, hard fails,
and optional dimensions. If Tear reports a counterexample, set `PBT_REPLAY`
to its token and run `bun test parity.test.mjs -t fractional`.

## Limits

The pilot starts one local process per score and waits for it to finish.
Each process accepts one JSON request with a parsed gate and its input.
The adapter limits requests and responses to 512 KiB each and waits up to
three seconds. A missing binary stops startup. A failed request returns an
error without issuing a verdict.

This pilot is for local compatibility tests. The npm CLI and hosted MCP
still use JavaScript. Measure latency on real workflows before switching
the default server.
