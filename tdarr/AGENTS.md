# Tdarr working instructions

Apply the [repository Git workflow](../AGENTS.md#mandatory-git-workflow) and [stack operating permissions](../docs/permissions.md).

Read [README.md](README.md) and the relevant policy docs before changing flows. Andrew’s latest instructions govern intended behavior. The [implementation audit](docs/implementation-audit.md) describes the verified baseline, and live exports establish what is deployed when checking for drift. Record discrepancies and separate observed behavior, accepted policy, and proposals.

## Working rules

- Keep raw exports in `tdarr/flows/original/`, private working exports in `tdarr/flows/development/`, and reviewed sanitized baseline JSON in `tdarr/flows/baseline/`. Keep credentials and private runtime values out of prompts, reports, and Git. Review staged content before committing.
- Keep one shared five-flow graph for seven libraries. Use library configuration to select behavior. Reject ambiguous manager identity and unresolved paths before writes. Assign Radarr, Sonarr, and Sonarr-Anime explicitly.
- Reserve CT 222 for transcode workers and CTs 223 and 224 for health-check workers. Disconnected registrations and unmatched IDs alone do not establish deletion eligibility.
- Trace node IDs, output numbers, error edges, and cross-flow jumps. Validate JSON and graph references. Preserve IDs in working copies and remap references for separate clones.
- Edit custom JavaScript in the authoritative flow JSON. Run `npm run tdarr:js:generate` after adding, editing, renaming, or removing a custom function, including when importing reviewed flow exports. Treat [generated JavaScript and its inventory](flows/javascript/README.md) as read-only review files.
- Stage changed flow JSON and generated outputs together in the same commit when practical and always in the same PR. Run `npm run tdarr:js:check` before committing and pushing, link affected JavaScript files in the PR description, and require a passing synchronization check before merge.
- Before an authorized deployment, save a private rollback export and check for drift. Validate isolated fixtures with production writes disabled. Trace delete, staging, and import branches even in `test_mode`.
- Use the [deployment tooling](deployment/README.md) for all authorized flow deployments and rollbacks. Inspect and review candidate and live hashes, preserve the private rollback export, and record verification before reporting success.
- Respect pending journals and preserve the only verified copy. Follow the [recovery runbook](docs/recovery-procedures.md).
- Report affected libraries, changes, validation, and rollback. Record accepted policy changes in [decisions](docs/decisions.md).
