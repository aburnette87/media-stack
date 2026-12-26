# Media lifecycle and filesystem audit

The diagram shows the intended application handoffs. Overseerr is an optional request entry point and is rarely used in this deployment. The [December 26 application inventories](inventory/README.md) confirm the configured service integrations, library roots and downloader categories. Actual Proxmox bind sources and NAS datasets remain unverified.

```mermaid
flowchart LR
    A[Overseerr media request and approval] --> B[Radarr, Sonarr or Sonarr-Anime]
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
| Radarr, CT 220 | `/movies/{hd,uhd,animated}` and `/hidden/movies/{hd,uhd,animated}`; client-reported completion paths; zero remote path mappings | `/srv/shared/media/` is the reported import destination. Exact guest binds are pending. | Pending |
| Sonarr, CT 220 | `/tv/{hd,uhd}` and `/hidden/tv/{hd,uhd}`; client-reported completion paths; zero remote path mappings | `/srv/shared/media/` is the reported import destination. Exact guest binds are pending. | Pending |
| Sonarr-Anime, CT 220 | `/anime` and `/hidden/anime`; client-reported completion paths; zero remote path mappings | `/srv/shared/media/` is the reported import destination. Exact guest binds are pending. | Pending |
| Prowlarr, CT 220 | Indexer integration with all three Arr instances. No media path exposed by this integration. | — | — |
| Overseerr, CT 220 | Manager-visible selections `/movies/hd`, `/tv`, and `/anime`. Regular Sonarr does not list `/tv` as a configured root. | See manager rows | See manager rows |
| SABnzbd, CT 221 | `/downloads/sabnzbd/incomplete` and `/downloads/sabnzbd/complete/{movies,tv,anime}`. Completed anime samples matched the configured path. | `/srv/shared/downloads/sabnzbd/` (operator-reported) | Pending |
| qBittorrent, CT 221 | `/downloads/qbittorrent`, `/downloads/qbittorrent/incomplete`; blank explicit category paths. Three completed anime torrents report `/downloads/qbittorrent/anime`. | `/srv/shared/downloads/qbittorrent/` (operator-reported) | Pending |
| Tdarr, CT 222 | Live HD source `/media/movies/hd`, cache `/transcode`, done `/media/transcoded/movies/hd`, review `/media/transcoded_review/movies/hd` | Pending | Pending |
| Tdarr health workers, CTs 223 and 224 | Audited mapped mode; actual media visibility pending | Pending | Pending |

A hardlink gives the same file a second name on the same filesystem. Both names share one data allocation. A move within one filesystem usually relocates the directory entry, so the source name disappears. A move across filesystems typically copies the data and then removes the source. An enabled Arr hardlink preference is configuration evidence. The actual behavior for a particular import depends on the client, import mode, and storage.

## Confirmed configuration and risks to verify

| Area | Observed | Verification still needed |
| --- | --- | --- |
| Path namespaces and failed imports | Radarr sees `/movies/hd` and Tdarr's audited source is `/media/movies/hd`. None of the three Arr instances has a remote path mapping. | Pair each application path with the actual mount and file. Check completed-job import history for inaccessible paths or actual failed imports. An Arr remote path mapping concerns the downloader path and does not resolve a Tdarr staging alias by itself. |
| Categories | Both clients are assigned `movies`, `tv`, and `anime` by Radarr, Sonarr, and Sonarr-Anime respectively. All three exist on both downloaders. Completed anime jobs were observed under their respective anime folders. | Verify where completed movie and TV jobs land and whether CT 220 can see the reported paths. |
| Overseerr routing | Sonarr-Anime is the default TV service. The regular Sonarr entry selects `/tv`, which the instance does not list as a configured root. | This can affect TV requests submitted through Overseerr. Review if that request workflow becomes relevant. |
| Overseerr availability | The configured Plex server matches by identity. Selected library IDs 1, 2, and 3 are absent from the current Plex section list. | This can affect Overseerr's availability display. Review if Overseerr availability becomes relevant. |
| Copies, hardlinks and moves | The operator reports moves from the download folders into the shared media tree. All three managers enable hardlinks. The audited Tdarr replacement makes a verified original backup and submits copy-mode import. | Compare completion, library, staging, backup, and cache filesystem identities. Identify real hardlinks with device and inode evidence. Measure space consumed during ordinary copy fallback and Tdarr overlap before evaluating changes. |
| Monitoring and upgrade ownership | Completed download handling and auto-redownload on failure are enabled in all three managers. They enable auto-unmonitor on previously downloaded file removal. Tdarr's audited HD path explicitly unmonitors after verification. | Check the sequence on a disposable fixture where an upgrade and a transcode target the same item. Compare manager file ID, profile, monitoring and time of replacement. Keep recovery evidence intact. |
| Duplicate processing and playback race | Plex repeats movie, TV and anime paths across multiple sections. A movie section points at the Tdarr done parent, and event-triggered scans are enabled. The audited Tdarr marker and journal guard suppress repeat processing of completed or pending HD files. | Verify whether the Plex staging root aliases Tdarr's done root, whether staging appears in playback before verified import, and whether repeated library paths are intentional. Test a second Tdarr scan and Plex recognition in isolation. |
| Seven-library coverage | Sonarr currently exposes HD and UHD TV roots in both namespaces. The Tdarr plan also includes animated TV. | Validate the animated TV root when that library is introduced. TV and anime verified replacement imports are future work. |

## Priorities

1. Compare the reported shared paths with CT mount configurations and filesystem identities. Check whether the download and media trees share a filesystem before diagnosing copy fallback or cross-filesystem moves.
2. Verify the Tdarr staging-to-Plex relationship and measure peak usage across download, library, cache, staging and backup. Preserve all pending recovery files.
3. Use the verified path contract to develop the shared UHD resolver and early video gate. Keep HD as the fixture baseline and test the manager/Tdarr/Plex handoff before rollout.
4. Revisit Overseerr routing and availability if the request workflow becomes relevant.
