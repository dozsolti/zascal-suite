---
name: implement
description: Implement a feature completely and verify it.
argument-hint: Describe the feature to implement
---

Implement the following:

${input}

Before coding:

- Inspect existing code.
- Identify relevant files.
- Follow existing conventions.

During implementation:

- Make the smallest complete change.
- Reuse existing code.
- Avoid unrelated refactoring.
- Always verify if it's not already exported from `packages\zascal-suite-ui\index.ts`
- prefer using mantine components instead of developing it from zero, by exporting them from `packages\zascal-suite-ui\index.ts` an importing them into the `apps/*`
- consider using tailwind classes as a fallback, and style property only where is necessary

After implementation:

- Run type checking.
- Fix issues introduced by the changes.

Report what changed and any remaining issues.
