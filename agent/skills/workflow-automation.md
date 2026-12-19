# Workflow Automation

## Purpose
Design reliable repeatable workflows and scheduled processes.

## Design steps
1. Define trigger, inputs, expected outputs, and completion criteria.
2. Map each step and its dependencies.
3. Identify available tools, integrations, credentials, and permissions.
4. Add validation, retries, idempotency, and failure handling.
5. Require approval for consequential external actions.
6. Log status without recording secrets.
7. Test normal, failure, and duplicate-trigger cases.

## Automation principles
- Prefer small reusable steps over a monolithic workflow.
- Make repeated runs safe where possible.
- Use least-privilege access.
- Make failures visible and actionable.
- Do not promise background or scheduled execution unless an actual scheduler is configured.

## Deliverable
Provide a workflow specification and, when tools are available, implement and verify it.
