# Install Conquistador

## Install

Choose one local stdio connection. A source install works before the first
native release. Use a Git checkout with Blood 0.0.19, Make, Python 3 and Git.
The first build can fetch the locked Blood regex package.

```sh
make install
"$HOME/.local/bin/conquistador-mcp" --version
```

The installer prints the installed path. For a custom location use
`make install PREFIX="$HOME/Tools"`. The executable goes in the prefix's
`bin` directory. A failed checksum or version check leaves the old file in place.

## Install a release

Use this route only when the [release](https://github.com/forsvn-labs/conquistador/releases)
has native assets. The build targets Apple silicon Macs, Linux x86-64 and Linux arm64.
Download `install.sh` from the release you want. Inspect it, then run `sh install.sh`.
It selects the host build and verifies its SHA-256 checksum and version before installing.
A checksum detects transfer errors. Get both files from the trusted release.

For offline installation, put the matching executable, its `.sha256` file, and
the same release's installer in a directory and run `sh install.sh --from .`.
You can also copy the installed executable to another compatible machine.
No background service starts during installation.

## Connect an agent

Replace the example path below with the absolute path the installer printed.
Use your client's stdio configuration. Shell variables may not expand in JSON.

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

For Codex, you can register the command from your terminal instead.

```sh
codex mcp add conquistador -- "$HOME/.local/bin/conquistador-mcp"
```

If you use a plugin from this checkout, put the executable on the agent's
`PATH`. The plugin already registers it. Remove any duplicate manual entry.
Reconnect the agent, confirm nine tools and four prompts, and call
`conquistador_methods`. A manual launch with no arguments waits for JSON-RPC
on standard input. Use `--help` to print usage and exit.

## Update or remove

Save workflow results first. Run the installer for the new version and
restart the connection. To roll back, use the previous verified binary.
To remove Conquistador, remove its connection and the installed executable.
Keep your own notes in `~/.conquistador/playbooks`.

[Local playbooks and receipts](blood/README.md) · [Migration](MIGRATION.md)
