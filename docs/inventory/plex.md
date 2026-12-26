# Plex inventory

Read on 2026-12-26 from Plex Media Server 1.43.4.10903-e5521bd8c. Section IDs and locations were read from the library endpoint.

| Sections | Media locations | Scanner and agent |
| --- | --- | --- |
| 5, 11 | `/media/hidden/movies/{animated,hd,uhd}` and `/media/movies/{animated,hd,uhd}` respectively | Plex Movie / `tv.plex.agents.movie` |
| 16 | Both movie namespaces plus `/media/transcode` | Plex Movie / `tv.plex.agents.movie` |
| 19 | `/media/transcoded/movies` | Plex Movie / `tv.plex.agents.movie` |
| 6, 13, 18 | Hidden anime, standard anime, and both anime roots respectively | Plex TV Series / `tv.plex.agents.series` |
| 7, 15, 17 | Hidden HD/UHD TV, standard HD/UHD TV, and both TV namespaces respectively | Plex TV Series / `tv.plex.agents.series` |

- Transcoder cache is `/transcode`. Hardware decode and encode are enabled, a device is selected, and tone mapping is enabled. Server-side HEVC encoding is disabled. The configured WAN upload caps are 937,000 total and 0 per stream in the API units.
- Filesystem-triggered and partial library scans are enabled. Periodic library scanning is disabled.
- Intro, credits, and chapter thumbnail generation are configured for ASAP. Video preview thumbnails, ad markers, and loudness analysis are set to never. The scheduled upgrade and deep media analysis tasks are enabled.

Overseerr targets this Plex identity. Its enabled section IDs are absent from this server's current section list. See [Overseerr inventory](overseerr.md).
