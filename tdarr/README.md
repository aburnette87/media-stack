# Tdarr | Proxmox Cluster

One shared five-flow pipeline for seven planned libraries. The goal is Plex Direct Play on the NVIDIA Shield, Samsung QN90A, and Q950A while preserving resolution and the preferred soundtrack. Radarr - HD is the production baseline. Radarr - UHD is the next rollout.

Read [operator instructions](AGENTS.md) and [architecture](docs/architecture.md), then the [audio](docs/audio-policy.md), [video](docs/video-policy.md), [subtitle](docs/subtitle-policy.md) and [import](docs/import-policy.md) policies. For interrupted jobs use [recovery](docs/recovery-procedures.md).

## Production baseline

The [implementation audit](docs/implementation-audit.md) records the verified Tdarr 2.86.01 snapshot from 2026-12-25. Radarr - HD was the sole configured library, with 23 library-scoped variable records and no globals. Four of the 23 have no consumer in the five flows and are marked for deprecation. Save File implements Radarr import, JavaScript unmonitoring, and separate verified cleanup.

- GitHub `main` records the approved Tdarr baseline. Start each independent change from the latest `origin/main` under the [repository Git workflow](../docs/git-workflow.md).
- [Sanitized baseline flows](flows/baseline/) retain flow IDs, graph edges, and jump targets. Their placeholder endpoints and roots require environment-specific configuration before use.
- `tdarr/flows/original/`, `tdarr/flows/development/`, `tdarr/inventory.md`, and `tdarr/test-fixtures/` are local-only. Use private originals to verify live drift and prepare rollback exports.

## Handoff

[Decisions](docs/decisions.md) records the policies accepted for the handoff. The [roadmap](docs/roadmap.md) sequences development and rollout. Start with a locally tested manager and library path resolver, then wire early video classification and explicit copy/encode decisions into the shared flows. Follow the [operating permissions](../docs/permissions.md) for live writes and repository operations.

See the [deployment operator guide](deployment/README.md) for Git source verification, rollback tracking, and the optional Home dashboard badge.
