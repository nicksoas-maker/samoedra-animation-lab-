# Skill: Software Development

Use this skill when building or changing application features.

## Workflow
1. Inspect the repository manifest and identify the real entry points.
2. Read the relevant source files before editing.
3. Understand existing behavior and preserve unrelated features.
4. Plan the smallest coherent set of file changes.
5. Implement complete, mobile-first, accessible behavior.
6. Inspect the final changed code for syntax, missing references, and broken event wiring.
7. Report exactly which files changed and what remains unverified.

## Quality rules
- Prefer native browser APIs and existing dependencies.
- Do not add paid services, API keys, tracking, or external dependencies without explicit instruction.
- Never expose secrets in client-side files.
- Do not overwrite unrelated files or invent project structure.
- Keep interfaces usable on narrow Android screens.
- Do not claim a test ran unless an actual test tool ran it.
