// Opt-in stdio pilot. Select the native gate for this import only, without
// changing the npm package, HTTP server or hosted Worker.
import { registerHooks } from 'node:module';

const engine = new URL('../tools/skills-mcp.mjs', import.meta.url).href;

const adapter = new URL('./native.mjs', import.meta.url).href;

let selected = false;

const hook = registerHooks({
  resolve(specifier, context, next) {
    if (context.parentURL === engine && specifier === './rubric-gate.mjs') {
      selected = true;

      return { url: adapter, shortCircuit: true };
    }

    return next(specifier, context);
  },
});

const { runSkillsMcp } = await import(engine);

hook.deregister();

if (!selected) throw new Error('The MCP engine did not load the Blood evaluator.');

await runSkillsMcp();
