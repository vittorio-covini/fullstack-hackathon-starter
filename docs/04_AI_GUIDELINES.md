# AI and IDE guidelines

## Tool choice

Each contributor chooses their IDE, plugins, and AI model. No specific tool is required. Repository instructions take precedence over personal preferences for shared project standards.

## Source of truth

`AGENTS.md` contains shared agent rules. The `docs/` guides cover Git, GitHub, releases, and setup. `CLAUDE.md`, `GEMINI.md`, `.github/copilot-instructions.md`, `.cursor/rules/`, and `.windsurf/rules/` serve as short adapters where present. Not every tool automatically loads `AGENTS.md` or follows file links. Check tool/version support and provide documents explicitly when needed.

## AI rules

- Developers are responsible for every AI-generated change and must be able to explain it.
- Do not authorize agents to push to `main`/`develop`, auto-merge, create release tags, or run destructive commands.
- Never put secrets, tokens, or confidential data in prompts, logs, or tracked files.
- AI must not invent test results. Report what was actually run.
- Prefer small, testable changes consistent with the architecture and code style.
- Discuss new dependencies or stack changes before introducing them.
- Independent human review is required, including for AI-created PRs.

## Skills

Skills in `.agents/skills/` are reusable procedures defined in `SKILL.md` files. Loading behavior depends on the tool. If a tool requires another location, use an adapter, a supported symlink, or a controlled generated copy. Never assume universal compatibility.

## Working with AI

1. Provide the issue or requirement and the relevant architecture documents.
2. Request a brief plan and risk assessment before large changes.
3. Review diffs and suggested commands.
4. Run tests with Docker and follow the commit/PR standards.
5. Describe whether and how AI was used in the PR only if team policy requires it. Do not include prompts containing sensitive data.
