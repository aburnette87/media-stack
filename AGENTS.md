# Media Stack working instructions

Read [README.md](README.md), [operating permissions](docs/permissions.md), and the relevant application documentation. Use confirmed application addresses and URL bases from local configuration. Keep credentials in the ignored root environment file and review staged files before committing.

Read [Tdarr working instructions](tdarr/AGENTS.md) and [the implementation audit](tdarr/docs/implementation-audit.md) before changing flows. Preserve CT 222 for transcodes, CTs 223 and 224 for health checks, and the shared five-flow graph for seven planned libraries. UHD remains the next major development milestone. Protect production media, backups, journals, and recovery evidence.

Regenerate the [JavaScript review files](tdarr/flows/javascript/README.md) whenever adding, editing, renaming, or removing tracked Tdarr custom functions, including through flow imports. Edit the authoritative flow JSON and keep its generated changes in the same commit when practical and always in the same PR. Run `npm run tdarr:js:check` before committing and pushing, link the affected JavaScript files in the PR, and require a passing synchronization check before merge.

The [permission register](docs/permissions.md) defines allowed operations across all applications. Determine whether an API operation changes state by its effect, regardless of HTTP method.

- Every authorized Tdarr flow deployment must use the [deployment tooling](tdarr/deployment/README.md) to record its source and verify the live flows. GitHub merges do not update deployment state.

## Mandatory Git workflow

- Use [aburnette87/media-stack](https://github.com/aburnette87/media-stack) and its GitHub `main` branch (`origin/main`) as the authoritative baseline for approved project content.
- Fetch `origin` before each new development task. Create a new, uniquely named branch from the latest `origin/main` for each independent change and use a dedicated worktree wherever practical. Use a lowercase, hyphen-separated description under `feature/`, `fix/`, `refactor/`, `docs/`, `chore/`, `test/`, or `ci/`. Never reuse a merged branch. Read-only investigations that produce no repository changes need no branch or pull request.
- Never develop, commit, or push directly on `main`. Keep unrelated changes in separate branches and pull requests. Validate changes, review the staged diff, and use Conventional Commits.
- Run the appropriate [local validation](docs/continuous-integration.md#local-validation) before each push. Include the commands and results in the PR description.
- Push each completed development branch to `origin`, open a pull request targeting `main`, and provide its URL. If work is incomplete or blocked after edits, open a draft PR when the changes are safe to publish and list the completed work and outstanding issues. Address revisions with additional commits on the same PR branch.
- Monitor GitHub Actions after creating or updating a PR. Investigate failures, correct them in the same branch, and verify the resulting checks. Never bypass required checks.
- Wait for Andrew to personally review and merge every PR. Never approve or merge on his behalf, enable automatic merging, bypass GitHub protections or rulesets, force-push, or rewrite published history.
- After confirming a PR merged, synchronize clean local `main` only by fast-forward when safe. Remove completed worktrees and local branches only after verifying the merge, a clean working state, and no unpublished work. Never delete unmerged branches or worktrees with uncommitted changes without explicit authorization.

See the [Git workflow](docs/git-workflow.md) for review, configuration drift, and cleanup procedures.
