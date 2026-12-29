# Sonarr-Anime inventory

Read-only snapshot taken 2026-12-25 23:45 UTC. Connection settings are in the ignored local environment file.

## Connectivity

| Check | Result |
| --- | --- |
| Application endpoint | `SONARR_ANIME_URL` |
| API key | Present locally |
| Ping | HTTP 200 |
| API system status | HTTP 200 |
| Application version | 4.0.20.3014 |

## Root folders

| ID | Library root | Accessible | Free bytes | Unmapped folders |
| --- | --- | --- | --- | --- |
| 6 | [path-1]/anime | Yes | 5199875670016 | 0 |
| 9 | [path-2]/anime | Yes | 5199875670016 | 0 |

## Quality profiles

**Operator usage.** Profiles beginning with `z` are unused defaults, with `zAny` excepted. The four-profile fallback rule is documented in the [Radarr inventory](radarr.md#quality-profiles).

7 quality profiles. Quality order is the order returned by the API.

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

Configured zero-score format IDs (45) — 98, 97, 95, 94, 93, 92, 91, 90, 89, 88, 87, 86, 85, 84, 83, 82, 81, 80, 79, 78, 77, 76, 75, 74, 73, 72, 71, 70, 69, 68, 67, 66, 65, 64, 63, 62, 61, 60, 59, 58, 57, 56, 55, 54, 53.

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

Configured zero-score format IDs (45) — 98, 97, 95, 94, 93, 92, 91, 90, 89, 88, 87, 86, 85, 84, 83, 82, 81, 80, 79, 78, 77, 76, 75, 74, 73, 72, 71, 70, 69, 68, 67, 66, 65, 64, 63, 62, 61, 60, 59, 58, 57, 56, 55, 54, 53.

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

Configured zero-score format IDs (45) — 98, 97, 95, 94, 93, 92, 91, 90, 89, 88, 87, 86, 85, 84, 83, 82, 81, 80, 79, 78, 77, 76, 75, 74, 73, 72, 71, 70, 69, 68, 67, 66, 65, 64, 63, 62, 61, 60, 59, 58, 57, 56, 55, 54, 53.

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

Configured zero-score format IDs (45) — 98, 97, 95, 94, 93, 92, 91, 90, 89, 88, 87, 86, 85, 84, 83, 82, 81, 80, 79, 78, 77, 76, 75, 74, 73, 72, 71, 70, 69, 68, 67, 66, 65, 64, 63, 62, 61, 60, 59, 58, 57, 56, 55, 54, 53.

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

Configured zero-score format IDs (45) — 98, 97, 95, 94, 93, 92, 91, 90, 89, 88, 87, 86, 85, 84, 83, 82, 81, 80, 79, 78, 77, 76, 75, 74, 73, 72, 71, 70, 69, 68, 67, 66, 65, 64, 63, 62, 61, 60, 59, 58, 57, 56, 55, 54, 53.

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

Configured zero-score format IDs (45) — 98, 97, 95, 94, 93, 92, 91, 90, 89, 88, 87, 86, 85, 84, 83, 82, 81, 80, 79, 78, 77, 76, 75, 74, 73, 72, 71, 70, 69, 68, 67, 66, 65, 64, 63, 62, 61, 60, 59, 58, 57, 56, 55, 54, 53.

### Remux-1080p - Anime

| Profile ID | Upgrades allowed | Cutoff | Minimum format score | Cutoff format score | Minimum upgrade format score | Profile language |
| --- | --- | --- | --- | --- | --- | --- |
| 9 | Yes | Bluray-1080p (1004) | 100 | 10000 | 1 | — |

Quality order

| Position | Quality or group | ID | Allowed | Group members in order |
| --- | --- | --- | --- | --- |
| 1 | Bluray-2160p Remux | 21 | No | — |
| 2 | HDTV-2160p | 16 | No | — |
| 3 | WEB-2160p | 1008 | No | WEBRip-2160p [disabled], WEBDL-2160p [disabled] |
| 4 | Bluray-2160p | 19 | No | — |
| 5 | Raw-HD | 10 | No | — |
| 6 | Unknown | 0 | No | — |
| 7 | Bluray-576p | 22 | No | — |
| 8 | SDTV | 1 | Yes | — |
| 9 | DVD | 2 | Yes | — |
| 10 | WEB-480p | 1006 | Yes | WEBRip-480p [allowed], WEBDL-480p [allowed] |
| 11 | Bluray-480p | 13 | Yes | — |
| 12 | WEB-720p | 1005 | Yes | HDTV-720p [allowed], WEBRip-720p [allowed], WEBDL-720p [allowed] |
| 13 | Bluray-720p | 6 | Yes | — |
| 14 | WEB 1080p | 1002 | Yes | HDTV-1080p [allowed], WEBRip-1080p [allowed], WEBDL-1080p [allowed] |
| 15 | Bluray-1080p | 1004 | Yes | Bluray-1080p [allowed], Bluray-1080p Remux [allowed] |

Nonzero custom-format scores

| Format ID | Custom format | Score |
| --- | --- | --- |
| 92 | ADN | 1 |
| 91 | ABEMA | 1 |
| 90 | FUNi | 2 |
| 89 | VRV | 3 |
| 88 | AMZN | 3 |
| 87 | NF | 4 |
| 86 | DSNP | 5 |
| 85 | CR | 6 |
| 84 | Anime Dual Audio | 2000 |
| 82 | v4 | 4 |
| 81 | v3 | 3 |
| 80 | v2 | 2 |
| 79 | v1 | 1 |
| 78 | v0 | -51 |
| 76 | AV1 | -10000 |
| 75 | Anime LQ Groups | -10000 |
| 74 | Anime Raws | -10000 |
| 73 | Anime Web Tier 06 (FanSubs) | 100 |
| 72 | Anime Web Tier 05 (FanSubs) | 200 |
| 71 | Anime Web Tier 04 (Official Subs) | 300 |
| 70 | Remux Tier 02 | 1000 |
| 69 | Remux Tier 01 | 1050 |
| 68 | WEB Tier 03 | 150 |
| 67 | Anime Web Tier 03 (Official Subs) | 400 |
| 66 | WEB Tier 02 | 150 |
| 65 | WEB Tier 01 | 350 |
| 64 | Dubs Only | -10000 |
| 63 | VOSTFR | -10000 |
| 62 | Anime BD Tier 03 (SeaDex Muxers) | 1200 |
| 61 | Anime BD Tier 04 (SeaDex Muxers) | 1100 |
| 60 | Anime BD Tier 05 (Remuxes) | 1000 |
| 59 | Anime BD Tier 06 (FanSubs) | 900 |
| 58 | Anime BD Tier 07 (P2P/Scene) | 800 |
| 57 | Anime BD Tier 08 (Mini Encodes) | 700 |
| 56 | Anime Web Tier 01 (Muxers) | 600 |
| 55 | Anime Web Tier 02 (Top FanSubs) | 500 |
| 54 | Anime BD Tier 02 (SeaDex Muxers) | 1300 |
| 53 | Anime BD Tier 01 (Top SeaDex Muxers) | 1400 |

Configured zero-score format IDs (7) — 98, 97, 95, 94, 93, 83, 77.

## Quality definitions

**Provenance.** The operator sourced these quality definitions from TRaSH Guides.

| ID | Quality | Minimum | Preferred | Maximum | API units |
| --- | --- | --- | --- | --- | --- |
| 1 | Unknown | 1 | 5 | 199.9 | MB/min |
| 2 | SDTV | 5 | 995 | — | MB/min |
| 3 | WEBRip-480p | 5 | 995 | — | MB/min |
| 4 | WEBDL-480p | 5 | 995 | — | MB/min |
| 5 | DVD | 5 | 995 | — | MB/min |
| 6 | Bluray-480p | 5 | 995 | — | MB/min |
| 22 | Bluray-576p | 5 | 995 | — | MB/min |
| 7 | HDTV-720p | 5 | 995 | — | MB/min |
| 8 | HDTV-1080p | 5 | 995 | — | MB/min |
| 9 | Raw-HD | 4 | 995 | — | MB/min |
| 10 | WEBRip-720p | 5 | 995 | — | MB/min |
| 11 | WEBDL-720p | 5 | 995 | — | MB/min |
| 12 | Bluray-720p | 5 | 995 | — | MB/min |
| 13 | WEBRip-1080p | 5 | 995 | — | MB/min |
| 14 | WEBDL-1080p | 5 | 995 | — | MB/min |
| 15 | Bluray-1080p | 5 | 995 | — | MB/min |
| 16 | Bluray-1080p Remux | 5 | 995 | — | MB/min |
| 17 | HDTV-2160p | 5 | 995 | — | MB/min |
| 18 | WEBRip-2160p | 5 | 995 | — | MB/min |
| 19 | WEBDL-2160p | 5 | 995 | — | MB/min |
| 20 | Bluray-2160p | 5 | 995 | — | MB/min |
| 21 | Bluray-2160p Remux | 5 | 995 | — | MB/min |

## Custom formats

**Provenance.** The operator sourced these custom formats from TRaSH Guides.

45 custom formats. Scoring is assigned in the quality profiles.

### Anime BD Tier 01 (Top SeaDex Muxers) (53)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Bluray | SourceSpecification | No | No | {"value":6} |
| Bluray Remux | SourceSpecification | No | No | {"value":7} |
| DVD | SourceSpecification | No | No | {"value":5} |
| Aergia | ReleaseTitleSpecification | No | No | {"value":"\\[Aergia\\]\|-Aergia(?!-raws)\\b"} |
| Arg0 | ReleaseTitleSpecification | No | No | {"value":"\\b(Arg0)\\b"} |
| Legion | ReleaseTitleSpecification | No | No | {"value":"\\[Legion\\]\|-Legion\\b"} |
| LYS1TH3A | ReleaseTitleSpecification | No | No | {"value":"\\b(LYS1TH3A)\\b"} |
| OZR | ReleaseTitleSpecification | No | No | {"value":"\\b(OZR)\\b"} |
| sam | ReleaseTitleSpecification | No | No | {"value":"\\[sam\\]\|-sam\\b"} |
| SCY | ReleaseTitleSpecification | No | No | {"value":"\\b(SCY)\\b"} |
| smol | ReleaseTitleSpecification | No | No | {"value":"\\[smol\\]\|-smol\\b"} |
| SoM | ReleaseTitleSpecification | No | No | {"value":"\\[SoM\\]\|-SoM\\b"} |
| Vanilla | ReleaseTitleSpecification | No | No | {"value":"\\[Vanilla\\]\|-Vanilla\\b"} |
| Vodes | ReleaseTitleSpecification | No | No | {"value":"\\[Vodes\\]\|(?&lt;!Not)-Vodes\\b"} |
| ZeroBuild | ReleaseTitleSpecification | No | No | {"value":"\\b(ZeroBuild)\\b"} |

### Anime BD Tier 02 (SeaDex Muxers) (54)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Bluray | SourceSpecification | No | No | {"value":6} |
| Bluray Remux | SourceSpecification | No | No | {"value":7} |
| DVD | SourceSpecification | No | No | {"value":5} |
| 0x539 | ReleaseTitleSpecification | No | No | {"value":"\\b(0x539)\\b"} |
| Alt | ReleaseTitleSpecification | No | No | {"value":"\\[Alt\\]\|-Alt\\b"} |
| ARC | ReleaseTitleSpecification | No | No | {"value":"\\[ARC\\]\|-ARC\\b"} |
| Arid | ReleaseTitleSpecification | No | No | {"value":"\\[Arid\\]\|-Arid\\b"} |
| aro | ReleaseTitleSpecification | No | No | {"value":"\\b(aro)\\b"} |
| Baws | ReleaseTitleSpecification | No | No | {"value":"\\b(Baws)\\b"} |
| BKC | ReleaseTitleSpecification | No | No | {"value":"\\b(BKC)\\b"} |
| Brrrrrrr | ReleaseTitleSpecification | No | No | {"value":"\\b(Brrrrrrr)\\b"} |
| Chotab | ReleaseTitleSpecification | No | No | {"value":"\\b(Chotab)\\b"} |
| Crow | ReleaseTitleSpecification | No | No | {"value":"\\[Crow\\]\|-Crow\\b"} |
| CsS | ReleaseTitleSpecification | No | No | {"value":"\\b(CsS)\\b"} |
| CUNNY | ReleaseTitleSpecification | No | No | {"value":"\\b(CUNNY)\\b"} |
| Cunnysseur | ReleaseTitleSpecification | No | No | {"value":"\\b(Cunnysseur)\\b"} |
| D-Z0N3 | ReleaseTitleSpecification | No | No | {"value":"\\b(D-Z0N3)\\b"} |
| Dae | ReleaseTitleSpecification | No | No | {"value":"\\b(Dae)\\b"} |
| Datte13 | ReleaseTitleSpecification | No | No | {"value":"\\b(Datte13)\\b"} |
| DemiHuman | ReleaseTitleSpecification | No | No | {"value":"\\[DemiHuman\\]\|-DemiHuman\\b"} |
| Drag | ReleaseTitleSpecification | No | No | {"value":"\\[Drag\\]\|-Drag\\b"} |
| FLFL | ReleaseTitleSpecification | No | No | {"value":"\\b(FLFL)\\b"} |
| hydes | ReleaseTitleSpecification | No | No | {"value":"\\b(hydes)\\b"} |
| iKaos | ReleaseTitleSpecification | No | No | {"value":"\\b(iKaos)\\b"} |
| JySzE | ReleaseTitleSpecification | No | No | {"value":"\\b(JySzE)\\b"} |
| LostYears | ReleaseTitleSpecification | No | No | {"value":"\\b(LostYears)\\b"} |
| Lulu | ReleaseTitleSpecification | No | No | {"value":"\\[Lulu\\]\|-Lulu\\b"} |
| Matsya | ReleaseTitleSpecification | No | No | {"value":"\\b(Matsya)\\b"} |
| MC | ReleaseTitleSpecification | No | No | {"value":"\\b(MC)\\b"} |
| McBalls | ReleaseTitleSpecification | No | No | {"value":"\\b(McBalls)\\b"} |
| Metal | ReleaseTitleSpecification | No | No | {"value":"\\[Metal\\]\|-Metal\\b"} |
| Moxie | ReleaseTitleSpecification | No | No | {"value":"\\[Moxie\\]\|-Moxie\\b"} |
| MTBB | ReleaseTitleSpecification | No | No | {"value":"\\b(MTBB)\\b"} |
| Not-Vodes | ReleaseTitleSpecification | No | No | {"value":"\\[Not-Vodes\\]\|-Not-Vodes\\b"} |
| Noyr | ReleaseTitleSpecification | No | No | {"value":"\\b(Noyr)\\b"} |
| NSDAB | ReleaseTitleSpecification | No | No | {"value":"\\b(NSDAB)\\b"} |
| Okay-Subs | ReleaseTitleSpecification | No | No | {"value":"\\b(Okay-Subs)\\b"} |
| pog42 | ReleaseTitleSpecification | No | No | {"value":"\\b(pog42)\\b"} |
| pyroneko | ReleaseTitleSpecification | No | No | {"value":"\\b(pyroneko)\\b"} |
| RAI | ReleaseTitleSpecification | No | No | {"value":"\\b(RAI)\\b"} |
| Reza | ReleaseTitleSpecification | No | No | {"value":"\\b(Reza)\\b"} |
| Shimatta | ReleaseTitleSpecification | No | No | {"value":"\\b(Shimatta)\\b"} |
| Smoke | ReleaseTitleSpecification | No | No | {"value":"\\[Smoke\\]\|-Smoke\\b"} |
| Spirale | ReleaseTitleSpecification | No | No | {"value":"\\b(Spirale)\\b"} |
| Thighs | ReleaseTitleSpecification | No | No | {"value":"\\[Thighs\\]\|-Thighs\\b"} |
| UDF | ReleaseTitleSpecification | No | No | {"value":"\\b(UDF)\\b"} |
| Yuki | ReleaseTitleSpecification | No | No | {"value":"\\[Yuki\\]\|-Yuki\\b"} |

### Anime Web Tier 02 (Top FanSubs) (55)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| WEBDL | SourceSpecification | No | No | {"value":3} |
| WEBRIP | SourceSpecification | No | No | {"value":4} |
| WEB | SourceSpecification | No | No | {"value":1} |
| 0x539 | ReleaseTitleSpecification | No | No | {"value":"\\b(0x539)\\b"} |
| Asakura | ReleaseTitleSpecification | No | No | {"value":"\\[Asakura\\]\|-Asakura\\b"} |
| Cyan | ReleaseTitleSpecification | No | No | {"value":"\\[Cyan\\]\|-Cyan\\b"} |
| Dae | ReleaseTitleSpecification | No | No | {"value":"\\[Dae\\]\|-Dae\\b"} |
| Foxtrot | ReleaseTitleSpecification | No | No | {"value":"\\[Foxtrot\\]\|-Foxtrot\\b"} |
| Gao | ReleaseTitleSpecification | No | No | {"value":"\\[Gao\\]\|-Gao\\b"} |
| GSK_kun | ReleaseTitleSpecification | No | No | {"value":"\\b(GSK[._-]kun)\\b"} |
| Half-Baked | ReleaseTitleSpecification | No | No | {"value":"\\b(Half-Baked)\\b"} |
| HatSubs | ReleaseTitleSpecification | No | No | {"value":"\\b(HatSubs)\\b"} |
| MALD | ReleaseTitleSpecification | No | No | {"value":"\\b(MALD)\\b"} |
| MTBB | ReleaseTitleSpecification | No | No | {"value":"\\b(MTBB)\\b"} |
| Not-Vodes | ReleaseTitleSpecification | No | No | {"value":"\\[Not-Vodes\\]\|-Not-Vodes\\b"} |
| Okay-Subs | ReleaseTitleSpecification | No | No | {"value":"\\b(Okay-Subs)\\b"} |
| Pizza | ReleaseTitleSpecification | No | No | {"value":"\\[Pizza\\]\|-Pizza\\b"} |
| Reza | ReleaseTitleSpecification | No | No | {"value":"\\b(Reza)\\b"} |
| Slyfox | ReleaseTitleSpecification | No | No | {"value":"\\b(Slyfox)\\b"} |
| SoLCE | ReleaseTitleSpecification | No | No | {"value":"\\b(SoLCE)\\b"} |
| Tenshi | ReleaseTitleSpecification | No | No | {"value":"\\[tenshi\\]\|-tenshi$"} |

### Anime Web Tier 01 (Muxers) (56)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| WEBDL | SourceSpecification | No | No | {"value":3} |
| WEBRIP | SourceSpecification | No | No | {"value":4} |
| WEB | SourceSpecification | No | No | {"value":1} |
| Arg0 | ReleaseTitleSpecification | No | No | {"value":"\\b(Arg0)\\b"} |
| Arid | ReleaseTitleSpecification | No | No | {"value":"\\[Arid\\]\|-Arid\\b"} |
| Baws | ReleaseTitleSpecification | No | No | {"value":"\\b(Baws)\\b"} |
| LostYears | ReleaseTitleSpecification | No | No | {"value":"\\b(LostYears)\\b"} |
| LYS1TH3A | ReleaseTitleSpecification | No | No | {"value":"\\b(LYS1TH3A)\\b"} |
| McBalls | ReleaseTitleSpecification | No | No | {"value":"\\b(McBalls)\\b"} |
| sam | ReleaseTitleSpecification | No | No | {"value":"\\[sam\\]\|-sam\\b"} |
| SCY | ReleaseTitleSpecification | No | No | {"value":"\\b(SCY)\\b"} |
| Setsugen | ReleaseTitleSpecification | No | No | {"value":"\\b(Setsugen)\\b"} |
| smol | ReleaseTitleSpecification | No | No | {"value":"\\[smol\\]\|-smol\\b"} |
| SoM | ReleaseTitleSpecification | No | No | {"value":"\\[SoM\\]\|-SoM\\b"} |
| Vodes | ReleaseTitleSpecification | No | No | {"value":"\\[Vodes\\]\|(?&lt;!Not)-Vodes\\b"} |
| Z4ST1N | ReleaseTitleSpecification | No | No | {"value":"\\b(Z4ST1N)\\b"} |
| ZeroBuild | ReleaseTitleSpecification | No | No | {"value":"\\b(ZeroBuild)\\b"} |

### Anime BD Tier 08 (Mini Encodes) (57)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Bluray | SourceSpecification | No | No | {"value":6} |
| Bluray Remux | SourceSpecification | No | No | {"value":7} |
| DVD | SourceSpecification | No | No | {"value":5} |
| AkihitoSubs | ReleaseTitleSpecification | No | No | {"value":"\\b(AkihitoSubs)\\b"} |
| Arukoru | ReleaseTitleSpecification | No | No | {"value":"\\b(Arukoru)\\b"} |
| EDGE | ReleaseTitleSpecification | No | No | {"value":"\\[EDGE\\]\|-EDGE\\b"} |
| EMBER | ReleaseTitleSpecification | No | No | {"value":"\\[EMBER\\]\|-EMBER\\b"} |
| GHOST | ReleaseTitleSpecification | No | No | {"value":"\\[GHOST\\]\|-GHOST\\b"} |
| Judas | ReleaseTitleSpecification | No | No | {"value":"\\[Judas\\]\|-Judas"} |
| naiyas | ReleaseTitleSpecification | No | No | {"value":"\\[naiyas\\]\|-naiyas\\b"} |
| Nep_Blanc | ReleaseTitleSpecification | No | No | {"value":"\\b(Nep[ ._-]Blanc)\\b"} |
| Prof | ReleaseTitleSpecification | No | No | {"value":"\\[Prof\\]\|-Prof\\b"} |
| Shirσ | ReleaseTitleSpecification | No | No | {"value":"\\b(Shirσ)\\b"} |
| YURASAKA | ReleaseTitleSpecification | No | No | {"value":"\\[YURASUKA\\]\|-YURASUKA\\b"} |

### Anime BD Tier 07 (P2P/Scene) (58)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Bluray | SourceSpecification | No | No | {"value":6} |
| Bluray Remux | SourceSpecification | No | No | {"value":7} |
| DVD | SourceSpecification | No | No | {"value":5} |
| A-L | ReleaseTitleSpecification | No | No | {"value":"\\b(A-L)\\b"} |
| ANiHLS | ReleaseTitleSpecification | No | No | {"value":"\\b(ANiHLS)\\b"} |
| CBM | ReleaseTitleSpecification | No | No | {"value":"\\b(CBM)\\b"} |
| DHD | ReleaseTitleSpecification | No | No | {"value":"\\b(DHD)\\b"} |
| DragsterPS | ReleaseTitleSpecification | No | No | {"value":"\\b(DragsterPS)\\b"} |
| HAiKU | ReleaseTitleSpecification | No | No | {"value":"\\b(HAiKU)\\b"} |
| Hark0N | ReleaseTitleSpecification | No | No | {"value":"\\b(Hark0N)\\b"} |
| iAHD | ReleaseTitleSpecification | No | No | {"value":"\\b(iAHD)\\b"} |
| inid4c | ReleaseTitleSpecification | No | No | {"value":"\\b(inid4c)\\b"} |
| KiyoshiStar | ReleaseTitleSpecification | No | No | {"value":"\\b(KS\|KiyoshiStar)\\b"} |
| MCR | ReleaseTitleSpecification | No | No | {"value":"\\b(MCR)\\b"} |
| NPC | ReleaseTitleSpecification | No | No | {"value":"\\[NPC\\]\|-NPC\\b"} |
| RedBlade | ReleaseTitleSpecification | No | No | {"value":"\\b(RedBlade)\\b"} |
| RH | ReleaseTitleSpecification | No | No | {"value":"\\b(RH)\\b"} |
| SEV | ReleaseTitleSpecification | No | No | {"value":"\\b(SEV)\\b"} |
| STRiFE | ReleaseTitleSpecification | No | No | {"value":"\\[STRiFE\\]\|-STRiFE\\b"} |
| TENEIGHTY | ReleaseTitleSpecification | No | No | {"value":"\\b(TENEIGHTY)\\b"} |
| WaLMaRT | ReleaseTitleSpecification | No | No | {"value":"\\b(WaLMaRT)\\b"} |

### Anime BD Tier 06 (FanSubs) (59)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Bluray | SourceSpecification | No | No | {"value":6} |
| Bluray Remux | SourceSpecification | No | No | {"value":7} |
| DVD | SourceSpecification | No | No | {"value":5} |
| Afro | ReleaseTitleSpecification | No | No | {"value":"\\[Afro\\]\|-Afro\\b"} |
| Akai | ReleaseTitleSpecification | No | No | {"value":"\\[Akai\\]\|-Akai\\b"} |
| Almighty | ReleaseTitleSpecification | No | No | {"value":"\\[Almighty\\]\|-Almighty\\b"} |
| ANE | ReleaseTitleSpecification | No | No | {"value":"\\[ANE\\]\|-ANE$"} |
| Asenshi | ReleaseTitleSpecification | No | No | {"value":"\\b(Asenshi)\\b"} |
| BlurayDesuYo | ReleaseTitleSpecification | No | No | {"value":"\\b(BlurayDesuYo)\\b"} |
| Bunny-Apocalypse | ReleaseTitleSpecification | No | No | {"value":"\\b(Bunny-Apocalypse)\\b"} |
| CH | ReleaseTitleSpecification | No | No | {"value":"\\[CH\\]\|-CH\\b"} |
| EJF | ReleaseTitleSpecification | No | No | {"value":"\\b(EJF)\\b"} |
| Exiled-Destiny | ReleaseTitleSpecification | No | No | {"value":"\\b(Exiled-Destiny\|E-D)\\b"} |
| FFF | ReleaseTitleSpecification | No | No | {"value":"\\b(FFF)\\b"} |
| Final8 | ReleaseTitleSpecification | No | No | {"value":"\\b(Final8)\\b"} |
| GS | ReleaseTitleSpecification | No | No | {"value":"\\b(GS)\\b"} |
| Harunatsu | ReleaseTitleSpecification | No | No | {"value":"\\[Harunatsu\\]\|-Harunatsu\\b"} |
| Impatience | ReleaseTitleSpecification | No | No | {"value":"\\[Impatience\\]\|-Impatience\\b"} |
| Inka-Subs | ReleaseTitleSpecification | No | No | {"value":"\\b(Inka-Subs)\\b"} |
| Judgement | ReleaseTitleSpecification | No | No | {"value":"\\[Judgment\\]\|-Judgment\\b"} |
| Kantai | ReleaseTitleSpecification | No | No | {"value":"\\[Kantai\\]\|-Kantai\\b"} |
| LCE | ReleaseTitleSpecification | No | No | {"value":"\\b(LCE)\\b"} |
| Licca | ReleaseTitleSpecification | No | No | {"value":"\\b(Licca)\\b"} |
| Nii-sama | ReleaseTitleSpecification | No | No | {"value":"\\[Nii-sama\\]\|-Nii-sama\\b"} |
| niizk | ReleaseTitleSpecification | No | No | {"value":"\\b(niizk)\\b"} |
| Nishi-Taku | ReleaseTitleSpecification | No | No | {"value":"\\b(Nishi-Taku)\\b"} |
| OnDeed | ReleaseTitleSpecification | No | No | {"value":"\\b(OnDeed)\\b"} |
| orz | ReleaseTitleSpecification | No | No | {"value":"\\b(orz)\\b"} |
| PAS | ReleaseTitleSpecification | No | No | {"value":"\\b(PAS)\\b"} |
| peachflavored | ReleaseTitleSpecification | No | No | {"value":"\\b(peachflavored)\\b"} |
| Saizen | ReleaseTitleSpecification | No | No | {"value":"\\b(Saizen)\\b"} |
| SCP-2223 | ReleaseTitleSpecification | No | No | {"value":"\\b(SCP-2223)\\b"} |
| SHiN-gx | ReleaseTitleSpecification | No | No | {"value":"\\b(SHiN-gx)\\b"} |
| SmugCat | ReleaseTitleSpecification | No | No | {"value":"\\b(SmugCat)\\b"} |
| Soldado | ReleaseTitleSpecification | No | No | {"value":"\\[Soldado\\]\|-Soldado\\b"} |
| Sushi | ReleaseTitleSpecification | No | No | {"value":"\\[Sushi\\]\|-Sushi\\b"} |
| Vivid | ReleaseTitleSpecification | No | No | {"value":"\\[Vivid\\]\|-Vivid\\b"} |
| Watashi | ReleaseTitleSpecification | No | No | {"value":"\\[Watashi\\]\|-Watashi\\b"} |
| Yabai | ReleaseTitleSpecification | No | No | {"value":"\\[Yabai\\]\|-Yabai\\b"} |
| Zurako | ReleaseTitleSpecification | No | No | {"value":"\\b(Zurako)\\b"} |

### Anime BD Tier 05 (Remuxes) (60)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Bluray | SourceSpecification | No | No | {"value":6} |
| Bluray Remux | SourceSpecification | No | No | {"value":7} |
| DVD | SourceSpecification | No | No | {"value":5} |
| BluDragon | ReleaseTitleSpecification | No | No | {"value":"\\b(BluDragon)\\b"} |
| D4C | ReleaseTitleSpecification | No | No | {"value":"\\b(D4C)\\b"} |
| E.N.D | ReleaseTitleSpecification | No | No | {"value":"\\b(E[.-]N[.-]D)\\b"} |
| PMR | ReleaseTitleSpecification | No | No | {"value":"^(?=.*\\b(PMR)\\b)(?=.*\\b(Remux)\\b)"} |
| Raizel | ReleaseTitleSpecification | No | No | {"value":"\\b(Raizel)\\b"} |
| REVO | ReleaseTitleSpecification | No | No | {"value":"\\b(REVO)\\b"} |
| SRLS | ReleaseTitleSpecification | No | No | {"value":"\\b(SRLS)\\b"} |
| TTGA | ReleaseTitleSpecification | No | No | {"value":"\\b(TTGA)\\b"} |
| VULCAN | ReleaseTitleSpecification | No | No | {"value":"\\b(VULCAN)\\b"} |

### Anime BD Tier 04 (SeaDex Muxers) (61)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Bluray | SourceSpecification | No | No | {"value":6} |
| Bluray Remux | SourceSpecification | No | No | {"value":7} |
| DVD | SourceSpecification | No | No | {"value":5} |
| 9volt | ReleaseTitleSpecification | No | No | {"value":"\\b(9volt)\\b"} |
| AOmundson | ReleaseTitleSpecification | No | No | {"value":"\\b(AOmundson)\\b"} |
| Asakura | ReleaseTitleSpecification | No | No | {"value":"\\[Asakura\\]\|-Asakura\\b"} |
| ASO | ReleaseTitleSpecification | No | No | {"value":"\\b(ASO)\\b"} |
| Bolshevik | ReleaseTitleSpecification | No | No | {"value":"\\[Bolshevik\\]\|-Bolshevik\\b"} |
| Bulldog | ReleaseTitleSpecification | No | No | {"value":"\\[Bulldog\\]\|-Bulldog\\b"} |
| Cait-Sidhe | ReleaseTitleSpecification | No | No | {"value":"\\b(Cait-Sidhe)\\b"} |
| Chihiro | ReleaseTitleSpecification | No | No | {"value":"\\[Chihiro\\]\|-Chihiro\\b"} |
| Chimera | ReleaseTitleSpecification | No | No | {"value":"\\[Chimera\\]\|-Chimera\\b"} |
| CoalGirls | ReleaseTitleSpecification | No | No | {"value":"\\b(CoalGirls)\\b"} |
| Commie | ReleaseTitleSpecification | No | No | {"value":"\\b(Commie)\\b"} |
| D3 | ReleaseTitleSpecification | No | No | {"value":"\\b(D3)\\b"} |
| Davinci | ReleaseTitleSpecification | No | No | {"value":"\\[Davinci\\]\|-Davinci\\b"} |
| deanzel | ReleaseTitleSpecification | No | No | {"value":"\\b(deanzel)\\b"} |
| Doki | ReleaseTitleSpecification | No | No | {"value":"\\[Doki\\]\|-Doki\\b"} |
| Dragon-Releases | ReleaseTitleSpecification | No | No | {"value":"\\b(Dragon-Releases)\\b"} |
| Foxtrot | ReleaseTitleSpecification | No | No | {"value":"\\[Foxtrot\\]\|-Foxtrot\\b"} |
| GHS | ReleaseTitleSpecification | No | No | {"value":"\\b(GHS)\\b"} |
| HaiveMind | ReleaseTitleSpecification | No | No | {"value":"\\b(HaiveMind)\\b"} |
| hchcsen | ReleaseTitleSpecification | No | No | {"value":"\\b(hchcsen)\\b"} |
| Iznjie Biznjie | ReleaseTitleSpecification | No | No | {"value":"\\b(Iznjie[ .-]Biznjie)\\b"} |
| Kaleido | ReleaseTitleSpecification | No | No | {"value":"\\b(Kaleido)\\b"} |
| karios | ReleaseTitleSpecification | No | No | {"value":"\\b(karios)\\b"} |
| kBaraka | ReleaseTitleSpecification | No | No | {"value":"\\b(kBaraka)\\b"} |
| kmplx | ReleaseTitleSpecification | No | No | {"value":"\\b(kmplx)\\b"} |
| Koitern | ReleaseTitleSpecification | No | No | {"value":"\\b(Koitern)\\b"} |
| Koten_Gars | ReleaseTitleSpecification | No | No | {"value":"\\b(Koten[ ._-]Gars)\\b"} |
| Kulot | ReleaseTitleSpecification | No | No | {"value":"\\b(Kulot)\\b"} |
| Lia | ReleaseTitleSpecification | No | No | {"value":"\\[Lia\\]\|-Lia\\b"} |
| MCLR | ReleaseTitleSpecification | No | No | {"value":"\\b(MCLR)\\b"} |
| mottoj | ReleaseTitleSpecification | No | No | {"value":"\\b(mottoj)\\b"} |
| NH | ReleaseTitleSpecification | No | No | {"value":"\\b(NH)\\b"} |
| NTRM | ReleaseTitleSpecification | No | No | {"value":"\\b(NTRM)\\b"} |
| Orphan | ReleaseTitleSpecification | No | No | {"value":"\\[Orphan\\]\|-Orphan\\b"} |
| RMX | ReleaseTitleSpecification | No | No | {"value":"\\b(RMX)\\b"} |
| SallySubs | ReleaseTitleSpecification | No | No | {"value":"\\b(SallySubs)\\b"} |
| Scriptum | ReleaseTitleSpecification | No | No | {"value":"\\b(Scriptum)\\b"} |
| ShadyCrab | ReleaseTitleSpecification | No | No | {"value":"\\b(ShadyCrab)\\b"} |
| SNSbu | ReleaseTitleSpecification | No | No | {"value":"\\b(SNSbu)\\b"} |
| SOLA | ReleaseTitleSpecification | No | No | {"value":"\\[SOLA\\]\|-SOLA\\b"} |
| THORA | ReleaseTitleSpecification | No | No | {"value":"\\b(THORA)\\b"} |
| Tsundere | ReleaseTitleSpecification | No | No | {"value":"\\[Tsundere\\]\|-Tsundere(?!-)\\b"} |
| UWU | ReleaseTitleSpecification | No | No | {"value":"\\b(UWU)\\b"} |
| xPearse | ReleaseTitleSpecification | No | No | {"value":"\\b(xPearse)\\b"} |

### Anime BD Tier 03 (SeaDex Muxers) (62)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Bluray | SourceSpecification | No | No | {"value":6} |
| Bluray Remux | SourceSpecification | No | No | {"value":7} |
| DVD | SourceSpecification | No | No | {"value":5} |
| AC | ReleaseTitleSpecification | No | No | {"value":"\\[AC\\]\|-AC$"} |
| ASC | ReleaseTitleSpecification | No | No | {"value":"\\b(ASC)\\b"} |
| AssMix | ReleaseTitleSpecification | No | No | {"value":"\\b(AssMix)\\b"} |
| Ayashii | ReleaseTitleSpecification | No | No | {"value":"\\[Ayashii\\]\|-Ayashii\\b"} |
| CBT | ReleaseTitleSpecification | No | No | {"value":"\\b(CBT)\\b"} |
| CRUCiBLE | ReleaseTitleSpecification | No | No | {"value":"\\[CRUCiBLE\\]\|-CRUCiBLE\\b"} |
| CTR | ReleaseTitleSpecification | No | No | {"value":"\\b(CTR)\\b"} |
| CyC | ReleaseTitleSpecification | No | No | {"value":"\\b(CyC)\\b"} |
| Dekinai | ReleaseTitleSpecification | No | No | {"value":"\\[Dekinai\\]\|-Dekinai\\b"} |
| EXP | ReleaseTitleSpecification | No | No | {"value":"\\[EXP\\]\|-EXP\\b"} |
| Flugel | ReleaseTitleSpecification | No | No | {"value":"\\b(Flugel)\\b"} |
| Galator | ReleaseTitleSpecification | No | No | {"value":"\\b(Galator)\\b"} |
| GSK_kun | ReleaseTitleSpecification | No | No | {"value":"\\b(GSK[._-]kun)\\b"} |
| Holomux | ReleaseTitleSpecification | No | No | {"value":"\\b(Holomux)\\b"} |
| IK | ReleaseTitleSpecification | No | No | {"value":"\\b(IK)\\b"} |
| Kaizoku | ReleaseTitleSpecification | No | No | {"value":"\\b(AnimeKaizoku)\\b\|\\[Kaizoku\\]\|-Kaizoku\\b"} |
| Kametsu | ReleaseTitleSpecification | No | No | {"value":"\\b(Kametsu)\\b"} |
| KH | ReleaseTitleSpecification | No | No | {"value":"\\b(KH)\\b"} |
| kuchikirukia | ReleaseTitleSpecification | No | No | {"value":"\\b(kuchikirukia)\\b"} |
| LazyRemux | ReleaseTitleSpecification | No | No | {"value":"\\b(LazyRemux)\\b"} |
| MK | ReleaseTitleSpecification | No | No | {"value":"\\b(MK)\\b"} |
| Mysteria | ReleaseTitleSpecification | No | No | {"value":"\\[Mysteria\\]\|-Mysteria\\b"} |
| NAN0 | ReleaseTitleSpecification | No | No | {"value":"(?&lt;=remux).*\\b(NAN0)\\b"} |
| Netaro | ReleaseTitleSpecification | No | No | {"value":"\\b(Netaro)\\b"} |
| Pn8 | ReleaseTitleSpecification | No | No | {"value":"\\b(Pn8)\\b"} |
| Pookie | ReleaseTitleSpecification | No | No | {"value":"\\b(Pookie)\\b"} |
| Quetzal | ReleaseTitleSpecification | No | No | {"value":"\\b(Quetzal)\\b"} |
| Rasetsu | ReleaseTitleSpecification | No | No | {"value":"\\b(Rasetsu)\\b"} |
| Senjou | ReleaseTitleSpecification | No | No | {"value":"\\[Senjou\\]\|-Senjou\\b"} |
| ShowY | ReleaseTitleSpecification | No | No | {"value":"\\b(ShowY)\\b"} |
| WBDP | ReleaseTitleSpecification | No | No | {"value":"\\b(WBDP)\\b"} |
| WSE | ReleaseTitleSpecification | No | No | {"value":"\\b(WSE)\\b"} |
| Yoghurt | ReleaseTitleSpecification | No | No | {"value":"\\b(Yoghurt)\\b"} |
| YURI | ReleaseTitleSpecification | No | No | {"value":"\\[YURI\\]\|-YURI\\b"} |
| ZOIO | ReleaseTitleSpecification | No | No | {"value":"\\b(ZOIO)\\b"} |
| ZR | ReleaseTitleSpecification | No | No | {"value":"\\b(ZR)\\b\|-ZR-"} |

### VOSTFR (63)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| VOSTFR | ReleaseTitleSpecification | No | No | {"value":"\\b(VOST.*?FR(E\|A)?)\\b"} |
| SUBFRENCH | ReleaseTitleSpecification | No | No | {"value":"\\b(SUBFR(A\|ENCH)?)\\b"} |

### Dubs Only (64)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Dubbed | ReleaseTitleSpecification | No | No | {"value":"^(?!.*(Dual\|Multi)\[-_. ]?Audio).*((?&lt;!multi-)\\b(dub(bed)?)\\b\|(funi\|eng(lish)?)_?dub)"} |
| Golumpa | ReleaseTitleSpecification | No | No | {"value":"\\b(Golumpa)\\b"} |
| KaiDubs (Not Dual Audio) | ReleaseTitleSpecification | No | No | {"value":"^(?!.*(dual[ ._-]?audio\|[([]dual[])]\|(JA\|ZH\|KO)\\+EN\|EN\\+(JA\|ZH\|KO))).*\\b(KaiDubs)\\b"} |
| KamiFS | ReleaseTitleSpecification | No | No | {"value":"\\b(KamiFS)\\b"} |
| KS (Not Dual Audio) | ReleaseTitleSpecification | No | No | {"value":"^(?!.*(dual[ ._-]?audio\|[([]dual[])]\|(JA\|ZH\|KO)\\+EN\|EN\\+(JA\|ZH\|KO))).*\\bKS\\b"} |
| torenter69 | ReleaseTitleSpecification | No | No | {"value":"\\b(torenter69)\\b"} |
| Yameii | ReleaseTitleSpecification | No | No | {"value":"\\[Yameii\\]\|-Yameii\\b"} |

### WEB Tier 01 (65)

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
| Kitsune | ReleaseGroupSpecification | No | No | {"value":"^(Kitsune)$"} |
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

### WEB Tier 02 (66)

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

### Anime Web Tier 03 (Official Subs) (67)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| WEBDL | SourceSpecification | No | No | {"value":3} |
| WEBRIP | SourceSpecification | No | No | {"value":4} |
| WEB | SourceSpecification | No | No | {"value":1} |
| SubsPlease | ReleaseTitleSpecification | No | No | {"value":"\\b(SubsPlease)\\b"} |
| SubsPlus+ | ReleaseTitleSpecification | No | No | {"value":"\\b(SubsPlus\\+?)\\b"} |
| ZR | ReleaseTitleSpecification | No | No | {"value":"\\b(ZR)\\b"} |

### WEB Tier 03 (68)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| BYNDR | ReleaseGroupSpecification | No | No | {"value":"^(BYNDR)$"} |
| DRACULA | ReleaseGroupSpecification | No | No | {"value":"^(DRACULA)$"} |
| NINJACENTRAL | ReleaseGroupSpecification | No | No | {"value":"^(NINJACENTRAL)$"} |
| SLiGNOME | ReleaseGroupSpecification | No | No | {"value":"^(SLiGNOME)$"} |
| SwAgLaNdEr | ReleaseGroupSpecification | No | No | {"value":"^(SwAgLaNdEr)$"} |
| T4H | ReleaseGroupSpecification | No | No | {"value":"^(T4H)$"} |
| ViSiON | ReleaseGroupSpecification | No | No | {"value":"^(ViSiON)$"} |
| WEBDL | SourceSpecification | No | No | {"value":3} |
| WEBRIP | SourceSpecification | No | No | {"value":4} |

### Remux Tier 01 (69)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Remux | SourceSpecification | Yes | No | {"value":7} |
| BLURANiUM | ReleaseGroupSpecification | No | No | {"value":"^(BLURANiUM)$"} |
| BMF | ReleaseGroupSpecification | No | No | {"value":"^(BMF)$"} |
| FraMeSToR | ReleaseGroupSpecification | No | No | {"value":"^(FraMeSToR)$"} |
| PmP | ReleaseGroupSpecification | No | No | {"value":"^(PmP)$"} |

### Remux Tier 02 (70)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Remux | SourceSpecification | Yes | No | {"value":7} |
| decibeL | ReleaseGroupSpecification | No | No | {"value":"^(decibeL)$"} |
| EPSiLON | ReleaseGroupSpecification | No | No | {"value":"^(EPSiLON)$"} |
| HiFi | ReleaseGroupSpecification | No | No | {"value":"^(HiFi)$"} |
| KRaLiMaRKo | ReleaseGroupSpecification | No | No | {"value":"^(KRaLiMaRKo)$"} |
| playBD | ReleaseGroupSpecification | No | No | {"value":"^(playBD)$"} |
| PTer | ReleaseGroupSpecification | No | No | {"value":"^(PTer)$"} |
| SiCFoI | ReleaseGroupSpecification | No | No | {"value":"^(SiCFoI)$"} |
| TRiToN | ReleaseGroupSpecification | No | No | {"value":"^(TRiToN)$"} |

### Anime Web Tier 04 (Official Subs) (71)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| WEBDL | SourceSpecification | No | No | {"value":3} |
| WEBRIP | SourceSpecification | No | No | {"value":4} |
| WEB | SourceSpecification | No | No | {"value":1} |
| BlueLobster | ReleaseTitleSpecification | No | No | {"value":"\\b(BlueLobster)\\b"} |
| Erai-Raws | ReleaseTitleSpecification | No | No | {"value":"\\b(Erai-raws)\\b"} |
| GST | ReleaseTitleSpecification | No | No | {"value":"\\b(GST)\\b"} |
| HorribleRips | ReleaseTitleSpecification | No | No | {"value":"\\b(HorribleRips)\\b"} |
| HorribleSubs | ReleaseTitleSpecification | No | No | {"value":"\\b(HorribleSubs)\\b"} |
| KAN3D2M | ReleaseTitleSpecification | No | No | {"value":"\\b(KAN3D2M)\\b"} |
| KiyoshiStar | ReleaseTitleSpecification | No | No | {"value":"\\b(KS\|KiyoshiStar)\\b"} |
| Lia | ReleaseTitleSpecification | No | No | {"value":"\\[Lia\\]\|-Lia\\b"} |
| NanDesuKa | ReleaseTitleSpecification | No | No | {"value":"\\b(NanDesuKa)\\b"} |
| URANIME | ReleaseTitleSpecification | No | No | {"value":"\\b(URANIME)\\b"} |
| VARYG | ReleaseTitleSpecification | No | No | {"value":"\\b(VARYG)\\b"} |
| ZigZag | ReleaseTitleSpecification | No | No | {"value":"\\[ZigZag\\]\|-ZigZab\b"} |

### Anime Web Tier 05 (FanSubs) (72)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| WEBDL | SourceSpecification | No | No | {"value":3} |
| WEBRIP | SourceSpecification | No | No | {"value":4} |
| WEB | SourceSpecification | No | No | {"value":1} |
| 9volt | ReleaseTitleSpecification | No | No | {"value":"\\b(9volt)\\b"} |
| GJM | ReleaseTitleSpecification | No | No | {"value":"\\b(GJM)\\b"} |
| Kaleido | ReleaseTitleSpecification | No | No | {"value":"\\b(Kaleido)\\b"} |
| Kantai | ReleaseTitleSpecification | No | No | {"value":"\\[Kantai\\]\|-Kantai\\b"} |
| SobsPlease | ReleaseTitleSpecification | No | No | {"value":"\\b(SobsPlease)\\b"} |
| Some-Stuffs | ReleaseTitleSpecification | No | No | {"value":"\\b(Some-Stuffs)\\b"} |

### Anime Web Tier 06 (FanSubs) (73)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| WEBDL | SourceSpecification | No | No | {"value":3} |
| WEBRIP | SourceSpecification | No | No | {"value":4} |
| WEB | SourceSpecification | No | No | {"value":1} |
| Asenshi | ReleaseTitleSpecification | No | No | {"value":"\\b(Asenshi)\\b"} |
| Chihiro | ReleaseTitleSpecification | No | No | {"value":"\\[Chihiro\\]\|-Chihiro\\b"} |
| Commie | ReleaseTitleSpecification | No | No | {"value":"\\b(Commie)\\b"} |
| DameDesuYo | ReleaseTitleSpecification | No | No | {"value":"\\b(DameDesuYo)\\b"} |
| Doki | ReleaseTitleSpecification | No | No | {"value":"\\[Doki\\]\|-Doki\\b"} |
| Tsundere | ReleaseTitleSpecification | No | No | {"value":"\\[Tsundere\\]\|-Tsundere(?!-)\\b"} |

### Anime Raws (74)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| AsukaRaws | ReleaseTitleSpecification | No | No | {"value":"Asuka[ ._-]?(Raws)"} |
| Beatrice-Raws | ReleaseTitleSpecification | No | No | {"value":"Beatrice[ ._-]?(Raws)"} |
| Daddy-Raws | ReleaseTitleSpecification | No | No | {"value":"Daddy[ ._-]?(Raws)"} |
| Fumi-Raws | ReleaseTitleSpecification | No | No | {"value":"Fumi[ ._-]?(Raws)"} |
| IrizaRaws | ReleaseTitleSpecification | No | No | {"value":"Iriza[ ._-]?(Raws)"} |
| Kawaiika-Raws | ReleaseTitleSpecification | No | No | {"value":"Kawaiika[ ._-]?(Raws)"} |
| km | ReleaseTitleSpecification | No | No | {"value":"\\[km\\]\|-km\\b"} |
| Koi-Raws | ReleaseTitleSpecification | No | No | {"value":"Koi[ ._-]?(Raws)"} |
| Lilith-Raws | ReleaseTitleSpecification | No | No | {"value":"Lilith[ ._-]?(Raws)"} |
| LowPower-Raws | ReleaseTitleSpecification | No | No | {"value":"LowPower[ ._-]?(Raws)"} |
| Moozzi2 | ReleaseTitleSpecification | No | No | {"value":"\\b(Moozzi2)\\b"} |
| NanakoRaws | ReleaseTitleSpecification | No | No | {"value":"Nanako[ ._-]?(Raws)"} |
| NC-Raws | ReleaseTitleSpecification | No | No | {"value":"NC[ ._-]?(Raws)"} |
| neko-raws | ReleaseTitleSpecification | No | No | {"value":"neko[ ._-]?(raws)"} |
| New-raws | ReleaseTitleSpecification | No | No | {"value":"New[ ._-]?(raws)"} |
| Ohys-Raws | ReleaseTitleSpecification | No | No | {"value":"Ohys[ ._-]?(Raws)"} |
| Pandoratv-Raws | ReleaseTitleSpecification | No | No | {"value":"Pandoratv[ ._-]?(Raws)"} |
| Raws-Maji | ReleaseTitleSpecification | No | No | {"value":"\\b(Raws-Maji)\\b"} |
| ReinForce | ReleaseTitleSpecification | No | No | {"value":"\\b(ReinForce)\\b"} |
| Scryous-Raws | ReleaseTitleSpecification | No | No | {"value":"Scryous[ ._-]?(Raws)"} |
| Seicher-Raws | ReleaseTitleSpecification | No | No | {"value":"Seicher[ ._-]?(Raws)"} |
| Shiniori-Raws | ReleaseTitleSpecification | No | No | {"value":"Shiniori[ ._-]?(Raws)"} |

### Anime LQ Groups (75)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| $tore-Chill | ReleaseTitleSpecification | No | No | {"value":"\\b(\\$tore-Chill)\\b"} |
| 0neshot | ReleaseTitleSpecification | No | No | {"value":"\\b(0neshot)\\b"} |
| 224 | ReleaseTitleSpecification | No | No | {"value":"\\[224\\]\|-224\\b"} |
| A-Destiny | ReleaseTitleSpecification | No | No | {"value":"\\b(A-Destiny)\\b"} |
| AceAres | ReleaseTitleSpecification | No | No | {"value":"\\b(AceAres)\\b"} |
| AhmadDev | ReleaseTitleSpecification | No | No | {"value":"\\b(AhmadDev)\\b"} |
| Anime Chap | ReleaseTitleSpecification | No | No | {"value":"\\b(Anime[ .-]?Chap)\\b"} |
| Anime Land | ReleaseTitleSpecification | No | No | {"value":"\\b(Anime[ .-]?Land)\\b"} |
| Anime Time | ReleaseTitleSpecification | No | No | {"value":"\\b(Anime[ .-]?Time)\\b"} |
| AnimeDynastyEN | ReleaseTitleSpecification | No | No | {"value":"\\b(AnimeDynastyEN)\\b"} |
| AnimeKuro | ReleaseTitleSpecification | No | No | {"value":"\\b(AnimeKuro)\\b"} |
| AnimeRG | ReleaseTitleSpecification | No | No | {"value":"\\b(AnimeRG)\\b"} |
| Animesubs | ReleaseTitleSpecification | No | No | {"value":"\\b(Animesubs)\\b"} |
| AnimeTR | ReleaseTitleSpecification | No | No | {"value":"\\b(AnimeTR)\\b"} |
| Anitsu | ReleaseTitleSpecification | No | No | {"value":"\\b(Anitsu)\\b"} |
| AniVoid | ReleaseTitleSpecification | No | No | {"value":"\\b(AniVoid)\\b"} |
| ArataEnc | ReleaseTitleSpecification | No | No | {"value":"\\b(ArataEnc)\\b"} |
| AREY | ReleaseTitleSpecification | No | No | {"value":"\\b(AREY)\\b"} |
| Ari | ReleaseTitleSpecification | No | No | {"value":"\\[Ari\\]\|-Ari\\b"} |
| ASW | ReleaseTitleSpecification | No | No | {"value":"\\b(ASW)\\b"} |
| BJX | ReleaseTitleSpecification | No | No | {"value":"\\b(BJX)\\b"} |
| BlackLuster | ReleaseTitleSpecification | No | No | {"value":"\\b(BlackLuster)\\b"} |
| bonkai77 | ReleaseTitleSpecification | No | No | {"value":"\\b(bonkai77)\\b"} |
| CameEsp | ReleaseTitleSpecification | No | No | {"value":"\\b(CameEsp)\\b"} |
| Cat66 | ReleaseTitleSpecification | No | No | {"value":"\\b(Cat66)\\b"} |
| CBB | ReleaseTitleSpecification | No | No | {"value":"\\b(CBB)\\b"} |
| Cerberus | ReleaseTitleSpecification | No | No | {"value":"\\[Cerberus\\]\|-Cerberus\\b"} |
| Cleo | ReleaseTitleSpecification | No | No | {"value":"\\[Cleo\\]\|-Cleo"} |
| CuaP | ReleaseTitleSpecification | No | No | {"value":"\\b(CuaP)\\b"} |
| DaddySubs | ReleaseTitleSpecification | No | No | {"value":"\\[Daddy(Subs)?\\]\|-Daddy(Subs)?\\b"} |
| DARKFLiX | ReleaseTitleSpecification | No | No | {"value":"\\b(DARKFLiX)\\b"} |
| DB | ReleaseTitleSpecification | No | No | {"value":"\\[DB\\]"} |
| DBArabic | ReleaseTitleSpecification | No | No | {"value":"\\b(DBArabic)\\b"} |
| Deadmau- RAWS | ReleaseTitleSpecification | No | No | {"value":"\\b(Deadmau[ .-]?[ .-]?RAWS)\\b"} |
| DKB | ReleaseTitleSpecification | No | No | {"value":"\\b(DKB)\\b"} |
| DP | ReleaseTitleSpecification | No | No | {"value":"\\b(DP)\\b"} |
| DsunS | ReleaseTitleSpecification | No | No | {"value":"\\b(DsunS)\\b"} |
| Emmid | ReleaseTitleSpecification | No | No | {"value":"\\[Emmid\\]\|-Emmid\\b"} |
| ExREN | ReleaseTitleSpecification | No | No | {"value":"\\b(ExREN)\\b"} |
| FAV | ReleaseTitleSpecification | No | No | {"value":"\\[FAV\\]\|-FAV\\b"} |
| Fish | ReleaseTitleSpecification | No | No | {"value":"\\b((Baked\|Dead\|Space)Fish)\\b"} |
| FunArts | ReleaseTitleSpecification | No | No | {"value":"\\b(FunArts)\\b"} |
| GERMini | ReleaseTitleSpecification | No | No | {"value":"\\b(GERMini)\\b"} |
| Hakata Ramen | ReleaseTitleSpecification | No | No | {"value":"\\b(Hakata[ .-]?Ramen)\\b"} |
| Hall_of_C | ReleaseTitleSpecification | No | No | {"value":"\\b(Hall_of_C)\\b"} |
| Hatsuyuki | ReleaseTitleSpecification | No | No | {"value":"\\[Hatsuyuki\\]\|-Hatsuyuki\\b"} |
| HAV1T | ReleaseTitleSpecification | No | No | {"value":"\\b(HAV1T)\\b"} |
| HENiL | ReleaseTitleSpecification | No | No | {"value":"\\b(HENiL)\\b"} |
| Hitoku | ReleaseTitleSpecification | No | No | {"value":"\\[Hitoku\\]\|-Hitoku\\b"} |
| HollowRoxas | ReleaseTitleSpecification | No | No | {"value":"\\b(HollowRoxas)\\b"} |
| HR | ReleaseTitleSpecification | No | No | {"value":"\\[HR\\]\|-HR\\b"} |
| ICEBLUE | ReleaseTitleSpecification | No | No | {"value":"\\b(ICEBLUE)\\b"} |
| iPUNISHER | ReleaseTitleSpecification | No | No | {"value":"\\b(iPUNISHER)\\b"} |
| JacobSwaggedUp | ReleaseTitleSpecification | No | No | {"value":"\\b(JacobSwaggedUp)\\b"} |
| Johnny-englishsubs | ReleaseTitleSpecification | No | No | {"value":"\\b(Johnny-englishsubs)\\b"} |
| Kallango | ReleaseTitleSpecification | No | No | {"value":"\\[Kallango\\]\|-Kallango\\b"} |
| Kanjouteki | ReleaseTitleSpecification | No | No | {"value":"\\b(Kanjouteki)\\b"} |
| KEKMASTERS | ReleaseTitleSpecification | No | No | {"value":"\\b(KEKMASTERS)\\b"} |
| Kirion | ReleaseTitleSpecification | No | No | {"value":"\\b(Kirion)\\b"} |
| KQRM | ReleaseTitleSpecification | No | No | {"value":"\\b(KQRM)\\b"} |
| KRP | ReleaseTitleSpecification | No | No | {"value":"\\b(KRP)\\b"} |
| LoliHouse | ReleaseTitleSpecification | No | No | {"value":"\\b(LoliHouse)\\b"} |
| M@nI | ReleaseTitleSpecification | No | No | {"value":"\\b(M@nI)\\b"} |
| mal lu zen | ReleaseTitleSpecification | No | No | {"value":"\\b(mal[ .-]lu[ .-]zen)\\b"} |
| Man.K | ReleaseTitleSpecification | No | No | {"value":"\\b(Man\\.K)\\b"} |
| Maximus | ReleaseTitleSpecification | No | No | {"value":"\\[Maximus\\]\|-Maximus\\b"} |
| MD | ReleaseTitleSpecification | No | No | {"value":"\\[MD\\]\|-MD\\b"} |
| mdcx | ReleaseTitleSpecification | No | No | {"value":"\\b(mdcx)\\b"} |
| Metaljerk | ReleaseTitleSpecification | No | No | {"value":"\\b(Metaljerk)\\b"} |
| MGD | ReleaseTitleSpecification | No | No | {"value":"\\b(MGD)\\b"} |
| MiniFreeza | ReleaseTitleSpecification | No | No | {"value":"\\b(MiniFreeza)\\b"} |
| MiniMTBB | ReleaseTitleSpecification | No | No | {"value":"\\b(MiniMTBB)\\b"} |
| MinisCuba | ReleaseTitleSpecification | No | No | {"value":"\\b(MinisCuba)\\b"} |
| MiniTheatre | ReleaseTitleSpecification | No | No | {"value":"\\b(MiniTheatre)\\b"} |
| Mites | ReleaseTitleSpecification | No | No | {"value":"\\b(Mites)\\b"} |
| Modders Bay | ReleaseTitleSpecification | No | No | {"value":"\\b(Modders[ .-]?Bay)\\b"} |
| Mr. Deadpool | ReleaseTitleSpecification | No | No | {"value":"\\b(Mr\\.Deadpool)\\b"} |
| NemDiggers | ReleaseTitleSpecification | No | No | {"value":"\\b(NemDiggers)\\b"} |
| neoHEVC | ReleaseTitleSpecification | No | No | {"value":"\\b(neoHEVC)\\b"} |
| Nokou | ReleaseTitleSpecification | No | No | {"value":"\\b(Nokou)\\b"} |
| NoobSubs | ReleaseTitleSpecification | No | No | {"value":"\\b(N[eo][wo]b[ ._-]?Subs)\\b"} |
| NS | ReleaseTitleSpecification | No | No | {"value":"\\b(NS)\\b"} |
| Nyanpasu | ReleaseTitleSpecification | No | No | {"value":"\\b(Nyanpasu)\\b"} |
| OldCastle | ReleaseTitleSpecification | No | No | {"value":"\\b(OldCastle)\\b"} |
| Pantsu | ReleaseTitleSpecification | No | No | {"value":"\\[Pantsu\\]\|-Pantsu\\b"} |
| Pao | ReleaseTitleSpecification | No | No | {"value":"\\[Pao\\]\|-Pao\\b"} |
| phazer11 | ReleaseTitleSpecification | No | No | {"value":"\\b(phazer11)\\b"} |
| Pixel | ReleaseTitleSpecification | No | No | {"value":"\\[Pixel\\]\|-Pixel\\b"} |
| Plex Friendly | ReleaseTitleSpecification | No | No | {"value":"\\b(Plex[ .-]?Friendly)\\b"} |
| PnPSubs | ReleaseTitleSpecification | No | No | {"value":"\\b(PnPSubs)\\b"} |
| Polarwindz | ReleaseTitleSpecification | No | No | {"value":"\\b(Polarwindz)\\b"} |
| Project-gxs | ReleaseTitleSpecification | No | No | {"value":"\\b(Project-gxs)\\b"} |
| PuyaSubs | ReleaseTitleSpecification | No | No | {"value":"\\b(PuyaSubs)\\b"} |
| QaS | ReleaseTitleSpecification | No | No | {"value":"\\b(QAS)\\b"} |
| QCE | ReleaseTitleSpecification | No | No | {"value":"\\b(QCE)\\b"} |
| Rando235 | ReleaseTitleSpecification | No | No | {"value":"\\b(Rando235)\\b"} |
| Ranger | ReleaseTitleSpecification | No | No | {"value":"\\[Ranger\\]\|-Ranger\\b"} |
| Rapta | ReleaseTitleSpecification | No | No | {"value":"\\[Rapta\\]\|-Rapta\\b"} |
| Raw Files | ReleaseTitleSpecification | No | No | {"value":"\\b(M2TS\|BDMV\|BDVD)\\b"} |
| Raze | ReleaseTitleSpecification | No | No | {"value":"\\[Raze\\]\|-Raze\\b"} |
| Reaktor | ReleaseTitleSpecification | No | No | {"value":"\\b(Reaktor)\\b"} |
| RightShiftBy2 | ReleaseTitleSpecification | No | No | {"value":"\\b(RightShiftBy2)\\b"} |
| Rip Time | ReleaseTitleSpecification | No | No | {"value":"\\b(Rip[ .-]?Time)\\b"} |
| SAD | ReleaseTitleSpecification | No | No | {"value":"\\[SAD\\]\|-SAD\\b"} |
| Salieri | ReleaseTitleSpecification | No | No | {"value":"\\b(Salieri)\\b"} |
| Samir755 | ReleaseTitleSpecification | No | No | {"value":"\\b(Samir755)\\b"} |
| SanKyuu | ReleaseTitleSpecification | No | No | {"value":"\\b(SanKyuu)\\b"} |
| SEiN | ReleaseTitleSpecification | No | No | {"value":"\\[SEiN\\]\|-SEiN\\b"} |
| sekkusu&ok | ReleaseTitleSpecification | No | No | {"value":"\\b(sekkusu&ok)\\b"} |
| SHFS | ReleaseTitleSpecification | No | No | {"value":"\\b(SHFS)\\b"} |
| shincaps | ReleaseTitleSpecification | No | No | {"value":"\\b(shincaps)\\b"} |
| SLAX | ReleaseTitleSpecification | No | No | {"value":"\\b(SLAX)\\b"} |
| Sokudo | ReleaseTitleSpecification | No | No | {"value":"\\[Sokudo\\]\|-Sokudo\\b"} |
| SRW | ReleaseTitleSpecification | No | No | {"value":"\\b(SRW)\\b"} |
| SSA | ReleaseTitleSpecification | No | No | {"value":"\\b(SSA)\\b"} |
| StrayGods | ReleaseTitleSpecification | No | No | {"value":"\\b(StrayGods)\\b"} |
| Suki Desu | ReleaseTitleSpecification | No | No | {"value":"\\[Suki[ .-]?Desu\\]\|-Suki[ .-]?Desu\\b"} |
| TeamTurquoize | ReleaseTitleSpecification | No | No | {"value":"\\b(TeamTurquoize)\\b"} |
| Tenrai Sensei | ReleaseTitleSpecification | No | No | {"value":"\\b(Tenrai[ .-]?Sensei)\\b"} |
| TnF | ReleaseTitleSpecification | No | No | {"value":"\\b(TnF)\\b"} |
| TOPKEK | ReleaseTitleSpecification | No | No | {"value":"\\b(TOPKEK)\\b"} |
| Trix | ReleaseTitleSpecification | No | No | {"value":"\\[Trix\\]\|-Trix\\b"} |
| U3-Web | ReleaseTitleSpecification | No | No | {"value":"\\b(U3-Web)\\b"} |
| UNBIASED | ReleaseTitleSpecification | No | No | {"value":"\\[UNBIASED\\]\|-UNBIASED\\b"} |
| uP | ReleaseTitleSpecification | No | No | {"value":"\\[uP\\]"} |
| USD | ReleaseTitleSpecification | No | No | {"value":"\\[USD\\]\|-USD\\b"} |
| Valenciano | ReleaseTitleSpecification | No | No | {"value":"\\b(Valenciano)\\b"} |
| VipapkStudios | ReleaseTitleSpecification | No | No | {"value":"\\b(VipapkStudios)\\b"} |
| Wardevil | ReleaseTitleSpecification | No | No | {"value":"\\[Wardevil\\]\|-Wardevil\\b"} |
| WtF Anime | ReleaseTitleSpecification | No | No | {"value":"\\b(WtF[ ._-]?Anime)\\b"} |
| xiao-av1 | ReleaseTitleSpecification | No | No | {"value":"\\b(xiao-av1)\\b"} |
| Yabai_Desu_NeRandomRemux | ReleaseTitleSpecification | No | No | {"value":"\\b(Yabai_Desu_NeRandomRemux)\\b"} |
| YakuboEncodes | ReleaseTitleSpecification | No | No | {"value":"\\b(YakuboEncodes)\\b"} |
| youshikibi | ReleaseTitleSpecification | No | No | {"value":"\\b(youshikibi)\\b"} |
| YuiSubs | ReleaseTitleSpecification | No | No | {"value":"\\b(YuiSubs)\\b"} |
| Yun | ReleaseTitleSpecification | No | No | {"value":"\\[Yun\\]\|-Yun\\b"} |
| zza | ReleaseTitleSpecification | No | No | {"value":"\\[zza\\]\|-zza\\b"} |

### AV1 (76)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| AV1 | ReleaseTitleSpecification | Yes | No | {"value":"\\bAV1\\b"} |

### Uncensored (77)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Uncensored | ReleaseTitleSpecification | Yes | No | {"value":"\\b(Uncut\|Unrated\|Uncensored\|AT[-_. ]?X)\\b"} |

### v0 (78)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| v0 | ReleaseTitleSpecification | Yes | No | {"value":"(\\b\|\\d)(v0)\\b"} |

### v1 (79)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| v1 | ReleaseTitleSpecification | Yes | No | {"value":"(\\b\|\\d)(v1)\\b"} |

### v2 (80)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| v2 | ReleaseTitleSpecification | Yes | No | {"value":"(\\b\|\\d)(v2)\\b"} |

### v3 (81)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| v3 | ReleaseTitleSpecification | Yes | No | {"value":"(\\b\|\\d)(v3)\\b"} |

### v4 (82)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| v4 | ReleaseTitleSpecification | Yes | No | {"value":"(\\b\|\\d)(v4)\\b"} |

### 10bit (83)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| 10bit | ReleaseTitleSpecification | No | No | {"value":"10[.-]?bit"} |
| hi10p | ReleaseTitleSpecification | No | No | {"value":"hi10p"} |

### Anime Dual Audio (84)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Dual Audio | ReleaseTitleSpecification | Yes | No | {"value":"dual[ ._-]?(audio)\|[([]dual[])]\|\\b(JA\|ZH\|KO)(?= ?\\+ ?.*?\\b(EN))\|\\b(EN)(?= ?\\+ ?.*?\\b(JA\|ZH\|KO))\|\\b(Japanese\|Chinese\|Korean) ?[ ._\\+&-] ?\\b(English)\|\\b(English) ?[ ._\\+&-] ?\\b(Japanese\|Chinese\|Korean)\|\\b(\\d{3,4}(p\|i)\|4K\|U(ltra)?HD)\\b.*\\b(DUAL)\\b(?!.*\\(\|\\))"} |
| Not Single Language Only | ReleaseTitleSpecification | Yes | Yes | {"value":"\\[(JA\|ZH\|KO)\\]"} |
| Japanese Language | LanguageSpecification | No | No | {"value":8,"exceptLanguage":false} |
| Chinese Language | LanguageSpecification | No | No | {"value":10,"exceptLanguage":false} |
| Korean Language | LanguageSpecification | No | No | {"value":21,"exceptLanguage":false} |

### CR (85)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| WEBDL | SourceSpecification | No | No | {"value":3} |
| WEBRIP | SourceSpecification | No | No | {"value":4} |
| WEB | SourceSpecification | No | No | {"value":1} |
| Crunchyroll | ReleaseTitleSpecification | Yes | No | {"value":"\\b(C(runchy)?[ .-]?R(oll)?)\\b"} |

### DSNP (86)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Disney+ | ReleaseTitleSpecification | Yes | No | {"value":"\\b(dsnp\|dsny\|disney\|Disney\\+)\\b"} |
| WEBDL | SourceSpecification | No | No | {"value":3} |
| WEBRIP | SourceSpecification | No | No | {"value":4} |

### NF (87)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Netflix | ReleaseTitleSpecification | Yes | No | {"value":"\\b(nf\|netflix(u?hd)?)\\b"} |
| WEBDL | SourceSpecification | No | No | {"value":3} |
| WEBRIP | SourceSpecification | No | No | {"value":4} |

### AMZN (88)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Amazon | ReleaseTitleSpecification | Yes | No | {"value":"\\b(amzn\|amazon(hd)?)\\b"} |
| WEBDL | SourceSpecification | No | No | {"value":3} |
| WEBRIP | SourceSpecification | No | No | {"value":4} |

### VRV (89)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| VRV | ReleaseTitleSpecification | Yes | No | {"value":"\\b(VRV)\\b"} |
| WEBDL | SourceSpecification | No | No | {"value":3} |
| WEBRIP | SourceSpecification | No | No | {"value":4} |
| WEB | SourceSpecification | No | No | {"value":1} |

### FUNi (90)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| WEBDL | SourceSpecification | No | No | {"value":3} |
| WEBRIP | SourceSpecification | No | No | {"value":4} |
| WEB | SourceSpecification | No | No | {"value":1} |
| Funimation | ReleaseTitleSpecification | Yes | No | {"value":"\\b(FUNi(mation)?)\\b"} |

### ABEMA (91)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| ABEMA | ReleaseTitleSpecification | Yes | No | {"value":"\\b(ABEMA[ ._-]?(TV)?)\\b"} |
| WEBDL | SourceSpecification | No | No | {"value":3} |
| WEBRIP | SourceSpecification | No | No | {"value":4} |
| WEB | SourceSpecification | No | No | {"value":1} |

### ADN (92)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| WEBDL | SourceSpecification | No | No | {"value":3} |
| WEBRIP | SourceSpecification | No | No | {"value":4} |
| WEB | SourceSpecification | No | No | {"value":1} |
| ADN | ReleaseTitleSpecification | Yes | No | {"value":"\\b(ADN)\\b"} |

### B-Global (93)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| WEBDL | SourceSpecification | No | No | {"value":3} |
| WEBRIP | SourceSpecification | No | No | {"value":4} |
| WEB | SourceSpecification | No | No | {"value":1} |
| B-Global | ReleaseTitleSpecification | Yes | No | {"value":"\\b(B[ .-]?Global)\\b"} |

### Bilibili (94)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| WEBDL | SourceSpecification | No | No | {"value":3} |
| WEBRIP | SourceSpecification | No | No | {"value":4} |
| WEB | SourceSpecification | No | No | {"value":1} |
| Bilibili | ReleaseTitleSpecification | Yes | No | {"value":"\\b(Bili(bili)?)\\b"} |

### HIDIVE (95)

Included when renaming — Yes.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| WEBDL | SourceSpecification | No | No | {"value":3} |
| WEBRIP | SourceSpecification | No | No | {"value":4} |
| WEB | SourceSpecification | No | No | {"value":1} |
| HIDIVE | ReleaseTitleSpecification | Yes | No | {"value":"\\b(HIDI(VE)?)\\b"} |

### Language: Not Original or English (97)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| Not Original | LanguageSpecification | Yes | Yes | {"value":-2,"exceptLanguage":false} |
| Not English | LanguageSpecification | Yes | Yes | {"value":4,"exceptLanguage":false} |

### Language: Prefer English (98)

Included when renaming — No.

| Rule | Implementation | Required | Negated | Settings |
| --- | --- | --- | --- | --- |
| English Language | LanguageSpecification | No | No | {"value":4,"exceptLanguage":false} |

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
  "id": 3,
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
    "tvCategory": "anime",
    "recentTvPriority": 0,
    "olderTvPriority": 0,
    "initialState": 0
  }
}
```

### SABnzbd

```json
{
  "id": 2,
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
    "username": "—",
    "password": "—",
    "tvCategory": "anime",
    "recentTvPriority": -100,
    "olderTvPriority": -100
  }
}
```


## Remote path mappings

No records returned.

Host and path aliases are consistent within this inventory. Recognizable library suffixes are retained where possible. Download-client credentials are redacted.
