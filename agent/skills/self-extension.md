# Skill: Self-Extension

Use this skill when asked to add capabilities to Samoedra or improve the agent itself.

## Principles
- Treat the agent as a tool-using software maintainer, not a code-answer chatbot.
- Add reusable capabilities as new Markdown skills under agent/skills/.
- Keep the agent runtime, user interface, and skills separate.
- Read the existing runtime and UI before changing either.
- Add only capabilities that can be implemented and verified with available tools.
- Keep permissions narrow. Never grant the model access to secrets, deployment workflows, or arbitrary external systems.
- Update this skill when a durable new development procedure is established.
- Explain any required Cloudflare binding, secret, or GitHub permission honestly.
