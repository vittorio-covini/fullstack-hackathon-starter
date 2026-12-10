# Full-Stack Hackathon Starter

A generic starter template for hackathons and rapid prototyping, featuring a Next.js/React/TypeScript + Tailwind CSS frontend, a Python/FastAPI backend, and Docker Compose orchestration. The frontend provides an items CRUD interface with a sidebar menu, paginated list, and forms connected to live API endpoints. Backend data is stored as in-memory mocks and resets on restart. No database required.

## Frontend

Local and Docker setup, environment configuration, structure, and verification steps are documented in the [Frontend README](frontend/README.md). Interface available at `http://localhost:3000` with default ports.

## Backend

Setup, environment configuration, Docker startup, endpoints, Swagger documentation, and tests are documented in the [Backend README](backend/README.md).

## Documentation

- [Project Structure](PROJECT_STRUCTURE.md)
- [Frontend and Backend Architecture](docs/ARCHITECTURE.md)
- [Team Overview](docs/00_TEAM_OVERVIEW.md)
- [Git and GitFlow](docs/01_GIT_GITFLOW.md)
- [GitHub Collaboration](docs/02_GITHUB_COLLABORATION.md)
- [Versioning and Releases](docs/03_VERSIONING_RELEASE.md)
- [AI Guidelines](docs/04_AI_GUIDELINES.md)
- [Docker Setup](docs/05_DOCKER_SETUP.md)

## Workflow

Feature branches from `develop`, Pull Requests with independent review, and Conventional Commits. No direct pushes to `main`/`develop`; merges and releases are handled by human maintainers. No CI/CD.
