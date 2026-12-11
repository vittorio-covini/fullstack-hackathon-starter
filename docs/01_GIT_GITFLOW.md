# Git and simplified GitFlow

## Branches and responsibilities

- `main`: stable state with manual releases and SemVer tags. Changes arrive through PRs from `develop` or `hotfix/*`.
- `develop`: daily integration and the starting point for `feature/*` and `fix/*`.
- `feature/<description>`: small feature branched from `develop`; `fix/<description>`: unreleased bug fix from `develop`; `hotfix/<description>`: urgent fix branched from `main`.
- Use lowercase English names with hyphens: `feature/user-login`, `fix/empty-state`.
- Prefer one owner per branch. Coordinate before rebasing or force-pushing shared branches.

## Daily workflow

```bash
git switch develop
git pull --ff-only origin develop
git switch -c feature/user-login
# Edit the code.
git status
git add <files>
git diff --cached
git commit -m "feat(auth): add login form"
git push -u origin feature/user-login
```

Open a PR into `develop`, use the template, and request a reviewer.

## Standard synchronization: rebase

Before final review, and whenever your branch falls behind:

```bash
git fetch origin
git switch feature/user-login
git rebase origin/develop
# If already published, and ONLY on your own branch:
git push --force-with-lease
```

Rebase rewrites commit SHAs. `--force-with-lease` is less risky than `--force`, but does not make rewriting a shared branch safe. Never rebase or force-push `main` or `develop`. A rebase after approval can invalidate the review or make it outdated; request another review.

## Resolving rebase conflicts

```bash
git status
# Open the listed files, combine changes correctly, and remove <<<<<<< ======= >>>>>>>.
git add <file>
git rebase --continue
```

Repeat for each conflicting commit. If unsure, stop and consult the author of the affected section. To cancel, run `git rebase --abort`. After rebasing, run tests and verify the result.

## Merge methods

- `feature/*` and `fix/*` → `develop`: **Squash and merge** on GitHub, using a Conventional Commit PR title. Each PR becomes one logical commit.
- `develop` → `main`: **Create a merge commit** on GitHub to identify the release promotion. Do not require linear history on `main`.
- `hotfix/*` → `main`: a PR with squash merge is recommended for an isolated hotfix. After release, bring the fix into `develop` by cherry-picking onto a new branch from `develop` and opening a PR. Check whether the fix is already present first.

## Backporting a hotfix (only when needed)

```bash
git switch develop
git pull --ff-only origin develop
git switch -c fix/backport-production-crash
git cherry-pick <hotfix-commit-sha-on-main>
# If conflicts occur: resolve them, git add <file>, then git cherry-pick --continue.
# To cancel: git cherry-pick --abort.
git push -u origin fix/backport-production-crash
```

Open a PR into `develop` with the required review. Backport the fix commit, not the merge commit.

## Git cheat sheet

- `git status`: show changes and the current branch.
- `git diff` / `git diff --cached`: inspect unstaged and staged changes.
- `git log --oneline --graph --decorate --all`: inspect history.
- `git fetch`: update remote references without changing the working tree.
- `git switch -c ...`: create a branch; `git switch ...`: switch branches.
- `git restore <file>`: discard uncommitted local changes; use with care.
- `git reflog`: help recover local commits after mistakes. Ask for support before running destructive commands.

## Anti-patterns

Do not use `git push --force` on protected branches, create huge commits with unrelated changes, run `git add .` without checking `git status`, resolve conflicts automatically without understanding them, or commit `.env` files or secrets.
