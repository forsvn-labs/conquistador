# Run the Blood MCP pilot

Use this local server to search Conquistador knowledge and run a play one
step at a time. Blood ranks search results and brief resources, resolves
library links, selects play entries, advances workflows, and evaluates
rubrics. The agent applies each method and supplies the work.

Node handles MCP, request routing, the index, text normalization, guarded
file reads, brief formatting, and draft checks. The standard CLI, hosted
MCP, and service runtime keep their existing engines.

## Start from a source checkout

Use Node 24, Blood 0.0.19, and Bun 1.4.3. From the repository root, run
the [project setup](../.horsemen/ANATOMY.md#run) once. Then run these commands.

```sh
cd blood
bun install --frozen-lockfile --ignore-scripts
bun run check
node server.mjs
```

The server waits for JSON-RPC messages on standard input. In an agent,
use `node` as the stdio command with the absolute path to `blood/server.mjs`
as its only argument. Use `mcp/server.mjs` for the standard eight tools.

## Run a play

1. Call `conquistador_brief` with a task such as `Use Conquistador launch for a product launch`.
   Keep the task, product facts, and instructions from the brief.
2. If the brief names a play, call `conquistador_workflow` with its name.
   For example, send `{"play":"launch"}`. The brief highlights the first
   unconditional command. The runner first checks any earlier conditions.
3. At `condition`, read `when`. Use the facts to decide, or ask the user
   if you lack evidence. Send `{"token":"<latest>","action":"include"}`
   to run this step or `{"token":"<latest>","action":"skip"}` to skip it.
4. At `active`, apply `guidance`. Find additional references with
   `conquistador_search` and `conquistador_read`. For a relative link, pass
   the current step's `path` as `from`. Send the actual outcome in
   `{"token":"<latest>","action":"complete","result":"<step result>"}`.
   Limit each result to 8,000 characters. Repeat with the new token.
5. At `completed`, save the ordered `results`. A skipped step has a null
   result. Completion records what the agent reported. It gives no
   permission to send, publish, spend, or change an external account.

Tokens work once in the session that issued them. An invalid reply leaves
the current token usable. The host keeps up to 32 active runs in memory.
A run expires after one hour without a successful reply. Closing the
server discards all runs. Keep important drafts outside this session.

## Verify the port

Run `bun run check` here after changing Blood code. It builds the binary,
checks the [scorer](parity.test.mjs), and runs the [workflow suite](workflows.test.mjs).
To repeat the three interactive stdio runs against the current build, use
`bun test workflows.test.mjs -t 'three interactive' --timeout 60000`.

The suite compares search scores, result order, briefs, step paths, and
file contents with the JavaScript implementation. It exercises every
bundled play and passes search evidence between steps in the landing,
launch, and outbound runs. It does not judge marketing quality.

To replay the case that caught a missing document-name bonus during
verification, run the following command from this directory.

```sh
PBT_REPLAY=tpbt2_VFBCVAIAe3u6ofLrmpkBAgEocmFua2VkIHJlc3VsdHMgcHJlc2VydmUgc2NvcmVzIGFuZCBvcmRlcgMQUafsRhtOovbfHGbwWByHsgEAeQABAAABGvsTQA bun test workflows.test.mjs -t 'ranked results'
```

## Runtime limits

Each native operation starts a local process with a three-second deadline
and a 512 KiB input and output limit. A large search uses several batches.
The ranking process receives query statistics and document IDs. Document
bodies and user playbook paths stay in the host. Measure latency before
making the pilot the default.
