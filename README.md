# Tdarr | Proxmox Cluster

One shared pipeline for seven libraries. Optimize Plex Direct Play on the NVIDIA Shield, Samsung QN90A and Q950A while preserving resolution and the preferred soundtrack. Radarr HD is the production baseline. Radarr UHD is next.

Read [operator instructions](AGENTS.md) and [architecture](docs/architecture.md), then the [audio](docs/audio-policy.md), [video](docs/video-policy.md), [subtitle](docs/subtitle-policy.md) and [import](docs/import-policy.md) policies. For interrupted jobs use [recovery](docs/recovery-procedures.md).

## Baseline — 2026-12-25
Desktop Codex reported Tdarr 2.86.01, one library, 23 active variables and no globals. This handoff combines that report, operator decisions, earlier exports and job outcomes. The older Save File export describes import integration as pending; later journals demonstrate actual Radarr imports. Check the current local exports before editing.

## First local task
Compare tdarr/inventory.md and tdarr/flows/original/ with the live server read-only. Record export dates, flow IDs and hashes. Map each active variable to scope, type, consumer and fallback, redacting secrets. Identify literal HD paths and trace HEVC + HDR through retries and import. Report discrepancies and propose one isolated UHD test. Leave disconnected-node research separate.

Before committing, review Git tracking and staged contents. Stage only these documents and reviewed sanitized files. Ignore rules do not untrack existing files.
