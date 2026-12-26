# Operating permissions

## Automatically permitted

- Read-only application API queries and session authentication needed to make them. A documented read-only POST may be used when the application requires it.
- Read-only media and filesystem inspection.
- Local documentation and script development, and tests against disposable fixtures.
- Local Git branches and commits.
- Configuration comparisons and diagnostics.

## Explicit authorization required unless requested in the current task

- Change live application settings; add or remove indexers.
- Deploy Tdarr flows; start or requeue jobs.
- Search for releases, initiate downloads, or approve media requests.
- Pause, resume, or remove downloads; change monitoring status.
- Import, rescan, rename, move, replace, or delete production media.
- Modify recovery journals or other recovery material, or delete backups.
- Restart containers or services.
- Push Git commits to external repositories.

These boundaries apply to the effect of each operation regardless of HTTP method. Keep credentials and raw application responses out of documentation, logs, and Git. Keep raw flow exports and rollback artifacts private. Follow the [Tdarr recovery runbook](../tdarr/docs/recovery-procedures.md) for unfinished transactions.
