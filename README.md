# Conquistador

Funnel-first marketing and growth playbooks for coding and deployed agents.
They are built around how a stranger becomes your paying customer. Your agent
supplies the model and runs the work.

## Quick start

For a local MCP server from this checkout, run `make -C blood check`.
Set the agent's stdio command to the absolute path of
`blood/dist/conquistador-mcp`. The [native server](blood/README.md) runs
without Node and lets agents execute plays one step at a time.

For the published installer, use Node 22.18 or later.

```sh
npx conquistador@latest
```

Choose your agents and connections, review the changes, then install. Bun users can run
`bunx conquistador@latest`. To keep the CLI, run `npm i -g conquistador`.

Open your agent and run `/conquistador init`. Check the funnel in `GROWTH.md`.
Ask `/conquistador channels How can we get more trial users?` Review the proposed
test and its stop rule before you spend anything.

## Explore

The plugin includes standalone [copy](skills/copy/SKILL.md), [positioning](skills/position/SKILL.md), [diagnosis](skills/diagnose/SKILL.md), [pricing](skills/pricing/SKILL.md), [campaign](skills/campaign/SKILL.md), [channels](skills/channels/SKILL.md), and [funnel](skills/funnel/SKILL.md) skills. You can also ask `/conquistador <name>`, such as `/conquistador pricing`.

For standalone MCP, use `npx conquistador@latest mcp` as the server command.
[Connect coding agents, MCP apps, Executor, or Composio](INSTALL.md#standalone-mcp).
Apps that import the tools use `npm i @forsvn/conquistador`.

[Choose an installation method](https://conquistador.app/install), read the
[usage guide](https://github.com/forsvn-labs/conquistador/blob/main/docs/USAGE.md)
and [command reference](https://github.com/forsvn-labs/conquistador/blob/main/docs/README-REFERENCE.md).

- [VISION.md](https://github.com/forsvn-labs/conquistador/blob/main/.horsemen/VISION.md): users, intended outcomes, and boundaries.
- [FEATURES.md](https://github.com/forsvn-labs/conquistador/blob/main/.horsemen/FEATURES.md): what you can do and how.
- [PROGRESS.md](https://github.com/forsvn-labs/conquistador/blob/main/.horsemen/PROGRESS.md): daily outcomes, blockers, and next steps.
- [ANATOMY.md](https://github.com/forsvn-labs/conquistador/blob/main/.horsemen/ANATOMY.md): source architecture and navigation.
- [DESIGN.md](https://github.com/forsvn-labs/conquistador/blob/main/.horsemen/DESIGN.md): interaction and visual rules.
- [BINARY.md](https://github.com/forsvn-labs/conquistador/blob/main/.horsemen/BINARY.md): design originals.

[Documentation](https://conquistador.app/docs) ·
[Releases](https://github.com/forsvn-labs/conquistador/releases) ·
[Changelog](https://github.com/forsvn-labs/conquistador/blob/main/CHANGELOG.md)

## Contributing

[Report an issue](https://github.com/forsvn-labs/conquistador/issues) or follow
[CONTRIBUTING.md](https://github.com/forsvn-labs/conquistador/blob/main/CONTRIBUTING.md)
to build and test a change before you open a pull request.

## License

[MIT license](LICENSE)
