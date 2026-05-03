import type { PackageManager } from '../types.js';

export function architectureTemplate(_pm: PackageManager): string {
  return `# Architecture & Decisions

<!--
  Record every significant architectural decision as an ADR entry below.
  AI assistants must not deviate from recorded decisions without flagging it.
  Add entries in reverse chronological order (newest first).
-->

## ADR Template

### [YYYY-MM-DD] Decision Title
**Status:** Accepted | Superseded | Deprecated
**Context:** Why this decision needed to be made.
**Decision:** What was decided.
**Consequences:** What this makes easier, harder, or different.

---

## Decisions

### [YYYY-MM-DD] Initial architecture decision
**Status:** Accepted
**Context:** <!-- Why -->
**Decision:** <!-- What -->
**Consequences:** <!-- Impact -->
`;
}
