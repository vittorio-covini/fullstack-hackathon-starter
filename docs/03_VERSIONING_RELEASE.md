# Semantic Versioning and manual releases

## SemVer versions

Use `MAJOR.MINOR.PATCH` for versions and `vMAJOR.MINOR.PATCH` for tags.

- MAJOR: incompatible changes to public interfaces or contracts.
- MINOR: backward-compatible features.
- PATCH: backward-compatible fixes.

Examples: `0.1.0`, `0.2.0`, `0.2.1`, `1.0.0`.

## The 0.x phase

Start at `0.1.0` while the project is in early development. Under SemVer, 0.y.z APIs are unstable and compatibility rules are more flexible. The team should still communicate breaking changes. Move to `1.0.0` when the public contract is considered stable.

## Conventional Commits

Use `type(scope): description`, with an optional scope. Types include `feat`, `fix`, `docs`, `refactor`, `test`, `chore`, `ci`, and `build`. Mark incompatible changes with `!` or a `BREAKING CHANGE:` footer. Mapping feat→MINOR and fix→PATCH is a useful convention, but does not replace the human version decision or necessarily cover every change.

## Release owner procedure

1. Agree on scope, set a short integration freeze, and announce the release candidate.
2. Ensure `develop` is up to date, starts with Docker, has been tested locally, and is approved.
3. Open a PR from `develop` to `main`, obtain approval, and create a **merge commit**.
4. Identify the final commit on `main` and choose a new, unused version number.
5. From an updated checkout of `main`, run the following, replacing the example version as needed:

   ```bash
   git switch main
   git pull --ff-only origin main
   git tag -a v0.2.0 -m "Release v0.2.0"
   git push origin v0.2.0
   ```

6. Publish a GitHub Release for the tag (optional but recommended), including changes and demo instructions.
7. Verify that the tag points to the intended `main` commit and announce the version to the team.

## Hotfixes

Branch from `main` using `hotfix/*`, open a PR, and obtain review. Create a new PATCH tag where applicable. Bring the fix into `develop` through a backport branch and cherry-pick/PR, ensuring it is retained in the next release.

## Recovery

There is no automated deployment. For demo issues, check out the previous tag in a separate working copy, or restore a local image/artifact if available. Never move or overwrite published tags; publish a new version instead.

## GitVersion (not used)

GitVersion is an optional tool for automatic version calculation. It is **not configured in this starter**. Do not add `GitVersion.yml` until the branch versioning model and release behavior have been agreed. The manually created SemVer tag remains the source of truth.
