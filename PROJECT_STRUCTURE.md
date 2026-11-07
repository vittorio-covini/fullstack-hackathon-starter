# Repository layout

~~~text
frontend/
  app/                  # Route, layout e stili globali (App Router)
  components/items/     # Workspace CRUD, form e dialog di conferma
  components/icon.tsx   # Icone SVG condivise
  lib/                  # Configurazione, logger e client API items
  AGENTS.md             # Istruzioni frontend e guide Next.js locali
  README.md             # Setup, variabili e verifiche frontend
  .env.example          # Configurazione di esempio senza segreti
  Dockerfile            # Sviluppo Next.js con Compose Watch
  package.json          # Script e dipendenze npm
  package-lock.json     # Lock delle dipendenze npm
backend/
  src/
    main.py             # App factory, lifecycle e wiring
    core/               # Settings ed errori applicativi
    controllers/        # Router HTTP e Swagger
    services/           # Logica applicativa
    repositories/       # Accesso allo store mock
    schemas/            # Modelli Pydantic
    mock_data/          # Fixture JSON
  tests/                # Test HTTP con store isolato
  .env.example          # Configurazione locale documentata
  .dockerignore
  Dockerfile            # Target base e development
  requirements.txt      # Dipendenze runtime dirette fissate
  requirements-dev.txt  # Dipendenze per i test
compose.yaml            # Frontend con Watch; backend con reload e healthcheck
docs/                   # Guide e architettura
AGENTS.md               # Regole condivise per agenti AI
CLAUDE.md, GEMINI.md     # Adattatori per strumenti
~~~

Le guide Markdown sono il riferimento aggiornato; le copie DOCX preesistenti possono descrivere lo starter precedente. Setup in `frontend/README.md` e `backend/README.md`, convenzioni in `docs/ARCHITECTURE.md`. main e develop sono branch Git, non cartelle.
