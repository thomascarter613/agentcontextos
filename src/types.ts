export type PackageManager = 'npm' | 'pnpm' | 'yarn' | 'bun';

export interface InitOptions {
  pm: PackageManager | null;
  force: boolean;
  install: boolean;
}

export interface ValidateOptions {
  strict: boolean;
}

export interface DetectionResult {
  pm: PackageManager;
  source: 'lockfile' | 'flag' | 'prompt' | 'default';
}

export interface ParsedArgs {
  command: string | null;
  flags: Record<string, string | boolean>;
}
