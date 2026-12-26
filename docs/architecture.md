# Media lifecycle and filesystem audit

The diagram shows the intended application handoffs. The [December 26 application inventories](inventory/README.md) confirm the configured service integrations, library roots and downloader categories. Actual Proxmox bind sources and NAS datasets remain unverified.

```mermaid
flowchart LR
    A[Movie or series added and monitored] --> B[Radarr, Sonarr or Sonarr-Anime]
    C[Prowlarr indexer integration] --> B
    B --> D[Select release by profile and custom-format score]
    D --> E[Assign downloader and application category]
    E --> F[SABnzbd or qBittorrent completes download]
    F --> G[Initial Radarr or Sonarr import]
    G --> H[Tdarr processing on CT 222]
    H --> I[Stage result and verify post-transcode Radarr import]
    H --> J[TV and anime staging only in shared baseline]
    G --> K[Plex recognizes imported library file]
    I --> K
    K --> L[Plex playback]
```

In the audited HD flow, Save File backs up the original, previews a copy-mode import, and checks the final Radarr file and digest before unmonitoring. Cleanup is a separate verified step. Plex has event-triggered partial scanning enabled and a library on the Tdarr done parent path. It could see the initial import or a staged result before Radarr verification, depending on shared mount identity and event delivery. The [Tdarr architecture](../tdarr/docs/architecture.md) describes the five flows and seven planned libraries.

## Filesystem mapping matrix

The operator reports that downloads land under `/srv/shared/downloads/qbittorrent/` or `/srv/shared/downloads/sabnzbd/` and are moved into `/srv/shared/media/`. The API paths below describe each application's view. The reported shared paths identify the download and media trees. Exact guest bind sources and NAS datasets still need mount-table verification.

| Application and guest | Application-visible path or role | Reported shared path or bind source | NAS path / dataset |
| --- | --- | --- | --- |
| Plex, CT 210 | `/media/{movies,tv,anime}` and `/media/hidden/{movies,tv,anime}` library subpaths, plus `/media/transcode` and `/media/transcoded/movies`. Separate Plex transcoder cache at `/transcode`. | `/srv/shared/media/` is the reported media tree. Exact Plex binds and cache backing are pending. | Pending |
| Radarr, CT 220 | `/movies/{hd,uhd,animated}` and `/hidden/movies/{hd,uhd,animated}`; download paths in the audit below, with zero remote path mappings | `/srv/shared/media/` is the reported library destination. History also shows `/transcoded/movies/hd` as a staging source. Exact guest binds are pending. | Pending |
| Sonarr, CT 220 | `/tv/{hd,uhd}` and `/hidden/tv/{hd,uhd}`; download paths in the audit below, with zero remote path mappings | `/srv/shared/media/` is the reported import destination. Exact guest binds are pending. | Pending |
| Sonarr-Anime, CT 220 | `/anime` and `/hidden/anime`; download paths in the audit below, with zero remote path mappings | `/srv/shared/media/` is the reported import destination. Exact guest binds are pending. | Pending |
| Prowlarr, CT 220 | Indexer integration with all three Arr instances. No media path exposed by this integration. | — | — |
| SABnzbd, CT 221 | `/downloads/sabnzbd/incomplete` and `/downloads/sabnzbd/complete/{movies,tv,anime}`. Completed anime samples matched the configured path. | `/srv/shared/downloads/sabnzbd/` (operator-reported) | Pending |
| qBittorrent, CT 221 | `/downloads/qbittorrent`, `/downloads/qbittorrent/incomplete`; blank explicit category paths. Three completed anime torrents report `/downloads/qbittorrent/anime`. | `/srv/shared/downloads/qbittorrent/` (operator-reported) | Pending |
| Tdarr, CT 222 | Live HD source `/media/movies/hd`, cache `/transcode`, done `/media/transcoded/movies/hd`, review `/media/transcoded_review/movies/hd` | Pending | Pending |
| Tdarr health workers, CTs 223 and 224 | Audited mapped mode; actual media visibility pending | Pending | Pending |

A hardlink gives the same file a second name on the same filesystem. Both names share one data allocation. A move within one filesystem usually relocates the directory entry, so the source name disappears. A move across filesystems typically copies the data and then removes the source. An enabled Arr hardlink preference is configuration evidence. The actual behavior for a particular import depends on the client, import mode, and storage.

## Observed import paths

A read-only sample of the 100 newest history events per manager recorded the following completed imports. Counts are import re, syscords, so a multi-episode download can contribute multiple records. File names and IDs are omitted.

| Manager | Source path seen by the manager | Imported library path | Records |
| --- | --- | --- | ---: |
| Radarr | `/downloads/sabnzbd/complete/movies` | `/movies/hd`, `/movies/uhd` | 23 |
| Radarr | `/transcoded/movies/hd` | `/movies/hd` | 18 |
| Sonarr | `/downloads/sabnzbd/complete/tv` | `/tv/hd`, `/tv/uhd` | 22 |
| Sonarr | `/downloads/qbittorrent/tv` | `/tv/uhd` | 11 |
| Sonarr-Anime | `/downloads/qbittorrent/anime` | `/anime` | 31 |
| Sonarr-Anime | `/downloads/sabnzbd/complete/anime` | `/anime` | 5 |

Radarr history establishes that its staging view is `/transcoded/movies/hd`. Tdarr reports `/media/transcoded/movies/hd` for the HD done path. The different prefixes are consistent with a shared staging tree. Confirm the bind sources before using this pairing for UHD.

Radarr reported approximately 0.98 TiB total for `/downloads` and 47.12 TiB for `/movies` and `/hidden/movies`. Both Sonarr instances reported the same download capacity. Radarr's different capacities strongly suggest separate storage for downloads and the movie library from CT 220's view. This makes cross-filesystem copy-and-remove consistent with the observed moves. The histories show source and destination paths. Mount and file metadata are needed to establish the filesystem and the import mechanism.

## Confirmed configuration and risks to verify

| Area | Observed | Verification still needed |
| --- | --- | --- |
| Path namespaces and failed imports | Radarr sees `/movies/hd` and Tdarr's audited source is `/media/movies/hd`. None of the three Arr instances has a remote path mapping. | Pair each application path with the actual mount and file. The history sample shows successful imports and does not establish an import-path failure. An Arr remote path mapping concerns the downloader path and does not resolve a Tdarr staging alias by itself. |
| Categories | Both clients are assigned `movies`, `tv`, and `anime` by Radarr, Sonarr, and Sonarr-Anime respectively. All three exist on both downloaders. Completed anime jobs were observed under their respective anime folders. | The history sample confirms both TV category paths and the SABnzbd movie path. A qBittorrent movie import was outside the sample. |
| Copies, hardlinks and moves | The operator reports moves from the download folders into the shared media tree. All three managers enable hardlinks. The audited Tdarr replacement makes a verified original backup and submits copy-mode import. | Compare completion, library, staging, backup, and cache filesystem identities. Identify real hardlinks with device and inode evidence. Measure space consumed during ordinary copy fallback and Tdarr overlap before evaluating changes. |
| Monitoring and upgrade ownership | Completed download handling and auto-redownload on failure are enabled in all three managers. They enable auto-unmonitor on previously downloaded file removal. Tdarr's audited HD path explicitly unmonitors after verification. | Check the sequence on a disposable fixture where an upgrade and a transcode target the same item. Compare manager file ID, profile, monitoring and time of replacement. Keep recovery evidence intact. |
| Duplicate processing and playback race | Plex repeats movie, TV and anime paths across multiple sections. A movie section points at the Tdarr done parent, and event-triggered scans are enabled. The audited Tdarr marker and journal guard suppress repeat processing of completed or pending HD files. | Verify whether the Plex staging root aliases Tdarr's done root, whether staging appears in playback before verified import, and whether repeated library paths are intentional. Test a second Tdarr scan and Plex recognition in isolation. |
| Seven-library coverage | Sonarr currently exposes HD and UHD TV roots in both namespaces. The Tdarr plan also includes animated TV. | Validate the animated TV root when that library is introduced. TV and anime verified replacement imports are future work. |

## Priorities

1. Compare the reported shared paths with CT mount configurations and filesystem identities. Check whether the download and media trees share a filesystem before diagnosing copy fallback or cross-filesystem moves.
2. Verify the Tdarr staging-to-Plex relationship and measure peak usage across download, library, cache, staging and backup. Preserve all pending recovery files.
3. Use the verified path contract to develop the shared UHD resolver and early video gate. Keep HD as the fixture baseline and test the manager/Tdarr/Plex handoff before rollout.

## Remaining host evidence

The application APIs expose path strings and capacities. No authenticated host session was available for the mount check. On the Proxmox node, collect the `mpN` lines from `pct config` for CTs 210, 220, 221, and 222. Compare the mount sources for the shared download, media, and staging trees with `findmnt -T` on the host and in the relevant guests. Use the target, source, and filesystem type columns. Exclude mount options from shared output.

For an existing source and library file that are both visible in CT 220, compare `stat -c '%d %i %h'` for each. Matching device and inode values establish a hardlink. Different device values rule out a hardlink for that pair. If the original path is already gone, the sample cannot distinguish a same-filesystem rename from copying followed by removal on its own.
