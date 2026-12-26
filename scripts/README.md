# Read-only API checks

Use Node.js 22 or newer. Python 3 on PATH is needed only when Plex returns XML.

```powershell
node scripts/media-stack.mjs
node scripts/media-stack.mjs --inventory
```

The commands read the project-root `.env`. The first prints a short JSON status report. The second also creates one allowlisted JSON snapshot per application in `docs/inventory/local/`. A section can fail independently of the rest of its application, and blocked applications get a status record. Tdarr's existing private inventory and audited baseline have their own review process.

## Populate the ignored environment file

Copy [the template](../.env.example) to `.env` for a new checkout. Keep populated values in an existing checkout. Enter the exact LAN or reverse-proxy service URL, including any configured base path and excluding API route suffixes, query strings, and login details.

| Application | Local entry |
| --- | --- |
| Plex | `PLEX_URL` from the server connection configuration and `PLEX_TOKEN` from [Plex's token instructions](https://support.plex.tv/articles/204059436-finding-an-authentication-token-x-plex-token/). Use an account with access to server preferences for the full inventory. |
| Radarr, Sonarr, Sonarr-Anime, Prowlarr | Each instance's URL and API key from its General settings. Use independent Sonarr and Sonarr-Anime entries. |
| Overseerr | `OVERSEERR_URL` from the configured web endpoint and `OVERSEERR_API_KEY` from the admin General settings. |
| SABnzbd | `SABNZBD_URL` and the full API key from Config → General for the configuration read. |
| qBittorrent | `QBITTORRENT_URL` and the current Web UI username and password. The checker can report any read routes that the deployment already exposes without a session. |
| Tdarr | `TDARR_URL` and, if the node route requires authentication, an API key from Tools → API Keys. Leave `TDARR_API_KEY` empty while authentication is disabled. The checker sends no authentication header in that case. |

Keep keys in the local file. Session cookies are held in memory, redirects are disabled, and raw response bodies are never printed or saved. Review any inventory before sharing it, since paths and private network topology can be sensitive.

## API references

- [Plex Media Server](https://plex.apidocumentation.com/) and [Overseerr Swagger](https://api-docs.overseerr.dev/).
- [Radarr v3](https://radarr.video/docs/api/), [Sonarr v3](https://sonarr.tv/docs/api/), and [Prowlarr v1](https://prowlarr.com/docs/api/).
- [SABnzbd API](https://sabnzbd.org/wiki/advanced/api), [qBittorrent Web API](https://github.com/qbittorrent/qBittorrent/wiki/WebUI-API-%28qBittorrent-5.0%29), [qBittorrent 5.2.3 login implementation](https://github.com/qbittorrent/qBittorrent/blob/release-5.2.3/src/webui/api/authcontroller.cpp), and [Tdarr API](https://docs.tdarr.io/docs/api/). Tdarr's locally installed API schema is linked from the private inventory.
