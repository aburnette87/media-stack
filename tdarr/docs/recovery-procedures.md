# Recovery runbook

Start read-only. Exclude competing work. Record manager and item IDs, file ID, job ID, command status, paths, lock, and journal. Resolve actual paths in the worker, manager, and host namespaces from the private inventory or runtime configuration. Obtain explicit authorization before modifying media, journals, backups, locks, or recovery material.

| Directory | Purpose |
|---|---|
| .tdarr-import-state | Per-movie journals and locks. Keep completed records. |
| .tdarr-original-backups | Temporary originals for rollback. |
| .tdarr-recovery-archive | Operator-managed archive for prior transactions and reconciled material. Archiving retains disk usage. |
| .tdarr-skip-records | Content exceptions and candidate-discard intent. Preserve records across retries. |

## Implemented safeguards

Ordinary movie Input checks matching pending journals before checking the processing marker. The importer acquires an item lock before preparing a journal. Early guards and retry jumps have different entry points, and `test_mode` bypasses the ordinary Input journal guard. Use an isolated fixture tree for testing and preserve recovery material throughout any unfinished production import.

Import retries return to the importer and use the saved command and phase. Verified cleanup has its own entry and lock acquisition. Resume cleanup separately from import. The graph has no automatic recovery-archive move or stale-lock resolution.

## Decide by evidence

- **Lock.** Check workers, recovery scripts, and manager commands across hosts. Confirm who holds the lock before acting. Age or zero length is insufficient evidence.
- **`prepared`.** Compare source and backup to `originalHash`, and staging to `stagedHash` and size. Check the manager and commands before import. Hold every copy on drift. Ip Man 4 was archived with its original retained.
- **`submitting` or `submitted`.** Reconcile an unknown submission with manager commands and history. Poll the existing command ID when recorded. Preserve staging, backup, and journal while the outcome remains unresolved.
- **`imported` or `verified`.** Check the manager-tracked destination against `stagedHash`. Complete verification and unmonitoring through the authorized recovery path. Missing recovery material requires explicit reconciliation.
- **`finished`.** Verify destination, `importedFileId`, and unmonitored status. Check `cleanup.completedAt` separately. Good Will Hunting still had both temporary copies after the import finished. Confirm the permanent file before resuming verified cleanup.
- **Hash mismatch.** Stop and preserve evidence. Compare stream payloads, timestamps, chapters, attachments, tags, and flags and use a decode check. Matching streams or size fall short of proving container identity. Keep the recorded digest and document any authorized reconciliation.
- **Skip record.** Preserve the record and original. Check current source identity and the disposition of any cache candidate in `discard_pending`. An unchanged source with a completed skip record can stop before encoding.

Confirm permanent readability and current manager state before any authorized archiving or purge. If a completed movie re-enters encoding, inspect marker and journal routing before requesting a targeted scan. Keep cleanup decisions scoped to the verified item and its files.
