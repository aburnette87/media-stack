# SABnzbd inventory

Read on 2026-12-26 from SABnzbd 5.1.3. Configuration was read with the existing API key.

| Setting | Observed |
| --- | --- |
| Temporary path | `/downloads/sabnzbd/incomplete` |
| Completed path | `/downloads/sabnzbd/complete` |
| Category folders | `movies`, `tv`, and `anime` are relative to the completed path. All use default scripts and priority -100. |
| Default category | No subfolder or external script. Post-processing code 3. |
| Throughput and quotas | Configured bandwidth maximum `1000M`, percentage 100, blank quota size. |
| Repair and extraction | Fast fail, PAR cleanup, RAR and 7-Zip extraction, recursive extraction, and file joining are enabled. Direct unpack and pre-check are disabled. |
| News servers | Ten definitions, eight enabled. All configure TLS on port 563. Configured connection limits range from 10 to 50 per server. |

In the recent history sample, six completed anime jobs recorded storage under `/downloads/sabnzbd/complete/anime`. The sample contained no completed movie or TV jobs. The ignored JSON snapshot contains the allowlisted settings and server transport fields.
