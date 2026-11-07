# Architettura frontend e backend

## Frontend: stack e confini

Next.js 16 con App Router, React 19, TypeScript e Tailwind CSS v4. La pagina `/` compone la CRUD items: menu laterale responsive, elenco paginato e dialog per dettaglio, creazione, modifica ed eliminazione. Le dipendenze e gli script effettivi sono in `frontend/package.json`.

- `frontend/app/`: route, layout, metadati e stili globali. Mantenere le pagine orientate alla composizione dell'interfaccia.
- `frontend/components/items/`: workspace client con caricamento e paginazione, dialog con form e conferma eliminazione. Dialog HTML nativo per focus e navigazione da tastiera; nessuna dipendenza UI aggiuntiva.
- `frontend/components/icon.tsx`: icone SVG condivise.
- `frontend/lib/items-api.ts`: tipi del contratto items e chiamate HTTP dal browser. Gestisce errori HTTP, DELETE senza corpo e timeout di 15 secondi; le letture precedenti vengono annullate quando cambia pagina o il componente si smonta.
- `frontend/lib/config.ts`: accesso centralizzato alle variabili ambiente; `publicConfig` per i valori pubblici, `serverConfig` solo nel codice server.
- `frontend/lib/logger.ts`: logging con livello configurabile per browser e server. Non registrare segreti o dati sensibili.

Usare Server Components dove possibile; introdurre componenti client per stato, eventi e API del browser. Tenere le chiamate HTTP fuori dai componenti di presentazione quando si aggiunge l'integrazione API. Creare cartelle per componenti e funzionalità solo quando servono, senza introdurre livelli astratti o librerie aggiuntive senza discussione.

### Integrazione con il backend

Il backend espone `/api/items` e `/api/health`. Il browser usa `NEXT_PUBLIC_API_BASE_URL` (default `http://localhost:8000`); il codice server usa `API_INTERNAL_URL`, impostato da Compose a `http://backend:8000`. Il nome host `backend` è risolvibile nella rete Docker, non dal browser. Le basi URL non includono `/api`: aggiungere il percorso dell'endpoint alla chiamata.

Per chiamate dirette dal browser, `CORS_ORIGINS` del backend deve includere l'origine esatta del frontend. Se cambia la porta host, aggiornare gli URL e CORS pertinenti. Le variabili pubbliche non devono contenere segreti. La configurazione prepara anche un timeout server, ma non implementa ancora un client HTTP che lo applichi.

### Aggiungere una funzionalità frontend

1. Verificare il contratto API nel backend o in OpenAPI, senza inventare campi o endpoint.
2. Definire i tipi TypeScript e centralizzare le chiamate HTTP quando necessarie.
3. Comporre la route e i componenti riutilizzabili, usando Tailwind e rispettando i confini server/client.
4. Gestire caricamento, assenza dati, errori e validazione; curare etichette, tastiera e layout mobile.
5. Aggiornare la documentazione e verificare lint, build e comportamento seguendo `frontend/README.md`.

Non esiste ancora una suite di test frontend. Il Dockerfile frontend avvia il server di sviluppo; un'immagine di produzione resta da progettare.

## Backend

## Stack e confini

Python 3.12, FastAPI, Pydantic e Uvicorn. Avvio di sviluppo con Docker Compose, un solo processo applicativo. Nessun database, autenticazione o servizio esterno previsto in questo scheletro.

Flusso: controller → service → repository. Gli schemi Pydantic definiscono i contratti di richiesta e risposta.

- src/main.py: factory create_app, lifespan, middleware, handler degli errori e registrazione dei router.
- src/controllers: HTTP, parametri, dependency injection, status code e documentazione OpenAPI. Nessun accesso diretto ai dati.
- src/services: logica applicativa; nessuna dipendenza da Request o HTTPException.
- src/repositories: accesso ai dati e sincronizzazione dello store mock.
- src/schemas: validazione e contratti pubblici.
- src/core: configurazione e errori applicativi.
- src/mock_data: fixture JSON deterministiche.

Il lifespan crea repository e service per ogni app; il controller riceve il service tramite Depends. Evitare store globali condivisi tra app e test. Non introdurre repository generici o livelli astratti finché non necessari.

## Contratti

Route sotto /api, tag Swagger per risorsa, response_model e summary espliciti. POST restituisce 201; PUT sostituisce una risorsa esistente (non fa upsert); DELETE restituisce 204 senza corpo. Risorsa assente: 404 con {"detail": "..."}; validazione FastAPI: 422 con il formato standard dei dettagli. Liste paginate con items, total, offset, limit.

## Mock e futuro database

Il repository carica items.json all'avvio e mantiene le scritture in memoria. Gli ID crescono durante la vita dello store e non vengono riutilizzati dopo DELETE. Un lock protegge le operazioni concorrenti nel processo. Reload e riavvio azzerano i dati; processi o repliche diversi non condividono lo stato.

Quando verrà scelto un database, sostituire il repository e il wiring del lifespan, preservando dove possibile contratti e logica dei service. Sessioni, migrazioni e transazioni andranno progettate allora.

## Aggiungere una risorsa

1. Definire schemi di input e output in schemas.
2. Implementare repository e fixture con dati di esempio non sensibili.
3. Implementare il service, sollevando errori applicativi.
4. Collegare il service nel lifespan e tramite una dependency del controller.
5. Aggiungere router con tag, descrizioni, status e modelli di errore; registrarlo in main.py.
6. Testare comportamento HTTP, casi invalidi e assenti; aggiornare README e OpenAPI se necessario.

## Configurazione e verifica

Settings valida APP_NAME, APP_ENV e CORS_ORIGINS. APP_ENV è un'etichetta, non abilita modalità speciali. Compose/Uvicorn usano PORT e LOG_LEVEL. Nessuna chiave per integrazioni ipotetiche. .env è locale; .env.example documenta solo variabili realmente usate.

Comandi di avvio e test in `backend/README.md`. Le versioni dirette sono fissate, ma manca ancora un lock completo delle dipendenze transitive. Nessuna CI/CD introdotta.
