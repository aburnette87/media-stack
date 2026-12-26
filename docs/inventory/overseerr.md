# Overseerr inventory

Read on 2026-12-26 from Overseerr 1.35.0. Local login and new Plex login are enabled. The default permission mask is 32, which grants requests. Auto-approval permissions are absent from that default mask. Individual user overrides were outside this settings check. [Overseerr 1.35.0 permission definitions](https://github.com/sct/overseerr/blob/v1.35.0/server/lib/permissions.ts)

| Service | Default flag | Profile | Root selected |
| --- | --- | --- | --- |
| Radarr | Yes | 8 · 2Remux + WEB 1080p | `/movies/hd` |
| Sonarr | No | 8 · WEB-1080p | `/tv` |
| Sonarr-Anime | Yes | 9 · Remux-1080p - Anime | `/anime` |

All three entries have the 4K flag disabled and allow searches. The profile IDs resolve in their respective managers. Regular Sonarr does not expose `/tv` as a configured root through its root-folder API. Its configured TV roots are the HD and UHD subdirectories in the standard and hidden namespaces.

Overseerr's Plex identity, host and port match the Plex endpoint checked. Overseerr enables library IDs 1, 2, and 3. None appears in the current Plex library inventory. These settings may affect availability and routing for requests made through Overseerr. The operator rarely uses Overseerr, so investigation is deferred until the request workflow becomes relevant.
