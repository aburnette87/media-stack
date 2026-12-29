# Git workflow

[GitHub `main`](https://github.com/aburnette87/media-stack/tree/main) is the authoritative baseline for approved, version-controlled project content. Verify that `origin` fetches from and pushes to `aburnette87/media-stack`. The [root working instructions](../AGENTS.md#mandatory-git-workflow) define the mandatory rules and the [permission register](permissions.md) defines standing authorization.

## Start a change

1. Inspect the current branch, worktrees, and working state. Preserve unrelated changes and unpublished commits.
2. Run `git fetch origin`. Base each independent change on the fetched `origin/main`. Use `git worktree add -b <branch> <new-worktree-path> origin/main` where practical. In a clean, dedicated checkout, `git switch --no-track -c <branch> origin/main` also works.
3. Use one of the prefixes `feature/`, `fix/`, `refactor/`, `docs/`, `chore/`, `test/`, or `ci/` with a unique, lowercase, descriptive, hyphen-separated name, such as `docs/update-recovery-runbook`. Never reuse a merged branch.

If a required file exists only on an unmerged branch, report the dependency and keep the unrelated work separate. Read-only investigations that produce no repository changes need no branch or PR.

## Publish and revise

Run the [local validation](continuous-integration.md#local-validation) appropriate to the scope before pushing. Review the staged diff for credentials, sensitive infrastructure details, original exports, and unrelated edits. Commit with Conventional Commits, using `type(scope): description` or `type: description`.

Push the development branch with `git push -u origin <branch>`. Open a pull request against `main` and share its URL. Use the [PR template](../.github/pull_request_template.md), a descriptive title, and evidence for each completed checklist item. Record local validation commands and results in the PR description. If work remains incomplete or blocked after edits, publish a draft PR only when the changes are safe to share. Describe what works, the validation completed, and the outstanding issues.

Monitor GitHub Actions after opening or updating the PR. Check `media-stack-ci` and any other applicable checks. Investigate failed jobs, run local validation on fixes, and push follow-up commits to the same branch. Verify the checks on the latest revision and record the results and run link in the PR description. Never bypass required checks.

Address requested revisions with additional commits on the same branch. Andrew personally reviews and merges. Never approve or merge on his behalf, enable automatic merging, bypass protections or rulesets, force-push, or rewrite published history. Never develop, commit, or push directly on `main`.

## After merge

Confirm the PR shows **Merged** on GitHub, then fetch `origin` again. Check that the checkout holding local `main` is clean and that local `main` is an ancestor of `origin/main`. From that checkout, synchronize with `git merge --ff-only origin/main` when safe. Leave divergent or dirty checkouts intact and report the blocker.

Before cleanup, verify that the PR incorporated the published branch tip, the branch matches that tip with no unpublished commits, and the worktree is clean, including untracked and ignored local files that need to be preserved. Use non-forced cleanup. If Git refuses safe branch deletion after a squash or rebase merge, retain the branch and report it. Never delete unmerged branches or worktrees with uncommitted changes without explicit authorization.

## Configuration ownership

| Material | Authority and handling |
| --- | --- |
| GitHub-approved configuration | `origin/main` holds approved definitions, scripts, sanitized configurations, and documentation. |
| Local development configuration | Use worktree-specific settings, disposable fixtures, and private working exports for development. Promote only reviewed, sanitized changes through a PR. |
| Live production configuration | The running applications are authoritative for observed runtime state. Record the observation and compare it with the approved baseline. |
| Private credentials and untracked configuration | Keep credentials in the ignored root `.env`. Keep private inventory, generated snapshots, and sensitive deployment mappings local. Track only sanitized examples and reviewed evidence. |
| Original production exports | Preserve raw exports, rollback artifacts, backups, and recovery journals in private storage. Tdarr originals belong in the ignored `tdarr/flows/original/` directory. |

When drift is found, report the affected component, the approved reference, and sanitized evidence of the observed difference. Propose changes through a PR. Never overwrite production automatically. Deployment and live changes require separate authorization under the [permission register](permissions.md).
