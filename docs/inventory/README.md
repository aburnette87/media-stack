# Application inventory

The 2026-12-26 read-only refresh verified all nine APIs. Endpoints in this table are service URLs before the API path.

| Application | Verified endpoint | Installed version | API and authentication |
| --- | --- | --- | --- |
| [Plex](plex.md) | `http://192.168.68.210:32400` | 1.43.4.10903-e5521bd8c | Token accepted for libraries and preferences |
| [Radarr](radarr.md) | `http://192.168.68.220:7878/radarr` | 6.4.4.10685 | Key accepted and inventory read |
| [Sonarr](sonarr.md) | `http://192.168.68.220:8989/sonarr` | 4.0.20.3014 | Key accepted and inventory read |
| [Sonarr-Anime](sonarr-anime.md) | `http://192.168.68.220:8990/sonarr-anime` | 4.0.20.3014 | Key accepted and separate inventory read |
| [Prowlarr](prowlarr.md) | `http://192.168.68.220:9696/prowlarr` | 2.6.5.5623 | Key accepted and inventory read |
| [Overseerr](overseerr.md) | `http://192.168.68.220:5055` | 1.35.0 | Key accepted for administrative settings |
| [SABnzbd](sabnzbd.md) | `http://192.168.68.221:8080` | 5.1.3 | Key accepted for configuration |
| [qBittorrent](qbittorrent.md) | `http://192.168.68.221:8090` | 5.2.3 | Web API 2.15.1 session established and inventory read |
| [Tdarr](../../tdarr/docs/implementation-audit.md) | `http://192.168.68.222:8265` | 2.86.01 | Status and node reads succeeded with authentication disabled. The checker omitted the key header. |

No missing configuration was reported for the tested routes. The linked Arr Markdown reports are preserved 2026-12-25 snapshots. Current per-application JSON, including Arr settings and monitoring counts, is under the ignored `docs/inventory/local/` directory. The existing private Tdarr inventory remains at `tdarr/inventory.md`. A scoped live read confirmed the audited HD source, cache, staging and review paths and 23 library variable records. The deployed flow audit remains a dated baseline.

See [local collection instructions](../../scripts/README.md) and the [filesystem matrix](../architecture.md).
