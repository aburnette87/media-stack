# Local Codex instructions

Read README.md and relevant docs before changing flows. Andrew’s latest instructions govern desired behavior. Current live exports establish implementation facts. Report discrepancies instead of guessing.

- Preserve tdarr/flows/original/. Work in tdarr/flows/development/. Keep credentials out of prompts, reports and Git.
- Default to read-only server access for audits. Documentation work does not authorize deployments, queue changes, media edits or cleanup.
- CT 222 alone transcodes. CTs 223 and 224 perform health checks only. Never infer deletion eligibility from disconnected status or unmatched IDs.
- Use library variables and one graph. Reject ambiguous service identity and unresolved paths before writing. Never default TV or anime to Radarr.
- Trace nodes by ID, output number, error edges and cross-flow jumps. Labels alone are not execution evidence. Validate JSON and references; preserve IDs in working copies and remap references for separate clones.
- Before authorized deployment, save a private rollback export and check for drift. Test isolated media copies with production writes disabled. Trace delete/import branches even in test_mode.
- Never bypass pending journals or remove the only verified copy. Follow docs/recovery-procedures.md.
- Report affected libraries, changes, validation and rollback. Update docs when decisions change; distinguish observed behavior from proposals.
