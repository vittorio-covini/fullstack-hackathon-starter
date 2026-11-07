# Git e Simplified GitFlow

## Branch e responsabilità
- `main`: stato stabile, rilasci manuali/tag SemVer. Modifiche tramite PR da `develop` o `hotfix/*`.
- `develop`: integrazione quotidiana, branch di partenza di `feature/*` e `fix/*`.
- `feature/<descrizione>`: funzione breve, dal branch `develop`; `fix/<descrizione>`: bug non rilasciato; `hotfix/<descrizione>`: correzione urgente che parte da `main`.
- Nomi in inglese, minuscoli e con trattini: `feature/user-login`, `fix/empty-state`.
- Preferire un proprietario per branch: rebase/force push su branch condivisi solo previo coordinamento.

## Flusso quotidiano
```bash
git switch develop
git pull --ff-only origin develop
git switch -c feature/user-login
# modifica codice
git status
git add <files>
git diff --cached
git commit -m "feat(auth): add login form"
git push -u origin feature/user-login
```
Aprire PR verso `develop`, utilizzare il template, chiedere un reviewer.

## Sincronizzazione standard: rebase
Prima della review finale (e ogni volta che il branch è indietro):
```bash
git fetch origin
git switch feature/user-login
git rebase origin/develop
# se già pubblicato e SOLO sul proprio branch:
git push --force-with-lease
```
Il rebase riscrive gli SHA dei commit; `--force-with-lease` è meno rischioso di `--force` ma non rende sicuro il rewrite di un branch condiviso. Non fare mai rebase di `main` o `develop`, né force push su quei branch. Un rebase successivo all'approvazione può invalidare o rendere obsoleta la review: richiederla di nuovo.

## Risoluzione conflitti durante rebase
```bash
git status
# apri i file segnalati; combina correttamente le modifiche e rimuovi <<<<<<< ======= >>>>>>>
git add <file>
git rebase --continue
```
Ripeti per ogni commit in conflitto. Se non sai come risolvere, fermati e confrontati con chi ha modificato quella sezione. Per rinunciare: `git rebase --abort`. Dopo il rebase, esegui test e verifica il risultato.

## Merge e scelta del metodo
- `feature/*` e `fix/*` → `develop`: **Squash and merge** da GitHub, con titolo PR Conventional Commit; un commit logico per PR.
- `develop` → `main`: **Create a merge commit** da GitHub. Consente di identificare la promozione della release; non abilitare linear history obbligatoria su `main`.
- `hotfix/*` → `main`: PR con Squash merge consigliato per hotfix isolato; dopo il rilascio, riporta la modifica in `develop` tramite cherry-pick su un nuovo branch creato da `develop` e PR. Non cherry-pickare alla cieca se il fix è già presente.

## Cherry-pick di ritorno hotfix (solo se necessario)
```bash
git switch develop
git pull --ff-only origin develop
git switch -c fix/backport-production-crash
git cherry-pick <sha-commit-hotfix-su-main>
# se ci sono conflitti: risolvi, git add <file>, git cherry-pick --continue
# in alternativa: git cherry-pick --abort
git push -u origin fix/backport-production-crash
```
Aprire PR verso `develop` con review obbligatoria. Evitare di backportare il merge commit invece del commit di fix.

## Git cheat sheet
- `git status`: modifiche e branch corrente.
- `git diff` / `git diff --cached`: prima e dopo lo staging.
- `git log --oneline --graph --decorate --all`: cronologia.
- `git fetch`: aggiorna riferimenti remoti senza modificare la working tree.
- `git switch -c ...`: crea branch; `git switch ...`: cambia branch.
- `git restore <file>`: scarta modifiche locali non committate (attenzione).
- `git reflog`: aiuta a recuperare commit locali dopo errori; chiedere supporto prima di comandi distruttivi.

## Anti-pattern
No `git push --force` sui rami protetti; no commit enormi e multi-obiettivo; no `git add .` senza controllare `git status`; no risoluzione automatica dei conflitti senza comprensione; no commit di `.env` o secrets.
