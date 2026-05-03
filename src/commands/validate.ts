import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { log } from '../lib/logger.js';
import type { ValidateOptions } from '../types.js';

const REQUIRED_FILES = ['manifest.md', 'state.md', 'architecture.md', 'conventions.md'];
const MIN_LENGTH = 50;

export async function runValidate(options: ValidateOptions): Promise<void> {
  const cwd = process.cwd();
  const contextDir = join(cwd, 'context');
  let passed = true;

  if (!existsSync(contextDir)) {
    log.error('\ncontext/ directory not found. Run: agentcontextos init\n');
    process.exit(1);
  }

  log.info('\nValidating context layer...\n');

  for (const file of REQUIRED_FILES) {
    const filepath = join(contextDir, file);

    if (!existsSync(filepath)) {
      log.error(`  ✗ missing    context/${file}`);
      passed = false;
      continue;
    }

    const content = readFileSync(filepath, 'utf8').trim();

    if (content.length < MIN_LENGTH) {
      log.warn(`  ⚠ too short  context/${file}  (fill this in)`);
      if (options.strict) passed = false;
      continue;
    }

    if (options.strict && content.includes('<!-- Replace with')) {
      log.warn(`  ⚠ unfilled   context/${file}  (placeholder content detected)`);
      passed = false;
      continue;
    }

    log.success(`  ✓ ok         context/${file}`);
  }

  if (!passed) {
    log.error('\n✗ Validation failed.\n');
    process.exit(1);
  }

  log.info('\n✓ Context layer is valid.\n');
}
