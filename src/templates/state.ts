import type { PackageManager } from '../types.js';

export function stateTemplate(_pm: PackageManager): string {
  return `# Project State

## Current Phase
<!-- What phase of development is this project in? (e.g. scaffolding, MVP, production) -->

## Active Work
<!--
  What is being worked on right now?
  List the active slice, feature, or task with enough detail that
  an AI can pick up exactly where you left off.
-->

## Blockers
<!-- Anything blocking progress. Empty if none. -->

## Last Session Summary
<!--
  Brief summary of what was accomplished in the last session.
  Update this at the end of every AI-assisted work session.
-->

## Next Steps
<!--
  The three immediate next actions, in priority order.
  Be specific enough that an AI could execute them without clarification.
-->
1.
2.
3.

## Known Issues
<!-- Bugs, inconsistencies, or technical debt to address. -->
`;
}
