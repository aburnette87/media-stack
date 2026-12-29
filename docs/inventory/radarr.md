# Radarr inventory

Read-only snapshot taken 2026-12-25 23:45 UTC. Connection settings are in the ignored local environment file.

## Connectivity

| Check | Result |
| --- | --- |
| Application endpoint | `RADARR_URL` |
| API key | Present locally |
| Ping | HTTP 200 |
| API system status | HTTP 200 |
| Application version | 6.4.4.10685 |

## Root folders

| ID | Library root | Accessible | Free bytes | Unmapped folders |
| --- | --- | --- | --- | --- |
| 12 | [path-1][private path] | Yes | 5199875670016 | 0 |
| 13 | [path-2][private path] | Yes | 5199875670016 | 0 |
| 14 | [path-3][private path] | Yes | 5199875670016 | 0 |
| 17 | [path-4][private path] | Yes | 5199875670016 | 0 |
| 18 | [path-5][private path] | Yes | 5199875670016 | 0 |
| 19 | [path-6][private path] | Yes | 5199875670016 | 0 |

## Quality profiles

**Operator usage.** Profiles beginning with `z` are unused defaults, with one exception. Use `zAny` only if the following four profiles collectively produce zero matches:

- `1Remux + WEB 2160p`
- `2Remux + WEB 1080p`
- `3UHD Bluray + WEB`
- `4HD Bluray + WEB`

10 quality profiles. Quality order is the order returned by the API.

### zAny

| Profile ID | Upgrades allowed | Cutoff | Minimum format score | Cutoff format score | Minimum upgrade format score | Profile language |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | No | Bluray-480p (20) | 0 | 0 | 1 | English (1) |

Quality order

| Position | Quality or group | ID | Allowed | Group members in order |
| --- | --- | --- | --- | --- |
| 1 | Unknown | 0 | No | — |
| 2 | Raw-HD | 10 | No | — |
| 3 | BR-DISK | 22 | Yes | — |
| 4 | WORKPRINT | 24 | Yes | — |
| 5 | CAM | 25 | Yes | — |
| 6 | TELESYNC | 26 | Yes | — |
| 7 | TELECINE | 27 | Yes | — |
| 8 | REGIONAL | 29 | Yes | — |
| 9 | DVDSCR | 28 | Yes | — |
| 10 | SDTV | 1 | Yes | — |
| 11 | DVD | 2 | Yes | — |
| 12 | DVD-R | 23 | Yes | — |
| 13 | WEB 480p | 1000 | Yes | WEBDL-480p [allowed], WEBRip-480p [allowed] |
| 14 | Bluray-480p | 20 | Yes | — |
| 15 | Bluray-576p | 21 | Yes | — |
| 16 | HDTV-720p | 4 | Yes | — |
| 17 | WEB 720p | 1001 | Yes | WEBDL-720p [allowed], WEBRip-720p [allowed] |
| 18 | Bluray-720p | 6 | Yes | — |
| 19 | HDTV-1080p | 9 | Yes | — |
| 20 | WEB 1080p | 1002 | Yes | WEBDL-1080p [allowed], WEBRip-1080p [allowed] |
| 21 | Bluray-1080p | 7 | Yes | — |
| 22 | Remux-1080p | 30 | Yes | — |
| 23 | HDTV-2160p | 16 | Yes | — |
| 24 | WEB 2160p | 1003 | Yes | WEBDL-2160p [allowed], WEBRip-2160p [allowed] |
| 25 | Bluray-2160p | 19 | Yes | — |
| 26 | Remux-2160p | 31 | Yes | — |

Configured zero-score format IDs (82) — 87, 86, 85, 83, 82, 81, 80, 79, 78, 77, 76, 75, 74, 73, 72, 71, 70, 69, 68, 67, 66, 64, 63, 62, 61, 60, 59, 55, 54, 53, 52, 51, 50, 49, 48, 47, 46, 45, 44, 43, 42, 41, 40, 39, 38, 37, 36, 35, 34, 33, 32, 31, 30, 29, 28, 27, 26, 25, 24, 23, 22, 21, 20, 19, 18, 17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1.

### zSD

| Profile ID | Upgrades allowed | Cutoff | Minimum format score | Cutoff format score | Minimum upgrade format score | Profile language |
| --- | --- | --- | --- | --- | --- | --- |
| 2 | No | Bluray-480p (20) | 0 | 0 | 1 | English (1) |

Quality order

| Position | Quality or group | ID | Allowed | Group members in order |
| --- | --- | --- | --- | --- |
| 1 | Unknown | 0 | No | — |
| 2 | WORKPRINT | 24 | Yes | — |
| 3 | CAM | 25 | Yes | — |
| 4 | TELESYNC | 26 | Yes | — |
| 5 | TELECINE | 27 | Yes | — |
| 6 | REGIONAL | 29 | Yes | — |
| 7 | DVDSCR | 28 | Yes | — |
| 8 | SDTV | 1 | Yes | — |
| 9 | DVD | 2 | Yes | — |
| 10 | DVD-R | 23 | No | — |
| 11 | WEB 480p | 1000 | Yes | WEBDL-480p [allowed], WEBRip-480p [allowed] |
| 12 | Bluray-480p | 20 | Yes | — |
| 13 | Bluray-576p | 21 | Yes | — |
| 14 | HDTV-720p | 4 | No | — |
| 15 | WEB 720p | 1001 | No | WEBDL-720p [disabled], WEBRip-720p [disabled] |
| 16 | Bluray-720p | 6 | No | — |
| 17 | HDTV-1080p | 9 | No | — |
| 18 | WEB 1080p | 1002 | No | WEBDL-1080p [disabled], WEBRip-1080p [disabled] |
| 19 | Bluray-1080p | 7 | No | — |
| 20 | Remux-1080p | 30 | No | — |
| 21 | HDTV-2160p | 16 | No | — |
| 22 | WEB 2160p | 1003 | No | WEBDL-2160p [disabled], WEBRip-2160p [disabled] |
| 23 | Bluray-2160p | 19 | No | — |
| 24 | Remux-2160p | 31 | No | — |
| 25 | BR-DISK | 22 | No | — |
| 26 | Raw-HD | 10 | No | — |

Configured zero-score format IDs (82) — 87, 86, 85, 83, 82, 81, 80, 79, 78, 77, 76, 75, 74, 73, 72, 71, 70, 69, 68, 67, 66, 64, 63, 62, 61, 60, 59, 55, 54, 53, 52, 51, 50, 49, 48, 47, 46, 45, 44, 43, 42, 41, 40, 39, 38, 37, 36, 35, 34, 33, 32, 31, 30, 29, 28, 27, 26, 25, 24, 23, 22, 21, 20, 19, 18, 17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1.

### zHD-720p

| Profile ID | Upgrades allowed | Cutoff | Minimum format score | Cutoff format score | Minimum upgrade format score | Profile language |
| --- | --- | --- | --- | --- | --- | --- |
| 3 | No | Bluray-720p (6) | 0 | 0 | 1 | English (1) |

Quality order

| Position | Quality or group | ID | Allowed | Group members in order |
| --- | --- | --- | --- | --- |
| 1 | Unknown | 0 | No | — |
| 2 | WORKPRINT | 24 | No | — |
| 3 | CAM | 25 | No | — |
| 4 | TELESYNC | 26 | No | — |
| 5 | TELECINE | 27 | No | — |
| 6 | REGIONAL | 29 | No | — |
| 7 | DVDSCR | 28 | No | — |
| 8 | SDTV | 1 | No | — |
| 9 | DVD | 2 | No | — |
| 10 | DVD-R | 23 | No | — |
| 11 | WEB 480p | 1000 | No | WEBDL-480p [disabled], WEBRip-480p [disabled] |
| 12 | Bluray-480p | 20 | No | — |
| 13 | Bluray-576p | 21 | No | — |
| 14 | HDTV-720p | 4 | Yes | — |
| 15 | WEB 720p | 1001 | Yes | WEBDL-720p [allowed], WEBRip-720p [allowed] |
| 16 | Bluray-720p | 6 | Yes | — |
| 17 | HDTV-1080p | 9 | No | — |
| 18 | WEB 1080p | 1002 | No | WEBDL-1080p [disabled], WEBRip-1080p [disabled] |
| 19 | Bluray-1080p | 7 | No | — |
| 20 | Remux-1080p | 30 | No | — |
| 21 | HDTV-2160p | 16 | No | — |
| 22 | WEB 2160p | 1003 | No | WEBDL-2160p [disabled], WEBRip-2160p [disabled] |
| 23 | Bluray-2160p | 19 | No | — |
| 24 | Remux-2160p | 31 | No | — |
| 25 | BR-DISK | 22 | No | — |
| 26 | Raw-HD | 10 | No | — |

Configured zero-score format IDs (82) — 87, 86, 85, 83, 82, 81, 80, 79, 78, 77, 76, 75, 74, 73, 72, 71, 70, 69, 68, 67, 66, 64, 63, 62, 61, 60, 59, 55, 54, 53, 52, 51, 50, 49, 48, 47, 46, 45, 44, 43, 42, 41, 40, 39, 38, 37, 36, 35, 34, 33, 32, 31, 30, 29, 28, 27, 26, 25, 24, 23, 22, 21, 20, 19, 18, 17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1.

### zHD-1080p

| Profile ID | Upgrades allowed | Cutoff | Minimum format score | Cutoff format score | Minimum upgrade format score | Profile language |
| --- | --- | --- | --- | --- | --- | --- |
| 4 | No | Bluray-1080p (7) | 0 | 0 | 1 | English (1) |

Quality order

| Position | Quality or group | ID | Allowed | Group members in order |
| --- | --- | --- | --- | --- |
| 1 | Unknown | 0 | No | — |
| 2 | WORKPRINT | 24 | No | — |
| 3 | CAM | 25 | No | — |
| 4 | TELESYNC | 26 | No | — |
| 5 | TELECINE | 27 | No | — |
| 6 | REGIONAL | 29 | No | — |
| 7 | DVDSCR | 28 | No | — |
| 8 | SDTV | 1 | No | — |
| 9 | DVD | 2 | No | — |
| 10 | DVD-R | 23 | No | — |
| 11 | WEB 480p | 1000 | No | WEBDL-480p [disabled], WEBRip-480p [disabled] |
| 12 | Bluray-480p | 20 | No | — |
| 13 | Bluray-576p | 21 | No | — |
| 14 | HDTV-720p | 4 | No | — |
| 15 | WEB 720p | 1001 | No | WEBDL-720p [disabled], WEBRip-720p [disabled] |
| 16 | Bluray-720p | 6 | No | — |
| 17 | HDTV-1080p | 9 | Yes | — |
| 18 | WEB 1080p | 1002 | Yes | WEBDL-1080p [allowed], WEBRip-1080p [allowed] |
| 19 | Bluray-1080p | 7 | Yes | — |
| 20 | Remux-1080p | 30 | Yes | — |
| 21 | HDTV-2160p | 16 | No | — |
| 22 | WEB 2160p | 1003 | No | WEBDL-2160p [disabled], WEBRip-2160p [disabled] |
| 23 | Bluray-2160p | 19 | No | — |
| 24 | Remux-2160p | 31 | No | — |
| 25 | BR-DISK | 22 | No | — |
| 26 | Raw-HD | 10 | No | — |

Configured zero-score format IDs (82) — 87, 86, 85, 83, 82, 81, 80, 79, 78, 77, 76, 75, 74, 73, 72, 71, 70, 69, 68, 67, 66, 64, 63, 62, 61, 60, 59, 55, 54, 53, 52, 51, 50, 49, 48, 47, 46, 45, 44, 43, 42, 41, 40, 39, 38, 37, 36, 35, 34, 33, 32, 31, 30, 29, 28, 27, 26, 25, 24, 23, 22, 21, 20, 19, 18, 17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1.

### zUltra-HD

| Profile ID | Upgrades allowed | Cutoff | Minimum format score | Cutoff format score | Minimum upgrade format score | Profile language |
| --- | --- | --- | --- | --- | --- | --- |
| 5 | No | Remux-2160p (31) | 0 | 0 | 1 | English (1) |

Quality order

| Position | Quality or group | ID | Allowed | Group members in order |
| --- | --- | --- | --- | --- |
| 1 | Unknown | 0 | No | — |
| 2 | WORKPRINT | 24 | No | — |
| 3 | CAM | 25 | No | — |
| 4 | TELESYNC | 26 | No | — |
| 5 | TELECINE | 27 | No | — |
| 6 | REGIONAL | 29 | No | — |
| 7 | DVDSCR | 28 | No | — |
| 8 | SDTV | 1 | No | — |
| 9 | DVD | 2 | No | — |
| 10 | DVD-R | 23 | No | — |
| 11 | WEB 480p | 1000 | No | WEBDL-480p [disabled], WEBRip-480p [disabled] |
| 12 | Bluray-480p | 20 | No | — |
| 13 | Bluray-576p | 21 | No | — |
| 14 | HDTV-720p | 4 | No | — |
| 15 | WEB 720p | 1001 | No | WEBDL-720p [disabled], WEBRip-720p [disabled] |
| 16 | Bluray-720p | 6 | No | — |
| 17 | HDTV-1080p | 9 | No | — |
| 18 | WEB 1080p | 1002 | No | WEBDL-1080p [disabled], WEBRip-1080p [disabled] |
| 19 | Bluray-1080p | 7 | No | — |
| 20 | Remux-1080p | 30 | No | — |
| 21 | BR-DISK | 22 | No | — |
| 22 | Raw-HD | 10 | No | — |
| 23 | HDTV-2160p | 16 | Yes | — |
| 24 | WEB 2160p | 1003 | Yes | WEBDL-2160p [allowed], WEBRip-2160p [allowed] |
| 25 | Bluray-2160p | 19 | Yes | — |
| 26 | Remux-2160p | 31 | Yes | — |

Configured zero-score format IDs (82) — 87, 86, 85, 83, 82, 81, 80, 79, 78, 77, 76, 75, 74, 73, 72, 71, 70, 69, 68, 67, 66, 64, 63, 62, 61, 60, 59, 55, 54, 53, 52, 51, 50, 49, 48, 47, 46, 45, 44, 43, 42, 41, 40, 39, 38, 37, 36, 35, 34, 33, 32, 31, 30, 29, 28, 27, 26, 25, 24, 23, 22, 21, 20, 19, 18, 17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1.

### zHD - 720p/1080p

| Profile ID | Upgrades allowed | Cutoff | Minimum format score | Cutoff format score | Minimum upgrade format score | Profile language |
| --- | --- | --- | --- | --- | --- | --- |
| 6 | No | Bluray-720p (6) | 0 | 0 | 1 | English (1) |

Quality order

| Position | Quality or group | ID | Allowed | Group members in order |
| --- | --- | --- | --- | --- |
| 1 | Unknown | 0 | No | — |
| 2 | WORKPRINT | 24 | No | — |
| 3 | CAM | 25 | No | — |
| 4 | TELESYNC | 26 | No | — |
| 5 | TELECINE | 27 | No | — |
| 6 | REGIONAL | 29 | No | — |
| 7 | DVDSCR | 28 | No | — |
| 8 | SDTV | 1 | No | — |
| 9 | DVD | 2 | No | — |
| 10 | DVD-R | 23 | No | — |
| 11 | WEB 480p | 1000 | No | WEBDL-480p [disabled], WEBRip-480p [disabled] |
| 12 | Bluray-480p | 20 | No | — |
| 13 | Bluray-576p | 21 | No | — |
| 14 | HDTV-720p | 4 | Yes | — |
| 15 | WEB 720p | 1001 | Yes | WEBDL-720p [allowed], WEBRip-720p [allowed] |
| 16 | Bluray-720p | 6 | Yes | — |
| 17 | HDTV-1080p | 9 | Yes | — |
| 18 | WEB 1080p | 1002 | Yes | WEBDL-1080p [allowed], WEBRip-1080p [allowed] |
| 19 | Bluray-1080p | 7 | Yes | — |
| 20 | Remux-1080p | 30 | Yes | — |
| 21 | HDTV-2160p | 16 | No | — |
| 22 | WEB 2160p | 1003 | No | WEBDL-2160p [disabled], WEBRip-2160p [disabled] |
| 23 | Bluray-2160p | 19 | No | — |
| 24 | Remux-2160p | 31 | No | — |
| 25 | BR-DISK | 22 | No | — |
| 26 | Raw-HD | 10 | No | — |

Configured zero-score format IDs (82) — 87, 86, 85, 83, 82, 81, 80, 79, 78, 77, 76, 75, 74, 73, 72, 71, 70, 69, 68, 67, 66, 64, 63, 62, 61, 60, 59, 55, 54, 53, 52, 51, 50, 49, 48, 47, 46, 45, 44, 43, 42, 41, 40, 39, 38, 37, 36, 35, 34, 33, 32, 31, 30, 29, 28, 27, 26, 25, 24, 23, 22, 21, 20, 19, 18, 17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1.

### 1Remux + WEB 2160p

| Profile ID | Upgrades allowed | Cutoff | Minimum format score | Cutoff format score | Minimum upgrade format score | Profile language |
| --- | --- | --- | --- | --- | --- | --- |
| 7 | Yes | Bluray-1080p (7) | 0 | 10000 | 1 | Any (-1) |

Quality order

| Position | Quality or group | ID | Allowed | Group members in order |
| --- | --- | --- | --- | --- |
| 1 | Unknown | 0 | No | — |
| 2 | WORKPRINT | 24 | No | — |
| 3 | CAM | 25 | No | — |
| 4 | TELESYNC | 26 | No | — |
| 5 | TELECINE | 27 | No | — |
| 6 | REGIONAL | 29 | No | — |
| 7 | DVDSCR | 28 | No | — |
| 8 | SDTV | 1 | No | — |
| 9 | DVD | 2 | No | — |
| 10 | DVD-R | 23 | No | — |
| 11 | WEB 480p | 1000 | No | WEBDL-480p [disabled], WEBRip-480p [disabled] |
| 12 | Bluray-480p | 20 | No | — |
| 13 | Bluray-576p | 21 | No | — |
| 14 | HDTV-720p | 4 | No | — |
| 15 | WEB 720p | 1001 | No | WEBDL-720p [disabled], WEBRip-720p [disabled] |
| 16 | Bluray-720p | 6 | No | — |
| 17 | HDTV-1080p | 9 | Yes | — |
| 18 | WEB 1080p | 1002 | Yes | WEBDL-1080p [allowed], WEBRip-1080p [allowed] |
| 19 | Bluray-1080p | 7 | Yes | — |
| 20 | Remux-1080p | 30 | Yes | — |
| 21 | HDTV-2160p | 16 | No | — |
| 22 | Bluray-2160p | 19 | No | — |
| 23 | BR-DISK | 22 | No | — |
| 24 | Raw-HD | 10 | No | — |
| 25 | WEB 2160p | 1003 | Yes | WEBDL-2160p [allowed], WEBRip-2160p [allowed] |
| 26 | Remux-2160p | 31 | Yes | — |

Nonzero custom-format scores

| Format ID | Custom format | Score |
| --- | --- | --- |
| 87 | Language: English + Original | 10 |
| 86 | Language: Prefer English | 10 |
| 85 | Language: Not Original or English | -10000 |
| 83 | Language: Not Original | -10000 |
| 80 | BCORE | 15 |
| 79 | CRiT | 20 |
| 73 | MA | 20 |
| 61 | DV (WEBDL) | -10000 |
| 60 | DV HDR10+ Boost | 100 |
| 59 | HDR10+ Boost | 901 |
| 1 | TrueHD ATMOS | 5000 |
| 2 | DTS X | 4500 |
| 3 | ATMOS (undefined) | 3000 |
| 4 | DD+ ATMOS | 3000 |
| 5 | TrueHD | 2750 |
| 6 | DTS-HD MA | 2500 |
| 7 | FLAC | 2250 |
| 8 | PCM | 2250 |
| 9 | DTS-HD HRA | 2000 |
| 10 | DD+ | 1750 |
| 11 | DTS-ES | 1500 |
| 12 | DTS | 1250 |
| 13 | AAC | 1000 |
| 14 | DD | 750 |
| 15 | DV HDR10+ | 1500 |
| 16 | DV HDR10 | 1500 |
| 17 | DV | 1500 |
| 18 | DV HLG | 1500 |
| 19 | DV SDR | 1500 |
| 20 | HDR10+ | 600 |
| 21 | HDR10 | 500 |
| 22 | HDR | 500 |
| 23 | HDR (undefined) | 500 |
| 24 | PQ | 500 |
| 25 | HLG | 500 |
| 26 | Hybrid | 100 |
| 27 | Remaster | 25 |
| 28 | 4K Remaster | 25 |
| 29 | Criterion Collection | 25 |
| 30 | Masters of Cinema | 25 |
| 31 | Vinegar Syndrome | 25 |
| 32 | Special Edition | 125 |
| 33 | IMAX | 800 |
| 34 | IMAX Enhanced | 800 |
| 35 | Remux Tier 01 | 1950 |
| 36 | Remux Tier 02 | 1900 |
| 37 | Remux Tier 03 | 1850 |
| 38 | WEB Tier 01 | 1700 |
| 39 | WEB Tier 02 | 1650 |
| 40 | WEB Tier 03 | 1600 |
| 41 | Repack/Proper | 5 |
| 42 | Repack2 | 6 |
| 43 | BR-DISK | -10000 |
| 44 | LQ | -10000 |
| 45 | LQ (Release Title) | -10000 |
| 47 | 3D | -10000 |
| 48 | Upscaled | -10000 |
| 49 | Extras | -10000 |
| 50 | Bad Dual Groups | -10000 |
| 51 | EVO (no WEBDL) | -10000 |
| 52 | No-RlsGroup | -10000 |
| 54 | Retags | -10000 |
| 55 | Scene | -10000 |

Configured zero-score format IDs (19) — 82, 81, 78, 77, 76, 75, 74, 72, 71, 70, 69, 68, 67, 66, 64, 63, 62, 46, 53.

### 2Remux + WEB 1080p

| Profile ID | Upgrades allowed | Cutoff | Minimum format score | Cutoff format score | Minimum upgrade format score | Profile language |
| --- | --- | --- | --- | --- | --- | --- |
| 8 | Yes | Remux-1080p (30) | 0 | 10000 | 1 | Any (-1) |

Quality order

| Position | Quality or group | ID | Allowed | Group members in order |
| --- | --- | --- | --- | --- |
| 1 | Unknown | 0 | No | — |
| 2 | WORKPRINT | 24 | No | — |
| 3 | CAM | 25 | No | — |
| 4 | TELESYNC | 26 | No | — |
| 5 | TELECINE | 27 | No | — |
| 6 | REGIONAL | 29 | No | — |
| 7 | DVDSCR | 28 | No | — |
| 8 | SDTV | 1 | No | — |
| 9 | DVD | 2 | No | — |
| 10 | DVD-R | 23 | No | — |
| 11 | WEB 480p | 1000 | No | WEBDL-480p [disabled], WEBRip-480p [disabled] |
| 12 | Bluray-480p | 20 | No | — |
| 13 | Bluray-576p | 21 | No | — |
| 14 | HDTV-720p | 4 | No | — |
| 15 | WEB 720p | 1001 | No | WEBDL-720p [disabled], WEBRip-720p [disabled] |
| 16 | Bluray-720p | 6 | No | — |
| 17 | HDTV-1080p | 9 | No | — |
| 18 | Bluray-1080p | 7 | No | — |
| 19 | HDTV-2160p | 16 | No | — |
| 20 | WEB 2160p | 1003 | No | WEBDL-2160p [disabled], WEBRip-2160p [disabled] |
| 21 | Bluray-2160p | 19 | No | — |
| 22 | Remux-2160p | 31 | No | — |
| 23 | BR-DISK | 22 | No | — |
| 24 | Raw-HD | 10 | No | — |
| 25 | WEB 1080p | 1002 | Yes | WEBDL-1080p [allowed], WEBRip-1080p [allowed] |
| 26 | Remux-1080p | 30 | Yes | — |

Nonzero custom-format scores

| Format ID | Custom format | Score |
| --- | --- | --- |
| 87 | Language: English + Original | 10 |
| 86 | Language: Prefer English | 10 |
| 85 | Language: Not Original or English | -10000 |
| 83 | Language: Not Original | -10000 |
| 80 | BCORE | 15 |
| 79 | CRiT | 20 |
| 73 | MA | 20 |
| 1 | TrueHD ATMOS | 5000 |
| 2 | DTS X | 4500 |
| 3 | ATMOS (undefined) | 3000 |
| 4 | DD+ ATMOS | 3000 |
| 5 | TrueHD | 2750 |
| 6 | DTS-HD MA | 2500 |
| 7 | FLAC | 2250 |
| 9 | DTS-HD HRA | 2000 |
| 10 | DD+ | 1750 |
| 11 | DTS-ES | 1500 |
| 12 | DTS | 1250 |
| 13 | AAC | 1000 |
| 14 | DD | 750 |
| 26 | Hybrid | 100 |
| 27 | Remaster | 25 |
| 28 | 4K Remaster | 25 |
| 29 | Criterion Collection | 25 |
| 30 | Masters of Cinema | 25 |
| 31 | Vinegar Syndrome | 25 |
| 32 | Special Edition | 125 |
| 33 | IMAX | 800 |
| 34 | IMAX Enhanced | 800 |
| 35 | Remux Tier 01 | 1950 |
| 36 | Remux Tier 02 | 1900 |
| 37 | Remux Tier 03 | 1850 |
| 38 | WEB Tier 01 | 1700 |
| 39 | WEB Tier 02 | 1650 |
| 40 | WEB Tier 03 | 1600 |
| 41 | Repack/Proper | 5 |
| 42 | Repack2 | 6 |
| 43 | BR-DISK | -10000 |
| 44 | LQ | -10000 |
| 45 | LQ (Release Title) | -10000 |
| 47 | 3D | -10000 |
| 49 | Extras | -10000 |
| 50 | Bad Dual Groups | -10000 |
| 51 | EVO (no WEBDL) | -10000 |
| 52 | No-RlsGroup | -10000 |
| 53 | Obfuscated | -10000 |
| 54 | Retags | -10000 |
| 55 | Scene | -10000 |

Configured zero-score format IDs (34) — 82, 81, 78, 77, 76, 75, 74, 72, 71, 70, 69, 68, 67, 66, 64, 63, 62, 61, 60, 59, 8, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 46, 48.

### 3UHD Bluray + WEB

| Profile ID | Upgrades allowed | Cutoff | Minimum format score | Cutoff format score | Minimum upgrade format score | Profile language |
| --- | --- | --- | --- | --- | --- | --- |
| 9 | Yes | Bluray-1080p (7) | 0 | 10000 | 1 | Any (-1) |

Quality order

| Position | Quality or group | ID | Allowed | Group members in order |
| --- | --- | --- | --- | --- |
| 1 | Unknown | 0 | No | — |
| 2 | WORKPRINT | 24 | No | — |
| 3 | CAM | 25 | No | — |
| 4 | TELESYNC | 26 | No | — |
| 5 | TELECINE | 27 | No | — |
| 6 | REGIONAL | 29 | No | — |
| 7 | DVDSCR | 28 | No | — |
| 8 | SDTV | 1 | No | — |
| 9 | DVD | 2 | No | — |
| 10 | DVD-R | 23 | No | — |
| 11 | WEB 480p | 1000 | No | WEBDL-480p [disabled], WEBRip-480p [disabled] |
| 12 | Bluray-480p | 20 | No | — |
| 13 | Bluray-576p | 21 | No | — |
| 14 | HDTV-720p | 4 | No | — |
| 15 | WEB 720p | 1001 | No | WEBDL-720p [disabled], WEBRip-720p [disabled] |
| 16 | Bluray-720p | 6 | No | — |
| 17 | HDTV-1080p | 9 | Yes | — |
| 18 | WEB 1080p | 1002 | Yes | WEBDL-1080p [allowed], WEBRip-1080p [allowed] |
| 19 | Bluray-1080p | 7 | Yes | — |
| 20 | Remux-1080p | 30 | Yes | — |
| 21 | HDTV-2160p | 16 | No | — |
| 22 | Remux-2160p | 31 | No | — |
| 23 | BR-DISK | 22 | No | — |
| 24 | Raw-HD | 10 | No | — |
| 25 | WEB 2160p | 1003 | Yes | WEBDL-2160p [allowed], WEBRip-2160p [allowed] |
| 26 | Bluray-2160p | 19 | Yes | — |

Nonzero custom-format scores

| Format ID | Custom format | Score |
| --- | --- | --- |
| 87 | Language: English + Original | 10 |
| 86 | Language: Prefer English | 10 |
| 85 | Language: Not Original or English | -10000 |
| 83 | Language: Not Original | -10000 |
| 80 | BCORE | 15 |
| 79 | CRiT | 20 |
| 73 | MA | 20 |
| 64 | UHD Bluray Tier 03 | 1700 |
| 63 | UHD Bluray Tier 02 | 1750 |
| 62 | UHD Bluray Tier 01 | 1800 |
| 61 | DV (WEBDL) | -10000 |
| 60 | DV HDR10+ Boost | 100 |
| 59 | HDR10+ Boost | 901 |
| 1 | TrueHD ATMOS | 5000 |
| 2 | DTS X | 4500 |
| 3 | ATMOS (undefined) | 3000 |
| 4 | DD+ ATMOS | 3000 |
| 5 | TrueHD | 2750 |
| 6 | DTS-HD MA | 2500 |
| 7 | FLAC | 2250 |
| 8 | PCM | 2250 |
| 9 | DTS-HD HRA | 2000 |
| 10 | DD+ | 1750 |
| 11 | DTS-ES | 1500 |
| 12 | DTS | 1250 |
| 13 | AAC | 1000 |
| 14 | DD | 750 |
| 15 | DV HDR10+ | 1500 |
| 16 | DV HDR10 | 1500 |
| 17 | DV | 1500 |
| 18 | DV HLG | 1500 |
| 19 | DV SDR | 1500 |
| 20 | HDR10+ | 600 |
| 21 | HDR10 | 500 |
| 22 | HDR | 500 |
| 23 | HDR (undefined) | 500 |
| 24 | PQ | 500 |
| 25 | HLG | 500 |
| 26 | Hybrid | 100 |
| 27 | Remaster | 25 |
| 28 | 4K Remaster | 25 |
| 29 | Criterion Collection | 25 |
| 30 | Masters of Cinema | 25 |
| 31 | Vinegar Syndrome | 25 |
| 32 | Special Edition | 125 |
| 33 | IMAX | 800 |
| 34 | IMAX Enhanced | 800 |
| 38 | WEB Tier 01 | 1700 |
| 39 | WEB Tier 02 | 1650 |
| 40 | WEB Tier 03 | 1600 |
| 41 | Repack/Proper | 5 |
| 42 | Repack2 | 6 |
| 43 | BR-DISK | -10000 |
| 44 | LQ | -10000 |
| 45 | LQ (Release Title) | -10000 |
| 47 | 3D | -10000 |
| 48 | Upscaled | -10000 |
| 49 | Extras | -10000 |
| 50 | Bad Dual Groups | -10000 |
| 51 | EVO (no WEBDL) | -10000 |
| 52 | No-RlsGroup | -10000 |
| 54 | Retags | -10000 |
| 55 | Scene | -10000 |

Configured zero-score format IDs (19) — 82, 81, 78, 77, 76, 75, 74, 72, 71, 70, 69, 68, 67, 66, 35, 36, 37, 46, 53.

### 4HD Bluray + WEB

| Profile ID | Upgrades allowed | Cutoff | Minimum format score | Cutoff format score | Minimum upgrade format score | Profile language |
| --- | --- | --- | --- | --- | --- | --- |
| 10 | Yes | Bluray-1080p (7) | 0 | 10000 | 1 | Any (-1) |

Quality order

| Position | Quality or group | ID | Allowed | Group members in order |
| --- | --- | --- | --- | --- |
| 1 | Unknown | 0 | No | — |
| 2 | WORKPRINT | 24 | No | — |
| 3 | CAM | 25 | No | — |
| 4 | TELESYNC | 26 | No | — |
| 5 | TELECINE | 27 | No | — |
| 6 | REGIONAL | 29 | No | — |
| 7 | DVDSCR | 28 | No | — |
| 8 | SDTV | 1 | No | — |
| 9 | DVD | 2 | No | — |
| 10 | DVD-R | 23 | No | — |
| 11 | WEB 480p | 1000 | No | WEBDL-480p [disabled], WEBRip-480p [disabled] |
| 12 | Bluray-480p | 20 | No | — |
| 13 | Bluray-576p | 21 | No | — |
| 14 | HDTV-720p | 4 | No | — |
| 15 | WEB 720p | 1001 | No | WEBDL-720p [disabled], WEBRip-720p [disabled] |
| 16 | HDTV-1080p | 9 | No | — |
| 17 | Remux-1080p | 30 | No | — |
| 18 | HDTV-2160p | 16 | No | — |
| 19 | WEB 2160p | 1003 | No | WEBDL-2160p [disabled], WEBRip-2160p [disabled] |
| 20 | Bluray-2160p | 19 | No | — |
| 21 | Remux-2160p | 31 | No | — |
| 22 | BR-DISK | 22 | No | — |
| 23 | Raw-HD | 10 | No | — |
| 24 | Bluray-720p | 6 | Yes | — |
| 25 | WEB 1080p | 1002 | Yes | WEBDL-1080p [allowed], WEBRip-1080p [allowed] |
| 26 | Bluray-1080p | 7 | Yes | — |

Nonzero custom-format scores

| Format ID | Custom format | Score |
| --- | --- | --- |
| 87 | Language: English + Original | 10 |
| 86 | Language: Prefer English | 10 |
| 85 | Language: Not Original or English | -10000 |
| 83 | Language: Not Original | -10000 |
| 80 | BCORE | 15 |
| 79 | CRiT | 20 |
| 73 | MA | 20 |
| 68 | HD Bluray Tier 03 | 1700 |
| 67 | HD Bluray Tier 02 | 1750 |
| 66 | HD Bluray Tier 01 | 1800 |
| 27 | Remaster | 25 |
| 28 | 4K Remaster | 25 |
| 29 | Criterion Collection | 25 |
| 30 | Masters of Cinema | 25 |
| 31 | Vinegar Syndrome | 25 |
| 32 | Special Edition | 125 |
| 33 | IMAX | 800 |
| 34 | IMAX Enhanced | 800 |
| 38 | WEB Tier 01 | 1700 |
| 39 | WEB Tier 02 | 1650 |
| 40 | WEB Tier 03 | 1600 |
| 41 | Repack/Proper | 5 |
| 42 | Repack2 | 6 |
| 43 | BR-DISK | -10000 |
| 44 | LQ | -10000 |
| 45 | LQ (Release Title) | -10000 |
| 47 | 3D | -10000 |
| 49 | Extras | -10000 |
| 50 | Bad Dual Groups | -10000 |
| 51 | EVO (no WEBDL) | -10000 |
| 52 | No-RlsGroup | -10000 |
| 53 | Obfuscated | -10000 |
| 54 | Retags | -10000 |
| 55 | Scene | -10000 |

Configured zero-score format IDs (48) — 82, 81, 78, 77, 76, 75, 74, 72, 71, 70, 69, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 35, 36, 37, 46, 48, 59, 60, 61, 62, 63, 64.

## Quality definitions

**Provenance.** The operator sourced these quality definitions from TRaSH Guides.

| ID | Quality | Minimum | Preferred | Maximum | API units |
| --- | --- | --- | --- | --- | --- |
| 1 | Unknown | 0 | 95 | 100 | MB/min |
| 2 | WORKPRINT | 0 | 95 | 100 | MB/min |
| 3 | CAM | 0 | 95 | 100 | MB/min |
| 4 | TELESYNC | 0 | 95 | 100 | MB/min |
| 5 | TELECINE | 0 | 95 | 100 | MB/min |
| 6 | REGIONAL | 0 | 95 | 100 | MB/min |
| 7 | DVDSCR | 0 | 95 | 100 | MB/min |
| 8 | SDTV | 0 | 95 | 100 | MB/min |
| 9 | DVD | 0 | 95 | 100 | MB/min |
| 10 | DVD-R | 0 | 95 | 100 | MB/min |
| 11 | WEBDL-480p | 0 | 95 | 100 | MB/min |
| 12 | WEBRip-480p | 0 | 95 | 100 | MB/min |
| 13 | Bluray-480p | 0 | 95 | 100 | MB/min |
| 14 | Bluray-576p | 0 | 95 | 100 | MB/min |
| 15 | HDTV-720p | 17.1 | 1999 | — | MB/min |
| 16 | WEBDL-720p | 12.5 | 1999 | — | MB/min |
| 17 | WEBRip-720p | 12.5 | 1999 | — | MB/min |
| 18 | Bluray-720p | 25.7 | 1999 | — | MB/min |
| 19 | HDTV-1080p | 33.8 | 1999 | — | MB/min |
| 20 | WEBDL-1080p | 12.5 | 1999 | — | MB/min |
| 21 | WEBRip-1080p | 12.5 | 1999 | — | MB/min |
| 22 | Bluray-1080p | 50.8 | 1999 | — | MB/min |
| 23 | Remux-1080p | 102 | 1999 | — | MB/min |
| 24 | HDTV-2160p | 85 | 1999 | — | MB/min |
| 25 | WEBDL-2160p | 34.5 | 1999 | — | MB/min |
| 26 | WEBRip-2160p | 34.5 | 1999 | — | MB/min |
| 27 | Bluray-2160p | 102 | 1999 | — | MB/min |
| 28 | Remux-2160p | 187.4 | — | — | MB/min |
| 29 | BR-DISK | 0 | — | — | MB/min |
| 30 | Raw-HD | 0 | — | — | MB/min |

## Custom formats

**Provenance.** The operator sourced these custom formats from TRaSH Guides.

82 custom formats. Scoring is assigned in the quality profiles.

### TrueHD ATMOS (1)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| TrueHD | ReleaseTitleSpecification | Yes | No | {"value":"True[ .-]?HD\|W4NK3R\|HQMUX"} |
| ATMOS | ReleaseTitleSpecification | Yes | No | {"value":"\\b(ATMOS\|CtrlHD\|W4NK3R\|DON)(\\b\|\\d)"} |
| Not Basic Dolby Digital | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bDD[^a-z+]\|(?&lt;!e)ac3"} |
| Not Dolby Digital Plus  | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bDD[P+]\|\\b(e[-_. ]?ac3)\\b"} |
| Not DTS | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bDTS(\\b\|\\d)"} |
| Not DTS X | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(dts[-_. ]?x)\\b(?!\\d)"} |
| Not FLAC | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bFLAC(\\b\|\\d)"} |

### DTS X (2)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| DTS X | ReleaseTitleSpecification | Yes | No | {"value":"\\b(dts[-_. ]?x)\\b(?!\\d)"} |
| Not Basic DTS | ReleaseTitleSpecification | Yes | Yes | {"value":"DTS[ .]?[1-9]"} |
| Not Basic Dolby Digital | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bDD[^a-z+]\|(?&lt;!e)ac3"} |
| Not Dolby Digital Plus | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bDD[P+]\|\\b(e[-_. ]?ac3)\\b"} |
| Not TrueHD/ATMOS | ReleaseTitleSpecification | Yes | Yes | {"value":"True[ .-]?HD\|\\bATMOS(\\b\|\\d)"} |
| Not FLAC | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bFLAC(\\b\|\\d)"} |
| Not AAC | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bAAC(\\b\|\\d)"} |
| Not PCM | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(l?)PCM(\\b\|\\d)"} |

### ATMOS (undefined) (3)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| ATMOS | ReleaseTitleSpecification | Yes | No | {"value":"\\bATMOS(\\b\|\\d)"} |
| Not AAC | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bAAC(\\b\|\\d)"} |
| Not Basic Dolby Digital  | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bDD[^a-z+]\|(?&lt;!e)ac3"} |
| Not Dolby Digital Plus | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bDD[P+]\|\\b(e[-_. ]?ac3)\\b"} |
| Not DTS | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bDTS(\\b\|\\d)"} |
| Not FLAC | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bFLAC(\\b\|\\d)"} |
| Not PCM | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(l?)PCM(\\b\|\\d)"} |
| Not RlsGrp (Atmos Only) | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(W4NK3R\|HQMUX)\\b"} |
| Not TrueHD | ReleaseTitleSpecification | Yes | Yes | {"value":"True[ .-]?HD"} |

### DD+ ATMOS (4)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Dolby Digital Plus | ReleaseTitleSpecification | Yes | No | {"value":"\\bDD[P+]\|\\b(e[-_. ]?ac3)\\b"} |
| ATMOS | ReleaseTitleSpecification | Yes | No | {"value":"\\b(ATMOS\|DDPA)(\\b\|\\d)"} |
| Not TrueHD | ReleaseTitleSpecification | Yes | Yes | {"value":"True[ .-]?HD"} |
| Not DTS | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bDTS(\\b\|\\d)"} |
| Not Basic Dolby Digital  | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bDD[^a-z+]\|(?&lt;!e)ac3"} |
| Not FLAC | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bFLAC(\\b\|\\d)"} |
| Not AAC | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bAAC(\\b\|\\d)"} |
| Not PCM | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(l?)PCM(\\b\|\\d)"} |

### TrueHD (5)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| TrueHD | ReleaseTitleSpecification | Yes | No | {"value":"True[ .-]?HD"} |
| ATMOS | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bATMOS(\\b\|\\d)"} |
| Not Dolby Digital Plus | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bDD[P+]\|\\b(e[-_. ]?ac3)\\b"} |
| Not DTS | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bDTS(\\b\|\\d)"} |
| Not FLAC | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bFLAC(\\b\|\\d)"} |
| Not Basic Dolby Digital | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bDD[^a-z+]\|(?&lt;!e)ac3"} |
| Not RlsGrp (TrueHD only) | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(CtrlHD\|W4NK3R\|DON)\\b"} |

### DTS-HD MA (6)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| DTS-HD MA | ReleaseTitleSpecification | Yes | No | {"value":"\\b(dts[-_. ]?(ma\|hd([-_. ]?ma)?\|xll))(\\b\|\\d)"} |
| Not TrueHD/ATMOS | ReleaseTitleSpecification | Yes | Yes | {"value":"True[ .-]?HD\|\\bATMOS(\\b\|\\d)"} |
| Not Dolby Digital Plus | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bDD[P+]\|\\b(e[-_. ]?ac3)\\b"} |
| Not Basic Dolby Digital  | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bDD[^a-z+]\|(?&lt;!e)ac3"} |
| Not DTS X | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(dts[-_. ]?x)\\b(?!\\d)"} |
| Not FLAC | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bFLAC(\\b\|\\d)"} |
| Not AAC | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bAAC(\\b\|\\d)"} |
| Not PCM | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(l?)PCM(\\b\|\\d)"} |
| Not DTS-HD HRA/ES | ReleaseTitleSpecification | Yes | Yes | {"value":"dts[-. ]?(es\|(hd[. ]?)?(hr\|hi))"} |

### FLAC (7)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| FLAC | ReleaseTitleSpecification | Yes | No | {"value":"\\bFLAC(\\b\|\\d)"} |
| Not PCM | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(l?)PCM(\\b\|\\d)"} |
| Not AAC | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bAAC(\\b\|\\d)"} |
| Not DTS | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bDTS(\\b\|\\d)"} |
| Not TrueHD/ATMOS | ReleaseTitleSpecification | Yes | Yes | {"value":"True[ .-]?HD\|\\bATMOS(\\b\|\\d)"} |
| Not Basic Dolby Digital | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bDD[^a-z+]\|(?&lt;!e)ac3"} |
| Not Dolby Digital Plus  | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bDD[P+]\|\\b(e[-_. ]?ac3)\\b"} |

### PCM (8)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| PCM | ReleaseTitleSpecification | Yes | No | {"value":"\\b(l?)PCM(\\b\|\\d)"} |
| Not AAC | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bAAC(\\b\|\\d)"} |
| Not FLAC | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bFLAC(\\b\|\\d)"} |
| Not DTS | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bDTS(\\b\|\\d)"} |
| Not TrueHD/ATMOS | ReleaseTitleSpecification | Yes | Yes | {"value":"True[ .-]?HD\|\\bATMOS(\\b\|\\d)"} |
| Not Basic Dolby Digital | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bDD[^a-z+]\|(?&lt;!e)ac3"} |
| Not Dolby Digital Plus  | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bDD[P+]\|\\b(e[-_. ]?ac3)\\b"} |

### DTS-HD HRA (9)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| DTS-HD HRA | ReleaseTitleSpecification | Yes | No | {"value":"dts[-. ]?(hd[. ]?)?(hra?\|hi\\b)"} |
| Not TrueHD/ATMOS | ReleaseTitleSpecification | Yes | Yes | {"value":"True[ .-]?HD\|\\bATMOS(\\b\|\\d)"} |
| Not Dolby Digital Plus | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bDD[P+]\|\\b(e[-_. ]?ac3)\\b"} |
| Not Basic DTS | ReleaseTitleSpecification | Yes | Yes | {"value":"DTS[ .]?[1-9]"} |
| Not Basic Dolby Digital  | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bDD[^a-z+]\|(?&lt;!e)ac3"} |
| Not DTS X | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(dts[-_. ]?x)\\b(?!\\d)"} |
| Not FLAC | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bFLAC(\\b\|\\d)"} |
| Not AAC | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bAAC(\\b\|\\d)"} |
| Not PCM | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(l?)PCM(\\b\|\\d)"} |
| Not DTS-ES | ReleaseTitleSpecification | Yes | Yes | {"value":"dts.?es"} |
| Not 6.1 Surround | ReleaseTitleSpecification | Yes | Yes | {"value":"[^0-9]6[ .][0-1]"} |

### DD+ (10)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Dolby Digital Plus | ReleaseTitleSpecification | Yes | No | {"value":"\\bDD[P+](?!A)\|\\b(e[-_. ]?ac3)\\b"} |
| Not TrueHD/ATMOS | ReleaseTitleSpecification | Yes | Yes | {"value":"True[ .-]?HD\|\\bATMOS(\\b\|\\d)"} |
| Not DTS | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bDTS(\\b\|\\d)"} |
| Not FLAC | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bFLAC(\\b\|\\d)"} |
| Not AAC | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bAAC(\\b\|\\d)"} |
| Not PCM | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(l?)PCM(\\b\|\\d)"} |

### DTS-ES (11)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| DTS-ES | ReleaseTitleSpecification | Yes | No | {"value":"dts[-. ]?es\\b"} |
| Not TrueHD/ATMOS | ReleaseTitleSpecification | Yes | Yes | {"value":"True[ .-]?HD\|\\bATMOS(\\b\|\\d)"} |
| Not Dolby Digital Plus | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bDD[P+]\|\\b(e[-_. ]?ac3)\\b"} |
| Not Basic DTS | ReleaseTitleSpecification | Yes | Yes | {"value":"DTS[ .]?[1-9]"} |
| Not Basic Dolby Digital  | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bDD[^a-z+]\|(?&lt;!e)ac3"} |
| Not DTS X | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(dts[-_. ]?x)\\b(?!\\d)"} |
| Not FLAC | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bFLAC(\\b\|\\d)"} |
| Not AAC | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bAAC(\\b\|\\d)"} |
| Not PCM | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(l?)PCM(\\b\|\\d)"} |

### DTS (12)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Basic DTS | ReleaseTitleSpecification | Yes | No | {"value":"\\bDTS(\\b\|\\d)"} |
| Not DTS-HD | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(dts[-_. ]?(ma\|hd([-_. ]?ma)?\|xll))(\\b\|\\d)"} |
| Not DTS-HD HRA/ES | ReleaseTitleSpecification | Yes | Yes | {"value":"dts[-. ]?(es\|(hd[. ]?)?(hr\|hi))"} |
| Not Dolby Digital Plus | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bDD[P+]\|\\b(e[-_. ]?ac3)\\b"} |
| Not TrueHD/ATMOS | ReleaseTitleSpecification | Yes | Yes | {"value":"True[ .-]?HD\|\\bATMOS(\\b\|\\d)"} |
| Not Basic Dolby Digital | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bDD[^a-z+]\|(?&lt;!e)ac3"} |
| Not DTS X | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(dts[-_. ]?x)\\b(?!\\d)"} |
| Not FLAC | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bFLAC(\\b\|\\d)"} |
| Not AAC | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bAAC(\\b\|\\d)"} |
| Not PCM | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(l?)PCM(\\b\|\\d)"} |

### AAC (13)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| AAC | ReleaseTitleSpecification | Yes | No | {"value":"\\bAAC(\\b\|\\d)"} |
| Not DTS | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bDTS(\\b\|\\d)"} |
| Not Dolby Digital Plus  | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bDD[P+]\|\\b(e[-_. ]?ac3)\\b"} |
| Not Basic Dolby Digital | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bDD[^a-z+]\|(?&lt;!e)ac3"} |
| Not PCM | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(l?)PCM(\\b\|\\d)"} |
| Not FLAC | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bFLAC(\\b\|\\d)"} |
| Not TrueHD/ATMOS | ReleaseTitleSpecification | Yes | Yes | {"value":"True[ .-]?HD\|\\bATMOS(\\b\|\\d)"} |

### DD (14)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Basic Dolby Digital | ReleaseTitleSpecification | Yes | No | {"value":"\\bDD[^a-z+]\|(?&lt;!e)ac3"} |
| Not Dolby Digital Plus | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bDD[P+]\|\\b(e[-_. ]?ac3)\\b"} |
| Not TrueHD/ATMOS | ReleaseTitleSpecification | Yes | Yes | {"value":"True[ .-]?HD\|\\bATMOS(\\b\|\\d)"} |
| Not DTS | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bDTS(\\b\|\\d)"} |
| Not FLAC | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bFLAC(\\b\|\\d)"} |
| Not AAC | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bAAC(\\b\|\\d)"} |
| Not PCM | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(l?)PCM(\\b\|\\d)"} |

### DV HDR10+ (15)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| DV HDR10+ | ReleaseTitleSpecification | Yes | No | {"value":"^(?=.*\\b(DV\|DoVi\|Dolby[ .]?V(ision)?)\\b)(?=.*\\b((HDR10(?=(P(lus)?)\\b\|\\+))))"} |
| Not DV HLG | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(DV[ .]HLG)\\b"} |
| Not DV SDR | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(DV[ .]SDR)\\b"} |

### DV HDR10 (16)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| DV HDR10 | ReleaseTitleSpecification | Yes | No | {"value":"^(?=.*\\b(DV\|DoVi\|Dolby[ .]?V(ision)?)\\b)(?=.*\\b((HDR10(?!(P(lus)?)\\b\|\\+))\|(HDR))\\b)"} |
| Not DV HDR10Plus | ReleaseTitleSpecification | Yes | Yes | {"value":"^(?=.*\\b(DV\|DoVi\|Dolby[ .]?V(ision)?)\\b)(?=.*\\b((HDR10(?=(P(lus)?)\\b\|\\+))))"} |
| Not DV HLG | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(DV[ .]HLG)\\b"} |
| Not DV SDR | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(DV[ .]SDR)\\b"} |

### DV (17)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| DV | ReleaseTitleSpecification | Yes | No | {"value":"\\b(dv\|dovi\|dolby[ .]?v(ision)?)\\b"} |
| Not DV HDR10 | ReleaseTitleSpecification | Yes | Yes | {"value":"^(?=.*\\b(DV\|DoVi\|Dolby[ .]?V(ision)?)\\b)(?=.*\\b(HDR(10)?(P(lus)?)?)\\b)"} |
| Not DV HLG | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(DV[ .]HLG)\\b"} |
| Not DV SDR | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(DV[ .]SDR)\\b"} |

### DV HLG (18)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| DV HLG | ReleaseTitleSpecification | Yes | No | {"value":"\\b(DV[ .]HLG)\\b"} |
| Not DV HDR10 | ReleaseTitleSpecification | Yes | Yes | {"value":"^(?=.*\\b(DV\|DoVi\|Dolby[ .]?V(ision)?)\\b)(?=.*\\b(HDR(10)?(P(lus)?)?)\\b)"} |
| Not DV SDR | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(DV[ .]SDR)\\b"} |

### DV SDR (19)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| DV SDR | ReleaseTitleSpecification | Yes | No | {"value":"\\b(DV[ .]SDR)\\b"} |
| Not DV HDR10 | ReleaseTitleSpecification | Yes | Yes | {"value":"^(?=.*\\b(DV\|DoVi\|Dolby[ .]?V(ision)?)\\b)(?=.*\\b(HDR(10)?(P(lus)?)?)\\b)"} |
| Not DV HLG | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(DV[ .]HLG)\\b"} |

### HDR10+ (20)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| HDR10+ | ReleaseTitleSpecification | Yes | No | {"value":"\\bHDR10(\\+\|P(lus)?\\b)"} |
| Not DV HDR10 | ReleaseTitleSpecification | Yes | Yes | {"value":"^(?=.*\\b(DV\|DoVi\|Dolby[ .]?V(ision)?)\\b)(?=.*\\b(HDR(10)?(P(lus)?)?)\\b)"} |
| Not PQ | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(PQ)\\b"} |
| Not HLG | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(HLG)\\b"} |
| Not SDR | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bSDR(\\b\|\\d)"} |
| Not DV | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(dv\|dovi\|dolby[ .]?v(ision)?)\\b"} |

### HDR10 (21)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| HDR10 | ReleaseTitleSpecification | Yes | No | {"value":"\\bHDR10(\\b[^+\|Plus])"} |
| Not DV HDR10 | ReleaseTitleSpecification | Yes | Yes | {"value":"^(?=.*\\b(DV\|DoVi\|Dolby[ .]?V(ision)?)\\b)(?=.*\\b(HDR(10)?(P(lus)?)?)\\b)"} |
| Not PQ | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(PQ)\\b"} |
| Not HLG | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(HLG)\\b"} |
| Not SDR | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bSDR(\\b\|\\d)"} |
| Not DV | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(dv\|dovi\|dolby[ .]?v(ision)?)\\b"} |

### HDR (22)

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

### HDR (undefined) (23)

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

### PQ (24)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| PQ | ReleaseTitleSpecification | Yes | No | {"value":"\\b(PQ)\\b"} |
| Not DV | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(dv\|dovi\|dolby[ .]?v(ision)?)\\b"} |
| Not HDR10+ | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bHDR10(\\+\|P(lus)?\\b)"} |
| Not HDR10 | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bHDR10(\\b[^+\|Plus])"} |
| Not HLG | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(HLG)\\b"} |
| Not SDR | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bSDR(\\b\|\\d)"} |

### HLG (25)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| HLG | ReleaseTitleSpecification | Yes | No | {"value":"\\b(HLG)\\b"} |
| Not DV | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(dv\|dovi\|dolby[ .]?v(ision)?)\\b"} |
| Not HDR10+ | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bHDR10(\\+\|P(lus)?\\b)"} |
| Not HDR10 | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bHDR10(\\b[^+\|Plus])"} |
| Not PQ | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(PQ)\\b"} |

### Hybrid (26)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Hybrid | ReleaseTitleSpecification | No | No | {"value":"\\bhybrid(\\b\|\\d)"} |
| Not Hybrid Release Group | ReleaseGroupSpecification | Yes | Yes | {"value":"\\b(HYBRID)\\b"} |
| Remux | QualityModifierSpecification | Yes | No | {"value":5} |

### Remaster (27)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Remaster | ReleaseTitleSpecification | Yes | No | {"value":"Remaster"} |
| Not 4K Remaster | ReleaseTitleSpecification | Yes | Yes | {"value":"4K"} |

### 4K Remaster (28)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Remaster | ReleaseTitleSpecification | Yes | No | {"value":"Remaster"} |
| 4K | ReleaseTitleSpecification | Yes | No | {"value":"4k"} |
| Not 4K Resolution | ResolutionSpecification | Yes | Yes | {"value":2160} |

### Criterion Collection (29)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Bluray | SourceSpecification | No | No | {"value":9} |
| DVD | SourceSpecification | No | No | {"value":5} |
| Criterion | ReleaseTitleSpecification | No | No | {"value":"\\b(Criterion)\\b"} |
| CC | ReleaseTitleSpecification | No | No | {"value":"\\b(CC)\\b"} |
| Not Criterion RlsGrp | ReleaseGroupSpecification | Yes | Yes | {"value":"^(Criterion)$"} |

### Masters of Cinema (30)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Masters of Cinema | ReleaseTitleSpecification | No | No | {"value":"\\b(Masters[ .-]?Of[ .-]?Cinema)(\\b\|\\d)"} |
| MoC | ReleaseTitleSpecification | No | No | {"value":"\\b(MoC)\\b"} |

### Vinegar Syndrome (31)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Vinegar Syndrome | ReleaseTitleSpecification | No | No | {"value":"\\b(Vinegar[ ._-]Syndrome)\\b"} |
| VS | ReleaseTitleSpecification | No | No | {"value":"\\b(V-S)\\b"} |
| VinSyn | ReleaseTitleSpecification | No | No | {"value":"\\b(VinSyn)\\b"} |

### Special Edition (32)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Special Edition | ReleaseTitleSpecification | Yes | No | {"value":"(?&lt;!^\|{)\\b(extended\|uncut\|directors\|special\|unrated\|uncensored\|cut\|version\|edition)(\\b\|\\d)"} |
| Not IMAX Edition | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(IMAX[ ._-]Edition)\\b"} |
| Not Open Matte | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(Open[ ._-]?Matte)\\b"} |
| Not Theatrical | ReleaseTitleSpecification | Yes | Yes | {"value":"Theatrical"} |
| Not Extended Clip | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(Extended[ ._-]Clip)\\b"} |

### IMAX (33)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| IMAX | ReleaseTitleSpecification | Yes | No | {"value":"\\b((?&lt;!NON[ ._-])IMAX)\\b"} |
| NOT: IMAX Enhanced | ReleaseTitleSpecification | Yes | Yes | {"value":"^(?=.*\\b((DSNP\|Disney\\+\|BC\|B?CORE)(?=[ ._-]web[ ._-]?(dl\|rip)\\b)))(?=.*\\b((?&lt;!NON[ ._-])IMAX)\\b)\|^(?=.*\\b(IMAX[ ._-]Enhanced)\\b)"} |

### IMAX Enhanced (34)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| IMAX Enhanced | ReleaseTitleSpecification | Yes | No | {"value":"^(?=.*\\b((DSNP\|Disney\\+\|BC\|B?CORE)(?=[ ._-]web[ ._-]?(dl\|rip)\\b)))(?=.*\\b((?&lt;!NON[ ._-])IMAX)\\b)\|^(?=.*\\b(IMAX[ ._-]Enhanced)\\b)"} |

### Remux Tier 01 (35)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Remux | QualityModifierSpecification | Yes | No | {"value":5} |
| 3L | ReleaseGroupSpecification | No | No | {"value":"^(3L)$"} |
| BiZKiT | ReleaseGroupSpecification | No | No | {"value":"^(BiZKiT)$"} |
| BLURANiUM | ReleaseGroupSpecification | No | No | {"value":"^(BLURANiUM)$"} |
| BMF | ReleaseGroupSpecification | No | No | {"value":"^(BMF)$"} |
| CiNEPHiLES | ReleaseGroupSpecification | No | No | {"value":"^(CiNEPHiLES)$"} |
| FraMeSToR | ReleaseGroupSpecification | No | No | {"value":"^(FraMeSToR)$"} |
| PmP | ReleaseGroupSpecification | No | No | {"value":"^(PmP)$"} |
| WiLDCAT | ReleaseGroupSpecification | No | No | {"value":"^(WiLDCAT)$"} |
| ZQ | ReleaseGroupSpecification | No | No | {"value":"^(ZQ)$"} |

### Remux Tier 02 (36)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Remux | QualityModifierSpecification | Yes | No | {"value":5} |
| Flights | ReleaseGroupSpecification | No | No | {"value":"^(Flights)$"} |
| KRaLiMaRKo | ReleaseGroupSpecification | No | No | {"value":"^(KRaLiMaRKo)$"} |
| NCmt | ReleaseGroupSpecification | No | No | {"value":"^(NCmt)$"} |
| playBD | ReleaseGroupSpecification | No | No | {"value":"^(playBD)$"} |
| SiCFoI | ReleaseGroupSpecification | No | No | {"value":"^(SiCFoI)$"} |
| SURFINBIRD | ReleaseGroupSpecification | No | No | {"value":"^(SURFINBIRD)$"} |
| TEPES | ReleaseGroupSpecification | No | No | {"value":"^(TEPES)$"} |

### Remux Tier 03 (37)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Remux | QualityModifierSpecification | Yes | No | {"value":5} |
| decibeL | ReleaseGroupSpecification | No | No | {"value":"^(decibeL)$"} |
| EPSiLON | ReleaseGroupSpecification | No | No | {"value":"^(EPSiLON)$"} |
| HiFi | ReleaseGroupSpecification | No | No | {"value":"^(HiFi)$"} |
| iFT | ReleaseGroupSpecification | No | No | {"value":"^(iFT)$"} |
| NTb | ReleaseGroupSpecification | No | No | {"value":"^(NTb)$"} |
| PTP | ReleaseGroupSpecification | No | No | {"value":"^(PTP)$"} |
| SumVision | ReleaseGroupSpecification | No | No | {"value":"^(SumVision)$"} |
| TOA | ReleaseGroupSpecification | No | No | {"value":"^(TOA)$"} |
| TRiToN | ReleaseGroupSpecification | No | No | {"value":"^(TRiToN)$"} |

### WEB Tier 01 (38)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| WEBDL | SourceSpecification | No | No | {"value":7} |
| WEBRIP | SourceSpecification | No | No | {"value":8} |
| ABBIE | ReleaseGroupSpecification | No | No | {"value":"^(ABBIE)$"} |
| AJP69 | ReleaseGroupSpecification | No | No | {"value":"^(AJP69)$"} |
| APEX | ReleaseGroupSpecification | No | No | {"value":"^(APEX\|PAXA\|PEXA\|XEPA)$"} |
| BLUTONiUM | ReleaseGroupSpecification | No | No | {"value":"^(BLUTONiUM)$"} |
| CMRG | ReleaseGroupSpecification | No | No | {"value":"^(CMRG)$"} |
| CRFW | ReleaseGroupSpecification | No | No | {"value":"^(CRFW)$"} |
| CRUD | ReleaseGroupSpecification | No | No | {"value":"^(CRUD)$"} |
| FLUX | ReleaseGroupSpecification | No | No | {"value":"^(FLUX)$"} |
| GNOME | ReleaseGroupSpecification | No | No | {"value":"^(GNOME)$"} |
| HONE | ReleaseGroupSpecification | No | No | {"value":"^(HONE)$"} |
| KiNGS | ReleaseGroupSpecification | No | No | {"value":"^(KiNGS)$"} |
| NOSiViD | ReleaseGroupSpecification | No | No | {"value":"^(NOSiViD)$"} |
| NTb | ReleaseGroupSpecification | No | No | {"value":"^(NTb)$"} |
| NTG | ReleaseGroupSpecification | No | No | {"value":"^(NTG)$"} |
| SiC | ReleaseGroupSpecification | No | No | {"value":"^(SiC)$"} |
| TEPES | ReleaseGroupSpecification | No | No | {"value":"^(TEPES)$"} |

### WEB Tier 02 (39)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| WEBDL | SourceSpecification | No | No | {"value":7} |
| WEBRIP | SourceSpecification | No | No | {"value":8} |
| dB | ReleaseGroupSpecification | No | No | {"value":"^(dB)$"} |
| Flights | ReleaseGroupSpecification | No | No | {"value":"^(Flights)$"} |
| Kitsune | ReleaseGroupSpecification | No | No | {"value":"^(Kitsune)$"} |
| MiU | ReleaseGroupSpecification | No | No | {"value":"^(MiU)$"} |
| monkee | ReleaseGroupSpecification | No | No | {"value":"^(monkee)$"} |
| MZABI | ReleaseGroupSpecification | No | No | {"value":"^(MZABI)$"} |
| PHOENiX | ReleaseGroupSpecification | No | No | {"value":"^(PHOENiX)$"} |
| playWEB | ReleaseGroupSpecification | No | No | {"value":"^(playWEB)$"} |
| SbR | ReleaseGroupSpecification | No | No | {"value":"^(SbR)$"} |
| SMURF | ReleaseGroupSpecification | No | No | {"value":"^(SMURF)$"} |
| TOMMY | ReleaseGroupSpecification | No | No | {"value":"^(TOMMY)$"} |
| XEBEC | ReleaseGroupSpecification | No | No | {"value":"^(XEBEC\|4KBEC\|CEBEX)$"} |

### WEB Tier 03 (40)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| WEBDL | SourceSpecification | No | No | {"value":7} |
| WEBRIP | SourceSpecification | No | No | {"value":8} |
| GNOMiSSiON | ReleaseGroupSpecification | No | No | {"value":"^(GNOMiSSiON)$"} |
| NINJACENTRAL | ReleaseGroupSpecification | No | No | {"value":"^(NINJACENTRAL)$"} |
| ROCCaT | ReleaseGroupSpecification | No | No | {"value":"^(ROCCaT)$"} |
| SiGMA | ReleaseGroupSpecification | No | No | {"value":"^(SiGMA)$"} |
| SLiGNOME | ReleaseGroupSpecification | No | No | {"value":"^(SLiGNOME)$"} |
| SwAgLaNdEr | ReleaseGroupSpecification | No | No | {"value":"^(SwAgLaNdEr)$"} |

### Repack/Proper (41)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Repack | ReleaseTitleSpecification | No | No | {"value":"\\b(Repack)\\b"} |
| Proper | ReleaseTitleSpecification | No | No | {"value":"\\b(Proper)\\b"} |
| Rerip | ReleaseTitleSpecification | No | No | {"value":"\\b(Rerip)\\b"} |

### Repack2 (42)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Repack2 | ReleaseTitleSpecification | No | No | {"value":"\\b(Repack2)\\b"} |
| Proper2 | ReleaseTitleSpecification | No | No | {"value":"\\b(Proper2)\\b"} |

### BR-DISK (43)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| BR-DISK | ReleaseTitleSpecification | Yes | No | {"value":"^(?!.*\\b((?&lt;!HD[._ -]\|HD)DVD\|BDRip\|720p\|MKV\|XviD\|WMV\|d3g\|(BD)?REMUX\|^(?=.*1080p)(?=.*HEVC)\|[xh][-_. ]?26[45]\|German.*[DM]L\|((?&lt;=\\d{4}).*German.*([DM]L)?)(?=.*\\b(AVC\|HEVC\|VC[-_. ]?1\|MVC\|MPEG[-_. ]?2)\\b))\\b)(((?=.*\\b(Blu[-_. ]?ray\|BD\|HD[-_. ]?DVD)\\b)(?=.*\\b(AVC\|HEVC\|VC[-_. ]?1\|MVC\|MPEG[-_. ]?2\|BDMV\|ISO)\\b))\|^((?=.*\\b(((?=.*\\b((.*_)?COMPLETE.*\|Dis[ck])\\b)(?=.*(Blu[-_. ]?ray\|HD[-_. ]?DVD)))\|3D[-_. ]?BD\|BR[-_. ]?DISK\|Full[-_. ]?Blu[-_. ]?ray\|^((?=.*((BD\|UHD)\[-_. ]?(25\|50\|66\|100\|ISO)))))))).*"} |

### LQ (44)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| 24xHD | ReleaseGroupSpecification | No | No | {"value":"\\b(24xHD)\\b"} |
| 41RGB | ReleaseGroupSpecification | No | No | {"value":"^(41RGB)$"} |
| 4K4U | ReleaseGroupSpecification | No | No | {"value":"^(4K4U)$"} |
| AROMA | ReleaseGroupSpecification | No | No | {"value":"^(AROMA)$"} |
| aXXo | ReleaseGroupSpecification | No | No | {"value":"^(aXXo)$"} |
| AZAZE | ReleaseGroupSpecification | No | No | {"value":"^(AZAZE)$"} |
| BARC0DE | ReleaseGroupSpecification | No | No | {"value":"^(BARC0DE)$"} |
| BdC | ReleaseGroupSpecification | No | No | {"value":"^(BdC)$"} |
| beAst | ReleaseGroupSpecification | No | No | {"value":"^(beAst)$"} |
| C4K | ReleaseGroupSpecification | No | No | {"value":"^(C4K)$"} |
| CDDHD | ReleaseGroupSpecification | No | No | {"value":"^(CDDHD)$"} |
| CHAOS | ReleaseGroupSpecification | No | No | {"value":"^(CHAOS)$"} |
| CHD | ReleaseGroupSpecification | No | No | {"value":"^(CHD)$"} |
| CiNE | ReleaseGroupSpecification | No | No | {"value":"^(CiNE)$"} |
| CREATiVE24 | ReleaseGroupSpecification | No | No | {"value":"^(CREATiVE24)$"} |
| CrEwSaDe | ReleaseGroupSpecification | No | No | {"value":"^(CrEwSaDe)$"} |
| CTFOH | ReleaseGroupSpecification | No | No | {"value":"^(CTFOH)$"} |
| d3g | ReleaseGroupSpecification | No | No | {"value":"^(d3g)$"} |
| DDR | ReleaseGroupSpecification | No | No | {"value":"^(DDR)$"} |
| DepraveD | ReleaseGroupSpecification | No | No | {"value":"^(DepraveD)$"} |
| DNL | ReleaseGroupSpecification | No | No | {"value":"^(DNL)$"} |
| EPiC | ReleaseGroupSpecification | No | No | {"value":"^(EPiC)$"} |
| EuReKA | ReleaseGroupSpecification | No | No | {"value":"^(EuReKA)$"} |
| FaNGDiNG0 | ReleaseGroupSpecification | No | No | {"value":"^(FaNGDiNG0)$"} |
| FGT | ReleaseGroupSpecification | No | No | {"value":"^(FGT)$"} |
| FRDS | ReleaseGroupSpecification | No | No | {"value":"^(FRDS)$"} |
| FZHD | ReleaseGroupSpecification | No | No | {"value":"^(FZHD)$"} |
| GalaxyRG | ReleaseGroupSpecification | No | No | {"value":"^(GalaxyRG)$"} |
| GHD | ReleaseGroupSpecification | No | No | {"value":"^(GHD)$"} |
| GPTHD | ReleaseGroupSpecification | No | No | {"value":"^(GPTHD)$"} |
| HDS | ReleaseGroupSpecification | No | No | {"value":"^(HDS)$"} |
| HDT | ReleaseGroupSpecification | No | No | {"value":"^(HDT)$"} |
| HDTime | ReleaseGroupSpecification | No | No | {"value":"^(HDTime)$"} |
| HDWinG | ReleaseGroupSpecification | No | No | {"value":"^(HDWinG)$"} |
| iNTENSO | ReleaseGroupSpecification | No | No | {"value":"^(iNTENSO)$"} |
| iPlanet | ReleaseGroupSpecification | No | No | {"value":"^(iPlanet)$"} |
| iVy | ReleaseGroupSpecification | No | No | {"value":"^(iVy)$"} |
| jennaortega | ReleaseGroupSpecification | No | No | {"value":"^(jennaortega(UHD)?)$"} |
| JFF | ReleaseGroupSpecification | No | No | {"value":"^(JFF)$"} |
| KiNGDOM | ReleaseGroupSpecification | No | No | {"value":"^(KiNGDOM)$"} |
| KIRA | ReleaseGroupSpecification | No | No | {"value":"^(KIRA)$"} |
| L0SERNIGHT | ReleaseGroupSpecification | No | No | {"value":"^(L0SERNIGHT)$"} |
| LAMA | ReleaseGroupSpecification | No | No | {"value":"^(LAMA)$"} |
| Leffe | ReleaseGroupSpecification | No | No | {"value":"^(Leffe)$"} |
| Liber8 | ReleaseGroupSpecification | No | No | {"value":"^(Liber8)$"} |
| LiGaS | ReleaseGroupSpecification | No | No | {"value":"^(LiGaS)$"} |
| MarkII | ReleaseGroupSpecification | No | No | {"value":"^(MarkII)$"} |
| MeGusta | ReleaseGroupSpecification | No | No | {"value":"^(MeGusta)$"} |
| mHD | ReleaseGroupSpecification | No | No | {"value":"^(mHD)$"} |
| mSD | ReleaseGroupSpecification | No | No | {"value":"^(mSD)$"} |
| MTeam | ReleaseGroupSpecification | No | No | {"value":"^(MTeam\|MT)$"} |
| MySiLU | ReleaseGroupSpecification | No | No | {"value":"^(MySiLU)$"} |
| NhaNc3 | ReleaseGroupSpecification | No | No | {"value":"^(NhaNc3)$"} |
| nHD | ReleaseGroupSpecification | No | No | {"value":"^(nHD)$"} |
| nikt0 | ReleaseGroupSpecification | No | No | {"value":"^(nikt0)$"} |
| NoGroup | ReleaseGroupSpecification | No | No | {"value":"NoGr(ou)?p"} |
| nSD | ReleaseGroupSpecification | No | No | {"value":"^(nSD)$"} |
| OFT | ReleaseGroupSpecification | No | No | {"value":"^(OFT)$"} |
| Pahe | ReleaseGroupSpecification | No | No | {"value":"Pahe(\\.(ph\|in))?\\b"} |
| PATOMiEL | ReleaseGroupSpecification | No | No | {"value":"^(PATOMiEL)$"} |
| PiRaTeS | ReleaseGroupSpecification | No | No | {"value":"^(PiRaTeS)$"} |
| PRODJi | ReleaseGroupSpecification | No | No | {"value":"^(PRODJi)$"} |
| PSA | ReleaseGroupSpecification | No | No | {"value":"^(PSA)$"} |
| PTNK | ReleaseGroupSpecification | No | No | {"value":"^(PTNK)$"} |
| RARBG | ReleaseGroupSpecification | No | No | {"value":"^(RARBG)$"} |
| RDN | ReleaseGroupSpecification | No | No | {"value":"^(RDN)$"} |
| RiffTrax | ReleaseGroupSpecification | No | No | {"value":"^(Rifftrax)$"} |
| RU4HD | ReleaseGroupSpecification | No | No | {"value":"^(RU4HD)$"} |
| SANTi | ReleaseGroupSpecification | No | No | {"value":"^(SANTi)$"} |
| SasukeducK | ReleaseGroupSpecification | No | No | {"value":"^(SasukeducK)$"} |
| Scene | ReleaseGroupSpecification | No | No | {"value":"^(Scene)$"} |
| STUTTERSHIT | ReleaseGroupSpecification | No | No | {"value":"^(STUTTERSHIT)$"} |
| SWTYBLZ | ReleaseGroupSpecification | No | No | {"value":"^(SWTYBLZ)$"} |
| tarunk9c | ReleaseGroupSpecification | No | No | {"value":"^(tarunk9c)$"} |
| TBS | ReleaseGroupSpecification | No | No | {"value":"^(TBS)$"} |
| TEKNO3D | ReleaseGroupSpecification | No | No | {"value":"^(TEKNO3D)$"} |
| Tigole | ReleaseGroupSpecification | No | No | {"value":"^(Tigole)$"} |
| TIKO | ReleaseGroupSpecification | No | No | {"value":"^(TIKO)$"} |
| VISIONPLUSHDR | ReleaseGroupSpecification | No | No | {"value":"^(VISIONPLUSHDR(-X\|1000)?)$"} |
| WAF | ReleaseGroupSpecification | No | No | {"value":"^(WAF)$"} |
| WiKi | ReleaseGroupSpecification | No | No | {"value":"^(WiKi)$"} |
| x0r | ReleaseGroupSpecification | No | No | {"value":"^(x0r)$"} |
| YIFY | ReleaseGroupSpecification | No | No | {"value":"^(YIFY)$"} |
| YTS | ReleaseGroupSpecification | No | No | {"value":"^(YTS(.(MX\|LT\|AG))?)$"} |
| Zeus | ReleaseGroupSpecification | No | No | {"value":"^(Zeus)$"} |

### LQ (Release Title) (45)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| 1XBET | ReleaseTitleSpecification | No | No | {"value":"\\b(1XBET)\\b"} |
| BEN THE MEN | ReleaseTitleSpecification | No | No | {"value":"\\b(BEN[ ._-]THE[ ._-]MEN)\\b"} |
| BiTOR (2160p) | ReleaseTitleSpecification | No | No | {"value":"(?=.*?(\\b2160p\\b))(?=.*?(\\bBiTOR\\b))"} |
| jennaortega | ReleaseTitleSpecification | No | No | {"value":"(?&lt;!-)\\b(jennaortega(UHD)?)\\b"} |
| TeeWee | ReleaseTitleSpecification | No | No | {"value":"\\b(TeeWee)\\b"} |
| Will1869 | ReleaseTitleSpecification | No | No | {"value":"\\b(Will1869)\\b"} |

### x265 (HD) (46)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| x265/HEVC | ReleaseTitleSpecification | Yes | No | {"value":"[xh][ ._-]?265\|\\bHEVC(\\b\|\\d)"} |
| Not 2160p | ResolutionSpecification | Yes | Yes | {"value":2160} |

### 3D (47)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| 3D | ReleaseTitleSpecification | No | No | {"value":"(?&lt;=\\b[12]\\d{3}\\b).*\\b(3d\|sbs\|half[ .-]ou\|half[ .-]sbs)\\b"} |
| BluRay3D | ReleaseTitleSpecification | No | No | {"value":"\\b(BluRay3D)\\b"} |
| BD3D | ReleaseTitleSpecification | No | No | {"value":"\\b(BD3D)\\b"} |

### Upscaled (48)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| AI Upscales | ReleaseTitleSpecification | No | No | {"value":"^(?=.*\\b(HEVC)\\b)(?=.*\\b(AI)\\b)"} |
| Regrade | ReleaseTitleSpecification | No | No | {"value":"\\b(Re-?grade)\\b"} |
| TheUpscaler | ReleaseTitleSpecification | No | No | {"value":"\\b(The[ ._-]?Upscaler)\\b"} |
| Upscaled | ReleaseTitleSpecification | No | No | {"value":"(?&lt;=\\b[12]\\d{3}\\b).*\\b(UPS\|Up(s(caled?\|UHD)\|(Rez)))\\b"} |

### Extras (49)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Extras | ReleaseTitleSpecification | Yes | No | {"value":"(?&lt;=\\b[12]\\d{3}\\b).*\\b(Extras\|Bonus\|Extended[ ._-]Clip)\\b"} |

### Bad Dual Groups (50)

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
| ONLYMOViE | ReleaseGroupSpecification | No | No | {"value":"^(ONLYMOViE)$"} |
| PD | ReleaseGroupSpecification | No | No | {"value":"^(PD)$"} |
| PTHome | ReleaseGroupSpecification | No | No | {"value":"^(PTHome)$"} |
| RiPER | ReleaseGroupSpecification | No | No | {"value":"^(RiPER)$"} |
| RK | ReleaseGroupSpecification | No | No | {"value":"^(RK)$"} |
| SiGLA | ReleaseGroupSpecification | No | No | {"value":"^(SiGLA)$"} |
| Tars | ReleaseGroupSpecification | No | No | {"value":"^(Tars)$"} |
| TvR | ReleaseGroupSpecification | No | No | {"value":"^(TvR)$"} |
| vnlls | ReleaseGroupSpecification | No | No | {"value":"^(vnlls)$"} |
| WTV | ReleaseGroupSpecification | No | No | {"value":"^(WTV)$"} |
| Yatogam1 | ReleaseGroupSpecification | No | No | {"value":"^(Yatogam1)$"} |
| YusukeFLA | ReleaseGroupSpecification | No | No | {"value":"^(YusukeFLA)$"} |
| ZigZag | ReleaseGroupSpecification | No | No | {"value":"^(ZigZag)$"} |
| ZNM | ReleaseGroupSpecification | No | No | {"value":"^(ZNM)$"} |

### EVO (no WEBDL) (51)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| EVO | ReleaseGroupSpecification | Yes | No | {"value":"^(EVO(TGX)?)$"} |
| WEBDL | SourceSpecification | Yes | Yes | {"value":7} |
| WEBRIP | SourceSpecification | Yes | Yes | {"value":8} |

### No-RlsGroup (52)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| No Parsed Group | ReleaseGroupSpecification | No | Yes | {"value":"."} |

### Obfuscated (53)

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
| Scrambled | ReleaseTitleSpecification | No | No | {"value":"(?&lt;=\\b[12]\\d{3}\\b).*(Scrambled)\\b"} |
| WhiteRev | ReleaseTitleSpecification | No | No | {"value":"-WhiteRev\\b"} |
| xpost | ReleaseTitleSpecification | No | No | {"value":"-xpost\\b"} |
| WRTEAM | ReleaseTitleSpecification | No | No | {"value":"-WRTEAM\\b"} |
| CAPTCHA | ReleaseTitleSpecification | No | No | {"value":"-CAPTCHA\\b"} |
| _nzb | ReleaseTitleSpecification | No | No | {"value":"_nzb\\b"} |

### Retags (54)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| [rartv] | ReleaseTitleSpecification | No | No | {"value":"\\[rartv\\]"} |
| [rarbg] | ReleaseTitleSpecification | No | No | {"value":"\\[rarbg\\]"} |
| [eztv] | ReleaseTitleSpecification | No | No | {"value":"\\[eztv([ ._-]re)?\\]"} |
| [TGx] | ReleaseTitleSpecification | No | No | {"value":"\\[TGx\\]"} |
| .VAV | ReleaseTitleSpecification | No | No | {"value":"[.]VAV\\b"} |
| .heb | ReleaseTitleSpecification | No | No | {"value":"[.]heb\\b"} |
| ORARBG | ReleaseTitleSpecification | No | No | {"value":"\\b(ORARBG)\\b"} |

### Scene (55)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Scene Groups + Naming | ReleaseTitleSpecification | Yes | No | {"value":"^(?=.*(\\b\\d{3,4}p\\b).*([_. ]WEB[_. ])(?!DL)\\b)\|\\b(-CAKES\|-GGEZ\|-GGWP\|-GLHF\|-GOSSIP\|-NAISU\|-KOGI\|-PECULATE\|-SLOT\|-EDITH\|-ETHEL\|-ELEANOR\|-B2B\|-SPAMnEGGS\|-FTP\|-DiRT\|-SYNCOPY\|-BAE\|-SuccessfulCrab\|-NHTFS\|-SURCODE\|-B0MBARDIERS)"} |
| Not INFLATE/DEFLATE | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(INFLATE\|DEFLATE)\\b"} |

### HDR10+ Boost (59)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| HDR10+ | ReleaseTitleSpecification | Yes | No | {"value":"\\bHDR10(\\+\|P(lus)?\\b)"} |
| Not DV HDR10 | ReleaseTitleSpecification | Yes | Yes | {"value":"^(?=.*\\b(DV\|DoVi\|Dolby[ .]?V(ision)?)\\b)(?=.*\\b(HDR(10)?(P(lus)?)?)\\b)"} |
| Not PQ | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(PQ)\\b"} |
| Not HLG | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(HLG)\\b"} |
| Not SDR | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bSDR(\\b\|\\d)"} |
| Not DV | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(dv\|dovi\|dolby[ .]?v(ision)?)\\b"} |

### DV HDR10+ Boost (60)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| DV HDR10+ | ReleaseTitleSpecification | Yes | No | {"value":"^(?=.*\\b(DV\|DoVi\|Dolby[ .]?V(ision)?)\\b)(?=.*\\b((HDR10(?=(P(lus)?)\\b\|\\+))))"} |
| Not DV HLG | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(DV[ .]HLG)\\b"} |
| Not DV SDR | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(DV[ .]SDR)\\b"} |

### DV (WEBDL) (61)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Dolby Vision | ReleaseTitleSpecification | Yes | No | {"value":"\\b(dv\|dovi\|dolby[ .]?V(ision)?)\\b"} |
| WEBDL | SourceSpecification | No | No | {"value":7} |
| WEBRIP | SourceSpecification | No | No | {"value":8} |
| Not RlsGrp | ReleaseGroupSpecification | Yes | Yes | {"value":"\\b(Flights)\\b"} |
| Not HDR | ReleaseTitleSpecification | Yes | Yes | {"value":"\\bHDR(\\b\|\\d)"} |
| Not Hulu | ReleaseTitleSpecification | Yes | Yes | {"value":"\\b(hulu)\\b"} |

### UHD Bluray Tier 01 (62)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Not REMUX | QualityModifierSpecification | Yes | Yes | {"value":5} |
| Not WEBDL | SourceSpecification | Yes | Yes | {"value":7} |
| Not WEBRIP | SourceSpecification | Yes | Yes | {"value":8} |
| 2160p | ResolutionSpecification | Yes | No | {"value":2160} |
| CtrlHD | ReleaseGroupSpecification | No | No | {"value":"^(CtrlHD)$"} |
| MainFrame | ReleaseGroupSpecification | No | No | {"value":"^(MainFrame)$"} |
| DON | ReleaseGroupSpecification | No | No | {"value":"^(DON)$"} |
| W4NK3R | ReleaseGroupSpecification | No | No | {"value":"^(W4NK3R)$"} |

### UHD Bluray Tier 02 (63)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Not REMUX | QualityModifierSpecification | Yes | Yes | {"value":5} |
| Not WEBDL | SourceSpecification | Yes | Yes | {"value":7} |
| Not WEBRIP | SourceSpecification | Yes | Yes | {"value":8} |
| 2160p | ResolutionSpecification | Yes | No | {"value":2160} |
| HQMUX | ReleaseGroupSpecification | No | No | {"value":"^(HQMUX)$"} |

### UHD Bluray Tier 03 (64)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Not REMUX | QualityModifierSpecification | Yes | Yes | {"value":5} |
| Not WEBDL | SourceSpecification | Yes | Yes | {"value":7} |
| Not WEBRIP | SourceSpecification | Yes | Yes | {"value":8} |
| 2160p | ResolutionSpecification | Yes | No | {"value":2160} |
| BHDStudio | ReleaseGroupSpecification | No | No | {"value":"^(BHDStudio)$"} |
| HONE | ReleaseGroupSpecification | No | No | {"value":"^(HONE)$"} |
| SPHD | ReleaseGroupSpecification | No | No | {"value":"^(SPHD)$"} |
| WEBDV | ReleaseGroupSpecification | No | No | {"value":"^(WEBDV)$"} |

### HD Bluray Tier 01 (66)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| BLURAY | SourceSpecification | Yes | No | {"value":9} |
| Not REMUX | QualityModifierSpecification | Yes | Yes | {"value":5} |
| Not 2160p | ResolutionSpecification | Yes | Yes | {"value":2160} |
| BBQ | ReleaseGroupSpecification | No | No | {"value":"^(BBQ)$"} |
| BMF | ReleaseGroupSpecification | No | No | {"value":"^(BMF)$"} |
| c0kE | ReleaseGroupSpecification | No | No | {"value":"^(c0kE)$"} |
| Chotab | ReleaseGroupSpecification | No | No | {"value":"^(Chotab)$"} |
| CRiSC | ReleaseGroupSpecification | No | No | {"value":"^(CRiSC)$"} |
| CtrlHD | ReleaseGroupSpecification | No | No | {"value":"^(CtrlHD)$"} |
| D-Z0N3 | ReleaseGroupSpecification | No | No | {"value":"^(D-Z0N3)$"} |
| Dariush | ReleaseGroupSpecification | No | No | {"value":"^(Dariush)$"} |
| decibeL | ReleaseGroupSpecification | No | No | {"value":"^(decibeL)$"} |
| DON | ReleaseGroupSpecification | No | No | {"value":"^(DON)$"} |
| EbP | ReleaseGroupSpecification | No | No | {"value":"^(EbP)$"} |
| EDPH | ReleaseGroupSpecification | No | No | {"value":"^(EDPH)$"} |
| Geek | ReleaseGroupSpecification | No | No | {"value":"^(Geek)$"} |
| LolHD | ReleaseGroupSpecification | No | No | {"value":"^(LolHD)$"} |
| NCmt | ReleaseGroupSpecification | No | No | {"value":"^(NCmt)$"} |
| PTer | ReleaseGroupSpecification | No | No | {"value":"^(PTer)$"} |
| TayTO | ReleaseGroupSpecification | No | No | {"value":"^(TayTO)$"} |
| TDD | ReleaseGroupSpecification | No | No | {"value":"^(TDD)$"} |
| TnP | ReleaseGroupSpecification | No | No | {"value":"^(TnP)$"} |
| VietHD | ReleaseGroupSpecification | No | No | {"value":"^(VietHD)$"} |
| ZQ | ReleaseGroupSpecification | No | No | {"value":"^(ZQ)$"} |

### HD Bluray Tier 02 (67)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| BLURAY | SourceSpecification | Yes | No | {"value":9} |
| Not REMUX | QualityModifierSpecification | Yes | Yes | {"value":5} |
| Not 2160p | ResolutionSpecification | Yes | Yes | {"value":2160} |
| EA | ReleaseGroupSpecification | No | No | {"value":"^(EA)$"} |
| HiDt | ReleaseGroupSpecification | No | No | {"value":"^(HiDt)$"} |
| HiSD | ReleaseGroupSpecification | No | No | {"value":"^(HiSD)$"} |
| iFT | ReleaseGroupSpecification | No | No | {"value":"^(iFT)$"} |
| NTb | ReleaseGroupSpecification | No | No | {"value":"^(NTb)$"} |
| QOQ | ReleaseGroupSpecification | No | No | {"value":"^(QOQ)$"} |
| SA89 | ReleaseGroupSpecification | No | No | {"value":"^(SA89)$"} |
| sbR | ReleaseGroupSpecification | No | No | {"value":"^(sbR)$"} |

### HD Bluray Tier 03 (68)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| BLURAY | SourceSpecification | Yes | No | {"value":9} |
| Not REMUX | QualityModifierSpecification | Yes | Yes | {"value":5} |
| Not 2160p | ResolutionSpecification | Yes | Yes | {"value":2160} |
| BHDStudio | ReleaseGroupSpecification | No | No | {"value":"^(BHDStudio)$"} |
| HONE | ReleaseGroupSpecification | No | No | {"value":"^(HONE)$"} |
| LoRD | ReleaseGroupSpecification | No | No | {"value":"^(LoRD)$"} |
| playHD | ReleaseGroupSpecification | No | No | {"value":"^(playHD)$"} |
| SPHD | ReleaseGroupSpecification | No | No | {"value":"^(SPHD)$"} |

### STAN (69)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Stan | ReleaseTitleSpecification | Yes | No | {"value":"\\b(stan)\\b[ ._-]web[ ._-]?(dl\|rip)?\\b"} |
| WEBDL | SourceSpecification | No | No | {"value":7} |
| WEBRIP | SourceSpecification | No | No | {"value":8} |

### PCOK (70)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Peacock TV | ReleaseTitleSpecification | Yes | No | {"value":"\\b(pcok\|peacock)\\b"} |
| WEBDL | SourceSpecification | No | No | {"value":7} |
| WEBRIP | SourceSpecification | No | No | {"value":8} |

### PMTP (71)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Paramount+ | ReleaseTitleSpecification | Yes | No | {"value":"\\b(pmtp\|Paramount Plus)\\b"} |
| WEBDL | SourceSpecification | No | No | {"value":7} |
| WEBRIP | SourceSpecification | No | No | {"value":8} |

### NF (72)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Netflix | ReleaseTitleSpecification | Yes | No | {"value":"\\b(nf\|netflix(u?hd)?)\\b"} |
| WEBDL | SourceSpecification | No | No | {"value":7} |
| WEBRIP | SourceSpecification | No | No | {"value":8} |

### MA (73)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Movies Anywhere | ReleaseTitleSpecification | Yes | No | {"value":"(?&lt;!dts[ .-]?hd[ .-]?)ma\\b(?=.*\\bweb[ ._-]?(dl\|rip)\\b)"} |

### MAX (74)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Max | ReleaseTitleSpecification | Yes | No | {"value":"\\b((?&lt;!hbo[ ._-])max)\\b(?=[ ._-]web[ ._-]?(dl\|rip)\\b)"} |
| WEBDL | SourceSpecification | No | No | {"value":7} |
| WEBRIP | SourceSpecification | No | No | {"value":8} |

### Hulu (75)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Hulu | ReleaseTitleSpecification | Yes | No | {"value":"\\b(hulu)\\b"} |
| WEBDL | SourceSpecification | No | No | {"value":7} |
| WEBRIP | SourceSpecification | No | No | {"value":8} |

### HMAX (76)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| HBO Max | ReleaseTitleSpecification | Yes | No | {"value":"\\b(hmax\|hbom\|hbo[ ._-]max)\\b(?=[ ._-]web[ ._-]?(dl\|rip)\\b)"} |
| WEBDL | SourceSpecification | No | No | {"value":7} |
| WEBRIP | SourceSpecification | No | No | {"value":8} |

### HBO (77)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| HBO | ReleaseTitleSpecification | Yes | No | {"value":"\\b(hbo)(?![ ._-]max)\\b(?=[ ._-]web[ ._-]?(dl\|rip)\\b)"} |
| WEBDL | SourceSpecification | No | No | {"value":7} |
| WEBRIP | SourceSpecification | No | No | {"value":8} |

### DSNP (78)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Disney+ | ReleaseTitleSpecification | Yes | No | {"value":"\\b(dsnp\|dsny\|disney\|Disney\\+)\\b"} |
| WEBDL | SourceSpecification | No | No | {"value":7} |
| WEBRIP | SourceSpecification | No | No | {"value":8} |

### CRiT (79)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| CRiT | ReleaseTitleSpecification | Yes | No | {"value":"\\b(CRiT)\\b"} |
| WEBDL | SourceSpecification | No | No | {"value":7} |
| WEBRIP | SourceSpecification | No | No | {"value":8} |
| Not Criterion RlsGrp | ReleaseGroupSpecification | Yes | Yes | {"value":"^(Criterion)$"} |

### BCORE (80)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Bravia Core | ReleaseTitleSpecification | Yes | No | {"value":"\\b(BCORE)\\b"} |
| WEBDL | SourceSpecification | No | No | {"value":7} |
| WEBRIP | SourceSpecification | No | No | {"value":8} |

### ATVP (81)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Apple TV+ | ReleaseTitleSpecification | Yes | No | {"value":"\\b(atvp\|aptv\|Apple TV\\+)\\b"} |
| WEBDL | SourceSpecification | No | No | {"value":7} |
| WEBRIP | SourceSpecification | No | No | {"value":8} |

### AMZN (82)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Amazon | ReleaseTitleSpecification | Yes | No | {"value":"\\b(amzn\|amazon(hd)?)\\b"} |
| WEBDL | SourceSpecification | No | No | {"value":7} |
| WEBRIP | SourceSpecification | No | No | {"value":8} |

### Language: Not Original (83)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Not Original Language | LanguageSpecification | No | Yes | {"value":-2,"exceptLanguage":false} |

### Language: Not Original or English (85)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Not Original | LanguageSpecification | Yes | Yes | {"value":-2,"exceptLanguage":false} |
| Not English | LanguageSpecification | Yes | Yes | {"value":4,"exceptLanguage":false} |

### Language: Prefer English (86)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| English Language | LanguageSpecification | No | No | {"value":4,"exceptLanguage":false} |

### Language: English + Original (87)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| English | LanguageSpecification | Yes | No | {"value":4,"exceptLanguage":false} |
| DL | ReleaseTitleSpecification | No | No | {"value":"(?&lt;!WEB[-_. ]?)\\b(DL)\\b"} |
| ML | ReleaseTitleSpecification | No | No | {"value":"\\b(ML)\\b"} |

## Naming conventions

**Provenance.** The operator sourced these naming conventions from TRaSH Guides.

```json
{
  "renameMovies": true,
  "replaceIllegalCharacters": false,
  "colonReplacementFormat": "delete",
  "standardMovieFormat": "{Movie CleanTitle} {(Release Year)} {tmdb-{TmdbId}} - {{Edition Tags}} {[MediaInfo 3D]}{[Custom Formats]}{[Quality Full]}{[Mediainfo AudioCodec}{ Mediainfo AudioChannels]}{[MediaInfo VideoDynamicRangeType]}{[Mediainfo VideoCodec]}{-Release Group}",
  "movieFolderFormat": "{Movie CleanTitle} ({Release Year})",
  "id": 1
}
```

## Media management

```json
{
  "autoUnmonitorPreviouslyDownloadedMovies": true,
  "recycleBin": "",
  "recycleBinCleanupDays": 7,
  "downloadPropersAndRepacks": "doNotPrefer",
  "createEmptyMovieFolders": false,
  "deleteEmptyFolders": true,
  "fileDate": "none",
  "rescanAfterRefresh": "always",
  "autoRenameFolders": false,
  "pathsDefaultStatic": false,
  "setPermissionsLinux": false,
  "chmodFolder": "755",
  "chownGroup": "",
  "skipFreeSpaceCheckWhenImporting": false,
  "minimumFreeSpaceWhenImporting": 100,
  "copyUsingHardlinks": true,
  "useScriptImport": false,
  "scriptImportPath": "",
  "importExtraFiles": false,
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
  "checkForFinishedDownloadInterval": 1,
  "autoRedownloadFailed": true,
  "autoRedownloadFailedFromInteractiveSearch": true,
  "id": 1
}
```

## Languages

Language IDs recognized by this application. Profile settings and language custom-format rules show the configured policy.

| ID | Language |
| --- | --- |
| -1 | Any |
| -2 | Original |
| 0 | Unknown |
| 51 | Afrikaans |
| 50 | Albanian |
| 31 | Arabic |
| 34 | Bengali |
| 41 | Bosnian |
| 29 | Bulgarian |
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
| 57 | Georgian |
| 4 | German |
| 20 | Greek |
| 23 | Hebrew |
| 26 | Hindi |
| 22 | Hungarian |
| 9 | Icelandic |
| 44 | Indonesian |
| 5 | Italian |
| 8 | Japanese |
| 49 | Kannada |
| 21 | Korean |
| 36 | Latvian |
| 24 | Lithuanian |
| 46 | Macedonian |
| 48 | Malayalam |
| 52 | Marathi |
| 56 | Mongolian |
| 15 | Norwegian |
| 33 | Persian |
| 12 | Polish |
| 18 | Portuguese |
| 30 | Portuguese (Brazil) |
| 27 | Romanian |
| 55 | Romansh |
| 11 | Russian |
| 40 | Serbian |
| 35 | Slovak |
| 47 | Slovenian |
| 3 | Spanish |
| 37 | Spanish (Latino) |
| 14 | Swedish |
| 53 | Tagalog |
| 43 | Tamil |
| 45 | Telugu |
| 28 | Thai |
| 17 | Turkish |
| 32 | Ukrainian |
| 54 | Urdu |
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
    "movieCategory": "movies",
    "recentMoviePriority": 0,
    "olderMoviePriority": 0,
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
    "movieCategory": "movies",
    "recentMoviePriority": -100,
    "olderMoviePriority": -100
  }
}
```


## Remote path mappings

No records returned.

Host and path aliases are consistent within this inventory. Recognizable library suffixes are retained where possible. Download-client credentials are redacted.
