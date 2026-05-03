#!/usr/bin/env node
import { runInit } from './commands/init.js';
import { runValidate } from './commands/validate.js';
import { parseArgs } from './lib/args.js';
import { isValidPm } from './lib/detect-pm.js';
import { log } from './lib/logger.js';

const { command, flags } = parseArgs(process.argv.slice(2));

const rawPm = flags['pm'];
const pm = typeof rawPm === 'string' && isValidPm(rawPm) ? rawPm : null;

switch (command) {
  case 'init':
    await runInit({
      pm,
      force:   flags['force'] === true,
      install: flags['install'] === true,
    });
    break;

  case 'validate':
    await runValidate({
      strict: flags['strict'] === true,
    });
    break;

  default:
    log.info(`
@agentcontextos/context

Usage:
  agentcontextos init                Scaffold the context/ directory
  agentcontextos init --pm bun       Specify package manager (npm | pnpm | yarn | bun)
  agentcontextos init --force        Overwrite existing context/
  agentcontextos init --install      Run install after scaffolding
  agentcontextos validate            Validate the context layer
  agentcontextos validate --strict   Fail on placeholder content
`);
    process.exit(command ? 1 : 0);
}
