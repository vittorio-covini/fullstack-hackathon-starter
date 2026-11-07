# Shared agent instructions

Read `README.md`, `docs/04_AI_GUIDELINES.md` and `docs/01_GIT_GITFLOW.md` before editing.
- IDE/AI are unrestricted. Respect current project architecture; if undefined, ask or mark assumptions.
- Never push directly to main/develop; do not merge PRs or create tags.
- Use Conventional Commits and small focused changes.
- Do not run destructive Git/Docker commands without explicit human approval.
- Never commit secrets or fabricate test results.
- Docker files implement local development for Next.js and FastAPI; the frontend image is not a production image.
- Humans own changes and review decisions.

## Backend conventions

Read `docs/ARCHITECTURE.md` before changing backend code. Keep controllers, services, repositories and Pydantic schemas separate. Use the Docker setup and test commands in `backend/README.md`. Mock writes are process-local and reset on restart. Update `.env.example` when adding configuration actually used by the application.

## Frontend conventions

Read `frontend/AGENTS.md`, `frontend/README.md` and `docs/ARCHITECTURE.md` before changing frontend code. Keep the existing Next.js App Router, TypeScript and Tailwind CSS stack. Use `lib/config.ts` for configuration and `lib/logger.ts` for logs. Keep server configuration out of client code and never expose secrets through `NEXT_PUBLIC_*`. Use the verification commands in `frontend/README.md`; no automated frontend test suite exists yet. Discuss new dependencies before adding them.
