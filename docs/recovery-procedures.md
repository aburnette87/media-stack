# Recovery runbook

Start read-only. Exclude competing work. Record manager ID, file ID, job ID, command status, paths, lock and journal. Movie state lives under /srv/shared/media/transcoded/movies/ on the host.

| Directory | Purpose |
|---|---|
| .tdarr-import-state | Per-movie journals and locks. Keep completed records. |
| .tdarr-original-backups | Temporary originals for rollback. |
| .tdarr-recovery-archive | Prior transactions and reconciled material. Moving here does not reclaim disk space. |
| .tdarr-skip-records | Exceptions for diagnosis before retry. |

## Decide by evidence
- Lock: check workers, recovery scripts and manager commands across hosts. Age or zero length alone cannot establish abandonment. Preserve confirmed stale locks before retry.
- prepared: compare source and backup against originalHash, stage against stagedHash and size. Check manager and commands before import. On drift hold all copies. Ip Man 4 was archived with its original retained.
- imported: verify the manager-tracked destination against stagedHash. If correct finish verification and unmonitoring without reimport. Missing recovery material before finished requires explicit reconciliation.
- finished: verify destination, importedFileId and unmonitored status. Check cleanup.completedAt separately. If verified and temporary files are absent, record that fact. Good Will Hunting still had both temporary copies after finished.
- Hash mismatch: stop. Compare stream payloads, timestamps, chapters, attachments, tags and flags; run a decode check. Equal size or stream hashes cannot prove container identity. Preserve the prior journal and document accepted change. Never rewrite a digest just to pass a guard.

Archive verified remnants before any purge decision. Confirm permanent readability, manager state and cleanup. Check the current path on a targeted scan. Historical errors are distinct from current disk state. If a completed movie tries to encode again inspect marker and journal routing. Never bulk-delete state or reset all failures.
