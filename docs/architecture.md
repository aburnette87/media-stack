# Media lifecycle and filesystem audit

The diagram shows the intended application handoffs. The [December 26 application inventories](inventory/README.md) confirm the configured service integrations, library roots and downloader categories. Actual Proxmox bind sources and NAS datasets remain unverified.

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

Application paths are configuration evidence. Proxmox host sources and NAS backing datasets need mount-table and filesystem verification.

| Application and guest | Application-visible path or role | Proxmox host bind source | NAS path / dataset |
| --- | --- | --- | --- |
| Plex, CT 210 | `/media/{movies,tv,anime}` and `/media/hidden/{movies,tv,anime}` library subpaths, plus `/media/transcode` and `/media/transcoded/movies`. Separate Plex transcoder cache at `/transcode`. | Pending | Pending |
| Radarr, CT 220 | `/movies/{hd,uhd,animated}` and `/hidden/movies/{hd,uhd,animated}`; client-reported completion paths; zero remote path mappings | Pending | Pending |
| Sonarr, CT 220 | `/tv/{hd,uhd}` and `/hidden/tv/{hd,uhd}`; client-reported completion paths; zero remote path mappings | Pending | Pending |
| Sonarr-Anime, CT 220 | `/anime` and `/hidden/anime`; client-reported completion paths; zero remote path mappings | Pending | Pending |
| Prowlarr, CT 220 | Indexer integration with all three Arr instances. No media path exposed by this integration. | — | — |
| Overseerr, CT 220 | Manager-visible selections `/movies/hd`, `/tv`, and `/anime`. Regular Sonarr does not list `/tv` as a configured root. | See manager rows | See manager rows |
| SABnzbd, CT 221 | `/downloads/sabnzbd/incomplete` and `/downloads/sabnzbd/complete/{movies,tv,anime}`. Completed anime samples matched the configured path. | Pending | Pending |
| qBittorrent, CT 221 | `/downloads/qbittorrent`, `/downloads/qbittorrent/incomplete`; blank explicit category paths. Three completed anime torrents report `/downloads/qbittorrent/anime` | Pending | Pending |
| Tdarr, CT 222 | Live HD source `/media/movies/hd`, cache `/transcode`, done `/media/transcoded/movies/hd`, review `/media/transcoded_review/movies/hd` | Pending | Pending |
| Tdarr health workers, CTs 223 and 224 | Audited mapped mode; actual media visibility pending | Pending | Pending |

## Confirmed configuration and risks to verify

| Area | Observed | Verification still needed |
| --- | --- | --- |
| Path namespaces and failed imports | Radarr sees `/movies/hd` and Tdarr's audited source is `/media/movies/hd`. None of the three Arr instances has a remote path mapping. | Pair each application path with the actual mount and file. Check completed-job import history for inaccessible paths or actual failed imports. An Arr remote path mapping concerns the downloader path and does not resolve a Tdarr staging alias by itself. |
| Categories | Both clients are assigned `movies`, `tv`, and `anime` by Radarr, Sonarr, and Sonarr-Anime respectively. All three exist on both downloaders. Completed anime jobs were observed under their respective anime folders. | Verify where completed movie and TV jobs land and whether CT 220 can see the reported paths. |
| Overseerr routing | Sonarr-Anime is the default TV service. The regular Sonarr entry selects `/tv`, which the instance does not list as a configured root. | Confirm intended standard TV routing and use a configured root when an authorized correction is planned. |
| Overseerr availability | The configured Plex server matches by identity. Selected library IDs 1, 2, and 3 are absent from the current Plex section list. | Review existing availability synchronization and confirm current section selections for an authorized correction. |
| Copies, hardlinks and moves | All three managers enable hardlinks. The audited Tdarr replacement makes a verified original backup and submits copy-mode import. | Compare completion, library, staging, backup, and cache filesystem identities. Identify real hardlinks with device and inode evidence. Measure space consumed during ordinary copy fallback and Tdarr overlap before evaluating changes. |
| Monitoring and upgrade ownership | Completed download handling and auto-redownload on failure are enabled in all three managers. They enable auto-unmonitor on previously downloaded file removal. Tdarr's audited HD path explicitly unmonitors after verification. | Check the sequence on a disposable fixture where an upgrade and a transcode target the same item. Compare manager file ID, profile, monitoring and time of replacement. Keep recovery evidence intact. |
| Duplicate processing and playback race | Plex repeats movie, TV and anime paths across multiple sections. A movie section points at the Tdarr done parent, and event-triggered scans are enabled. The audited Tdarr marker and journal guard suppress repeat processing of completed or pending HD files. | Verify whether the Plex staging root aliases Tdarr's done root, whether staging appears in playback before verified import, and whether repeated library paths are intentional. Test a second Tdarr scan and Plex recognition in isolation. |
| Seven-library coverage | Sonarr currently exposes HD and UHD TV roots in both namespaces. The Tdarr plan also includes animated TV. | Validate the animated TV root when that library is introduced. TV and anime verified replacement imports are future work. |

## Priorities

1. Review Overseerr's default TV route, regular Sonarr root selection, and Plex library IDs. Confirm whether Plex should see Tdarr staging before the verified import.
2. On the Proxmox hosts, read each CT's mount configuration and compare in-guest mount and filesystem identities for existing samples. Compare matches at each boundary before diagnosing copy fallback or cross-filesystem moves.
3. Measure peak usage across download, library, cache, staging and backup. Check whether long-lived torrent copies share the source inode. Preserve all pending recovery files.
4. Use the verified path contract to develop the shared UHD resolver and early video gate. Keep HD as the fixture baseline and test the manager/Tdarr/Plex handoff before rollout.
