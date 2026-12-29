# Tdarr decision log

Append dated entries with the decision, rationale, and operational consequences. Use [the implementation audit](implementation-audit.md) for observed behavior and [the roadmap](roadmap.md) for work that still needs validation.

## 2026-12-25 — Production baseline recorded

The audit matched all five exports to Tdarr 2.86.01 and confirmed Radarr - HD as the sole configured library. Use that evidence for regression checks. Keep private originals for drift checks and rollback. Track sanitized snapshots with stable flow and plugin IDs. Keep `main` for the production baseline and use feature branches for development.

## 2026-12-25 — Handoff decisions

| Decision | Rationale | Operational consequences |
| --- | --- | --- |
| Maintain one shared five-flow graph for seven planned libraries. | A single graph keeps stream handling, validation, and recovery policy consistent. | Select manager and library behavior using validated configuration. Introduce UHD and later libraries in controlled batches. |
| Reserve CT 222 for transcodes and CTs 223 and 224 for health checks. | Keep resource-intensive work on the dedicated transcode cache and preserve capacity on the smaller health-check containers. | Preserve the worker-role split during rollout and rollback. Verify cache and staging capacity before expanding workloads. |
| Retain current audio behavior, including stereo TrueHD creation. | Existing HD results are the reference for playback and preferred soundtrack behavior. Stereo premium policy and additional layouts still need fixtures. | Preserve eligible stereo lossless-to-TrueHD planning and current compatibility targets during UHD work. Evaluate any audio-policy change separately. |
| Retain current subtitle defaults with English primary audio. | Subtitle behavior needs controlled comparison across full, SDH, and forced tracks and players. | Continue clearing the default flag on retained subtitles for English primary audio. Preserve current forced and hearing-impaired handling while evaluating defaults. |
| Retain the narrowly scoped Radarr custom-format rejection exception. | A verified replacement can trigger the known preview rejection even with correct movie identity and staging. | Continue accepting only the matching permanent “Not a Custom Format upgrade” reason. The pattern can match equal scores or downgrades. Other preview rejections remain blocking. |
| Preserve current size and duration thresholds. | UHD needs source/output measurements before retuning. | Keep the live CQ 85% estimated-final-size limit with a 40-second start delay, final size 3%–103%, and final duration 99.5%–100.5%. |
| Preserve content skip records and unfinished import recovery material. | A skip record prevents repeated work on unchanged content. Recovery material preserves reproducible evidence and a rollback copy. | Keep skip records and original identity. Retain staging, backups, locks as applicable, and journals until the transaction is reconciled. Handle verified cleanup separately. |
| Keep JavaScript unmonitoring pending independent native validation. | The JavaScript path verifies the imported file and manager state. The native path needs equivalent evidence. | Keep one unmonitor owner. Evaluate final-file targeting, retries, and failure behavior in isolation before proposing a switch. |
| Deprecate four unconsumed library variables. | `audio_language`, `bitrate_audio`, `bitrate_audio_cutoff`, and `do_audio_encode` appear configurable but have no consumer in the baseline graph. | Treat the keys as deprecated and leave stored values in place until an authorized cleanup. Check compatibility and rollback before removal. |

The maintenance assistant may perform read-only service, filesystem, and media inspection and local development, testing, documentation, and Git work. Explicit authorization governs production deploys, live configuration changes, job starts and requeues, media replacements and deletions, recovery modifications, and Git pushes. The full boundaries are in [AGENTS.md](../AGENTS.md).

## 2026-12-29 — HDR10+ stream copy

Allow in-band SMPTE ST 2094-40 application 4 version 1 on a supported UHD HDR10 HEVC base. The dynamic metadata rides in the video packets. Require unchanged packet bytes, timing, and codec parameters before staging. Continue to hold Dolby Vision, layered video, and unrecognized registered HDR metadata.
