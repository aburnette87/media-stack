# Sonarr inventory

Read-only snapshot taken 2026-12-25 23:45 UTC. Connection settings are in the ignored local environment file.

## Connectivity

| Check | Result |
| --- | --- |
| Application endpoint | `SONARR_URL` |
| API key | Present locally |
| Ping | HTTP 200 |
| API system status | HTTP 200 |
| Application version | 4.0.20.3014 |

## Root folders

| ID | Library root | Accessible | Free bytes | Unmapped folders |
| --- | --- | --- | --- | --- |
| 10 | [path-1][private path] | Yes | 5199875670016 | 0 |
| 11 | [path-2][private path] | Yes | 5199875670016 | 0 |
| 15 | [path-3][private path] | Yes | 5199875670016 | 0 |
| 16 | [path-4][private path] | Yes | 5199875670016 | 0 |

## Quality profiles

**Operator usage.** Profiles beginning with `z` are unused defaults, with `zAny` excepted. The four-profile fallback rule is documented in the [Radarr inventory](radarr.md#quality-profiles).

8 quality profiles. Quality order is the order returned by the API.

### zAny

| Profile ID | Upgrades allowed | Cutoff | Minimum format score | Cutoff format score | Minimum upgrade format score | Profile language |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | No | SDTV (1) | 0 | 0 | 1 | — |

Quality order

| Position | Quality or group | ID | Allowed | Group members in order |
| --- | --- | --- | --- | --- |
| 1 | Unknown | 0 | No | — |
| 2 | SDTV | 1 | Yes | — |
| 3 | WEB 480p | 1000 | Yes | WEBRip-480p [allowed], WEBDL-480p [allowed] |
| 4 | DVD | 2 | Yes | — |
| 5 | Bluray-480p | 13 | No | — |
| 6 | Bluray-576p | 22 | No | — |
| 7 | HDTV-720p | 4 | Yes | — |
| 8 | HDTV-1080p | 9 | Yes | — |
| 9 | Raw-HD | 10 | No | — |
| 10 | WEB 720p | 1001 | Yes | WEBRip-720p [allowed], WEBDL-720p [allowed] |
| 11 | Bluray-720p | 6 | Yes | — |
| 12 | WEB 1080p | 1002 | Yes | WEBRip-1080p [allowed], WEBDL-1080p [allowed] |
| 13 | Bluray-1080p | 7 | Yes | — |
| 14 | Bluray-1080p Remux | 20 | No | — |
| 15 | HDTV-2160p | 16 | No | — |
| 16 | WEB 2160p | 1003 | No | WEBRip-2160p [disabled], WEBDL-2160p [disabled] |
| 17 | Bluray-2160p | 19 | No | — |
| 18 | Bluray-2160p Remux | 21 | No | — |

Configured zero-score format IDs (49) — 52, 51, 50, 49, 48, 47, 46, 45, 44, 43, 42, 41, 40, 39, 38, 37, 36, 35, 34, 33, 32, 31, 30, 29, 25, 24, 23, 22, 21, 20, 19, 18, 17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1.

### zSD

| Profile ID | Upgrades allowed | Cutoff | Minimum format score | Cutoff format score | Minimum upgrade format score | Profile language |
| --- | --- | --- | --- | --- | --- | --- |
| 2 | No | SDTV (1) | 0 | 0 | 1 | — |

Quality order

| Position | Quality or group | ID | Allowed | Group members in order |
| --- | --- | --- | --- | --- |
| 1 | Unknown | 0 | No | — |
| 2 | SDTV | 1 | Yes | — |
| 3 | WEB 480p | 1000 | Yes | WEBRip-480p [allowed], WEBDL-480p [allowed] |
| 4 | DVD | 2 | Yes | — |
| 5 | Bluray-480p | 13 | No | — |
| 6 | Bluray-576p | 22 | No | — |
| 7 | HDTV-720p | 4 | No | — |
| 8 | HDTV-1080p | 9 | No | — |
| 9 | Raw-HD | 10 | No | — |
| 10 | WEB 720p | 1001 | No | WEBRip-720p [disabled], WEBDL-720p [disabled] |
| 11 | Bluray-720p | 6 | No | — |
| 12 | WEB 1080p | 1002 | No | WEBRip-1080p [disabled], WEBDL-1080p [disabled] |
| 13 | Bluray-1080p | 7 | No | — |
| 14 | Bluray-1080p Remux | 20 | No | — |
| 15 | HDTV-2160p | 16 | No | — |
| 16 | WEB 2160p | 1003 | No | WEBRip-2160p [disabled], WEBDL-2160p [disabled] |
| 17 | Bluray-2160p | 19 | No | — |
| 18 | Bluray-2160p Remux | 21 | No | — |

Configured zero-score format IDs (49) — 52, 51, 50, 49, 48, 47, 46, 45, 44, 43, 42, 41, 40, 39, 38, 37, 36, 35, 34, 33, 32, 31, 30, 29, 25, 24, 23, 22, 21, 20, 19, 18, 17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1.

### zHD-720p

| Profile ID | Upgrades allowed | Cutoff | Minimum format score | Cutoff format score | Minimum upgrade format score | Profile language |
| --- | --- | --- | --- | --- | --- | --- |
| 3 | No | HDTV-720p (4) | 0 | 0 | 1 | — |

Quality order

| Position | Quality or group | ID | Allowed | Group members in order |
| --- | --- | --- | --- | --- |
| 1 | Unknown | 0 | No | — |
| 2 | SDTV | 1 | No | — |
| 3 | WEB 480p | 1000 | No | WEBRip-480p [disabled], WEBDL-480p [disabled] |
| 4 | DVD | 2 | No | — |
| 5 | Bluray-480p | 13 | No | — |
| 6 | Bluray-576p | 22 | No | — |
| 7 | HDTV-720p | 4 | Yes | — |
| 8 | HDTV-1080p | 9 | No | — |
| 9 | Raw-HD | 10 | No | — |
| 10 | WEB 720p | 1001 | Yes | WEBRip-720p [allowed], WEBDL-720p [allowed] |
| 11 | Bluray-720p | 6 | Yes | — |
| 12 | WEB 1080p | 1002 | No | WEBRip-1080p [disabled], WEBDL-1080p [disabled] |
| 13 | Bluray-1080p | 7 | No | — |
| 14 | Bluray-1080p Remux | 20 | No | — |
| 15 | HDTV-2160p | 16 | No | — |
| 16 | WEB 2160p | 1003 | No | WEBRip-2160p [disabled], WEBDL-2160p [disabled] |
| 17 | Bluray-2160p | 19 | No | — |
| 18 | Bluray-2160p Remux | 21 | No | — |

Configured zero-score format IDs (49) — 52, 51, 50, 49, 48, 47, 46, 45, 44, 43, 42, 41, 40, 39, 38, 37, 36, 35, 34, 33, 32, 31, 30, 29, 25, 24, 23, 22, 21, 20, 19, 18, 17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1.

### zHD-1080p

| Profile ID | Upgrades allowed | Cutoff | Minimum format score | Cutoff format score | Minimum upgrade format score | Profile language |
| --- | --- | --- | --- | --- | --- | --- |
| 4 | No | HDTV-1080p (9) | 0 | 0 | 1 | — |

Quality order

| Position | Quality or group | ID | Allowed | Group members in order |
| --- | --- | --- | --- | --- |
| 1 | Unknown | 0 | No | — |
| 2 | SDTV | 1 | No | — |
| 3 | WEB 480p | 1000 | No | WEBRip-480p [disabled], WEBDL-480p [disabled] |
| 4 | DVD | 2 | No | — |
| 5 | Bluray-480p | 13 | No | — |
| 6 | Bluray-576p | 22 | No | — |
| 7 | HDTV-720p | 4 | No | — |
| 8 | HDTV-1080p | 9 | Yes | — |
| 9 | Raw-HD | 10 | No | — |
| 10 | WEB 720p | 1001 | No | WEBRip-720p [disabled], WEBDL-720p [disabled] |
| 11 | Bluray-720p | 6 | No | — |
| 12 | WEB 1080p | 1002 | Yes | WEBRip-1080p [allowed], WEBDL-1080p [allowed] |
| 13 | Bluray-1080p | 7 | Yes | — |
| 14 | Bluray-1080p Remux | 20 | No | — |
| 15 | HDTV-2160p | 16 | No | — |
| 16 | WEB 2160p | 1003 | No | WEBRip-2160p [disabled], WEBDL-2160p [disabled] |
| 17 | Bluray-2160p | 19 | No | — |
| 18 | Bluray-2160p Remux | 21 | No | — |

Configured zero-score format IDs (49) — 52, 51, 50, 49, 48, 47, 46, 45, 44, 43, 42, 41, 40, 39, 38, 37, 36, 35, 34, 33, 32, 31, 30, 29, 25, 24, 23, 22, 21, 20, 19, 18, 17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1.

### zUltra-HD

| Profile ID | Upgrades allowed | Cutoff | Minimum format score | Cutoff format score | Minimum upgrade format score | Profile language |
| --- | --- | --- | --- | --- | --- | --- |
| 5 | No | HDTV-2160p (16) | 0 | 0 | 1 | — |

Quality order

| Position | Quality or group | ID | Allowed | Group members in order |
| --- | --- | --- | --- | --- |
| 1 | Unknown | 0 | No | — |
| 2 | SDTV | 1 | No | — |
| 3 | WEB 480p | 1000 | No | WEBRip-480p [disabled], WEBDL-480p [disabled] |
| 4 | DVD | 2 | No | — |
| 5 | Bluray-480p | 13 | No | — |
| 6 | Bluray-576p | 22 | No | — |
| 7 | HDTV-720p | 4 | No | — |
| 8 | HDTV-1080p | 9 | No | — |
| 9 | Raw-HD | 10 | No | — |
| 10 | WEB 720p | 1001 | No | WEBRip-720p [disabled], WEBDL-720p [disabled] |
| 11 | Bluray-720p | 6 | No | — |
| 12 | WEB 1080p | 1002 | No | WEBRip-1080p [disabled], WEBDL-1080p [disabled] |
| 13 | Bluray-1080p | 7 | No | — |
| 14 | Bluray-1080p Remux | 20 | No | — |
| 15 | HDTV-2160p | 16 | Yes | — |
| 16 | WEB 2160p | 1003 | Yes | WEBRip-2160p [allowed], WEBDL-2160p [allowed] |
| 17 | Bluray-2160p | 19 | Yes | — |
| 18 | Bluray-2160p Remux | 21 | No | — |

Configured zero-score format IDs (49) — 52, 51, 50, 49, 48, 47, 46, 45, 44, 43, 42, 41, 40, 39, 38, 37, 36, 35, 34, 33, 32, 31, 30, 29, 25, 24, 23, 22, 21, 20, 19, 18, 17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1.

### zHD - 720p/1080p

| Profile ID | Upgrades allowed | Cutoff | Minimum format score | Cutoff format score | Minimum upgrade format score | Profile language |
| --- | --- | --- | --- | --- | --- | --- |
| 6 | No | HDTV-720p (4) | 0 | 0 | 1 | — |

Quality order

| Position | Quality or group | ID | Allowed | Group members in order |
| --- | --- | --- | --- | --- |
| 1 | Unknown | 0 | No | — |
| 2 | SDTV | 1 | No | — |
| 3 | WEB 480p | 1000 | No | WEBRip-480p [disabled], WEBDL-480p [disabled] |
| 4 | DVD | 2 | No | — |
| 5 | Bluray-480p | 13 | No | — |
| 6 | Bluray-576p | 22 | No | — |
| 7 | HDTV-720p | 4 | Yes | — |
| 8 | HDTV-1080p | 9 | Yes | — |
| 9 | Raw-HD | 10 | No | — |
| 10 | WEB 720p | 1001 | Yes | WEBRip-720p [allowed], WEBDL-720p [allowed] |
| 11 | Bluray-720p | 6 | Yes | — |
| 12 | WEB 1080p | 1002 | Yes | WEBRip-1080p [allowed], WEBDL-1080p [allowed] |
| 13 | Bluray-1080p | 7 | Yes | — |
| 14 | Bluray-1080p Remux | 20 | No | — |
| 15 | HDTV-2160p | 16 | No | — |
| 16 | WEB 2160p | 1003 | No | WEBRip-2160p [disabled], WEBDL-2160p [disabled] |
| 17 | Bluray-2160p | 19 | No | — |
| 18 | Bluray-2160p Remux | 21 | No | — |

Configured zero-score format IDs (49) — 52, 51, 50, 49, 48, 47, 46, 45, 44, 43, 42, 41, 40, 39, 38, 37, 36, 35, 34, 33, 32, 31, 30, 29, 25, 24, 23, 22, 21, 20, 19, 18, 17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1.

### WEB-2160p

| Profile ID | Upgrades allowed | Cutoff | Minimum format score | Cutoff format score | Minimum upgrade format score | Profile language |
| --- | --- | --- | --- | --- | --- | --- |
| 7 | Yes | Bluray-2160p Remux (21) | 0 | 10000 | 1 | — |

Quality order

| Position | Quality or group | ID | Allowed | Group members in order |
| --- | --- | --- | --- | --- |
| 1 | Unknown | 0 | No | — |
| 2 | SDTV | 1 | No | — |
| 3 | WEB 480p | 1000 | No | WEBRip-480p [disabled], WEBDL-480p [disabled] |
| 4 | DVD | 2 | No | — |
| 5 | Bluray-480p | 13 | No | — |
| 6 | Bluray-576p | 22 | No | — |
| 7 | HDTV-720p | 4 | No | — |
| 8 | HDTV-1080p | 9 | No | — |
| 9 | Raw-HD | 10 | No | — |
| 10 | WEB 720p | 1001 | No | WEBRip-720p [disabled], WEBDL-720p [disabled] |
| 11 | Bluray-720p | 6 | No | — |
| 12 | WEB 1080p | 1002 | No | WEBRip-1080p [disabled], WEBDL-1080p [disabled] |
| 13 | Bluray-1080p | 7 | No | — |
| 14 | Bluray-1080p Remux | 20 | No | — |
| 15 | HDTV-2160p | 16 | Yes | — |
| 16 | WEB 2160p | 1003 | Yes | WEBRip-2160p [allowed], WEBDL-2160p [allowed] |
| 17 | Bluray-2160p | 19 | Yes | — |
| 18 | Bluray-2160p Remux | 21 | Yes | — |

Nonzero custom-format scores

| Format ID | Custom format | Score |
| --- | --- | --- |
| 1 | DV HDR10+ | 1500 |
| 2 | DV HDR10 | 1500 |
| 3 | DV | 1500 |
| 4 | DV HLG | 1500 |
| 5 | DV SDR | 1500 |
| 6 | HDR10+ | 600 |
| 7 | HDR10 | 500 |
| 8 | HDR | 500 |
| 9 | HDR (undefined) | 500 |
| 10 | PQ | 500 |
| 11 | HLG | 500 |
| 12 | DV (WEBDL) | -10000 |
| 13 | HDR10+ Boost | 901 |
| 14 | DV HDR10+ Boost | 100 |
| 15 | BR-DISK | -10000 |
| 16 | LQ | -10000 |
| 17 | LQ (Release Title) | -10000 |
| 18 | x265 (HD) | -10000 |
| 19 | Extras | -10000 |
| 20 | Bad Dual Groups | -10000 |
| 21 | No-RlsGroup | -10000 |
| 23 | Retags | -10000 |
| 24 | Scene | -10000 |
| 25 | Season Pack | 10 |
| 29 | Repack/Proper | 5 |
| 30 | Repack v2 | 6 |
| 31 | Repack v3 | 7 |
| 32 | AMZN | 70 |
| 33 | ATVP | 100 |
| 34 | CC | 50 |
| 35 | DCU | 50 |
| 36 | DSNP | 100 |
| 37 | HMAX | 80 |
| 38 | HBO | 50 |
| 39 | HULU | 50 |
| 40 | iT | 50 |
| 41 | MAX | 90 |
| 42 | NF | 60 |
| 43 | PMTP | 60 |
| 44 | PCOK | 60 |
| 45 | SHO | 50 |
| 46 | STAN | 60 |
| 47 | UHD Streaming Boost | 20 |
| 48 | UHD Streaming Cut | -20 |
| 49 | WEB Tier 01 | 1700 |
| 50 | WEB Tier 02 | 1650 |
| 51 | WEB Tier 03 | 1600 |
| 52 | WEB Scene | 1600 |

Configured zero-score format IDs (1) — 22.

### WEB-1080p

| Profile ID | Upgrades allowed | Cutoff | Minimum format score | Cutoff format score | Minimum upgrade format score | Profile language |
| --- | --- | --- | --- | --- | --- | --- |
| 8 | Yes | Bluray-1080p Remux (20) | 0 | 10000 | 1 | — |

Quality order

| Position | Quality or group | ID | Allowed | Group members in order |
| --- | --- | --- | --- | --- |
| 1 | Unknown | 0 | No | — |
| 2 | SDTV | 1 | No | — |
| 3 | WEBRip-480p | 12 | No | — |
| 4 | WEBDL-480p | 8 | No | — |
| 5 | DVD | 2 | No | — |
| 6 | Bluray-480p | 13 | No | — |
| 7 | Bluray-576p | 22 | No | — |
| 8 | Raw-HD | 10 | No | — |
| 9 | HDTV-720p | 4 | No | — |
| 10 | WEBRip-720p | 14 | No | — |
| 11 | WEBDL-720p | 5 | No | — |
| 12 | Bluray-720p | 6 | No | — |
| 13 | HDTV-2160p | 16 | No | — |
| 14 | WEB 2160p | 1001 | No | WEBRip-2160p [disabled], WEBDL-2160p [disabled] |
| 15 | Bluray-2160p | 19 | No | — |
| 16 | Bluray-2160p Remux | 21 | No | — |
| 17 | HDTV-1080p | 9 | Yes | — |
| 18 | WEB 1080p | 1003 | Yes | WEBRip-1080p [allowed], WEBDL-1080p [allowed] |
| 19 | Bluray-1080p | 7 | Yes | — |
| 20 | Bluray-1080p Remux | 20 | Yes | — |

Nonzero custom-format scores

| Format ID | Custom format | Score |
| --- | --- | --- |
| 15 | BR-DISK | -10000 |
| 16 | LQ | -10000 |
| 17 | LQ (Release Title) | -10000 |
| 18 | x265 (HD) | -10000 |
| 19 | Extras | -10000 |
| 20 | Bad Dual Groups | -10000 |
| 21 | No-RlsGroup | -10000 |
| 23 | Retags | -10000 |
| 24 | Scene | -10000 |
| 25 | Season Pack | 10 |
| 29 | Repack/Proper | 5 |
| 30 | Repack v2 | 6 |
| 31 | Repack v3 | 7 |
| 32 | AMZN | 70 |
| 33 | ATVP | 100 |
| 34 | CC | 50 |
| 35 | DCU | 50 |
| 36 | DSNP | 100 |
| 37 | HMAX | 80 |
| 38 | HBO | 50 |
| 39 | HULU | 50 |
| 40 | iT | 50 |
| 41 | MAX | 90 |
| 42 | NF | 60 |
| 43 | PMTP | 60 |
| 44 | PCOK | 60 |
| 45 | SHO | 50 |
| 46 | STAN | 60 |
| 49 | WEB Tier 01 | 1700 |
| 50 | WEB Tier 02 | 1650 |
| 51 | WEB Tier 03 | 1600 |
| 52 | WEB Scene | 1600 |

Configured zero-score format IDs (17) — 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 22, 47, 48.

## Quality definitions

**Provenance.** The operator sourced these quality definitions from TRaSH Guides.

| ID | Quality | Minimum | Preferred | Maximum | API units |
| --- | --- | --- | --- | --- | --- |
| 1 | Unknown | 1 | 95 | 199.9 | MB/min |
| 2 | SDTV | 2 | 95 | 100 | MB/min |
| 3 | WEBRip-480p | 2 | 95 | 100 | MB/min |
| 4 | WEBDL-480p | 2 | 95 | 100 | MB/min |
| 5 | DVD | 2 | 95 | 100 | MB/min |
| 6 | Bluray-480p | 2 | 95 | 100 | MB/min |
| 22 | Bluray-576p | 2 | 95 | 100 | MB/min |
| 7 | HDTV-720p | 10 | 995 | — | MB/min |
| 8 | HDTV-1080p | 15 | 995 | — | MB/min |
| 9 | Raw-HD | 4 | 995 | — | MB/min |
| 10 | WEBRip-720p | 10 | 995 | — | MB/min |
| 11 | WEBDL-720p | 10 | 995 | — | MB/min |
| 12 | Bluray-720p | 17.1 | 995 | — | MB/min |
| 13 | WEBRip-1080p | 15 | 995 | — | MB/min |
| 14 | WEBDL-1080p | 15 | 995 | — | MB/min |
| 15 | Bluray-1080p | 50.4 | 995 | — | MB/min |
| 16 | Bluray-1080p Remux | 69.1 | 995 | — | MB/min |
| 17 | HDTV-2160p | 25 | 194.9 | — | MB/min |
| 18 | WEBRip-2160p | 25 | 995 | — | MB/min |
| 19 | WEBDL-2160p | 25 | 995 | — | MB/min |
| 20 | Bluray-2160p | 94.6 | 995 | — | MB/min |
| 21 | Bluray-2160p Remux | 187.4 | 995 | — | MB/min |

## Custom formats

**Provenance.** The operator sourced these custom formats from TRaSH Guides.

49 custom formats. Scoring is assigned in the quality profiles.

### DV HDR10+ (1)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| DV HDR10+ | ReleaseTitleSpecification | Yes | No | {"value":"^(?=.*\\b(DV\|DoVi\|Dolby[ .]?V(ision)?)\\b)(?=.*\\b((HDR10(?=(P(lus)?)\\b\|\\+))))"} |
| Not DV HLG | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(DV[ .]HLG)\\b"} |
| Not DV SDR | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(DV[ .]SDR)\\b"} |

### DV HDR10 (2)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| DV HDR10 | ReleaseTitleSpecification | Yes | No | {"value":"^(?=.*\\b(DV\|DoVi\|Dolby[ .]?V(ision)?)\\b)(?=.*\\b((HDR10(?!(P(lus)?)\\b\|\\+))\|(HDR))\\b)"} |
| Not DV HDR10Plus | ReleaseTitleSpecification | Yes | Yes | {"value":"^(?=.*\\b(DV\|DoVi\|Dolby[ .]?V(ision)?)\\b)(?=.*\\b((HDR10(?=(P(lus)?)\\b\|\\+))))"} |
| Not DV HLG | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(DV[ .]HLG)\\b"} |
| Not DV SDR | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(DV[ .]SDR)\\b"} |

### DV (3)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| DV | ReleaseTitleSpecification | Yes | No | {"value":"\\b(dv\|dovi\|dolby[ .]?v(ision)?)\\b"} |
| Not DV HDR10 | ReleaseTitleSpecification | Yes | Yes | {"value":"^(?=.*\\b(DV\|DoVi\|Dolby[ .]?V(ision)?)\\b)(?=.*\\b(HDR(10)?(P(lus)?)?)\\b)"} |
| Not DV HLG | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(DV[ .]HLG)\\b"} |
| Not DV SDR | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(DV[ .]SDR)\\b"} |

### DV HLG (4)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| DV HLG | ReleaseTitleSpecification | Yes | No | {"value":"\\b(DV[ .]HLG)\\b"} |
| Not DV HDR10 | ReleaseTitleSpecification | Yes | Yes | {"value":"^(?=.*\\b(DV\|DoVi\|Dolby[ .]?V(ision)?)\\b)(?=.*\\b(HDR(10)?(P(lus)?)?)\\b)"} |
| Not DV SDR | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(DV[ .]SDR)\\b"} |

### DV SDR (5)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| DV SDR | ReleaseTitleSpecification | Yes | No | {"value":"\\b(DV[ .]SDR)\\b"} |
| Not DV HDR10 | ReleaseTitleSpecification | Yes | Yes | {"value":"^(?=.*\\b(DV\|DoVi\|Dolby[ .]?V(ision)?)\\b)(?=.*\\b(HDR(10)?(P(lus)?)?)\\b)"} |
| Not DV HLG | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(DV[ .]HLG)\\b"} |

### HDR10+ (6)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| HDR10+ | ReleaseTitleSpecification | Yes | No | {"value":"\\bHDR10(\\+\|P(lus)?\\b)"} |
| Not DV HDR10 | ReleaseTitleSpecification | Yes | Yes | {"value":"^(?=.*\\b(DV\|DoVi\|Dolby[ .]?V(ision)?)\\b)(?=.*\\b(HDR(10)?(P(lus)?)?)\\b)"} |
| Not PQ | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(PQ)\\b"} |
| Not HLG | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(HLG)\\b"} |
| Not SDR | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bSDR(\\b\|\\d)"} |
| Not DV | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(dv\|dovi\|dolby[ .]?v(ision)?)\\b"} |

### HDR10 (7)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| HDR10 | ReleaseTitleSpecification | Yes | No | {"value":"\\bHDR10(\\b[^+\|Plus])"} |
| Not DV HDR10 | ReleaseTitleSpecification | Yes | Yes | {"value":"^(?=.*\\b(DV\|DoVi\|Dolby[ .]?V(ision)?)\\b)(?=.*\\b(HDR(10)?(P(lus)?)?)\\b)"} |
| Not PQ | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(PQ)\\b"} |
| Not HLG | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(HLG)\\b"} |
| Not SDR | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bSDR(\\b\|\\d)"} |
| Not DV | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(dv\|dovi\|dolby[ .]?v(ision)?)\\b"} |

### HDR (8)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| HDR | ReleaseTitleSpecification | Yes | No | {"value":"\\b(HDR)\\b"} |
| Not DV | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(dv\|dovi\|dolby[ .]?v(ision)?)\\b"} |
| Not HDR10 | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bHDR10(\\b[^+\|Plus])"} |
| Not HDR10+ | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bHDR10(\\+\|P(lus)?\\b)"} |
| Not HLG | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bHLG(\\b\|\\d)"} |
| Not PQ | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(PQ)\\b"} |
| Not RlsGrp (Missing HDR) | ReleaseGroupSpecification | Yes | Yes | {"value":"\\b(FraMeSToR\|HQMUX\|SiCFoI)\\b"} |
| Not SDR | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bSDR(\\b\|\\d)"} |

### HDR (undefined) (9)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| RlsGrp (Missing HDR) | ReleaseGroupSpecification | Yes | No | {"value":"\\b(FraMeSToR\|HQMUX\|SiCFoI)\\b"} |
| 2160p | ResolutionSpecification | Yes | No | {"value":2160} |
| Not DV | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(dv\|dovi\|dolby[ .]?v(ision)?)\\b"} |
| Not HDR10 | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bHDR10(\\b[^+\|Plus])"} |
| Not HDR10+ | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bHDR10(\\+\|P(lus)?\\b)"} |
| Not HLG | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(HLG)\\b"} |
| Not PQ | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(PQ)\\b"} |
| Not SDR | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bSDR(\\b\|\\d)"} |

### PQ (10)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| PQ | ReleaseTitleSpecification | Yes | No | {"value":"\\b(PQ)\\b"} |
| Not DV | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(dv\|dovi\|dolby[ .]?v(ision)?)\\b"} |
| Not HDR10 | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bHDR10(\\b[^+\|Plus])"} |
| Not HDR10+ | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bHDR10(\\+\|P(lus)?\\b)"} |
| Not HLG | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(HLG)\\b"} |
| Not SDR | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bSDR(\\b\|\\d)"} |

### HLG (11)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| HLG | ReleaseTitleSpecification | Yes | No | {"value":"\\b(HLG)\\b"} |
| Not DV | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(dv\|dovi\|dolby[ .]?v(ision)?)\\b"} |
| Not HDR10+ | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bHDR10(\\+\|P(lus)?\\b)"} |
| Not HDR10 | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bHDR10(\\b[^+\|Plus])"} |
| Not PQ | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(PQ)\\b"} |

### DV (WEBDL) (12)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Dolby Vision | ReleaseTitleSpecification | Yes | No | {"value":"\\b(dv\|dovi\|dolby[ .]?v(ision)?)\\b"} |
| WEBDL | SourceSpecification | No | No | {"value":3} |
| WEBRIP | SourceSpecification | No | No | {"value":4} |
| Not RlsGrp | ReleaseGroupSpecification | Yes | Yes | {"value":"\\b(Flights)\\b"} |
| Not HDR | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bHDR(\\b\|\\d)"} |
| Not Hulu | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(hulu)\\b"} |

### HDR10+ Boost (13)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| HDR10+ | ReleaseTitleSpecification | Yes | No | {"value":"\\bHDR10(\\+\|P(lus)?\\b)"} |
| Not DV HDR10 | ReleaseTitleSpecification | Yes | Yes | {"value":"^(?=.*\\b(DV\|DoVi\|Dolby[ .]?V(ision)?)\\b)(?=.*\\b(HDR(10)?(P(lus)?)?)\\b)"} |
| Not PQ | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(PQ)\\b"} |
| Not HLG | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(HLG)\\b"} |
| Not SDR | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bSDR(\\b\|\\d)"} |
| Not DV | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(dv\|dovi\|dolby[ .]?v(ision)?)\\b"} |

### DV HDR10+ Boost (14)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| DV HDR10+ | ReleaseTitleSpecification | Yes | No | {"value":"^(?=.*\\b(DV\|DoVi\|Dolby[ .]?V(ision)?)\\b)(?=.*\\b((HDR10(?=(P(lus)?)\\b\|\\+))))"} |
| Not DV HLG | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(DV[ .]HLG)\\b"} |
| Not DV SDR | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(DV[ .]SDR)\\b"} |

### BR-DISK (15)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| BR-DISK | ReleaseTitleSpecification | Yes | No | {"value":"^(?!.*\\b((?&lt;!HD[._ -]\|HD)DVD\|BDRip\|720p\|MKV\|XviD\|WMV\|d3g\|(BD)?REMUX\|^(?=.*1080p)(?=.*HEVC)\|[xh][-_. ]?26[45]\|German.*[DM]L\|((?&lt;=\\d{4}).*German.*([DM]L)?)(?=.*\\b(AVC\|HEVC\|VC[-_. ]?1\|MVC\|MPEG[-_. ]?2)\\b))\\b)(((?=.*\\b(Blu[-_. ]?ray\|BD\|HD[-_. ]?DVD)\\b)(?=.*\\b(AVC\|HEVC\|VC[-_. ]?1\|MVC\|MPEG[-_. ]?2\|BDMV\|ISO)\\b))\|^((?=.*\\b(((?=.*\\b((.*_)?COMPLETE.*\|Dis[ck])\\b)(?=.*(Blu[-_. ]?ray\|HD[-_. ]?DVD)))\|3D[-_. ]?BD\|BR[-_. ]?DISK\|Full[-_. ]?Blu[-_. ]?ray\|^((?=.*((BD\|UHD)\[-_. ]?(25\|50\|66\|100\|ISO)))))))).*"} |

### LQ (16)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| BRiNK | ReleaseGroupSpecification | No | No | {"value":"^(BRiNK)$"} |
| CHX | ReleaseGroupSpecification | No | No | {"value":"^(CHX)$"} |
| CTFOH | ReleaseGroupSpecification | No | No | {"value":"^(CTFOH)$"} |
| d3g | ReleaseGroupSpecification | No | No | {"value":"^(d3g)$"} |
| EVO | ReleaseGroupSpecification | No | No | {"value":"^(EVO)$"} |
| FGT | ReleaseGroupSpecification | No | No | {"value":"^(FGT)$"} |
| GHOSTS | ReleaseGroupSpecification | No | No | {"value":"^(GHOSTS)$"} |
| HiQVE | ReleaseGroupSpecification | No | No | {"value":"^(HiQVE)$"} |
| iNTENSO | ReleaseGroupSpecification | No | No | {"value":"^(iNTENSO)$"} |
| iVy | ReleaseGroupSpecification | No | No | {"value":"^(iVy)$"} |
| JFF | ReleaseGroupSpecification | No | No | {"value":"^(JFF)$"} |
| MeGusta | ReleaseGroupSpecification | No | No | {"value":"^(MeGusta)$"} |
| NERO | ReleaseGroupSpecification | No | No | {"value":"^(NERO)$"} |
| nhanc3 | ReleaseGroupSpecification | No | No | {"value":"^(nhanc3)$"} |
| Pahe | ReleaseGroupSpecification | No | No | {"value":"Pahe(\\.(ph\|in))?\\b"} |
| PSA | ReleaseGroupSpecification | No | No | {"value":"^(PSA)$"} |
| SasukeducK | ReleaseGroupSpecification | No | No | {"value":"^(SasukeducK)$"} |
| TBS | ReleaseGroupSpecification | No | No | {"value":"^(TBS)$"} |
| TG | ReleaseGroupSpecification | No | No | {"value":"^(TG)$"} |
| VIDEOHOLE | ReleaseGroupSpecification | No | No | {"value":"^(VIDEOHOLE)$"} |
| worldmkv | ReleaseGroupSpecification | No | No | {"value":"^(worldmkv)$"} |
| XLF | ReleaseGroupSpecification | No | No | {"value":"^(XLF)$"} |
| Zero00 | ReleaseGroupSpecification | No | No | {"value":"^(Zero00)$"} |

### LQ (Release Title) (17)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| TeeWee | ReleaseTitleSpecification | No | No | {"value":"\\b(TeeWee)\\b"} |
| BiTOR (2160p) | ReleaseTitleSpecification | No | No | {"value":"(?=.*?(\\b2160p\\b))(?=.*?(\\bBiTOR\\b))"} |
| BEN THE MEN | ReleaseTitleSpecification | No | No | {"value":"\\b(BEN[ ._-]THE[ ._-]MEN)\\b"} |

### x265 (HD) (18)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| x265/HEVC | ReleaseTitleSpecification | Yes | No | {"value":"[xh][ ._-]?265\|\\bHEVC(\\b\|\\d)"} |
| Not 2160p | ResolutionSpecification | Yes | Yes | {"value":2160} |

### Extras (19)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Extras | ReleaseTitleSpecification | Yes | No | {"value":"(?&lt;=\\bS\\d+\\b).*\\b(Extras\|Bonus\|Extended[ ._-]Clip)\\b"} |

### Bad Dual Groups (20)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| alfaHD | ReleaseGroupSpecification | No | No | {"value":"^(alfaHD.*)$"} |
| BAT | ReleaseGroupSpecification | No | No | {"value":"^(BAT)$"} |
| BlackBit | ReleaseGroupSpecification | No | No | {"value":"^(BlackBit)$"} |
| BNd | ReleaseGroupSpecification | No | No | {"value":"^(BNd)$"} |
| C.A.A | ReleaseGroupSpecification | No | No | {"value":"^(C\\.A\\.A)$"} |
| Cory | ReleaseGroupSpecification | No | No | {"value":"^(Cory)$"} |
| EXTREME | ReleaseGroupSpecification | No | No | {"value":"^(EXTREME)$"} |
| FF | ReleaseGroupSpecification | No | No | {"value":"^(FF)$"} |
| FOXX | ReleaseGroupSpecification | No | No | {"value":"^(FOXX)$"} |
| G4RiS | ReleaseGroupSpecification | No | No | {"value":"^(G4RiS)$"} |
| GUEIRA | ReleaseGroupSpecification | No | No | {"value":"^(GUEIRA)$"} |
| LCD | ReleaseGroupSpecification | No | No | {"value":"^(LCD)$"} |
| N3G4N | ReleaseGroupSpecification | No | No | {"value":"^(N3G4N)$"} |
| PD | ReleaseGroupSpecification | No | No | {"value":"^(PD)$"} |
| PTHome | ReleaseGroupSpecification | No | No | {"value":"^(PTHome)$"} |
| RiPER | ReleaseGroupSpecification | No | No | {"value":"^(RiPER)$"} |
| RK | ReleaseGroupSpecification | No | No | {"value":"^(RK)$"} |
| SiGLA | ReleaseGroupSpecification | No | No | {"value":"^(SiGLA)$"} |
| Tars | ReleaseGroupSpecification | No | No | {"value":"^(Tars)$"} |
| vnlls | ReleaseGroupSpecification | No | No | {"value":"^(vnlls)$"} |
| WTV | ReleaseGroupSpecification | No | No | {"value":"^(WTV)$"} |
| Yatogam1 | ReleaseGroupSpecification | No | No | {"value":"^(Yatogam1)$"} |
| YusukeFLA | ReleaseGroupSpecification | No | No | {"value":"^(YusukeFLA)$"} |
| ZigZag | ReleaseGroupSpecification | No | No | {"value":"^(ZigZag)$"} |
| ZNM | ReleaseGroupSpecification | No | No | {"value":"^(ZNM)$"} |

### No-RlsGroup (21)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| No Parsed Group | ReleaseGroupSpecification | No | Yes | {"value":"."} |

### Obfuscated (22)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| 4P | ReleaseTitleSpecification | No | No | {"value":"-4P\\b"} |
| 4Planet | ReleaseTitleSpecification | No | No | {"value":"-4Planet\\b"} |
| AsRequested | ReleaseTitleSpecification | No | No | {"value":"-AsRequested\\b"} |
| BUYMORE | ReleaseTitleSpecification | No | No | {"value":"-BUYMORE\\b"} |
| Chamele0n | ReleaseTitleSpecification | No | No | {"value":"-Chamele0n\\b"} |
| GEROV | ReleaseTitleSpecification | No | No | {"value":"-GEROV\\b"} |
| iNC0GNiTO | ReleaseTitleSpecification | No | No | {"value":"-iNC0GNiTO\\b"} |
| NZBGeek | ReleaseTitleSpecification | No | No | {"value":"-NZBGeek\\b"} |
| Obfuscated | ReleaseTitleSpecification | No | No | {"value":"-Obfuscated\\b"} |
| postbot | ReleaseTitleSpecification | No | No | {"value":"-postbot\\b"} |
| Rakuv | ReleaseTitleSpecification | No | No | {"value":"-Rakuv\\b"} |
| Scrambled | ReleaseTitleSpecification | No | No | {"value":"(?&lt;=\\bS\\d+\\b).*(Scrambled)\\b"} |
| WhiteRev | ReleaseTitleSpecification | No | No | {"value":"-WhiteRev\\b"} |
| xpost | ReleaseTitleSpecification | No | No | {"value":"-xpost\\b"} |
| WRTEAM | ReleaseTitleSpecification | No | No | {"value":"-WRTEAM\\b"} |
| CAPTCHA | ReleaseTitleSpecification | No | No | {"value":"-CAPTCHA\\b"} |
| _nzb | ReleaseTitleSpecification | No | No | {"value":"_nzb\\b"} |

### Retags (23)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| .heb | ReleaseTitleSpecification | No | No | {"value":"[.]heb\\b"} |
| [eztv] | ReleaseTitleSpecification | No | No | {"value":"\\[eztv([ ._-]re)?\\]"} |
| [rarbg] | ReleaseTitleSpecification | No | No | {"value":"\\[rarbg\\]"} |
| [rartv] | ReleaseTitleSpecification | No | No | {"value":"\\[rartv\\]"} |
| [TGx] | ReleaseTitleSpecification | No | No | {"value":"\\[TGx\\]"} |

### Scene (24)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Scene Groups + Naming | ReleaseTitleSpecification | Yes | No | {"value":"^(?=.*(\\b\\d{3,4}p\\b).*([_. ]WEB[_. ])(?!DL)\\b)\|\\b(-CAKES\|-GGEZ\|-GGWP\|-GLHF\|-GOSSIP\|-NAISU\|-KOGI\|-PECULATE\|-SLOT\|-EDITH\|-ETHEL\|-ELEANOR\|-B2B\|-SPAMnEGGS\|-FTP\|-DiRT\|-SYNCOPY\|-BAE\|-SuccessfulCrab\|-NHTFS\|-SURCODE\|-B0MBARDIERS)"} |
| Not INFLATE/DEFLATE | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(INFLATE\|DEFLATE[)\\]]?)$"} |

### Season Pack (25)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Season Packs | ReleaseTypeSpecification | No | No | {"value":3} |

### Repack/Proper (29)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Repack | ReleaseTitleSpecification | No | No | {"value":"\\b(Repack)\\b"} |
| Proper | ReleaseTitleSpecification | No | No | {"value":"\\b(Proper)\\b"} |
| Rerip | ReleaseTitleSpecification | No | No | {"value":"\\b(Rerip)\\b"} |

### Repack v2 (30)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Repack v2 | ReleaseTitleSpecification | No | No | {"value":"\\b(repack2)\\b"} |
| Proper v2 | ReleaseTitleSpecification | No | No | {"value":"\\b(proper2)\\b"} |

### Repack v3 (31)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Repack v3 | ReleaseTitleSpecification | No | No | {"value":"\\b(repack3)\\b"} |

### AMZN (32)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Amazon | ReleaseTitleSpecification | Yes | No | {"value":"\\b(amzn\|amazon(hd)?)\\b"} |
| WEBDL | SourceSpecification | No | No | {"value":3} |
| WEBRIP | SourceSpecification | No | No | {"value":4} |

### ATVP (33)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Apple TV+ | ReleaseTitleSpecification | Yes | No | {"value":"\\b(atvp\|aptv\|Apple TV\\+)\\b"} |
| WEBDL | SourceSpecification | No | No | {"value":3} |
| WEBRIP | SourceSpecification | No | No | {"value":4} |

### CC (34)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Comedy Central | ReleaseTitleSpecification | Yes | No | {"value":"\\b(CC)\\b[ ._-]web[ ._-]?(dl\|rip)?\\b"} |
| WEBDL | SourceSpecification | No | No | {"value":3} |
| WEBRIP | SourceSpecification | No | No | {"value":4} |

### DCU (35)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| DC Universe | ReleaseTitleSpecification | Yes | No | {"value":"\\b(dcu\|DC Universe)\\b"} |
| WEBDL | SourceSpecification | No | No | {"value":3} |
| WEBRIP | SourceSpecification | No | No | {"value":4} |

### DSNP (36)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Disney+ | ReleaseTitleSpecification | Yes | No | {"value":"\\b(dsnp\|dsny\|disney\|Disney\\+)\\b"} |
| WEBDL | SourceSpecification | No | No | {"value":3} |
| WEBRIP | SourceSpecification | No | No | {"value":4} |

### HMAX (37)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| HBO Max | ReleaseTitleSpecification | Yes | No | {"value":"\\b(hmax\|hbom\|hbo[ ._-]max)\\b(?=[ ._-]web[ ._-]?(dl\|rip)\\b)"} |
| WEBDL | SourceSpecification | No | No | {"value":3} |
| WEBRIP | SourceSpecification | No | No | {"value":4} |

### HBO (38)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| HBO | ReleaseTitleSpecification | Yes | No | {"value":"\\b(hbo)(?![ ._-]max)\\b(?=[ ._-]web[ ._-]?(dl\|rip)\\b)"} |
| WEBDL | SourceSpecification | No | No | {"value":3} |
| WEBRIP | SourceSpecification | No | No | {"value":4} |

### HULU (39)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Hulu | ReleaseTitleSpecification | Yes | No | {"value":"\\b(hulu)\\b"} |
| WEBDL | SourceSpecification | No | No | {"value":3} |
| WEBRIP | SourceSpecification | No | No | {"value":4} |

### iT (40)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| iTunes | ReleaseTitleSpecification | Yes | No | {"value":"\\b(it\|itunes)\\b(?=[ ._-]web[ ._-]?(dl\|rip)\\b)"} |

### MAX (41)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Max | ReleaseTitleSpecification | Yes | No | {"value":"\\b((?&lt;!hbo[ ._-])max)\\b(?=[ ._-]web[ ._-]?(dl\|rip)\\b)"} |
| WEBDL | SourceSpecification | No | No | {"value":3} |
| WEBRIP | SourceSpecification | No | No | {"value":4} |

### NF (42)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Netflix | ReleaseTitleSpecification | Yes | No | {"value":"\\b(nf\|netflix(u?hd)?)\\b"} |
| WEBDL | SourceSpecification | No | No | {"value":3} |
| WEBRIP | SourceSpecification | No | No | {"value":4} |

### PMTP (43)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Paramount+ | ReleaseTitleSpecification | Yes | No | {"value":"\\b(pmtp\|Paramount\\+)\\b"} |
| WEBDL | SourceSpecification | No | No | {"value":3} |
| WEBRIP | SourceSpecification | No | No | {"value":4} |

### PCOK (44)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Peacock TV | ReleaseTitleSpecification | Yes | No | {"value":"\\b(pcok\|Peacock TV)\\b"} |
| WEBDL | SourceSpecification | No | No | {"value":3} |
| WEBRIP | SourceSpecification | No | No | {"value":4} |

### SHO (45)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| SHOWTIME | ReleaseTitleSpecification | Yes | No | {"value":"\\b(sho\|showtime)\\b[ ._-]web[ ._-]?(dl\|rip)?\\b"} |
| WEBDL | SourceSpecification | No | No | {"value":3} |
| WEBRIP | SourceSpecification | No | No | {"value":4} |

### STAN (46)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Stan | ReleaseTitleSpecification | Yes | No | {"value":"\\b(stan)\\b[ ._-]web[ ._-]?(dl\|rip)?\\b"} |
| WEBDL | SourceSpecification | No | No | {"value":3} |
| WEBRIP | SourceSpecification | No | No | {"value":4} |

### UHD Streaming Boost (47)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Peacock TV | ReleaseTitleSpecification | No | No | {"value":"\\b(pcok\|Peacock TV)\\b"} |
| Paramount+ | ReleaseTitleSpecification | No | No | {"value":"\\b(pmtp\|Paramount\\+)\\b"} |
| Hulu | ReleaseTitleSpecification | No | No | {"value":"\\b(hulu)\\b"} |
| WEBDL | SourceSpecification | No | No | {"value":3} |
| WEBRIP | SourceSpecification | No | No | {"value":4} |
| 2160p | ResolutionSpecification | Yes | No | {"value":2160} |

### UHD Streaming Cut (48)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Amazon | ReleaseTitleSpecification | No | No | {"value":"\\b(amzn\|amazon)\\b"} |
| HBO Max | ReleaseTitleSpecification | No | No | {"value":"\\b(hmax\|hbom\|hbo[ ._-]max)\\b(?=[ ._-]web[ ._-]?(dl\|rip)\\b)"} |
| Stan | ReleaseTitleSpecification | No | No | {"value":"\\b(stan)\\b[ ._-]web[ ._-]?(dl\|rip)?\\b"} |
| WEBDL | SourceSpecification | No | No | {"value":3} |
| WEBRIP | SourceSpecification | No | No | {"value":4} |
| 2160p | ResolutionSpecification | Yes | No | {"value":2160} |

### WEB Tier 01 (49)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| ABBiE | ReleaseGroupSpecification | No | No | {"value":"^(ABBiE)$"} |
| AJP69 | ReleaseGroupSpecification | No | No | {"value":"^(AJP69)$"} |
| APEX | ReleaseGroupSpecification | No | No | {"value":"^(APEX\|PAXA\|PEXA\|XEPA)$"} |
| CasStudio | ReleaseGroupSpecification | No | No | {"value":"^(CasStudio)$"} |
| CRFW | ReleaseGroupSpecification | No | No | {"value":"^(CRFW)$"} |
| CtrlHD | ReleaseGroupSpecification | No | No | {"value":"^(CtrlHD)$"} |
| FLUX | ReleaseGroupSpecification | No | No | {"value":"^(FLUX)$"} |
| HONE | ReleaseGroupSpecification | No | No | {"value":"^(HONE)$"} |
| KiNGS | ReleaseGroupSpecification | No | No | {"value":"^(KiNGS)$"} |
| monkee | ReleaseGroupSpecification | No | No | {"value":"^(monkee)$"} |
| NOSiViD | ReleaseGroupSpecification | No | No | {"value":"^(NOSiViD)$"} |
| NTb | ReleaseGroupSpecification | No | No | {"value":"^(NTb)$"} |
| NTG | ReleaseGroupSpecification | No | No | {"value":"^(NTG)$"} |
| QOQ | ReleaseGroupSpecification | No | No | {"value":"^(QOQ)$"} |
| RTN | ReleaseGroupSpecification | No | No | {"value":"^(RTN)$"} |
| SiC | ReleaseGroupSpecification | No | No | {"value":"^(SiC)$"} |
| T6D | ReleaseGroupSpecification | No | No | {"value":"^(T6D)$"} |
| TOMMY | ReleaseGroupSpecification | No | No | {"value":"^(TOMMY)$"} |
| ViSUM | ReleaseGroupSpecification | No | No | {"value":"^(ViSUM)$"} |
| WEBDL | SourceSpecification | No | No | {"value":3} |
| WEBRIP | SourceSpecification | No | No | {"value":4} |

### WEB Tier 02 (50)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| 3cTWeB | ReleaseGroupSpecification | No | No | {"value":"^(3cTWeB)$"} |
| BLUTONiUM | ReleaseGroupSpecification | No | No | {"value":"^(BLUTONiUM)$"} |
| BTW | ReleaseGroupSpecification | No | No | {"value":"^(BTW)$"} |
| Chotab | ReleaseGroupSpecification | No | No | {"value":"^(Chotab)$"} |
| Cinefeel | ReleaseGroupSpecification | No | No | {"value":"^(Cinefeel)$"} |
| CiT | ReleaseGroupSpecification | No | No | {"value":"^(CiT)$"} |
| CMRG | ReleaseGroupSpecification | No | No | {"value":"^(CMRG)$"} |
| Coo7 | ReleaseGroupSpecification | No | No | {"value":"^(Coo7)$"} |
| dB | ReleaseGroupSpecification | No | No | {"value":"^(dB)$"} |
| DEEP | ReleaseGroupSpecification | No | No | {"value":"^(DEEP)$"} |
| END | ReleaseGroupSpecification | No | No | {"value":"^(END)$"} |
| ETHiCS | ReleaseGroupSpecification | No | No | {"value":"^(ETHiCS)$"} |
| FC | ReleaseGroupSpecification | No | No | {"value":"^(FC)$"} |
| Flights | ReleaseGroupSpecification | No | No | {"value":"^(Flights)$"} |
| GNOME | ReleaseGroupSpecification | No | No | {"value":"^(GNOME)$"} |
| iJP | ReleaseGroupSpecification | No | No | {"value":"^(iJP)$"} |
| iKA | ReleaseGroupSpecification | No | No | {"value":"^(iKA)$"} |
| iT00NZ | ReleaseGroupSpecification | No | No | {"value":"^(iT00NZ)$"} |
| JETIX | ReleaseGroupSpecification | No | No | {"value":"^(JETIX)$"} |
| KHN | ReleaseGroupSpecification | No | No | {"value":"^(KHN)$"} |
| KiMCHI | ReleaseGroupSpecification | No | No | {"value":"^(KiMCHI)$"} |
| Kitsune | ReleaseGroupSpecification | No | No | {"value":"^(Kitsune)$"} |
| LAZY | ReleaseGroupSpecification | No | No | {"value":"^(LAZY)$"} |
| MiU | ReleaseGroupSpecification | No | No | {"value":"^(MiU)$"} |
| MZABI | ReleaseGroupSpecification | No | No | {"value":"^(MZABI)$"} |
| NPMS | ReleaseGroupSpecification | No | No | {"value":"^(NPMS)$"} |
| NYH | ReleaseGroupSpecification | No | No | {"value":"^(NYH)$"} |
| orbitron | ReleaseGroupSpecification | No | No | {"value":"^(orbitron)$"} |
| PHOENiX | ReleaseGroupSpecification | No | No | {"value":"^(PHOENiX)$"} |
| playWEB | ReleaseGroupSpecification | No | No | {"value":"^(playWEB)$"} |
| PSiG | ReleaseGroupSpecification | No | No | {"value":"^(PSiG)$"} |
| ROCCaT | ReleaseGroupSpecification | No | No | {"value":"^(ROCCaT)$"} |
| RTFM | ReleaseGroupSpecification | No | No | {"value":"^(RTFM)$"} |
| SA89 | ReleaseGroupSpecification | No | No | {"value":"^(SA89)$"} |
| SbR | ReleaseGroupSpecification | No | No | {"value":"^(SbR)$"} |
| SDCC | ReleaseGroupSpecification | No | No | {"value":"^(SDCC)$"} |
| SIGMA | ReleaseGroupSpecification | No | No | {"value":"^(SIGMA)$"} |
| SMURF | ReleaseGroupSpecification | No | No | {"value":"^(SMURF)$"} |
| SPiRiT | ReleaseGroupSpecification | No | No | {"value":"^(SPiRiT)$"} |
| TEPES | ReleaseGroupSpecification | No | No | {"value":"^(TEPES)$"} |
| TVSmash | ReleaseGroupSpecification | No | No | {"value":"^(TVSmash)$"} |
| WELP | ReleaseGroupSpecification | No | No | {"value":"^(WELP)$"} |
| XEBEC | ReleaseGroupSpecification | No | No | {"value":"^(XEBEC\|4KBEC\|CEBEX)$"} |
| WEBDL | SourceSpecification | No | No | {"value":3} |
| WEBRIP | SourceSpecification | No | No | {"value":4} |

### WEB Tier 03 (51)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| DRACULA | ReleaseGroupSpecification | No | No | {"value":"^(DRACULA)$"} |
| NINJACENTRAL | ReleaseGroupSpecification | No | No | {"value":"^(NINJACENTRAL)$"} |
| SLiGNOME | ReleaseGroupSpecification | No | No | {"value":"^(SLiGNOME)$"} |
| SwAgLaNdEr | ReleaseGroupSpecification | No | No | {"value":"^(SwAgLaNdEr)$"} |
| T4H | ReleaseGroupSpecification | No | No | {"value":"^(T4H)$"} |
| ViSiON | ReleaseGroupSpecification | No | No | {"value":"^(ViSiON)$"} |
| WEBDL | SourceSpecification | No | No | {"value":3} |
| WEBRIP | SourceSpecification | No | No | {"value":4} |

### WEB Scene (52)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| DEFLATE | ReleaseGroupSpecification | No | No | {"value":"^(DEFLATE)$"} |
| INFLATE | ReleaseGroupSpecification | No | No | {"value":"^(INFLATE)$"} |

## Naming conventions

**Provenance.** The operator sourced these naming conventions from TRaSH Guides.

```json
{
  "renameEpisodes": true,
  "replaceIllegalCharacters": false,
  "colonReplacementFormat": 4,
  "customColonReplacementFormat": "",
  "multiEpisodeStyle": 5,
  "standardEpisodeFormat": "{Series TitleYear} - S{season:00}E{episode:00} - {Episode CleanTitle:90} {[Custom Formats]}{[Quality Full]}{[Mediainfo AudioCodec}{ Mediainfo AudioChannels]}{[MediaInfo VideoDynamicRangeType]}{[Mediainfo VideoCodec]}{-Release Group}",
  "dailyEpisodeFormat": "{Series TitleYear} - {Air-Date} - {Episode CleanTitle} [{Custom Formats }{Quality Full}]{[MediaInfo VideoDynamicRangeType]}{[Mediainfo AudioCodec}{ Mediainfo AudioChannels]}{[MediaInfo VideoCodec]}{-Release Group}",
  "animeEpisodeFormat": "{Series TitleYear} - S{season:00}E{episode:00} - {absolute:000} - {Episode CleanTitle:90} {[Custom Formats]}{[Quality Full]}{[Mediainfo AudioCodec}{ Mediainfo AudioChannels]}{MediaInfo AudioLanguages}{[MediaInfo VideoDynamicRangeType]}[{Mediainfo VideoCodec }{MediaInfo VideoBitDepth}bit]{-Release Group}",
  "seriesFolderFormat": "{Series TitleYear} {tvdb-{TvdbId}}",
  "seasonFolderFormat": "Season {season:00}",
  "specialsFolderFormat": "Specials",
  "id": 1
}
```

## Media management

```json
{
  "autoUnmonitorPreviouslyDownloadedEpisodes": true,
  "recycleBin": "",
  "recycleBinCleanupDays": 7,
  "downloadPropersAndRepacks": "doNotPrefer",
  "createEmptySeriesFolders": true,
  "deleteEmptyFolders": true,
  "fileDate": "none",
  "rescanAfterRefresh": "always",
  "setPermissionsLinux": false,
  "chmodFolder": "755",
  "chownGroup": "",
  "episodeTitleRequired": "always",
  "skipFreeSpaceCheckWhenImporting": false,
  "minimumFreeSpaceWhenImporting": 100,
  "copyUsingHardlinks": true,
  "useScriptImport": false,
  "scriptImportPath": "",
  "importExtraFiles": true,
  "extraFileExtensions": "srt",
  "enableMediaInfo": true,
  "id": 1
}
```

## Download handling and import settings

```json
{
  "downloadClientWorkingFolders": "_UNPACK_|_FAILED_",
  "enableCompletedDownloadHandling": true,
  "autoRedownloadFailed": true,
  "autoRedownloadFailedFromInteractiveSearch": true,
  "id": 1
}
```

## Languages

Language IDs recognized by this application. Profile settings and language custom-format rules show the configured policy.

| ID | Language |
| --- | --- |
| -2 | Original |
| 0 | Unknown |
| 26 | Arabic |
| 41 | Bosnian |
| 28 | Bulgarian |
| 38 | Catalan |
| 10 | Chinese |
| 39 | Croatian |
| 25 | Czech |
| 6 | Danish |
| 7 | Dutch |
| 1 | English |
| 42 | Estonian |
| 16 | Finnish |
| 19 | Flemish |
| 2 | French |
| 4 | German |
| 20 | Greek |
| 23 | Hebrew |
| 27 | Hindi |
| 22 | Hungarian |
| 9 | Icelandic |
| 44 | Indonesian |
| 5 | Italian |
| 8 | Japanese |
| 21 | Korean |
| 36 | Latvian |
| 24 | Lithuanian |
| 45 | Macedonian |
| 29 | Malayalam |
| 15 | Norwegian |
| 37 | Persian |
| 12 | Polish |
| 18 | Portuguese |
| 33 | Portuguese (Brazil) |
| 35 | Romanian |
| 11 | Russian |
| 40 | Serbian |
| 31 | Slovak |
| 46 | Slovenian |
| 3 | Spanish |
| 34 | Spanish (Latino) |
| 14 | Swedish |
| 43 | Tamil |
| 32 | Thai |
| 17 | Turkish |
| 30 | Ukrainian |
| 13 | Vietnamese |

## Download clients

### qBittorrent

```json
{
  "id": 2,
  "name": "qBittorrent",
  "implementation": "QBittorrent",
  "protocol": "torrent",
  "enable": true,
  "priority": 25,
  "removeCompletedDownloads": true,
  "removeFailedDownloads": true,
  "tags": [],
  "fields": {
    "host": "[host-1]",
    "port": 8090,
    "useSsl": false,
    "urlBase": null,
    "apiKey": "—",
    "username": "[REDACTED]",
    "password": "[REDACTED]",
    "tvCategory": "tv",
    "recentTvPriority": 0,
    "olderTvPriority": 0,
    "initialState": 0
  }
}
```

### SABnzbd

```json
{
  "id": 1,
  "name": "SABnzbd",
  "implementation": "Sabnzbd",
  "protocol": "usenet",
  "enable": true,
  "priority": 25,
  "removeCompletedDownloads": true,
  "removeFailedDownloads": true,
  "tags": [],
  "fields": {
    "host": "[host-1]",
    "port": 8080,
    "useSsl": false,
    "urlBase": null,
    "apiKey": "[REDACTED]",
    "username": "[REDACTED]",
    "password": "[REDACTED]",
    "tvCategory": "tv",
    "recentTvPriority": -100,
    "olderTvPriority": -100
  }
}
```


## Remote path mappings

No records returned.

Host and path aliases are consistent within this inventory. Recognizable library suffixes are retained where possible. Download-client credentials are redacted.
