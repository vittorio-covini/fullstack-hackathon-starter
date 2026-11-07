# GitHub — repository, PR e review

## Settings iniziali
- Default branch: `develop`.
- Allow squash merging: ON; Allow merge commits: ON; Allow rebase merging: OFF.
- Automatically delete head branches: ON.
- Proteggere `main` e `develop` tramite Rulesets oppure branch protection (funzioni disponibili a seconda di piano e visibilità).
- Per ENTRAMBI: require pull request, 1 approval, resolve conversations; bloccare force push e deletion.
- `develop`: require linear history ON (compatibile con squash). `main`: require linear history OFF (necessario per merge commit).
- **Require status checks: OFF** — non c'è CI. Non creare protezioni che attendono check inesistenti.
- Abilitare se possibile dismissal of stale approvals on new commits; dopo rebase o modifiche, nuova review finale.
- Se GitHub non riesce a far rispettare i metodi di merge in modo diverso per branch, applicare il criterio tramite convenzione e controllo del Release Owner.
- Se disponibili, proteggere `v*` con tag rulesets (no modifica/eliminazione tag release).

## Apertura PR
Base `develop` per feature/fix, `main` per release/hotfix. Titolo conforme a Conventional Commits (es. `feat(auth): add sign in`). Descrivere obiettivo, cambiamenti, test davvero eseguiti e limitazioni. Includere screenshot solo se utili.

## Procedura review
1. Developer esegue rebase su base aggiornata e i test disponibili nel suo Docker.
2. Developer apre o aggiorna PR, compila checklist e chiede 1 review.
3. Reviewer legge diff, verifica edge case e controlla dichiarazioni sui test.
4. Commenti risolti, ultima approvazione valida, quindi merge secondo il branch target.
5. Per feature/fix squash merge, verificando il messaggio finale; cancellare branch temporaneo.

## Senza CI/CD
La review non dimostra che il codice funziona: la verifica è manuale. Prima del merge almeno avvio con Docker, test del progetto se esistenti, e prova funzionale pertinente. Se non si riesce a testare, dichiararlo e concordare il rischio con il reviewer. Una successiva CI GitHub Actions è facoltativa, ma non fa parte della baseline.

## Limite organizzativo
Con una sola persona disponibile non è possibile ottenere un'approvazione indipendente. Nominare almeno due persone con diritti adeguati, oppure esplicitare e registrare un'eccezione; non aggirare silenziosamente le protezioni.
