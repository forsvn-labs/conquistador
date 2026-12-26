# Run the native Conquistador MCP server

The [Blood server](src/transport.blood) handles all nine tools and four
prompts in one process. You can copy the executable to a compatible machine.
It needs no checkout, package manager, or language runtime at launch.

## Build from source

Use a Git checkout with Blood 0.0.19, Make, Python 3, and Git. The build
uses the [locked regex package](package.lock). The first build may need
network access for that package. Tested on macOS arm64. The write deadline
uses POSIX `alarm`.

```sh
cd blood
make check
./dist/conquistador-mcp
```

The server waits for JSON-RPC messages on standard input. For a build
without tests, run `make build`. The [packer](pack.py) derives search metadata from tracked files and embeds the library and
[tool and check definitions](policy.json). Rebuild after changing them.
Local playbooks are never part of this archive.

## Connect an agent

Set the stdio command to the absolute path of the executable. Remove the
old `node blood/server.mjs` command and all its arguments. Keep one
Conquistador connection per client.

```json
{
  "mcpServers": {
    "conquistador": {
      "command": "/absolute/path/to/conquistador-mcp",
      "args": []
    }
  }
}
```

For signed draft checks, supply `CONQUISTADOR_RECEIPT_KEY` through the
host environment. Use the same key for verification. Require `valid`,
`signed`, and `clean` before treating a receipt as evidence of a clean
check. State the expected channel, context, and word limit when applicable.
Without a key, verification can confirm only that the text matches.
A clean check cannot establish that claims are true.

## Refresh knowledge

The first search or brief builds an [in-memory index](src/index.blood).
The server reads local playbooks from `~/.conquistador/playbooks`, paths
in the `playbooks` array of `~/.conquistador/config.json`, and paths in
`CONQUISTADOR_PLAYBOOKS` separated by colons. Set `CONQUISTADOR_HOME`
to change the default directory. Only configure paths whose content the
agent can use. Save workflow results and restart after editing playbooks.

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

Run `make check` for type checks, lint, Blood tests, and an [isolated
test of all nine tools](smoke.py) with an empty PATH. No Node or Bun
installation is required.

From the repository root, run `make check` to also test every play,
121 ordered search queries, rubric cases, receipts, plugin commands and
the installed executable. The [acceptance tests](../tests/native.py)
use the real server in a fresh directory with an empty PATH.

## Runtime limits

Send one UTF-8 JSON object per line. Requests can use up to 64 KiB before
the newline. An oversized request ends the session after an error. The
server limits responses to 512 KiB including the newline. A blocked stdout
write ends the process after three seconds.
