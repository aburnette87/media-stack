# Movie import and completion

## Implemented Radarr path

1. Save File captures pre-move context and stages accepted output. The importer requires the exact movie and current file path and ID, verifies the supported video codec and dimensions, and takes a per-item lock. On the eligible size-mismatch branch it can request a targeted Radarr rescan and reconcile the original identity and size.
2. It hashes staged output and takes an exclusive verified backup of the original, records the acquisition profile and original identity, and journals the operation. It previews the exact manager-visible staging path, movie, and size before copy-mode ManualImport.
3. It applies the supported quality mapping. Remux-to-Bluray reclassification requires confirmed video encoding. The approved low-bitrate copy case can retain original quality. Supported WEB inputs retain their source class and revision. Fight Club is a regression case for a custom-format downgrade on an otherwise valid match.
4. **Retain the existing custom-format exception.** Only the permanent preview rejection matching the importer's specific “Not a Custom Format upgrade” expression is allowed. The expression can match an equal score or a downgrade. Other preview rejections still block. Assess a cutoff warning in the context of command status and final verification.
5. The importer tracks the command in its journal, re-reads Radarr, and verifies the new file ID, profile, size, quality ID, codec, dimensions, destination, and final digest. An uncertain submission or transient `hasFile=false` calls for reconciliation before any resubmission.
6. By default, the JavaScript importer unmonitors the verified movie directly. The optional native path runs within that same importer and lock. Successful import alone enters independent cleanup, which rechecks Radarr state and permanent bytes, removes matching temporary copies, and retains the journal.

## Optional native Radarr refresh and unmonitor

For isolated validation, set the library variable `radarr_use_native_unmonitor=true` and set `TDARR_PLUGINS_ROOT` to the absolute path of the worker's Tdarr `Plugins` directory. The worker must have [Notify Radarr or Sonarr 3.0.0](https://github.com/HaveAGitGat/Tdarr_Plugins/pull/909) installed. The importer passes `unmonitor_after_refresh=true` and uses its configured Radarr URL base and worker environment API key.

The importer gives the plugin the verified Radarr destination name, checks that the requested refresh and unmonitor target the verified movie ID, and waits for Radarr's refresh command to complete. It checks the imported file record again before allowing unmonitoring and confirms the final monitoring state before marking the journal finished. Already-unmonitored movies skip the notification. A failed refresh or unconfirmed unmonitor leaves the import in review with staging and backup available. A retry can queue another refresh while Radarr still reports the movie as monitored.

Leave the setting unset or set it to `false` to use direct JavaScript unmonitoring. Use the same switch to roll back the experimental option without changing the flow graph or journal schema.

## Content exceptions and unfinished imports

- Keep the original and preserve skip records for eligible content exceptions. The live skip path records intent before discarding a verified independent cache candidate. An unchanged previously skipped source can stop before encoding. The separate review path can retain output and binds approval to the reviewed bytes and reasons.
- Preserve staged output, backups, journals, and command evidence for unfinished imports. The current import-review path can leave output in done staging and retries import only, up to three times after the initial attempt. The journal governs resumption. Moving pending files into review on every attempt is a potential routing change, not current behavior.
- `TDARR_PROCESSING_POLICY=movies-v1` records processing and can appear before import completion. On ordinary Input entry, pending journal checks precede the marker check. Test mode bypasses importer writes and skip-record deletion and can still stage working output or move sidecars. Isolate the whole fixture path.

## Intended policy and planned work

Keep one verified final file, let Radarr own final naming, preserve the acquisition profile, and retain the audit trail. Expand fixture checks for full stream contents, subtitle sidecars, languages, revision, and release group. Validate the optional native Radarr path against a disposable manager before rollout. Sonarr and Sonarr-Anime currently provide read-side language resolution and staging only. Their import integration needs episode mappings, multi-episode validation, and an episode-scoped monitoring policy.
