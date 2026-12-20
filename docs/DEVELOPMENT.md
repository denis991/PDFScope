# Development guide

## Current state
This is a documentation-first repository. There is no package manifest or runnable command yet.

## Planned conventions
- TypeScript and Node.js are the proposed baseline.
- Keep implementation under `src/`.
- Keep product and engineering documentation under `docs/`.
- Select a parser only after reviewing maintenance, license, security, and feature coverage.
- Add tests for new functionality and update existing tests for regressions.

## Commands
No run, build, or test commands are available yet. Add verified package scripts with the first implementation and document their exact invocation here.

## Workflow
1. Read the product and architecture documents.
2. Inspect existing code and current branch state.
3. Preserve correct behavior and make focused changes.
4. Treat sample documents as untrusted fixtures.
5. Run focused parser and security checks; avoid unnecessary long-running suites.
6. Review the final diff and keep documentation aligned with verified behavior.

## Definition of done
Acceptance criteria are met, relevant checks pass, resource limits are enforced, and documentation accurately describes supported PDF structures and limitations.
