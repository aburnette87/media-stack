# Movie import and completion

## Implemented Radarr path

1. Save File captures pre-move context and stages accepted output. The importer requires the exact movie and current file path and ID, verifies the supported video codec and dimensions, and takes a per-item lock. On the eligible size-mismatch branch it can request a targeted Radarr rescan and reconcile the original identity and size.
2. It hashes staged output and takes an exclusive verified backup of the original, records the acquisition profile and original identity, and journals the operation. It previews the exact manager-visible staging path, movie, and size before copy-mode ManualImport.
3. It applies the supported quality mapping. Remux-to-Bluray reclassification requires confirmed video encoding. The approved low-bitrate copy case can retain original quality. The UHD development flow also retains the original quality and revision for a deliberate HEVC copy when staged bytes match the verified working file and the original file still matches the classified source. Supported WEB inputs retain their source class and revision. Fight Club is a regression case for a custom-format downgrade on an otherwise valid match.
4. **Retain the existing custom-format exception.** Only the permanent preview rejection matching the importer's specific “Not a Custom Format upgrade” expression is allowed. The expression can match an equal score or a downgrade. Other preview rejections still block. Assess a cutoff warning in the context of command status and final verification.
5. The importer tracks the command in its journal, re-reads Radarr, and verifies the new file ID, profile, size, quality ID, codec, dimensions, destination, and final digest. An uncertain submission or transient `hasFile=false` calls for reconciliation before any resubmission.
6. By default, the sanitized flow uses direct JavaScript unmonitoring. The optional native path hands off from the verified import to Notify Radarr or Sonarr and then to independent cleanup. Cleanup rechecks Radarr state and permanent bytes, removes matching temporary copies, and retains the journal.

For UHD, each ManualImport polling attempt budgets 15 minutes plus one second per 8 MiB of staged media, with a one-hour minimum and a four-hour maximum. Other movie roots use one hour. A timeout preserves the staging file, backup, and command ID for an import-only retry.

The importer reuses the original and backup hashes it computed in the same attempt if their device, inode, size, modification time, and change time still match before submission. A resumed prepared journal requires fresh hashes. After direct unmonitoring, cleanup can reuse the same attempt's staged and backup hashes when the path, digest, and file identity match. Changed files, native notification, and cleanup retries use full SHA-256 verification. Cleanup always hashes the permanent library file before deleting either temporary copy.

## Optional native Radarr refresh and unmonitor

For isolated validation with the sanitized flow, set the library variable `radarr_use_native_unmonitor=true` and set the Tdarr global variable `radarr_api_key` to the worker's `RADARR_API_KEY`. The worker must have [Notify Radarr or Sonarr 3.0.0](https://github.com/HaveAGitGat/Tdarr_Plugins/pull/909) installed. The node has `unmonitor_after_refresh` enabled and uses the importer’s configured Radarr URL base.

The importer preflights the native node's filename lookups against the verified movie ID and hands off the per-movie lock. The node waits for the Radarr refresh command, then unmonitors the movie. Cleanup confirms the final file and monitoring state before marking the journal finished. Already-unmonitored movies skip notification. If notification returns an error or no match, the failure handler releases the lock and returns to the bounded import-only review path. If the node reports success but Radarr still shows the movie as monitored, cleanup stops with the staging file and backup intact.

Set the library switch to `false` to return to direct JavaScript unmonitoring. In a private import export, use the instance URL and key from the ignored `.env` and retain the existing installation's path mappings and flow IDs. Treat that export as a credential and keep it in `tdarr/flows/development/`.

## Content exceptions and unfinished imports

- Keep the original and preserve skip records for eligible content exceptions. The live skip path records intent before discarding a verified independent cache candidate. An unchanged previously skipped source can stop before encoding. The separate review path can retain output and binds approval to the reviewed bytes and reasons.
- Preserve staged output, backups, journals, and command evidence for unfinished imports. The current import-review path can leave output in done staging and retries import only, up to three times after the initial attempt. The journal governs resumption. Moving pending files into review on every attempt is a potential routing change, not current behavior.
- `TDARR_PROCESSING_POLICY=movies-v1` records processing and can appear before import completion. On ordinary Input entry, pending journal checks precede the marker check. Test mode bypasses importer writes and skip-record deletion and can still stage working output or move sidecars. Isolate the whole fixture path.

## Intended policy and planned work

Keep one verified final file, let Radarr own final naming, preserve the acquisition profile, and retain the audit trail. Expand fixture checks for full stream contents, subtitle sidecars, languages, revision, and release group. Validate the optional native Radarr path against a disposable manager before rollout. Sonarr and Sonarr-Anime currently provide read-side language resolution and staging only. Their import integration needs episode mappings, multi-episode validation, and an episode-scoped monitoring policy.
