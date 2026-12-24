---
name: Conquistador
description: "Guide people from agent setup to a draft they can review."
colors:
  docs-primary: "#08070E"
  docs-light: "#FFC24B"
  docs-dark: "#08070E"
  brand: "#FF6B2C"
  ember: "#FF8A4C"
  sticky: "#FFE45C"
  sky: "#BFE0FF"
  ok: "#7FD18B"
  bad: "#FF7A6B"
  line: "#81756C"
  ink: "#1A100A"
typography: {}
rounded: {}
spacing: {}
---

# Conquistador design

## Overview

Show the next action first. People start in the terminal and do the work in
their agent. A draft, approval and verified delivery are three distinct states.
See the [product contract](../docs/PRODUCT-CONTRACT.md) for what each action permits.

Use the [Conquistador canvas](BINARY.md#conquistador) for originals and
[landing design](https://github.com/forsvn-labs/conquistador-landing/blob/main/DESIGN.md)
for shared brand rules, voice and icon builds.

## Colors

- Use [Night camp](BINARY.md#night-camp) for docs. Match `docs-*` to the [Mintlify theme](../docs-site/docs.json).
- Keep the terminal background under the user's control. The other colors above belong to the [installer](../tools/installer-tui.mjs).
- Show status in words so success and failure remain distinct with `NO_COLOR=1`.

## Typography

- Use the terminal font for instructions and commands. Keep a copyable command beside each next step.
- Use Mintlify defaults for headings and body text. Neither surface needs a bundled font.

## Layout

- In a wide terminal, show the selection beside the list. In a narrow one, use a single column and a count.
- Wrap long lines. Keep the current row in view and preserve selections during resize.
- Let the terminal and Mintlify set spacing and corners. There are no shared size tokens here.

## Components

- In **Agents**, keep Space for selection, Enter to continue, `/` for search and `?` for help.
- In **Review**, show **Unchanged** and **Undo** before a person confirms.
- In **Done**, give a start command for the selected agent. Explain any failed step and how to recover.
- Keep `--plain` and `TERM=dumb` usable without screen controls. See [installer checks](../tools/e2e/installer.mjs).

## Do's and Don'ts

- Do separate missing facts from finished work. Ask for a price, metric, customer or quote if it is missing.
- Don't treat a draft as permission to publish, send or spend.
- Don't show a stack trace by default. Say what failed and give the next step.

## Versions

| Version | Surface | Status | Frames | Notes |
| --- | --- | --- | --- | --- |
| Summit | Project and plugin icons | production | [Summit icon](BINARY.md#summit-icon) | [0.14.0](https://github.com/forsvn-labs/conquistador/releases/tag/v0.14.0) |
| Night camp | Docs | production | [Palette](BINARY.md#night-camp) | [Docs change](https://github.com/forsvn-labs/conquistador/pull/140) |
| Tangerine v1 | Docs | retired | [Retired palettes](BINARY.md#retired-palettes) | Replaced by Night camp. |
| Four steps | Installer | production | [Terminal reference](BINARY.md#terminal-and-code) | [Install flow](../INSTALL.md#install) uses its own colors. |
| Terminal defaults | CLI output | production | [Terminal reference](BINARY.md#terminal-and-code) | [Plain output](../INSTALL.md#install) respects terminal settings. |
| Marigold next step, Ember warning, Haze hint | CLI output | candidate | [Terminal and code](BINARY.md#terminal-and-code) | Not adopted. |

## Surface map

| Surface | Where in code | Canvas page |
| --- | --- | --- |
| Project and plugin icons | [npm and Codex artwork](../assets/README.md) | [Brand: Summit](BINARY.md#summit-icon) |
| Docs | [Theme](../docs-site/docs.json), [logos](../docs-site/logo/), [favicon](../docs-site/favicon.svg) | [Brand: Night camp](BINARY.md#night-camp) |
| Installer | [Full screen](../tools/installer-tui.mjs) | [Brand: Terminal and code](BINARY.md#terminal-and-code) |
| CLI output | [Entry point](../runtime/bin/conquistador.js) | [Brand: Terminal and code](BINARY.md#terminal-and-code) |

## Taste and rationale

- **Preference:** Conquistador drafts. People decide. Keep a short first command,
  keyboard access and a plain-text path. [Boundaries](VISION.md#never)
- **Design home, 2026-12-04:** Keep editable designs in Doop and icon builds
  in the landing project. This replaces the separate design repository.
  [Build instructions](../assets/README.md)
- **Brand choice, 2026-12-04:** Docs share the site identity. Keep ordinary
  CLI output on terminal defaults so people can use their own color scheme.
  [Docs change](https://github.com/forsvn-labs/conquistador/pull/140)
