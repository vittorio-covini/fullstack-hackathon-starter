# Hackathon_bolzano

Starter per un hackathon con frontend Next.js/React/TypeScript e Tailwind CSS, backend Python/FastAPI e avvio tramite Docker Compose. Il frontend offre una CRUD items con menu laterale, elenco paginato e moduli collegati alle API reali. I dati backend sono mock in memoria e si ripristinano al riavvio. Nessun database.

## Frontend

Setup locale e Docker, configurazione ambiente, struttura e verifiche sono documentati nel [README del frontend](frontend/README.md). Interfaccia su http://localhost:3000 con le porte predefinite.

## Backend

Setup, configurazione ambiente, avvio Docker, endpoint, Swagger e test sono documentati nel [README del backend](backend/README.md).

## Documentazione

- [Struttura del progetto](PROJECT_STRUCTURE.md)
- [Architettura frontend e backend](docs/ARCHITECTURE.md)
- [Overview del team](docs/00_TEAM_OVERVIEW.md)
- [Git e GitFlow](docs/01_GIT_GITFLOW.md)
- [Collaborazione GitHub](docs/02_GITHUB_COLLABORATION.md)
- [Versioning e release](docs/03_VERSIONING_RELEASE.md)
- [Linee guida AI](docs/04_AI_GUIDELINES.md)
- [Docker](docs/05_DOCKER_SETUP.md)

## Workflow

Feature da `develop`, PR con review indipendente e Conventional Commits. Nessun push diretto su `main`/`develop`; merge e release restano ai responsabili umani. Nessuna CI/CD.
