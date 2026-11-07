# Frontend

Frontend di TriulzaHackaton con CRUD items collegata al backend FastAPI. Endpoint e dati mock sono descritti nel [README backend](../backend/README.md).

## Gestione items

La pagina `/` presenta menu laterale (richiudibile su mobile), elenco con 10 items per pagina, conteggio e aggiornamento manuale. Selezionare il nome per leggere il dettaglio; usare **Nuovo item**, **Modifica** o **Elimina** per le operazioni. L'eliminazione richiede conferma.

Il nome è obbligatorio, fino a 100 caratteri, e non può contenere solo spazi. La descrizione è facoltativa, fino a 1000 caratteri. Caricamento, elenco vuoto, errori e conferme sono mostrati nell'interfaccia. I dati restano nel backend in memoria: ricaricare il browser li conserva, riavviare il backend li ripristina.

Le chiamate partono dal browser verso `NEXT_PUBLIC_API_BASE_URL`, senza proxy Next.js o autenticazione. Il backend deve essere avviato e consentire l'origine frontend in CORS. Nessuna nuova dipendenza UI: componenti React, Tailwind e dialog HTML nativo.

## Stack

- [Next.js](https://nextjs.org) 16 (App Router)
- React 19, TypeScript
- Tailwind CSS v4
- ESLint

## Requisiti

- Node.js 22 e npm (per lo sviluppo locale)
- Docker Desktop oppure Docker Engine con Compose **v2.22+** (per lo sviluppo con Docker, serve `--watch`)

## Configurazione

Eseguire dalla **radice del repository**, solo se `frontend/.env` non esiste già.

PowerShell:

```powershell
Copy-Item frontend/.env.example frontend/.env
```

Bash:

```bash
cp frontend/.env.example frontend/.env
```

Poi adatta i valori in `.env`. Il file `.env` non va mai committato.

### Variabili d'ambiente

| Variabile | Default | Ambito | Descrizione |
|---|---|---|---|
| `NEXT_PUBLIC_APP_URL` | `http://localhost:3000` | browser + server | URL pubblico del frontend |
| `NEXT_PUBLIC_API_BASE_URL` | `http://localhost:8000` | browser + server | Base URL delle API usata dal browser |
| `API_INTERNAL_URL` | `NEXT_PUBLIC_API_BASE_URL` | solo server | Base URL delle API usata dal server Next. In Docker: `http://backend:8000` |
| `API_TIMEOUT_MS` | `10000` | solo server | Valore configurato per il futuro client API (ms); attualmente nessuna chiamata lo applica |
| `LOG_LEVEL` | `info` | solo server | `debug` \| `info` \| `warn` \| `error` \| `silent` |
| `NEXT_PUBLIC_LOG_LEVEL` | `info` | browser | Come `LOG_LEVEL`, per il codice client |
| `FRONTEND_PORT` | `3000` | Docker Compose | Porta sull'host. Con i comandi di questa guida va definita nella shell |
| `NEXT_TELEMETRY_DISABLED` | `1` | build/dev | Disattiva la telemetria di Next.js |

> **Attenzione:** le variabili `NEXT_PUBLIC_*` vengono inserite nel bundle JavaScript all'avvio o al build. Dopo averle modificate devi riavviare `npm run dev` (o il container).

Il backend è FastAPI: la base URL non include `/api`; gli endpoint sono, ad esempio, `/api/health` e `/api/items`. In Compose `API_INTERNAL_URL` è impostato a `http://backend:8000` e prevale sul valore di `frontend/.env`. Dal browser usare invece `http://localhost:8000` (o la porta host scelta). Non inserire segreti nelle variabili `NEXT_PUBLIC_*`.

Nel codice le variabili si leggono da `lib/config.ts` (`publicConfig`, `serverConfig`), non da `process.env`. Per i log si usa `lib/logger.ts`:

```ts
import { logger } from "@/lib/logger";

logger.info("pagina caricata");
```

## Sviluppo locale (senza Docker)

```bash
cd frontend
npm ci
npm run dev
```

Eseguire questi comandi dalla radice. L'app è su <http://localhost:3000>. Per avviare separatamente il backend, seguire il relativo README. `FRONTEND_PORT` configura solo Compose: per cambiare porta al server locale usare `npm run dev -- --port 3001`.

## Sviluppo con Docker

Lancia i comandi dalla **root** del repository, dove si trova `compose.yaml`:

Preparare anche `backend/.env` come indicato nel [README backend](../backend/README.md#setup-backend): il servizio frontend dipende dal backend e lo avvia automaticamente.

```bash
docker compose --env-file ./backend/.env up --build --watch
```

- L'app è su <http://localhost:3000> (oppure sulla porta impostata in `FRONTEND_PORT`).
- `--watch` usa Compose Watch: le modifiche in `frontend/` vengono copiate nel container e Next le ricarica a caldo (HMR). Sostituisce i bind mount, che su Docker Desktop per Windows non propagano in modo affidabile gli eventi del filesystem.
- Se cambia `package-lock.json`, l'immagine viene ricostruita in automatico.
- `frontend/.env` viene caricato se esiste. Altrimenti si usano i default.
- L'immagine è **solo per lo sviluppo**: avvia `next dev`, non è un'immagine di produzione.
- `depends_on` stabilisce l'ordine di avvio, ma non attende il superamento dell'healthcheck backend.
- Per cambiare la porta frontend in PowerShell: `$env:FRONTEND_PORT = "3001"` prima dell'avvio. Il valore in `frontend/.env` non configura il mapping host di Compose. Con `--env-file ./backend/.env` il file `.env` della root non viene caricato automaticamente per l'interpolazione.
- Se si cambia porta frontend, aggiornare `NEXT_PUBLIC_APP_URL` e `CORS_ORIGINS` in `backend/.env`. Se si cambia `PORT` del backend, aggiornare `NEXT_PUBLIC_API_BASE_URL`; la porta interna Docker rimane 8000.

Comandi utili:

```bash
docker compose --env-file ./backend/.env ps
docker compose --env-file ./backend/.env logs -f frontend
docker compose --env-file ./backend/.env down
```

## Script npm

| Comando | Descrizione |
|---|---|
| `npm run dev` | Server di sviluppo con hot reload |
| `npm run build` | Build di produzione |
| `npm run start` | Avvia la build di produzione |
| `npm run lint` | ESLint |

## Struttura

```
app/        route, layout e stili globali (App Router)
components/ icone e componenti della CRUD items
lib/        configurazione (config.ts) e logger (logger.ts)
            client HTTP e tipi items (items-api.ts)
```

`public/` potrà contenere asset statici quando necessario. Convenzioni e procedura per aggiungere funzionalità in [architettura](../docs/ARCHITECTURE.md); istruzioni per agenti in [AGENTS.md](AGENTS.md).

## Verifiche

Dalla cartella `frontend`, dopo `npm ci`:

```bash
npm run lint
npm run build
```

In alternativa, dalla radice con Docker e `backend/.env` preparato:

```bash
docker compose --env-file ./backend/.env config --quiet
docker compose --env-file ./backend/.env run --rm --no-deps --build frontend npm run lint
docker compose --env-file ./backend/.env run --rm --no-deps frontend npm run build
```

La build esegue anche il controllo TypeScript di Next.js. Non esistono ancora uno script `test` o una suite automatizzata frontend. Il layout usa font Google tramite `next/font`: la build può richiedere accesso alla rete per scaricarli.

Verifica manuale con backend attivo:

1. Controllare elenco, dettaglio e aggiornamento; creare un item e verificarne la presenza.
2. Modificare nome e descrizione, anche svuotando la descrizione; verificare il rifiuto di nomi vuoti o composti solo da spazi.
3. Annullare un'eliminazione, poi confermarla su un item di prova.
4. Con più di 10 items, verificare entrambe le direzioni della paginazione e l'eliminazione dell'ultimo item dell'ultima pagina.
5. Verificare menu mobile, moduli senza scorrimento orizzontale, focus da tastiera e chiusura dei dialog con Escape.
6. Con backend fermo verificare errore e **Riprova**; riavviarlo e aggiornare l'elenco. I mock iniziali vengono ripristinati.

## Troubleshooting

- **Porta 3000 occupata:** imposta `FRONTEND_PORT` nella shell per Docker, oppure passa `--port 3001` al comando di sviluppo locale.
- **Le modifiche non si vedono nel container:** controlla di aver avviato con `--watch`.
- **Dipendenze nuove non trovate nel container:** `docker compose --env-file ./backend/.env up --build --watch frontend`.
- **Variabile `NEXT_PUBLIC_*` non aggiornata:** riavvia il server di sviluppo o il container.
- **Backend irraggiungibile dal browser:** verificare porta host, `NEXT_PUBLIC_API_BASE_URL` e `CORS_ORIGINS`; non usare il nome Docker `backend` nell'URL pubblico.
- **Backend non parte:** verificare che `backend/.env` esista e seguire il troubleshooting del backend.
