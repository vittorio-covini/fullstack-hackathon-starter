# Backend — fullstack-hackathon-starter

A Python/FastAPI backend starter for hackathons. Includes CRUD endpoints backed by in-memory mock data, Swagger documentation, and local startup with Docker Compose. No database or external service is required.

<a id="setup-backend"></a>

## Backend setup

### Prerequisites

- Git.
- Docker Desktop running Linux containers, or Docker Engine with Compose v2.
- Local port 8000 available. A local Python installation is not required.

**Run all commands from the `fullstack-hackathon-starter` repository root, not the `backend` folder.** If you are in `backend`, run `cd ..` first.

### Configuration

Copy the sample file during initial setup only if `backend/.env` does not already exist.

PowerShell:

~~~powershell
Copy-Item backend/.env.example backend/.env
~~~

Bash:

~~~bash
cp backend/.env.example backend/.env
~~~

Never commit `.env`. Available variables:

| Variable | Purpose | Default |
| --- | --- | --- |
| APP_NAME | API and Swagger title | See `backend/.env.example`; override as described below |
| APP_ENV | Environment label; does not automatically change behavior | development |
| CORS_ORIGINS | JSON array of allowed frontend origins | ["http://localhost:3000"] |
| PORT | Host port; the container port remains 8000 | 8000 |
| LOG_LEVEL | Uvicorn log level | info |

For generic branding, set `APP_NAME="fullstack-hackathon-starter API"` in your local `backend/.env`. The checked-in configuration and application fallback still use a legacy title; this documentation-only update does not change those defaults.

### Startup

~~~bash
docker compose --env-file ./backend/.env up --build
~~~

The `--env-file` flag also supplies `PORT` for Compose interpolation. Include it in subsequent commands to keep the same configuration.

- Swagger: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc
- OpenAPI: http://localhost:8000/openapi.json
- Health: http://localhost:8000/api/health

If you change `PORT`, update the URLs accordingly. Changes in `backend/src` trigger a reload; dependency changes require a rebuild. Reloading resets mock data.

### Example endpoints

| Method | Route | Response |
| --- | --- | --- |
| GET | /api/health | 200, process status |
| GET | /api/items?offset=0&limit=20 | 200, items and pagination metadata |
| GET | /api/items/{item_id} | 200 or 404 |
| POST | /api/items | 201, created item |
| PUT | /api/items/{item_id} | 200, full replacement, or 404 |
| DELETE | /api/items/{item_id} | 204 with no body, or 404 |

POST/PUT body:

~~~json
{"name": "Example item", "description": "Optional description"}
~~~

The name is required, must not be blank, and has a maximum length of 100 characters. The description allows up to 1000 characters and defaults to an empty string. PUT replaces all fields: omitting `description` clears it. Unknown fields and invalid parameters return 422. IDs are positive integers; `limit` ranges from 1 to 100.

Initial data is in `backend/src/mock_data/items.json`. Writes are kept in memory only; restarts and reloads restore the initial data. Use one process and one instance, since each process has its own store. The API does not modify the JSON file.

### Tests and useful commands

~~~bash
docker compose --env-file ./backend/.env config --quiet
docker compose --env-file ./backend/.env run --rm --build backend python -m pytest -q -p no:cacheprovider
docker compose --env-file ./backend/.env ps
docker compose --env-file ./backend/.env logs -f backend
docker compose --env-file ./backend/.env down
~~~

Tests cover CRUD, validation, pagination, errors, mock isolation, CORS, and the OpenAPI schema. The Docker `development` target includes test tools; `base` contains only the application runtime. Requirements files pin direct dependencies; transitive dependencies do not yet have a lockfile.

### Troubleshooting

- Docker is unresponsive: start Docker Desktop and check the Linux engine with `docker version`.
- Port is busy: change `PORT` in `backend/.env` and recreate the service.
- Environment configuration changed: rerun the startup command with `--build`. Code reload alone does not update container variables.
- CORS errors: add the exact frontend origin to `CORS_ORIGINS` as a JSON array.

## Backend structure

```text
src/
  main.py          # App creation and component wiring
  controllers/     # HTTP routes and Swagger documentation
  services/        # Application logic
  repositories/    # Mock data access
  schemas/         # Pydantic request and response models
  core/            # Configuration and errors
  mock_data/       # Initial JSON data
tests/             # HTTP tests
```

See the [architecture guide](../docs/ARCHITECTURE.md) for conventions and the procedure for adding endpoints. Return to the [main README](../README.md).
