# Run the Blood MCP pilot

Launch the local [stdio server](src/transport.blood) directly. Blood reads
JSON-RPC frames, validates the session, and serves requests in order. It
builds a [search index](src/index.blood) in memory, ranks knowledge, resolves
library links, plans plays, advances workflows, and evaluates rubrics.

The executable starts one [Node worker](worker.mjs) for the session. The
worker discovers files, reads Markdown, normalizes text, routes requests,
formats briefs, checks drafts, and keeps workflow results. It calls back
into the running Blood process over private pipes. Keep the executable
in this checkout so it can locate the worker and the library.

## Start from a source checkout

Tested on macOS with Node 24, Blood 0.0.19, and Bun 1.4.3. The output deadline requires POSIX `alarm`. From the repository root, run
the [project setup](../.horsemen/ANATOMY.md#run) once. Then run these commands.

```sh
cd blood
bun install --frozen-lockfile --ignore-scripts
bun run check
./dist/conquistador-mcp
```

Set the agent's stdio command to the absolute path of
`blood/dist/conquistador-mcp` with no arguments. The server waits for
requests on standard input. If the agent cannot find `node` on its
`PATH`, set `CONQUISTADOR_NODE` to the absolute path of Node 24.

Existing configurations that use `node blood/server.mjs` start the same
executable. To switch back to the standard eight tools, use
`node mcp/server.mjs`. The standard CLI and hosted server are unchanged.

## Refresh knowledge

The first search or routed brief indexes the bundled library and configured
local playbooks. Blood splits the normalized fields into terms, removes stop
words, applies stemming and field weights, and records which documents match
each term. It reuses the index until the session ends. The pilot writes
no search cache to disk. Save your workflow results and restart the server
after editing playbooks.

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

Run `bun run check` here after changing Blood code. It builds the binary and runs the [transport and index tests](transport.test.mjs),
[scorer checks](parity.test.mjs), and [workflow suite](workflows.test.mjs).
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

To replay the Unicode ID case that caught a shortened limit during testing,
run the following command.

```sh
PBT_REPLAY=tpbt2_VFBCVAIAQXJyMAQLURMBAgExVVRGLTggcmVxdWVzdCBJRHMgc3Vydml2ZSBhIGZ1bGwgc3RkaW8gcm91bmQgdHJpcAMQqAa28Y5qGxx-aENW3zUNGQEBQAABAAABXcRDIg bun test transport.test.mjs -t 'UTF-8 request IDs'
```

## Runtime limits

Send one UTF-8 JSON object per line. Requests can use up to 64 KiB before
the newline. An oversized request ends the session after an error. The
server limits responses to 512 KiB including the newline. A blocked stdout
write ends the process after three seconds. The internal worker channel
allows 1 MiB per frame and a 30-second wait for each read.
