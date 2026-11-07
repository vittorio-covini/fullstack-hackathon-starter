<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Project conventions

- Read the root `AGENTS.md`, `frontend/README.md` and `docs/ARCHITECTURE.md` before editing.
- Keep Next.js App Router, React, TypeScript and Tailwind CSS; discuss new dependencies first.
- Keep server and client responsibilities separate. Add client components only where interaction requires them.
- Read configuration through `lib/config.ts`; never import server configuration into client components. Use `lib/logger.ts` and do not log secrets.
- Follow the backend OpenAPI contract when adding API calls. Handle loading, empty and error states, keyboard access and mobile layouts.
- Run the checks documented in `frontend/README.md` and report actual results. There is no automated frontend test suite yet.
- Update documentation when changing setup, environment variables or architecture. Preserve the generated Next.js instructions above.
