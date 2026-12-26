// Compatibility launcher for clients already configured to run this file.
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const binary = fileURLToPath(new URL('./dist/conquistador-mcp', import.meta.url));

const server = spawn(binary, [], {
  stdio: 'inherit',
  env: { ...process.env, CONQUISTADOR_NODE: process.execPath },
});

for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => server.kill(signal));

server.once('exit', code => { process.exitCode = code ?? 1; });
