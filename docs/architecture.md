# Architecture and paths

CT 222 on node2 serves http://192.168.68.222:8265/ . Local GET checks succeeded on 8265 and 8266. Four registrations, three connected. The fourth and 1,079 variable records across 51 unmatched IDs remain under investigation.

222 alone transcodes with a dedicated guest volume at /srv/tdarr/transcode. Verify its Docker mapping and free space for simultaneous intermediate files. 223 and 224 have small root disks; reserve them for health checks. Budget NAS capacity separately for staging and backups.

## Shared flow responsibilities
1. Input: eligibility, variables, resolution and HDR classification. Radarr - HD enters here.
2. Prep: MKV normalization, image removal, stream handling and retries.
3. Audio: language resolution, inventory, plan, encoder validation and execution.
4. Video: copy or encode while retaining geometry and dynamic range.
5. Save File: validate, route exceptions, stage, import and reconcile.

## Library plan
Only Radarr HD is confirmed configured. Append the suffix to each root below.

| Manager | Suffixes |
|---|---|
| Radarr | movies/hd, movies/uhd, movies/animated |
| Sonarr | tv/hd, tv/uhd, tv/animated |
| Sonarr-Anime | anime |

Permanent root /media/ corresponds to /srv/shared/media/ on the host. output_dir_done uses /media/transcoded/ and output_dir_review uses /media/transcoded_review/. Preserve relative title and season folders exactly once. The old /media/transcode/ test tree is unrelated.

Example: /media/movies/uhd/Title/file.mkv stages at /media/transcoded/movies/uhd/Title/file.mkv. Radarr sees /movies/uhd/Title/file.mkv and historically /transcoded/movies/uhd/Title/file.mkv. A mount ending at /transcoded instead changes the latter mapping. Verify with a read-only preview.

Proposed: configure manager identity, source and stage roots in both namespaces, review and state roots per library. Reuse existing variables. Scope journals by manager and item because numeric IDs can overlap. Animation alone never selects anime policy.
