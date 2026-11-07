# Backend — TriulzaHackaton

Scheletro backend Python/FastAPI per un hackathon. Comprende un esempio CRUD con dati mock in memoria, Swagger e avvio locale tramite Docker Compose. Nessun database o servizio esterno.

## Setup backend

### Prerequisiti

- Git.
- Docker Desktop avviato con container Linux, oppure Docker Engine con Compose v2.
- Porta locale 8000 disponibile. Python locale non è necessario.

**Eseguire tutti i comandi dalla radice del repository `TriulzaHackaton`, non dalla cartella `backend`.** Se sei dentro `backend`, esegui prima `cd ..`.

### Configurazione

Copia il file di esempio solo al primo setup, se `backend/.env` non esiste già.

PowerShell:

~~~powershell
Copy-Item backend/.env.example backend/.env
~~~

Bash:

~~~bash
cp backend/.env.example backend/.env
~~~

Non versionare il file .env. Variabili disponibili:

| Variabile | Uso | Default |
| --- | --- | --- |
| APP_NAME | Titolo API e Swagger | TriulzaHackaton API |
| APP_ENV | Etichetta ambiente; non cambia automaticamente il comportamento | development |
| CORS_ORIGINS | Array JSON delle origini frontend ammesse | ["http://localhost:3000"] |
| PORT | Porta pubblicata sul computer; nel container rimane 8000 | 8000 |
| LOG_LEVEL | Livello di log Uvicorn | info |

### Avvio

~~~bash
docker compose --env-file ./backend/.env up --build
~~~

Il flag --env-file serve anche a interpolare PORT nel Compose. Usarlo nei comandi successivi per mantenere la stessa configurazione.

- Swagger: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc
- OpenAPI: http://localhost:8000/openapi.json
- Health: http://localhost:8000/api/health

Se cambi PORT, aggiorna la porta negli URL. Le modifiche a backend/src attivano il reload; modifiche alle dipendenze richiedono un rebuild. Il reload azzera i mock.

### Endpoint di esempio

| Metodo | Route | Risposta |
| --- | --- | --- |
| GET | /api/health | 200, stato del processo |
| GET | /api/items?offset=0&limit=20 | 200, items e metadati di paginazione |
| GET | /api/items/{item_id} | 200 oppure 404 |
| POST | /api/items | 201, item creato |
| PUT | /api/items/{item_id} | 200, sostituzione completa oppure 404 |
| DELETE | /api/items/{item_id} | 204 senza corpo oppure 404 |

Body POST/PUT:

~~~json
{"name": "Example item", "description": "Optional description"}
~~~

Il nome è obbligatorio, non vuoto e lungo al massimo 100 caratteri. La descrizione ha un massimo di 1000 caratteri e default vuoto. PUT sostituisce tutti i campi: omettere description la svuota. Campi sconosciuti e parametri non validi producono 422. Gli ID sono interi positivi; limit va da 1 a 100.

I dati iniziali sono in backend/src/mock_data/items.json. Le scritture sono solo in memoria: riavvio e reload ripristinano i dati iniziali. Usare un solo processo e una sola istanza; ogni processo avrebbe uno store distinto. Il JSON non viene modificato dalle API.

### Test e comandi utili

~~~bash
docker compose --env-file ./backend/.env config --quiet
docker compose --env-file ./backend/.env run --rm --build backend python -m pytest -q -p no:cacheprovider
docker compose --env-file ./backend/.env ps
docker compose --env-file ./backend/.env logs -f backend
docker compose --env-file ./backend/.env down
~~~

I test coprono CRUD, validazione, paginazione, errori, isolamento dei mock, CORS e schema OpenAPI. Il target Docker development include gli strumenti di test; il target base contiene solo il runtime applicativo. Le dipendenze dirette hanno versioni fissate nei requirements; le transitive non hanno ancora un lockfile.

### Problemi comuni

- Docker non risponde: avvia Docker Desktop e verifica il motore Linux con docker version.
- Porta occupata: cambia PORT in backend/.env e ricrea il servizio.
- Configurazione ambiente modificata: riesegui il comando di avvio con --build; un semplice reload del codice non aggiorna le variabili del container.
- CORS: aggiungi l'origine frontend esatta a CORS_ORIGINS come array JSON.

## Struttura del backend

```text
src/
  main.py          # Creazione app e collegamento dei componenti
  controllers/     # Route HTTP e documentazione Swagger
  services/        # Logica applicativa
  repositories/    # Accesso ai dati mock
  schemas/         # Modelli Pydantic di richiesta e risposta
  core/            # Configurazione ed errori
  mock_data/       # Dati JSON iniziali
tests/             # Test HTTP
```

Per le convenzioni e la procedura per aggiungere endpoint, vedi [architettura](../docs/ARCHITECTURE.md). Torna al [README principale](../README.md).
