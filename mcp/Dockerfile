# syntax=docker/dockerfile:1
# Read-only Conquistador playbook MCP server over HTTP, for bots and remote apps.
# Build from the repository root:  docker build -f mcp/Dockerfile -t conquistador-mcp .
# Run:  docker run -p 8787:8787 -e CONQUISTADOR_MCP_TOKEN=secret conquistador-mcp
# Core Node modules only; no dependency install.
FROM node:24-alpine
WORKDIR /app
ENV PORT=8787 CONQUISTADOR_CACHE=/tmp/conquistador-cache
EXPOSE 8787
HEALTHCHECK CMD wget -qO- http://127.0.0.1:${PORT}/health || exit 1
COPY LICENSE NOTICE.md ./
COPY package.json ./
COPY tools/check/index.mjs tools/check/rules.mjs tools/check/channels.mjs tools/check/extract.mjs tools/check/context-claims.mjs tools/check/word-limit.mjs ./tools/check/
COPY tools/skills-mcp.mjs tools/mcp-http.mjs tools/brief.mjs tools/search-index.json tools/context-files.mjs tools/context-selection.mjs tools/request-text.mjs tools/routing-contract.mjs tools/domain-package.mjs tools/method-library.mjs tools/method-policy.mjs tools/plugin-contracts.mjs tools/module-root.mjs tools/rubric-gate.mjs tools/check-receipt.mjs ./tools/
COPY mcp/server.mjs ./mcp/server.mjs
COPY skills ./skills
USER node
CMD ["node", "mcp/server.mjs", "--http", "--host", "0.0.0.0"]
