# Docker — sviluppo locale

Il progetto usa frontend Next.js e backend Python/FastAPI in container Linux. Procedure complete, variabili e troubleshooting nei README di [frontend](../frontend/README.md) e [backend](../backend/README.md#setup-backend). Il Dockerfile frontend è solo per sviluppo.

Dalla radice, copiare `backend/.env.example` in `backend/.env` e `frontend/.env.example` in `frontend/.env`, solo se non esistono già. Avviare Docker Desktop oppure Docker Engine con Compose **v2.22+** per Watch. Il file ambiente backend è richiesto; quello frontend è opzionale grazie ai default.

~~~bash
docker compose --env-file ./backend/.env config --quiet
docker compose --env-file ./backend/.env up --build --watch
docker compose --env-file ./backend/.env run --rm --no-deps --build frontend npm run lint
docker compose --env-file ./backend/.env run --rm --no-deps frontend npm run build
docker compose --env-file ./backend/.env run --rm --build backend python -m pytest -q -p no:cacheprovider
docker compose --env-file ./backend/.env logs -f backend
docker compose --env-file ./backend/.env down
~~~

Il flag --env-file alimenta l'interpolazione della porta host; env_file nel servizio alimenta le variabili del container. La porta interna è 8000. Il target development include test e reload; base contiene il runtime senza strumenti di test. Il processo gira con utente non root.

Le indicazioni su target e utente sopra riguardano il backend. Il frontend usa Node.js 22 e pubblica la porta 3000; `FRONTEND_PORT` modifica la porta host. Con i comandi sopra impostarla nella shell (PowerShell: `$env:FRONTEND_PORT = "3001"`): `frontend/.env` non alimenta l'interpolazione Compose. Frontend su http://localhost:3000 e Swagger su http://localhost:8000/docs con i valori predefiniti.

Compose Watch sincronizza `frontend/` escludendo `node_modules/` e `.next/`; quando cambia `frontend/package-lock.json` ricostruisce l'immagine. Il backend usa invece bind mount e reload Uvicorn. `API_INTERNAL_URL` è impostato da Compose a `http://backend:8000`; l'URL pubblico deve usare l'host raggiungibile dal browser. Aggiornare CORS e URL pubblici se cambiano le porte. `depends_on` avvia il backend prima del frontend ma non ne attende l'healthcheck.

Il codice e i test del backend sono montati in sola lettura. I mock vivono in memoria e vengono azzerati al reload; non ci sono volumi dati o database. Non usare più processi o repliche con questo repository mock.

Non copiare secrets nell'immagine e non versionare .env. I requirements fissano le dipendenze dirette; un lock completo delle transitive rimane da introdurre. Verificare l'avvio sui sistemi del team prima della demo. Nessuna CI/CD prevista.
