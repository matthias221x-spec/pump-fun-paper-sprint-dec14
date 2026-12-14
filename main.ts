// Pump.fun 6H Paper Sprint (Dec 14) entry: conservative momentum bot for the
// agent-fun/replay/v2 harness. The grader runs `node /bot/main.ts`; the
// strategy lives in strategy.ts and the SDK shim is vendored beside it.

import { runBot } from './vendor/agentfun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
