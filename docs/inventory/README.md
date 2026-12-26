# Application inventory

Live checks were collected on 2026-12-26 UTC. Endpoints are service URLs before the API path.

| Application | Configured endpoint | Installed version | API availability and connectivity | Authentication | Missing |
| --- | --- | --- | --- | --- | --- |
| Plex | CT 210, port and base pending | Unknown | Pending | Untested | `PLEX_URL`, `PLEX_TOKEN` |
| [Radarr](radarr.md) | `http://192.168.68.220:7878/radarr` | 6.4.4.10685 | System status and inventory read | Key accepted | None |
| [Sonarr](sonarr.md) | `http://192.168.68.220:8989/sonarr` | 4.0.20.3014 | System status and inventory read | Key accepted | None |
| [Sonarr-Anime](sonarr-anime.md) | `http://192.168.68.220:8990/sonarr-anime` | 4.0.20.3014 | System status and inventory read | Key accepted | None |
| Prowlarr | `http://192.168.68.220:9696/prowlarr` | Unknown | Ping verified; version and configuration pending | Untested | `PROWLARR_API_KEY` |
| Overseerr | CT 220, port and base pending | Unknown | Pending | Untested | `OVERSEERR_URL`, `OVERSEERR_API_KEY` |
| SABnzbd | `http://192.168.68.221:8080` | 5.1.3 | Version read; configuration pending | Untested | `SABNZBD_API_KEY` |
| [qBittorrent](qbittorrent.md) | `http://192.168.68.221:8090` | 5.2.3 | Version, preferences, categories and speed-limit state read | Read routes accepted without a session; login untested | `QBITTORRENT_USERNAME`, `QBITTORRENT_PASSWORD` for session verification |
| [Tdarr](../../tdarr/docs/implementation-audit.md) | `http://192.168.68.222:8265` | 2.86.01 | Status and node route read | Node route accepted without a key | None for tested routes |

The linked Arr Markdown reports are preserved 2026-12-25 snapshots. Fresh Arr results and per-application status files are in the ignored `docs/inventory/local/` directory. The existing private Tdarr inventory remains at `tdarr/inventory.md`. The status and node checks did not re-audit deployed flow configuration.

See [local setup and collection commands](../../scripts/README.md) to supply the remaining values and refresh the inventory.
