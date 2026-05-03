import type { PackageManager } from '../types.js';
import { PM_INSTALL_COMMANDS, PM_RUN_COMMANDS } from '../lib/detect-pm.js';

export function manifestTemplate(pm: PackageManager): string {
  return `# Project Manifest

## Project Name
<!-- Replace with the canonical name of this project -->

## Purpose
<!--
  One paragraph: what this project does and why it exists.
  Be specific — this is the first thing an AI reads in a new session.
-->

## Domain
<!-- Primary technical and business domain -->

## Stack
<!--
  List languages, frameworks, databases, and infrastructure with versions.
  Example:
    - Runtime:          Node 22 / Bun 1.x
    - Language:         TypeScript 5.8
    - Package manager:  ${pm}
    - Framework:        ...
    - Database:         ...
-->

## Package Manager
\`\`\`
Install:  ${PM_INSTALL_COMMANDS[pm]}
Run:      ${PM_RUN_COMMANDS[pm]} <script>
\`\`\`

## Repository Structure
<!--
  Top-level directory map with one-line descriptions.
  Example:
    src/        application source
    tests/      test suites
    context/    AI context layer (this directory)
    docs/       project documentation
-->

## Key Architectural Decisions
<!-- Summarise the three most consequential decisions. Full rationale in architecture.md -->
1.
2.
3.

## Session Onboarding Prompt
<!--
  Paste verbatim at the start of every new AI session:

  "You are working on [Project Name]. Before proceeding, read:
    - context/manifest.md      — what this project is
    - context/state.md         — where work currently stands
    - context/architecture.md  — decisions and rationale
    - context/conventions.md   — rules you must follow

  Do not deviate from recorded decisions without flagging it explicitly."
-->
`;
}
