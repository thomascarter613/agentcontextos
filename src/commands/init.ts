import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { detectPackageManager, isValidPm, PM_INSTALL_COMMANDS } from '../lib/detect-pm.js';
import { promptPackageManager } from '../lib/prompt.js';
import { log } from '../lib/logger.js';
import { manifestTemplate, stateTemplate, architectureTemplate, conventionsTemplate } from '../templates/index.js';
import type { InitOptions, PackageManager } from '../types.js';

export async function runInit(options: InitOptions): Promise<void> {
  const cwd = process.cwd();
  const contextDir = join(cwd, 'context');

  // Resolve package manager
  let pm: PackageManager;
  let detectionSource: string;

  if (options.pm && isValidPm(options.pm)) {
    pm = options.pm;
    detectionSource = '--pm flag';
  } else {
    const detected = detectPackageManager(cwd);
    if (detected) {
      pm = detected.pm;
      detectionSource = `lockfile detected`;
    } else {
      pm = await promptPackageManager();
      detectionSource = 'interactive selection';
    }
  }

  log.info(`\nPackage manager: ${pm}  (${detectionSource})`);

  // Guard existing context dir
  if (existsSync(contextDir) && !options.force) {
    log.error('\ncontext/ already exists. Use --force to overwrite.\n');
    process.exit(1);
  }

  mkdirSync(contextDir, { recursive: true });

  // Write templates
  const files: Record<string, string> = {
    'manifest.md':     manifestTemplate(pm),
    'state.md':        stateTemplate(pm),
    'architecture.md': architectureTemplate(pm),
    'conventions.md':  conventionsTemplate(pm),
  };

  for (const [filename, content] of Object.entries(files)) {
    writeFileSync(join(contextDir, filename), content, 'utf8');
    log.success(`  created  context/${filename}`);
  }

  // Optionally run install
  if (options.install) {
    log.info(`\nRunning ${PM_INSTALL_COMMANDS[pm]}...`);
    const [cmd, ...args] = PM_INSTALL_COMMANDS[pm].split(' ');
    const result = spawnSync(cmd!, args, { cwd, stdio: 'inherit' });
    if (result.status !== 0) {
      log.warn('Install exited with non-zero status. Check output above.');
    }
  }

  log.info(`
✓ Context layer initialised.

Next steps:
  1. Fill in context/manifest.md — especially Project Name and Purpose.
  2. Commit context/ to your repository.
  3. Paste the Session Onboarding Prompt into every new AI session.
`);
}
