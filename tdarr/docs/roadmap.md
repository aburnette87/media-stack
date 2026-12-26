# Tdarr development roadmap

The [implementation audit](implementation-audit.md) records observed production behavior. The [decision log](decisions.md) establishes the handoff policy. Follow the [repository Git workflow](../../docs/git-workflow.md) for each independent change. Test with synthetic fixtures and disposable manager contexts. Each production deployment, live configuration change, job start or requeue, media replacement or deletion, and recovery modification requires explicit authorization under the [operating permissions](../../docs/permissions.md).

## 1. Shared manager and library path configuration

Start with a pure resolver and local tests. Define a typed context for library identity, manager kind and instance, credential environment reference, worker source/cache/done/review/state roots, and the corresponding manager source and stage roots. Reuse existing `output_dir_done`, `output_dir_review`, and processing switches. Use exact path-boundary checks and one derivation of the relative title or season suffix. Require explicit Sonarr and Sonarr-Anime assignment.

Use fake paths to prove HD and UHD round trips across both namespaces. Include overlapping roots, missing values, sibling-prefix paths, relative and traversal components, ambiguous service identity, and overlapping numeric IDs across manager instances. Namespace durable state by manager and item and preserve library/source identity. Plan compatibility with existing HD journals before replacing the duplicated logic in Input, Audio, and Save File.

## 2. Early video classification and HDR protection

Probe the actual program stream before Prep can remux or write. Classify SDR, HDR10, Dolby Vision, HDR10+, hybrid, and unknown signaling independently of container and release name. Hold unsupported or ambiguous classes before writes. Check classification at retry entry and verify source/output signaling before staging. Test the ordinary MKV path and other supported container branches.

## 3. Explicit video copy versus encode

Represent copy, encode, and hold as separate decisions. Distinguish intentional copy from disabled processing, a live size abort, and a failed encoder. Start with SDR AVC eligible for HEVC encode, SDR HEVC eligible for copy, and HDR10 HEVC eligible for copy after classification. Leave the HDR encode path outside the initial rollout. Preserve existing size and duration bounds and verify the actual command and packet results.

## 4. UHD validation and isolated testing

Begin with an HDR10 HEVC copy fixture in a private test tree, with live import disabled and test mode enabled. Compare packet hashes and timestamps, dimensions, aspect, cadence, bit depth, color signaling, static metadata, audio/subtitles, duration, playback, and seeking. Follow with SDR AVC and HEVC samples, an unsupported HDR hold fixture, and retry and recovery cases.

Use a disposable manager context to establish staging visibility, quality and revision behavior, the narrowly scoped custom-format exception, final identity and digest, cleanup, and repeat-scan skip. Test mode alone cannot prove the import transaction or marker replay. After fixture acceptance and explicit authorization, test 3–5 mixed titles under the [video policy](video-policy.md).

## 5. Additional audio layout support

Add fixtures for DTS-HD MA 6.1, other seven-channel layouts, multichannel and stereo lossless sources, Atmos, and unsupported layouts. Verify codec, layout, sample format, source channel preservation, default flags, compatibility tracks, and FFmpeg capabilities. Keep today's stereo TrueHD behavior and English-primary subtitle defaults during evaluation. Record downstream playback and size effects before proposing policy changes.

## 6. Sonarr and Sonarr-Anime import integration

Extend the existing read-side resolver to use exact series, episode, and episode-file identities, including multi-episode files. Verify both path namespaces, naming, quality and revision, journal boundaries, recovery, and episode-scoped monitoring. Preserve Sonarr-Anime's English-first audio preference and original-language fallback. Hold writes until the chosen manager and episode set are unambiguous.

## 7. Native Tdarr unmonitor evaluation

Keep JavaScript as the single unmonitor owner in production. Independently test native final-file targeting, identity after rename, authorization scope, failure paths, retries, and idempotency in an isolated manager. Record a separate decision before replacing JavaScript. Use one owner at every deployment point.

## 8. Rollout across all seven libraries

Use one shared graph throughout. Keep Radarr - HD as the regression baseline. After isolated acceptance and explicit approval, roll out Radarr - UHD, Radarr animated, the three Sonarr libraries (HD, UHD, animated), and Sonarr-Anime in controlled batches. Verify mapping and cache capacity for each library, use the applicable manager integration gates, and preserve CT 222's transcode-only role and CTs 223 and 224's health-check-only roles.

Before each authorized deployment, capture private rollback exports and library settings, check drift, and define the stop conditions. Stop on wrong roots, unintended encode, metadata loss, or unresolved transactions. Treat restoring configuration and recovering media as separate actions.

## 9. Remove deprecated configuration and unreachable nodes

Track `audio_language`, `bitrate_audio`, `bitrate_audio_cutoff`, and `do_audio_encode` as deprecated. Confirm all library configurations and supported versions are free of consumers before retiring the keys. Trace reachability from every supported entry and retry jump before removing unused nodes. Review legacy original-delete and unreachable 4K-HDR paths explicitly. Keep private rollback exports and require authorization for any live removal. Unmatched records and disconnected nodes have their own evidence and approval requirements.
