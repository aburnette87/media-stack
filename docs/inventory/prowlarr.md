# Prowlarr inventory

Read on 2026-12-26 from Prowlarr 2.6.5.5623. Six indexers are enabled with priority 25 and application profile 1. Four use torrent protocol and two use Usenet. The local sanitized snapshot contains names and advertised per-indexer category IDs and capabilities.

| Standard category advertised | Indexer IDs |
| --- | --- |
| Movies (2000) | 1, 2, 3, 8, 9 |
| TV (5000) | 1, 2, 3, 7, 8, 9 |

Radarr, Sonarr, and Sonarr-Anime each have a Full Sync integration. The Standard profile enables RSS and interactive and automatic search, with a one-seeder minimum. Health returned warnings from `UpdateCheck` and `IndexerLongTermStatusCheck`. Indexer URLs, credentials, passkeys, and raw health text were excluded.
