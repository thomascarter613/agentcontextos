import type { PackageManager } from '../types.js';
import { log } from './logger.js';

const PM_OPTIONS: PackageManager[] = ['npm', 'pnpm', 'yarn', 'bun'];

export async function promptPackageManager(): Promise<PackageManager> {
  const options = PM_OPTIONS.map((pm, i) => `  [${i + 1}] ${pm}`).join('\n');
  process.stdout.write(`\nNo package manager detected. Choose one:\n\n${options}\n\n> `);

  for await (const line of console as unknown as AsyncIterable<string>) {
    const choice = parseInt(line.trim(), 10);
    if (choice >= 1 && choice <= PM_OPTIONS.length) {
      return PM_OPTIONS[choice - 1];
    }
    process.stdout.write(`Invalid choice. Enter 1–${PM_OPTIONS.length}: `);
  }

  log.warn('Could not read input, defaulting to npm.');
  return 'npm';
}
