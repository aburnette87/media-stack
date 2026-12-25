# Movie import and completion

Keep one verified final file in the managed library. Radarr owns final naming. Unmonitor verified completed movies and retain the acquisition profile. A cutoff warning alone is not a failed import.

1. Match exact movie and current file ID. Capture original identity, digest, profile, languages, quality, revision and group. Verify manager visibility of staging.
2. Validate streams, duration, health and size. Keep unresolved content out of import. Prefer skip records to accumulating review media; confirm live routing. Retained pending outputs belong in review on every attempt.
3. Stage accepted output, verify digest and secure a verified temporary original backup before replacement. Journal the transaction. Stop on concurrent changes.
4. Preview manual import. A re-encoded Blu-ray remux normally becomes Bluray at the same resolution. Preserve WEB origin and revision where applicable. Do not blindly relabel video copies or ignore unrelated rejections. Fight Club exposed a custom-format downgrade despite a valid match.
5. Track command completion. Re-read Radarr and verify movie ID, new file ID, final path, size, digest, intended quality and streams. Transient hasFile=false is not permission to resubmit.
6. Unmonitor and confirm. Record completion and verify cleanup separately. Keep the audit trail.

TDARR_PROCESSING_POLICY=movies-v1 appeared even on pending files. It identifies processing, not import success. Verify live skip logic before changing versions.

Future: evaluate native notifyRadarrOrSonarr unmonitoring only after proving final-file targeting and retry behavior. Keep one owner of this action. Sonarr needs episode mapping, multi-episode tests and a separate monitoring policy. Never unmonitor an entire series based on one episode.
