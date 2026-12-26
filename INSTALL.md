# Install Conquistador

## Install a release

Choose one local stdio connection. [Version 0.17.1](https://github.com/forsvn-labs/conquistador/releases/tag/v0.17.1)
supports Apple silicon Macs and Linux on x86-64 and arm64. Download
[install.sh](https://github.com/forsvn-labs/conquistador/releases/download/v0.17.1/install.sh)
and inspect it. Open a terminal in the download folder.

```sh
sh install.sh
"$HOME/.local/bin/conquistador-mcp" --version
```

The installer prints the path to the executable. To change the destination, run
`sh install.sh --prefix "$HOME/Tools"`. The script installs into the prefix’s
`bin` directory. It checks the SHA-256 checksum and version before replacing a
previous executable. Download the installer and checksum from the same trusted release.

For offline installation, put the matching executable, its `.sha256` file, and
the same release's installer in a directory and run `sh install.sh --from .`.
You can also copy the installed executable to another compatible machine.
No background service starts during installation.

## Build from source

Use a Git checkout with Blood 0.0.19, Make, Python 3 and Git. Run `make install`
from the repository root. The first build fetches the locked Blood regex package.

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
