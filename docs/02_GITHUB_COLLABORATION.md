# GitHub — repository, PRs, and reviews

## Initial settings

- Default branch: `develop`.
- Allow squash merging: ON; Allow merge commits: ON; Allow rebase merging: OFF.
- Automatically delete head branches: ON.
- Protect `main` and `develop` with rulesets or branch protection, subject to plan and repository visibility.
- For **both** branches: require a pull request, one approval, and resolved conversations; block force pushes and deletion.
- `develop`: require linear history ON (compatible with squash). `main`: require linear history OFF (needed for merge commits).
- **Require status checks: OFF** — there is no CI. Do not require checks that do not exist.
- Enable dismissal of stale approvals on new commits if available. Request a new final review after rebasing or making changes.
- If GitHub cannot enforce different merge methods per branch, follow the convention and have the release owner verify it.
- If available, protect `v*` with tag rulesets to prevent release tags from being changed or deleted.

## Opening a PR

Target `develop` for features/fixes and `main` for releases/hotfixes. Use a Conventional Commit title, such as `feat(auth): add sign in`. Describe the goal, changes, tests actually run, and limitations. Include screenshots only when useful.

## Review procedure

1. The developer rebases onto the updated base and runs available tests in Docker.
2. The developer opens or updates the PR, completes the checklist, and requests one review.
3. The reviewer reads the diff, checks edge cases, and verifies the reported tests.
4. Resolve comments and obtain a valid final approval, then merge using the method for the target branch.
5. For features/fixes, squash merge after checking the final commit message, then delete the temporary branch.

## Working without CI/CD

Review alone does not prove that the code works; verification is manual. Before merging, at least start the application with Docker, run existing project tests, and check the relevant functionality. If testing is not possible, state this and agree on the risk with the reviewer. GitHub Actions CI can be added later, but is outside the baseline.

## Staffing constraint

Independent approval is impossible with only one available contributor. Assign at least two people with suitable permissions, or explicitly document an exception. Do not silently bypass protections.
