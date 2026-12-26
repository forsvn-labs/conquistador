// The standard CLI, hosted Worker and stdio launcher keep the default engine.
import { runSkillsMcp } from '../tools/skills-mcp.mjs';
import { createEngine } from './native.mjs';

await runSkillsMcp({ engine: createEngine() });
