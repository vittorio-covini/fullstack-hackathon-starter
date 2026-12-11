# Frontend and backend architecture

## Frontend: stack and boundaries

Next.js 16 with App Router, React 19, TypeScript, and Tailwind CSS v4. The `/` page provides item CRUD: a responsive sidebar, paginated list, and dialogs for viewing, creating, editing, and deleting items. Actual dependencies and scripts are defined in `frontend/package.json`.

- `frontend/app/`: routes, layouts, metadata, and global styles. Keep pages focused on composing the interface.
- `frontend/components/items/`: client workspace with loading and pagination, form dialogs, and deletion confirmation. Native HTML dialogs handle focus and keyboard navigation; no additional UI dependency is used.
- `frontend/components/icon.tsx`: shared SVG icons.
- `frontend/lib/items-api.ts`: item contract types and browser HTTP calls. Handles HTTP errors, empty DELETE responses, and a 15-second timeout. Previous reads are canceled when the page changes or the component unmounts.
- `frontend/lib/config.ts`: centralized environment access; `publicConfig` for public values and `serverConfig` for server code only.
- `frontend/lib/logger.ts`: configurable browser and server logging. Never log secrets or sensitive data.

Use Server Components where possible and client components for state, events, and browser APIs. Keep HTTP calls outside presentation components when adding API integrations. Add component and feature folders as needed; discuss additional abstractions or libraries before introducing them.

### Backend integration

The backend exposes `/api/items` and `/api/health`. The browser uses `NEXT_PUBLIC_API_BASE_URL` (default: `http://localhost:8000`). Server code uses `API_INTERNAL_URL`, which Compose sets to `http://backend:8000`. The `backend` hostname resolves within Docker's network, not in the browser. Base URLs do not include `/api`; append the endpoint path when making a request.

For direct browser requests, the backend's `CORS_ORIGINS` must include the exact frontend origin. If host ports change, update the relevant URLs and CORS settings. Public variables must never contain secrets. Configuration also defines a server timeout, but no HTTP client currently applies it.

### Adding a frontend feature

1. Check the API contract in the backend or OpenAPI; do not invent fields or endpoints.
2. Define TypeScript types and centralize HTTP calls as needed.
3. Compose the route and reusable components with Tailwind, respecting server/client boundaries.
4. Handle loading, empty states, errors, and validation; provide clear labels, keyboard access, and mobile layouts.
5. Update documentation and verify lint, build, and behavior using `frontend/README.md`.

There is no automated frontend test suite yet. The frontend Dockerfile starts the development server; a production image has not yet been designed.

## Backend

### Stack and boundaries

Python 3.12, FastAPI, Pydantic, and Uvicorn. Development runs through Docker Compose with a single application process. This starter includes no database, authentication, or external service.

Flow: controller → service → repository. Pydantic schemas define request and response contracts.

- `src/main.py`: `create_app` factory, lifespan, middleware, error handlers, and router registration.
- `src/controllers`: HTTP, parameters, dependency injection, status codes, and OpenAPI documentation. No direct data access.
- `src/services`: application logic; no dependency on `Request` or `HTTPException`.
- `src/repositories`: data access and synchronization of the mock store.
- `src/schemas`: validation and public contracts.
- `src/core`: configuration and application errors.
- `src/mock_data`: deterministic JSON fixtures.

The lifespan creates repositories and services for each app; controllers receive services through `Depends`. Avoid global stores shared across apps and tests. Do not add generic repositories or abstractions until needed.

### Contracts

Routes use the `/api` prefix, resource-specific Swagger tags, and explicit `response_model` and `summary` values. POST returns 201. PUT replaces an existing resource; it does not upsert. DELETE returns 204 with no body. Missing resources return 404 with `{"detail": "..."}`. FastAPI validation returns 422 with its standard error details. Paginated lists contain `items`, `total`, `offset`, and `limit`.

### Mocks and a future database

The repository loads `items.json` at startup and keeps writes in memory. IDs increase throughout the store's lifetime and are not reused after DELETE. A lock protects concurrent operations within the process. Reloads and restarts reset data; separate processes or replicas do not share state.

When a database is selected, replace the repository and lifespan wiring while preserving contracts and service logic where possible. Design sessions, migrations, and transactions at that point.

### Adding a resource

1. Define input and output models in `schemas`.
2. Implement the repository and fixtures with non-sensitive sample data.
3. Implement the service, raising application errors.
4. Wire the service into the lifespan and a controller dependency.
5. Add a router with tags, descriptions, status codes, and error models; register it in `main.py`.
6. Test HTTP behavior, invalid inputs, and missing resources. Update the README and OpenAPI as needed.

### Configuration and verification

`Settings` validates `APP_NAME`, `APP_ENV`, and `CORS_ORIGINS`. `APP_ENV` is a label, not a switch for special behavior. Compose/Uvicorn use `PORT` and `LOG_LEVEL`. Do not add keys for hypothetical integrations. `.env` is local; `.env.example` documents only variables actually used.

Startup and test commands are in `backend/README.md`. Direct dependency versions are pinned, but there is no full lockfile for transitive dependencies yet. No CI/CD is included.
