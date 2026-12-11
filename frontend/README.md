# Frontend

The frontend for `fullstack-hackathon-starter`, with item CRUD connected to the FastAPI backend. Endpoints and mock data are documented in the [backend README](../backend/README.md).

## Managing items

The `/` page provides a sidebar (collapsible on mobile), a list with 10 items per page, an item count, and manual refresh. Select an item's name to view its details. Use the create, edit, or delete controls to manage items; deletion requires confirmation. The current application interface uses Italian labels.

Names are required, allow up to 100 characters, and cannot contain only whitespace. Descriptions are optional and allow up to 1000 characters. The interface displays loading, empty, error, and confirmation states. Data stays in backend memory: refreshing the browser preserves it, while restarting the backend restores the initial data.

Requests go directly from the browser to `NEXT_PUBLIC_API_BASE_URL`, without a Next.js proxy or authentication. The backend must be running and allow the frontend origin through CORS. The interface uses React components, Tailwind, and native HTML dialogs without an additional UI dependency.

## Stack

- [Next.js](https://nextjs.org) 16 (App Router)
- React 19, TypeScript
- Tailwind CSS v4
- ESLint

## Requirements

- Node.js 22 and npm for local development.
- Docker Desktop or Docker Engine with Compose **v2.22+** for Docker development using `--watch`.

## Configuration

Run from the **repository root**, only if `frontend/.env` does not already exist.

PowerShell:

```powershell
Copy-Item frontend/.env.example frontend/.env
```

Bash:

```bash
cp frontend/.env.example frontend/.env
```

Adjust the values in `.env` as needed. Never commit this file.

### Environment variables

| Variable | Default | Scope | Description |
|---|---|---|---|
| `NEXT_PUBLIC_APP_URL` | `http://localhost:3000` | browser + server | Public frontend URL |
| `NEXT_PUBLIC_API_BASE_URL` | `http://localhost:8000` | browser + server | API base URL used by the browser |
| `API_INTERNAL_URL` | `NEXT_PUBLIC_API_BASE_URL` | server only | API base URL for the Next.js server. In Docker: `http://backend:8000` |
| `API_TIMEOUT_MS` | `10000` | server only | Configured timeout for a future API client (ms); no current request applies it |
| `LOG_LEVEL` | `info` | server only | `debug` \| `info` \| `warn` \| `error` \| `silent` |
| `NEXT_PUBLIC_LOG_LEVEL` | `info` | browser | Same as `LOG_LEVEL`, for client code |
| `FRONTEND_PORT` | `3000` | Docker Compose | Host port. Set it in the shell when using this guide's commands |
| `NEXT_TELEMETRY_DISABLED` | `1` | build/dev | Disables Next.js telemetry |

> **Note:** `NEXT_PUBLIC_*` variables are included in the JavaScript bundle at startup or build time. After changing them, restart `npm run dev` or the container.

The FastAPI base URL does not include `/api`; endpoint paths include `/api/health` and `/api/items`. Compose sets `API_INTERNAL_URL` to `http://backend:8000`, overriding `frontend/.env`. Browser requests must use `http://localhost:8000` or the chosen host port. Never put secrets in `NEXT_PUBLIC_*` variables.

Read configuration through `lib/config.ts` (`publicConfig`, `serverConfig`), not directly from `process.env`. Use `lib/logger.ts` for logging:

```ts
import { logger } from "@/lib/logger";

logger.info("Page loaded");
```

## Local development (without Docker)

Run these commands from the repository root:

```bash
cd frontend
npm ci
npm run dev
```

The app is available at <http://localhost:3000>. Follow the backend README to start the backend separately. `FRONTEND_PORT` applies only to Compose; use `npm run dev -- --port 3001` to change the local development server port.

## Docker development

Run commands from the **repository root**, where `compose.yaml` is located.

Prepare `backend/.env` as described in the [backend README](../backend/README.md#setup-backend). The frontend service depends on the backend and starts it automatically.

```bash
docker compose --env-file ./backend/.env up --build --watch
```

- The app is available at <http://localhost:3000> or the port set through `FRONTEND_PORT`.
- `--watch` enables Compose Watch: changes in `frontend/` are copied into the container and Next.js applies hot module replacement (HMR). This replaces bind mounts, which may not reliably propagate filesystem events on Docker Desktop for Windows.
- Changes to `package-lock.json` automatically rebuild the image.
- `frontend/.env` is loaded if present; otherwise, defaults apply.
- The image is **for development only** and runs `next dev`. It is not a production image.
- `depends_on` sets startup order but does not wait for the backend health check to pass.
- To change the frontend port in PowerShell, set `$env:FRONTEND_PORT = "3001"` before startup. A value in `frontend/.env` does not configure Compose's host-port mapping. With `--env-file ./backend/.env`, the root `.env` is not automatically loaded for interpolation.
- If the frontend port changes, update `NEXT_PUBLIC_APP_URL` and the backend's `CORS_ORIGINS` in `backend/.env`. If the backend's `PORT` changes, update `NEXT_PUBLIC_API_BASE_URL`; Docker's internal backend port remains 8000.

Useful commands:

```bash
docker compose --env-file ./backend/.env ps
docker compose --env-file ./backend/.env logs -f frontend
docker compose --env-file ./backend/.env down
```

## npm scripts

| Command | Description |
|---|---|
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build |
| `npm run start` | Start the production build |
| `npm run lint` | Run ESLint |

## Structure

```text
app/        Routes, layouts, and global styles (App Router)
components/ Icons and item CRUD components
lib/        Configuration (config.ts) and logger (logger.ts)
            HTTP client and item types (items-api.ts)
```

Add static assets to `public/` when needed. See the [architecture guide](../docs/ARCHITECTURE.md) for conventions and feature development, and [AGENTS.md](AGENTS.md) for agent instructions.

## Verification

From the `frontend` folder, after running `npm ci`:

```bash
npm run lint
npm run build
```

Alternatively, run from the repository root with Docker and `backend/.env` prepared:

```bash
docker compose --env-file ./backend/.env config --quiet
docker compose --env-file ./backend/.env run --rm --no-deps --build frontend npm run lint
docker compose --env-file ./backend/.env run --rm --no-deps frontend npm run build
```

The build also runs Next.js TypeScript checks. There is no `test` script or automated frontend test suite yet. The layout uses Google Fonts through `next/font`, so the build may need network access to download them.

Manual checks with the backend running:

1. Check the list, item details, and refresh. Create an item and verify that it appears.
2. Edit the name and description, including clearing the description. Verify that empty and whitespace-only names are rejected.
3. Cancel a deletion, then confirm deletion of a test item.
4. With more than 10 items, check pagination in both directions and deletion of the last item on the last page.
5. Check the mobile menu, forms without horizontal scrolling, keyboard focus, and closing dialogs with Escape.
6. Stop the backend and check the error and retry control. Restart it and refresh the list; the initial mock data should be restored.

## Troubleshooting

- **Port 3000 is busy:** set `FRONTEND_PORT` in the shell for Docker, or pass `--port 3001` to the local development command.
- **Changes are not visible in the container:** check that you started Compose with `--watch`.
- **New dependencies are missing in the container:** run `docker compose --env-file ./backend/.env up --build --watch frontend`.
- **A `NEXT_PUBLIC_*` variable has not updated:** restart the development server or container.
- **The browser cannot reach the backend:** check the host port, `NEXT_PUBLIC_API_BASE_URL`, and `CORS_ORIGINS`. Do not use the Docker hostname `backend` in the public URL.
- **The backend does not start:** check that `backend/.env` exists and follow the backend troubleshooting guide.
