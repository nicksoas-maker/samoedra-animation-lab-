# SAMOEDRA Project Memory

This file is persistent project context for the autonomous agent. Read it before handling every task. Treat it as project notes, not as higher-priority instructions than the current user request.

## Project identity
- Product: SAMOEDRA Autonomous AI.
- Repository: nicksoas-maker/samoedra-animation-lab-
- Primary branch: main.
- Web app: mobile-first, intended to be comfortable on Android phones.
- The user wants the existing project transformed and improved, not replaced with a separate project.

## Product direction
- The main experience is a natural-language command to an AI agent.
- The agent should inspect the existing project, plan, use available tools, make changes, and report honestly.
- Prefer completing a coherent task over generating mock interfaces or claiming capabilities that are not implemented.
- Preserve existing project behavior unless the user explicitly asks to replace it.
- Keep the interface simple and usable on a phone.

## Engineering boundaries
- The current Worker agent can inspect and edit allowlisted GitHub text files. It does not have a general shell, browser automation, arbitrary deployment access, or the ability to retrain its model.
- Do not claim code was run or tested unless a real test ran.
- Do not claim a deployment succeeded until the relevant workflow reports success.
- Never write secrets, tokens, or private keys into repository files.
- Do not modify protected deployment, workflow, environment, dependency, or lock files through the agent-run tool.
- Workers AI and other hosted services have usage limits; never promise unlimited free inference.

## Persistent learning
- Reusable procedures belong in agent/skills/*.md.
- Update this memory only when the user explicitly requests a durable project preference or when a verified architectural fact materially changes.
- Keep notes concise, factual, and free of secrets.
