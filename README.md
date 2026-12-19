# NEXUS — AI Brain & Autonomous Agent

NEXUS is a mobile-first AI agent workspace. The user gives a task in natural language; the Cloudflare Worker agent inspects the repository, loads relevant reusable skills, chooses tools, reads source files, writes changes to GitHub, and reports its activity.

## App identity
- Product name: NEXUS
- Positioning: AI Brain & Autonomous Agent
- Tagline: Think. Connect. Execute.

## App
- Web: https://nicksoas-maker.github.io/samoedra-animation-lab-/
- Repository: https://github.com/nicksoas-maker/samoedra-animation-lab-
- Cloudflare Worker: https://samoedra-animation-lab.nicksoas.workers.dev

## Agent workflow
1. The user enters one natural-language task in the chat workspace.
2. The Worker checks the repository manifest and available skill files.
3. Workers AI selects a tool action: list files, read a file, write a file, or finish.
4. The Worker executes that action against the GitHub Contents API and returns the result to the model.
5. The agent can continue for up to five tool steps in one request.
6. Each successful file write creates a Git commit. GitHub Actions can then deploy the web app and Worker.

## Persistent skills
Reusable Markdown procedures live in `agent/skills/`:
- `software-development.md`
- `debugging.md`
- `mobile-product-design.md`
- `self-extension.md`

The agent is instructed to inspect relevant skills before doing work. It may add reusable skill files as it develops new procedures.

## Cloudflare setup

The Worker needs:
- Workers AI binding named `AI`.
- Secret `AGENT_ACCESS_KEY`: a private access key entered in the app's connection settings.
- Secret `GITHUB_TOKEN`: a GitHub token with repository Contents read/write permission for this repository.

Do not put `GITHUB_TOKEN` in browser code or share it in chat. Store it only as a Cloudflare Worker secret.

## Current boundaries
- The autonomous loop is limited to five tool steps per request.
- The agent may edit application/source/documentation files in its allowlist. Secret files, GitHub workflows, deployment configuration, dependency lockfiles, and protected directories are blocked.
- The agent can inspect source and review its own changes, but this version does not provide a general-purpose shell, browser automation, or a guaranteed runtime test environment.
- Workers AI free usage has account-specific limits; unlimited free inference is not promised.
- GitHub Actions deployment status must be checked separately from a successful code commit.

## Security
The Worker validates the access key server-side. GitHub credentials stay in Worker secrets. The allowlist intentionally prevents the agent from modifying deployment workflows or secret/configuration files.
