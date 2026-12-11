# Repository layout

~~~text
frontend/
  app/                  # Routes, layouts, and global styles (App Router)
  components/items/     # CRUD workspace, forms, and confirmation dialogs
  components/icon.tsx   # Shared SVG icons
  lib/                  # Configuration, logger, and items API client
  AGENTS.md             # Frontend instructions and local Next.js guides
  README.md             # Frontend setup, variables, and checks
  .env.example          # Sample configuration without secrets
  Dockerfile            # Next.js development with Compose Watch
  package.json          # npm scripts and dependencies
  package-lock.json     # npm dependency lockfile
backend/
  src/
    main.py             # App factory, lifecycle, and wiring
    core/               # Settings and application errors
    controllers/        # HTTP routers and Swagger
    services/           # Application logic
    repositories/       # Mock store access
    schemas/            # Pydantic models
    mock_data/          # JSON fixtures
  tests/                # HTTP tests with isolated stores
  .env.example          # Documented local configuration
  .dockerignore
  Dockerfile            # Base and development targets
  requirements.txt      # Pinned direct runtime dependencies
  requirements-dev.txt  # Test dependencies
compose.yaml            # Frontend Watch; backend reload and health check
docs/                   # Guides and architecture
AGENTS.md               # Shared AI agent rules
CLAUDE.md, GEMINI.md     # Tool adapters
~~~

The Markdown guides are the current reference; existing DOCX copies may describe an earlier starter. See `frontend/README.md` and `backend/README.md` for setup, and `docs/ARCHITECTURE.md` for conventions. `main` and `develop` are Git branches, not folders.
