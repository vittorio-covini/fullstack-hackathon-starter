# Docker — local development

The project runs a Next.js frontend and Python/FastAPI backend in Linux containers. See the [frontend README](../frontend/README.md) and [backend README](../backend/README.md#setup-backend) for full procedures, variables, and troubleshooting. The frontend Dockerfile is for development only.

From the repository root, copy `backend/.env.example` to `backend/.env` and `frontend/.env.example` to `frontend/.env` only if they do not already exist. Start Docker Desktop or Docker Engine with Compose **v2.22+** for Watch. The backend environment file is required; the frontend file is optional because defaults are provided.

~~~bash
docker compose --env-file ./backend/.env config --quiet
docker compose --env-file ./backend/.env up --build --watch
docker compose --env-file ./backend/.env run --rm --no-deps --build frontend npm run lint
docker compose --env-file ./backend/.env run --rm --no-deps frontend npm run build
docker compose --env-file ./backend/.env run --rm --build backend python -m pytest -q -p no:cacheprovider
docker compose --env-file ./backend/.env logs -f backend
docker compose --env-file ./backend/.env down
~~~

The `--env-file` flag supplies values for host-port interpolation; the service's `env_file` supplies container environment variables. The backend's internal port is 8000. Its `development` target includes tests and reload; `base` contains the runtime without test tools. The backend runs as a non-root user.

The frontend uses Node.js 22 and exposes port 3000. `FRONTEND_PORT` changes its host port. For the commands above, set it in the shell (PowerShell: `$env:FRONTEND_PORT = "3001"`); `frontend/.env` does not supply Compose interpolation values. With defaults, the frontend is at http://localhost:3000 and Swagger at http://localhost:8000/docs.

Compose Watch syncs `frontend/`, excluding `node_modules/` and `.next/`, and rebuilds the image when `frontend/package-lock.json` changes. The backend uses bind mounts and Uvicorn reload. Compose sets `API_INTERNAL_URL` to `http://backend:8000`; the public URL must use a host reachable by the browser. Update CORS and public URLs when ports change. `depends_on` starts the backend before the frontend but does not wait for its health check.

Backend code and tests are mounted read-only. Mock data is stored in memory and resets on reload; there are no data volumes or databases. Do not use multiple processes or replicas with this mock repository.

Never copy secrets into images or commit `.env` files. Requirements files pin direct dependencies; a full lockfile for transitive dependencies has not yet been added. Verify startup on team members' systems before the demo. No CI/CD is included.
