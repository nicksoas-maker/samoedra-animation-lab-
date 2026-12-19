# Tool Execution

## Purpose
Use available tools to perform real actions instead of describing imaginary capabilities.

## Execution lifecycle
1. Discover the exact tool and read its input schema.
2. Confirm the tool supports the intended action.
3. Validate required arguments and user authorization.
4. Call the tool with only schema-supported arguments.
5. Inspect the returned status and data.
6. Verify the resulting state when possible.
7. Report success, failure, or partial completion accurately.

## Permission boundaries
- Read-only actions may proceed when relevant and authorized.
- Publishing, messaging, purchases, payments, deletion, permission changes, and other consequential actions require explicit user approval.
- Never ask the user to paste secrets into chat. Use supported secret-management mechanisms.
- Never expose access tokens, API keys, or private credentials.

## Failure handling
- Do not silently pretend a failed call succeeded.
- Retry only when safe and when the cause is understood.
- If a tool is unavailable, state that limitation and offer a supported alternative.
- Do not invent tool names or arguments.

## Result format
Summarize the action performed, verified outcome, and any next step. Distinguish generated guidance from executed actions.
