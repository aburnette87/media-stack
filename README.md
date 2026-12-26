# Media Stack

This repository manages development, diagnostics, and operating documentation for the Proxmox media stack.

- [Architecture and filesystem mapping](docs/architecture.md)
- [Connectivity and endpoint inventory](docs/inventory/README.md)
- [Local credentials and API commands](scripts/README.md)
- [Operating permissions](docs/permissions.md), [decisions](docs/decisions.md), and [roadmap](docs/roadmap.md)
- [Tdarr pipeline and production baseline](tdarr/README.md)
- [Shared policies](docs/policies/README.md) and [troubleshooting](docs/troubleshooting/README.md)

| Guest | Host | Applications |
| --- | --- | --- |
| CT 210 | 192.168.68.210 | [Plex](plex/) |
| CT 220 | 192.168.68.220 | [Radarr](radarr/), [Sonarr](sonarr/), [Sonarr-Anime](sonarr-anime/), [Prowlarr](prowlarr/), [Overseerr](overseerr/) |
| CT 221 | 192.168.68.221 | [SABnzbd](sabnzbd/), [qBittorrent](qbittorrent/) |
| CT 222 | 192.168.68.222 | [Tdarr](tdarr/), transcode work only |
| CT 223 and CT 224 | See private Tdarr inventory | Tdarr health checks only |

Run `node scripts/media-stack.mjs` from the checkout to check connectivity. Add `--inventory` for sanitized local snapshots. The detailed Tdarr implementation audit and production policies live in [tdarr/docs](tdarr/docs/).
