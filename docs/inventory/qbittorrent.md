# qBittorrent inventory

Read on 2026-12-26 UTC. qBittorrent 5.2.3 reports Web API 2.15.1. Preferences and categories were readable from the operator workstation without a session. Session login remains untested.

| Setting | Observed value |
| --- | --- |
| Default save path | `/downloads/qbittorrent` |
| Incomplete path | Enabled, `/downloads/qbittorrent/incomplete` |
| Categories | `movies`, `tv`, and `anime` exist. All report an empty explicit save path. |
| Automatic torrent management | Enabled. Category and global save-path changes have automatic relocation disabled. |
| Queuing | Disabled. Stored caps are 3 active downloads, 5 active torrents, and 3 active uploads. |
| Speed limits | Normal upload and download limits are both 0. Alternate limits are 10,240 bytes/s each and were inactive. Scheduling is disabled. |
| Completion | Incomplete filename suffix disabled; original torrent layout; external autorun disabled. |
| Share policies | Ratio limit enabled at 1.0. Seeding and inactive-seeding limits enabled at 1 minute each. Global share-limit action code is 0. Individual torrents can override defaults. |

The API reports configuration. Actual category path resolution, completion behavior, and the backing filesystem need observation of existing completed jobs.
