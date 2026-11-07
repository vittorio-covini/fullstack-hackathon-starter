# Semantic Versioning e release manuali

## Versione SemVer
Formato `MAJOR.MINOR.PATCH`, tag `vMAJOR.MINOR.PATCH`.
- MAJOR: cambiamenti incompatibili nelle interfacce/contratti pubblici.
- MINOR: funzionalità compatibili.
- PATCH: correzioni compatibili.
Esempi: `0.1.0`, `0.2.0`, `0.2.1`, `1.0.0`.

## Fase 0.x
Partiamo da `0.1.0` perché il progetto è iniziale. In SemVer le API 0.y.z sono instabili e le regole di compatibilità sono più flessibili: nel team adottiamo comunque disciplina comunicando cambiamenti incompatibili. Passiamo a `1.0.0` quando il contratto pubblico è considerato stabile.

## Conventional Commits
Formato `type(scope): description` (scope facoltativo). `feat`, `fix`, `docs`, `refactor`, `test`, `chore`, `ci`, `build`; `!` o footer `BREAKING CHANGE:` per incompatibilità. Il mapping automatico feat→MINOR/fix→PATCH vale come convenzione utile, non sostituisce la decisione umana di versione né copre necessariamente tutte le modifiche.

## Release: passaggi del Release Owner
1. Concordare lo scope, fissare un breve freeze delle integrazioni e comunicare la release candidata.
2. Assicurarsi che `develop` sia aggiornato, avviabile con Docker, testato localmente e approvato.
3. Aprire PR `develop` → `main`, ottenere approvazione e fare **merge commit**.
4. Identificare il commit finale di `main` e determinare il nuovo numero di versione non ancora usato.
5. Da una copia aggiornata di `main`: 
```bash
git switch main
git pull --ff-only origin main
git tag -a v0.2.0 -m "Release v0.2.0"
git push origin v0.2.0
```
6. Pubblicare una GitHub Release associata al tag (facoltativa ma consigliata), annotando modifiche e istruzioni demo.
7. Verificare che il tag punti al commit di `main` atteso e comunicare la versione al team.

## Caso hotfix
Correggere da `main` mediante `hotfix/*`, PR e review, poi creare nuovo tag PATCH se applicabile. Riportare la modifica in `develop` mediante branch di backport e cherry-pick/PR; verificare che non venga persa nel release successivo.

## Ripristino
Nessun deployment automatizzato. Per problemi demo, si può eseguire il checkout del tag precedente in una working copy distinta (o ripristinare immagine/artefatto locale se previsto). Non spostare o sovrascrivere tag già pubblicati: pubblicare una versione successiva.

## GitVersion (non utilizzato)
GitVersion è uno strumento opzionale per calcolo automatico di versioni; **non è configurato nello starter**. Non introdurre `GitVersion.yml` finché non si decide il modello di versionamento dei branch e il comportamento sulle release. L'attuale fonte di verità resta il tag SemVer manuale creato dal Release Owner.
