# Media lifecycle and filesystem audit

The diagram shows the intended application handoffs. The [December 26 application inventories](inventory/README.md) confirm the configured service integrations, library roots and downloader categories. A live check on node2 confirmed the mount topology below.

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

In the audited HD flow, Save File backs up the original, previews a copy-mode import, and checks the final Radarr file and digest before unmonitoring. Cleanup is a separate verified step. Plex has event-triggered partial scanning enabled and a library on the Tdarr done parent path. The Plex library location and Tdarr done path resolve to the same HD staging directory. A staged result could appear in Plex before Radarr verifies the replacement if Plex scans it. The [Tdarr architecture](../tdarr/docs/architecture.md) describes the five flows and seven planned libraries.

## Filesystem mapping matrix

Verified on Proxmox `node2` on 2026-12-26 using running LXC mount tables and Docker mount metadata. CTs 210, 220, 221 and 222 are on this node. The operator's shared download and media paths match the live host mount sources.

| Application and guest | Application-visible path | LXC path | Proxmox source and backing storage |
| --- | --- | --- | --- |
| Plex, CT 210 | `/media` including library, hidden, and staging paths | `/media` | `/srv/shared/media`, NFSv4 export `10.10.10.2:/volume1/data/media` |
| Plex, CT 210 | Active Plex transcoder cache `/transcode` | `/transcode` | CT 210 root ZFS dataset `rpool/data/subvol-210-disk-0`. Plex's library location `/media/transcode` is on the NFS export. |
| Radarr, CT 220 | `/movies`, `/hidden/movies`, `/transcoded/movies` | `/media/movies`, `/media/hidden/movies`, `/media/transcoded/movies` | Matching subdirectories of `/srv/shared/media` on NFSv4 |
| Sonarr, CT 220 | `/tv`, `/hidden/tv`, `/transcoded/tv` | `/media/tv`, `/media/hidden/tv`, `/media/transcoded/tv` | Matching subdirectories of `/srv/shared/media` on NFSv4 |
| Sonarr-Anime, CT 220 | `/anime`, `/hidden/anime`, `/transcoded/anime` | `/media/anime`, `/media/hidden/anime`, `/media/transcoded/anime` | Matching subdirectories of `/srv/shared/media` on NFSv4 |
| Radarr, Sonarr and Sonarr-Anime, CT 220 | `/downloads` | `/downloads` | `/srv/shared/downloads` on local ext4 `/dev/sda1` |
| SABnzbd and qBittorrent, CT 221 | `/downloads` | `/downloads` | Same local ext4 mount on node2. The application roots are the `sabnzbd` and `qbittorrent` subdirectories. |
| Tdarr server and transcode worker, CT 222 | `/media` including source, done and review | `/media` | `/srv/shared/media` on the same NFSv4 export |
| Tdarr server and transcode worker, CT 222 | `/transcode` | `/srv/tdarr/transcode` | `/srv/bulk/tdarr/transcode` on ext4 `/dev/mapper/bulk-bulkroot` |
| Tdarr server and transcode worker, CT 222 | `/temp` | `/srv/tdarr/cache` | CT 222 root ZFS dataset `rpool/data/subvol-222-disk-0` |

Prowlarr's indexer integration has no media path in the application inventory. CTs 223 and 224 were outside this mount check.

A hardlink gives the same file a second name on the same filesystem. Both names share one data allocation. A move within one filesystem usually relocates the directory entry, so the source name disappears. A move across filesystems typically copies the data and then removes the source. An enabled Arr hardlink preference is configuration evidence. The actual behavior for a particular import depends on the client, import mode, and storage.

## Observed import paths

A read-only sample of the 100 newest history events per manager recorded the following completed imports. Counts are import records, so a multi-episode download can contribute multiple records. File names and IDs are omitted.

| Manager | Source path seen by the manager | Imported library path | Records |
| --- | --- | --- | ---: |
| Radarr | `/downloads/sabnzbd/complete/movies` | `/movies/hd`, `/movies/uhd` | 23 |
| Radarr | `/transcoded/movies/hd` | `/movies/hd` | 18 |
| Sonarr | `/downloads/sabnzbd/complete/tv` | `/tv/hd`, `/tv/uhd` | 22 |
| Sonarr | `/downloads/qbittorrent/tv` | `/tv/uhd` | 11 |
| Sonarr-Anime | `/downloads/qbittorrent/anime` | `/anime` | 31 |
| Sonarr-Anime | `/downloads/sabnzbd/complete/anime` | `/anime` | 5 |

Path and inode checks confirmed Radarr `/movies/hd`, Plex `/media/movies/hd`, and Tdarr `/media/movies/hd` are the same directory (device 98, inode 64993). Radarr `/transcoded/movies/hd`, Plex `/media/transcoded/movies/hd`, and Tdarr's HD done path also matched (device 98, inode 69740). These numbers identify the sampled directories during the audit.

Radarr sees `/downloads` on local ext4 (device 2049) and `/movies/hd` on NFSv4 (device 98). A download-to-library move across those devices requires copying the bytes before removing the source. The apps cannot hardlink across that boundary. Both downloader apps and all three managers use the same `/downloads` namespace backed by the same host directory.

The Tdarr HD done and final library paths use the same NFS export. Radarr sees them through separate Docker bind mounts, and the audited Tdarr importer uses copy-mode with a verified backup. A directory identity match across apps establishes shared visibility. The import history provides separate evidence of file operations.

## Confirmed configuration and risks to verify

| Area | Observed | Verification still needed |
| --- | --- | --- |
| Path namespaces and failed imports | Radarr sees `/movies/hd` and Tdarr's audited source is `/media/movies/hd`. None of the three Arr instances has a remote path mapping. | The live mounts and import sample confirm the path aliases. Confirm the UHD subpaths when the new library is validated. |
| Categories | Both clients are assigned `movies`, `tv`, and `anime` by Radarr, Sonarr, and Sonarr-Anime respectively. All three exist on both downloaders. Completed anime jobs were observed under their respective anime folders. | The history sample confirms both TV category paths and the SABnzbd movie path. A qBittorrent movie import was outside the sample. |
| Copies, hardlinks and moves | The operator reports moves from the download folders into the shared media tree. All three managers enable hardlinks. The audited Tdarr replacement makes a verified original backup and submits copy-mode import. | Download-to-library hardlinks are ruled out by the device boundary. Measure peak space during copy and Tdarr overlap. Existing recovery material was outside this audit. |
| Monitoring and upgrade ownership | Completed download handling and auto-redownload on failure are enabled in all three managers. They enable auto-unmonitor on previously downloaded file removal. Tdarr's audited HD path explicitly unmonitors after verification. | Check the sequence on a disposable fixture where an upgrade and a transcode target the same item. Compare manager file ID, profile, monitoring and time of replacement. Keep recovery evidence intact. |
| Duplicate processing and playback race | Plex repeats movie, TV and anime paths across multiple sections. A movie section points at the Tdarr done parent, and event-triggered scans are enabled. The audited Tdarr marker and journal guard suppress repeat processing of completed or pending HD files. | Plex and Tdarr share the staging directory. Verify whether Plex indexes staged output before verified import and whether the repeated library paths are intentional. Test a second Tdarr scan and Plex recognition in isolation. |
| Seven-library coverage | Sonarr currently exposes HD and UHD TV roots in both namespaces. The Tdarr plan also includes animated TV. | Validate the animated TV root when that library is introduced. TV and anime verified replacement imports are future work. |

## Capacity and remaining checks

At the time of the audit, node2 reported 951 GiB available on the download filesystem, 4.8 TiB on the NFS media export, and 1.2 TiB on the Tdarr bulk cache filesystem. CT 220's 18 GiB root filesystem was at 98% usage with about 440 MiB available. That finding is separate from the shared download and media capacities.

1. Review CT 220 root usage before adding configuration, logs, or containers. The audit did not identify which files account for the root usage.
2. Verify whether Plex exposes staged output during an isolated import. Measure peak overlap across download, transcode cache, staging, and backup while preserving pending recovery material.
3. Use the verified HD path mappings to develop the shared UHD resolver and early video gate. Verify the UHD subpaths and mount visibility before rollout.
