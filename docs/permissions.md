# Operating permissions

## Automatically permitted

- Read-only application API queries and session authentication needed to make them. A documented read-only POST may be used when the application requires it.
- Read-only media and filesystem inspection.
- Local documentation and script development, and tests against disposable fixtures.
- Configuration comparisons and diagnostics.

## Standing Git permissions

For [aburnette87/media-stack](https://github.com/aburnette87/media-stack), the [Git workflow](git-workflow.md) authorizes fetching remote references, inspecting branches, commits, worktrees and PRs, creating development branches and worktrees, making local changes, validating, and committing. It also authorizes pushing development branches to `origin`, creating and updating PRs targeting `main`, and addressing Andrew's requested revisions. After confirming merge, synchronize clean local `main` by fast-forward only and remove completed worktrees and local branches only when clean and free of unpublished work.

Andrew personally reviews and merges every PR. Never approve or merge on his behalf, enable automatic merging, bypass protections or rulesets, force-push, rewrite published history, or develop, commit, or push directly on `main`. Keep private credentials and sensitive infrastructure configuration out of published changes.

## Explicit authorization required unless requested in the current task

- Change live application settings; add or remove indexers.
- Deploy Tdarr flows; start or requeue jobs.
- Search for releases, initiate downloads, or approve media requests.
- Pause, resume, or remove downloads; change monitoring status.
- Import, rescan, rename, move, replace, or delete production media.
- Modify recovery journals or other recovery material, or delete backups.
- Restart containers or services.
- Push to any repository outside the standing Git authorization above.
- Change GitHub repository visibility, settings, permissions, branch protection, or rulesets, or add collaborators.
- Delete unmerged branches or worktrees containing uncommitted changes.
- Deploy changes to production or modify live infrastructure or applications. PR review and merge authorize the repository change only.

These boundaries apply to the effect of each operation regardless of HTTP method. Keep credentials and raw application responses out of documentation, logs, and Git. Keep raw flow exports and rollback artifacts private. Follow the [Tdarr recovery runbook](../tdarr/docs/recovery-procedures.md) for unfinished transactions.
