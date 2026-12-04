# Conquistador identity

`conquistador-icon.png` is a copy of the approved Summit icon, `public/icon-512.png` in [conquistador-landing](https://github.com/forsvn-labs/conquistador-landing). The Codex plugin bundles the same square tile for its composer icon and logo. The root `favicon.png` and the docs favicon use the same artwork.

To refresh the artwork, run `bun scripts/build-icons.ts` in conquistador-landing. It writes the web icons to `public/` and the 1024 px tile to `brand/icon-1024.png`. Use the generated files for the plugin and docs, and resize the 1024 px tile to 128 px for `favicon.png`. Copy the SVG tile into both docs logo lockups. Then run `node tools/update-completeness.mjs`.
