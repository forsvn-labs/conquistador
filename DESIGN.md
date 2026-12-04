---
version: alpha
name: Conquistador
description: >-
  Production tokens that this repository ships: the Mintlify docs theme (docs-site/docs.json). The shared
  brand tokens live in conquistador-landing/DESIGN.md.
colors:
  docs-primary: "#B8400E"
  docs-light: "#FF8A4C"
---

# Design

Designs live in the Doop canvas [Conquistador](https://doop.design/c/YvyR4I2Ae-). The shared brand rules and
tokens are in [conquistador-landing/DESIGN.md](https://github.com/forsvn-labs/conquistador-landing/blob/main/DESIGN.md)
and [TASTE.md](https://github.com/forsvn-labs/conquistador-landing/blob/main/TASTE.md). This file holds what is
specific to the product. [TASTE.md](TASTE.md) holds product judgment.

## Overview

The public product is a CLI, skill, MCP server and app API. Its main design surface is the sequence of
prompts, previews and handoffs. The [product contract](docs/PRODUCT-CONTRACT.md) owns behavior.

## Interaction

- Use a short first command with a visible next step.
- Distinguish a draft, an approval and verified delivery.
- Preserve keyboard and plain-text paths.

## Colors

`docs-primary` and `docs-light` are the Mintlify docs theme. They are the retired v1 tangerine colours, not the
current brand. See the open question in [TASTE.md](TASTE.md).

## Brand assets in this repository

- `assets/conquistador-icon.png`: the Summit icon (production), for the project image.
- `docs-site/logo/`: the docs lockup, light and dark.
- Codex plugin icons. See [assets/README.md](assets/README.md).

## Versions

| Item | Version | Status | Doop frame |
| --- | --- | --- | --- |
| App icon | Summit icon | production | [Summit icon](https://doop.design/c/YvyR4I2Ae-?frame=a825ZlQWfv) |
| Docs theme | v1 tangerine colours | production on docs; retired in the brand | [Retired palettes](https://doop.design/c/YvyR4I2Ae-?frame=rkQdMVybha) |
| CLI palette | Marigold next step, Ember warning, Haze hint | candidate, not applied | [Terminal and code](https://doop.design/c/YvyR4I2Ae-?frame=t_RKLs77IC) |

## Surface map

| Surface | Version used | Use on |
| --- | --- | --- |
| Project image, Codex plugin, npm | Summit icon | |
| Docs (`/docs`, Mintlify) | v1 tangerine colours, Summit favicon | |
| CLI output | Terminal default colours | |
