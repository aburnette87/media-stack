# Media Stack

This repository manages development, diagnostics, and operating documentation for the Proxmox media stack.

The [GitHub `main` branch](https://github.com/aburnette87/media-stack/tree/main) is the source of truth for approved definitions, scripts, sanitized configurations, and documentation. Use a development branch and pull request for every independent change. Andrew personally reviews and merges each PR. See [contributing](CONTRIBUTING.md) and the [Git workflow](docs/git-workflow.md).

Live systems are authoritative for observed runtime state. Report drift and propose changes through a pull request. Keep local settings, credentials, and original recovery exports private as described in the [configuration ownership guide](docs/git-workflow.md#configuration-ownership).

- [Architecture and filesystem mapping](docs/architecture.md)
- [Continuous integration and local validation](docs/continuous-integration.md)
- [Connectivity and endpoint inventory](docs/inventory/README.md)
- [Local credentials and API commands](scripts/README.md)
- [Operating permissions](docs/permissions.md), [decisions](docs/decisions.md), and [roadmap](docs/roadmap.md)
- [Tdarr pipeline and production baseline](tdarr/README.md)
- [Shared policies](docs/policies/README.md) and [troubleshooting](docs/troubleshooting/README.md)

| Guest | Host | Applications |
| --- | --- | --- |
| CT 210 | 192.168.68.210 | [Plex](plex/) |
| CT 220 | 192.168.68.220 | [Radarr](radarr/), [Sonarr](sonarr/), [Sonarr-Anime](sonarr-anime/), [Prowlarr](prowlarr/) |
| CT 221 | 192.168.68.221 | [SABnzbd](sabnzbd/), [qBittorrent](qbittorrent/) |
| CT 222 | 192.168.68.222 | [Tdarr](tdarr/), transcode work only |
| CT 223 and CT 224 | See private Tdarr inventory | Tdarr health checks only |

Run `node scripts/media-stack.mjs` from the checkout to check connectivity. Add `--inventory` for sanitized local snapshots. The detailed Tdarr implementation audit and production policies live in [tdarr/docs](tdarr/docs/).
