import type { PackageManager } from '../types.js';
import { PM_RUN_COMMANDS, PM_EXEC_COMMANDS } from '../lib/detect-pm.js';

export function conventionsTemplate(pm: PackageManager): string {
  return `# Project Conventions

<!--
  These rules are invariant. AI assistants must follow them in every session.
  Update when conventions change; never leave stale rules in place.
-->

## Package Manager
All install, run, and exec commands use \`${pm}\`.
\`\`\`
Run scripts:  ${PM_RUN_COMMANDS[pm]} <script>
Execute:      ${PM_EXEC_COMMANDS[pm]} <package>
\`\`\`

## Language & Runtime
<!-- e.g. TypeScript strict mode, ES2022 target, Node 22 -->

## Code Style
<!-- Formatter, linter, and any project-specific rules -->

## Naming Conventions
<!-- Files, variables, functions, types, database tables, etc. -->

## Commit Format
<!-- e.g. Conventional Commits: feat(scope): description -->

## Branch Strategy
<!-- e.g. main is protected, feature branches from main -->

## Testing
<!-- Test runner, file naming pattern, what must be tested -->

## AI-Specific Rules
<!--
  Rules that apply specifically to AI-assisted work sessions.
  Examples:
    - Never install new dependencies without explicit approval
    - Always update context/state.md at the end of a session
    - Do not refactor outside the current task scope
    - Flag any deviation from architecture.md decisions immediately
-->
1. Always read all four context/ files before beginning work.
2. Update context/state.md at the end of every session.
3. Do not introduce dependencies not listed in manifest.md without flagging it.
4. Record any new architectural decision in architecture.md immediately.
`;
}
