# Architecture and paths

## Production topology

CT 222 hosts the Tdarr server and is reserved exclusively for transcoding work. CTs 223 and 224 are reserved exclusively for health checks. The [audit](implementation-audit.md#implemented-policies) found one GPU transcode slot on CT 222, one CPU health-check slot each on CTs 223 and 224, and zero slots for the opposite role on each container. Verify CT 222's dedicated cache volume binding and space for simultaneous intermediate files before any rollout. Budget shared staging and original-sized backups separately.

Radarr - HD is the sole library confirmed in the audited production configuration. The disconnected registration and unmatched library-variable scopes have separate investigations. Their status does not authorize cleanup.

## Shared flow responsibilities

1. **Input** checks file access, pending movie journals, skip records, and the processing marker, then sets flow defaults and classifies resolution. Its current HDR check misses common paths, including MKV.
2. **Prep** normalizes the container, handles streams and images, and routes bounded retries.
3. **Audio** resolves original language from the matched manager record, builds a track plan, and preflights and executes the FFmpeg command.
4. **Video** applies current video and encoder flags, can bypass encoding, and routes encode outcomes to Save File. Class-aware copy and HDR protection are proposed.
5. **Save File** validates output, records content exceptions or moves output to review/staging, and handles Radarr import, unmonitoring, and verified cleanup. TV and anime paths stage only.

## Library plan

Maintain one shared graph for all seven libraries. Assign each library its own validated configuration and point it to the shared Input flow.

| Manager | Suffixes |
|---|---|
| Radarr | movies/hd, movies/uhd, movies/animated |
| Sonarr | tv/hd, tv/uhd, tv/animated |
| Sonarr-Anime | anime |

## Path contract

Keep each library's source, cache, done, and review locations explicit. Preserve relative title and season folders exactly once. For example, a worker source under `<worker-source>/movies/uhd/Title/file.mkv` and its staged counterpart under `<worker-done>/movies/uhd/Title/file.mkv` must each map to the exact path seen by Radarr. A different bind-mount boundary can change the Radarr-side path. Verify both views with a read-only preview. Private endpoints and host mount values belong in the local inventory or authorized runtime configuration.

The live graph currently mixes library output-directory values with fixed manager endpoints and broad movie roots. The proposed resolver will bind the manager instance, its source and staging roots, and the worker's source, cache, done, review, and state roots into one validated context. Use manager and item identity for journals and locks, and retain the library and source identity needed for recovery. Select the anime policy through explicit manager assignment.
