# Team handbook — decisioni e onboarding

## Obiettivo
Questo repository è uno starter per un hackathon con partecipanti beginner–mid. Convenzioni comuni, scelta libera di IDE e AI, ambiente locale replicabile.

## Decisioni concordate
- Branch permanenti: `main` (release/demo stabile) e `develop` (integrazione).
- Branch temporanei: `feature/*`, `fix/*` da `develop`; `hotfix/*` da `main`.
- Rebase di default del proprio branch su `origin/develop` (o `origin/main` per hotfix).
- Pull request obbligatoria, con 1 approvazione di un altro membro e conversazioni risolte.
- Feature e fix in `develop`: **Squash and merge**. Release da `develop` a `main`: **merge commit**.
- Conventional Commits e titolo PR coerente; versioni SemVer e tag manuali.
- Nessuna CI/CD, nessun server richiesto: test e verifica locale con Docker/Compose.
- IDE e modelli AI liberi; istruzioni comuni e adattatori tool-specific.

## Percorso onboarding (15–30 minuti)
1. Installa Git e Docker Desktop (o Docker Engine + Compose plugin), apri il progetto nell'IDE preferito.
2. Copia `backend/.env.example` in `backend/.env` e `frontend/.env.example` in `frontend/.env`, solo se non esistono; non committare `.env`.
3. Segui i README frontend/backend e `docs/05_DOCKER_SETUP.md`, poi avvia `docker compose --env-file backend/.env up --build --watch` (Compose v2.22+). Frontend su http://localhost:3000, Swagger su http://localhost:8000/docs con le porte predefinite.
4. Imposta nome/email Git: `git config --global user.name "Nome Cognome"` e `git config --global user.email "email@example.com"`.
5. Leggi `docs/01_GIT_GITFLOW.md`, `docs/02_GITHUB_COLLABORATION.md`, `docs/03_VERSIONING_RELEASE.md`.
6. Fai una piccola PR di prova su `develop` e prova una review.

## Responsabilità
- Developer: test locale, commit chiari, rebase, PR documentata, niente segreti.
- Reviewer: verifica logica, leggibilità, test dichiarati, approva o richiede modifiche.
- Release Owner: decide versione, promuove a `main`, verifica tag e demo; uno solo per release.

## Regole non negoziabili
Niente push diretti su `main`/`develop`, niente force push sui branch protetti, mai approvare la propria PR, non dichiarare test non eseguiti, non inserire credenziali nel repository o nei prompt AI.

## Checklist prima dell'hackathon
- [ ] Confermare accessi e approvatori del repository.
- [ ] Attivare le protezioni GitHub (verificare limiti del piano).
- [ ] Dockerfile/Compose frontend e backend implementati; verificarne build e avvio sui sistemi del team.
- [ ] Setup provato su Windows e macOS/Linux quando possibile.
- [ ] Una PR di prova completata (incluso rebase).
- [ ] Verificato il flusso di release/tag in un repository di prova.

## Fonti didattiche iniziali
I PDF forniti `Git.pdf` e `Release Management.pdf` sono riferimenti introduttivi su version control, branching, GitFlow, CI e release management. Le scelte operative qui sopra sono **adattamenti concordati dal team**: la CI/CD illustrata nelle slide non è prevista nell'hackathon.
