import { existsSync } from 'node:fs';
import { join } from 'node:path';
import type { DetectionResult, PackageManager } from '../types.js';

const LOCKFILE_MAP: Record<string, PackageManager> = {
  'bun.lockb':         'bun',
  'bun.lock':          'bun',
  'pnpm-lock.yaml':    'pnpm',
  'yarn.lock':         'yarn',
  'package-lock.json': 'npm',
};

export function detectPackageManager(cwd: string): DetectionResult | null {
  for (const [lockfile, pm] of Object.entries(LOCKFILE_MAP)) {
    if (existsSync(join(cwd, lockfile))) {
      return { pm, source: 'lockfile' };
    }
  }
  return null;
}

export function isValidPm(value: unknown): value is PackageManager {
  return ['npm', 'pnpm', 'yarn', 'bun'].includes(value as string);
}

export const PM_INSTALL_COMMANDS: Record<PackageManager, string> = {
  npm:  'npm install',
  pnpm: 'pnpm install',
  yarn: 'yarn',
  bun:  'bun install',
};

export const PM_RUN_COMMANDS: Record<PackageManager, string> = {
  npm:  'npm run',
  pnpm: 'pnpm run',
  yarn: 'yarn run',
  bun:  'bun run',
};

export const PM_EXEC_COMMANDS: Record<PackageManager, string> = {
  npm:  'npx',
  pnpm: 'pnpm dlx',
  yarn: 'yarn dlx',
  bun:  'bunx',
};
