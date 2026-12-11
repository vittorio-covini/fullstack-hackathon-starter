# Team handbook — decisions and onboarding

## Goal

This repository is a hackathon starter for beginner to intermediate developers. It provides shared conventions and a reproducible local environment, with free choice of IDE and AI tools.

## Agreed decisions

- Permanent branches: `main` (stable release/demo) and `develop` (integration).
- Temporary branches: `feature/*` and `fix/*` from `develop`; `hotfix/*` from `main`.
- Rebase your branch onto `origin/develop` by default, or `origin/main` for hotfixes.
- Pull requests require one approval from another team member and all conversations resolved.
- Features and fixes into `develop`: **Squash and merge**. Releases from `develop` into `main`: **merge commit**.
- Use Conventional Commits and matching PR titles, SemVer versions, and manual tags.
- No CI/CD or hosted server required: run tests and checks locally with Docker Compose.
- IDEs and AI models are unrestricted; shared instructions and tool-specific adapters apply.

## Onboarding (15–30 minutes)

1. Install Git and Docker Desktop (or Docker Engine with the Compose plugin), then open the project in your preferred IDE.
2. Copy `backend/.env.example` to `backend/.env` and `frontend/.env.example` to `frontend/.env` only if they do not already exist. Never commit `.env` files.
3. Follow the frontend/backend READMEs and `docs/05_DOCKER_SETUP.md`, then run `docker compose --env-file backend/.env up --build --watch` (Compose v2.22+). With default ports, the frontend is at http://localhost:3000 and Swagger at http://localhost:8000/docs.
4. Configure your Git identity, replacing the placeholders: `git config --global user.name "Your Name"` and `git config --global user.email "developer@example.com"`.
5. Read `docs/01_GIT_GITFLOW.md`, `docs/02_GITHUB_COLLABORATION.md`, and `docs/03_VERSIONING_RELEASE.md`.
6. Open a small practice PR into `develop` and try reviewing a teammate's PR.

## Responsibilities

- Developer: test locally, write clear commits, rebase, document PRs, and keep secrets out of the repository.
- Reviewer: check logic, readability, and reported tests; approve or request changes.
- Release owner: choose the version, promote to `main`, and verify the tag and demo. Assign one owner per release.

## Non-negotiable rules

Never push directly to `main` or `develop`, force-push protected branches, approve your own PR, report tests you have not run, or include credentials in the repository or AI prompts.

## Pre-hackathon checklist

- [ ] Confirm repository access and reviewers.
- [ ] Enable GitHub protections, checking plan limitations.
- [ ] Verify frontend and backend Dockerfile/Compose builds and startup on team members' systems.
- [ ] Test setup on Windows and macOS/Linux where possible.
- [ ] Complete a practice PR, including a rebase.
- [ ] Verify the release/tag workflow in a practice repository.

## Learning resources

Use introductory resources on version control, branching, GitFlow, and release management as needed. The workflow above defines the team's conventions; CI/CD is outside this starter's baseline.
