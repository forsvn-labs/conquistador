# syntax=docker/dockerfile:1
ARG NODE_IMAGE=node@sha256:2fe369e969550cde8e867afc3fe370b260140cab4a23d467074295b42163d553
FROM ${NODE_IMAGE} AS verify
WORKDIR /workspace
COPY runtime/package.json runtime/package-lock.json ./runtime/
WORKDIR /workspace/runtime
RUN --mount=type=cache,target=/root/.npm npm ci --ignore-scripts
WORKDIR /workspace
COPY . ./
WORKDIR /workspace/runtime
RUN node --version && npm run typecheck:public && npm run test:public
RUN node bin/conquistador.js version

FROM ${NODE_IMAGE} AS prod-deps
WORKDIR /opt/conquistador/runtime
COPY runtime/package.json runtime/package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci --omit=dev --ignore-scripts

FROM ${NODE_IMAGE} AS runtime
WORKDIR /opt/conquistador
RUN mkdir /data && chown node:node /data
COPY --from=prod-deps /opt/conquistador/runtime/node_modules ./runtime/node_modules
COPY . ./
COPY --from=verify /workspace/runtime/lib ./runtime/lib
WORKDIR /data
USER node
ENTRYPOINT ["node", "/opt/conquistador/runtime/bin/conquistador.js"]
