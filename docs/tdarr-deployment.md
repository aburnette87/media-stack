# Tdarr deployment tracking

This design addresses [Issue #10](https://github.com/aburnette87/media-stack/issues/10). Tdarr deployment is an operator action under the [permission register](permissions.md). GitHub CI and merges have no deployment role.

## Architecture investigation

The repository has a read-only connectivity and inventory script, graph validation, and a deterministic review-file generator. The five tracked baseline exports are the source for deployment. Their environment placeholders require private substitution. The generated JavaScript is a review surface. The audited deployment procedure used private exports and Tdarr API operations. There was no tracked deployment writer to extend.

The running instance reported version 2.86.01 via GET `api/v2/status`. Its local API schema documents `POST api/v2/cruddb` with `FlowsJSONDB`, `getAll`, `getById`, and field-merge `update`. A read returned five complete records with IDs, names, priorities, plugins, edges, and UI locks. No field was confirmed to be server-generated and nonfunctional. Normalization sorts JSON object keys recursively and retains every value and array position. [Tdarr API documentation](https://docs.tdarr.io/docs/api/)

The Home dashboard uses the `#/` route on the configured base. Its React root exposes a Home link in the navigation and a Server Overview section. The badge uses the Home route and navigation anchor. A mutation observer restores it when React replaces the anchor. A userscript provides browser-local markup and styling without patching the installed frontend. A browser extension or injected reverse-proxy HTML could provide similar decoration. Tampermonkey offers per-browser installation with explicit origin and path scope.

## Proposed runtime

- Run an authorized CLI against one explicit worktree and a private environment file. Read the selected worktree's committed flow blobs, resolve private literal substitutions, validate the graph, and bind the attempt to the exact candidate hashes. Save an exclusive private rollback export before any update. Verify all five records through API readback before publishing a successful deployment.
- Keep an atomic state file and immutable private attempt snapshots on a single operator host per environment. One writer lock serializes deployment, rollback, and interrupted-attempt recovery. The last verified deployment survives failed attempts.
- Run a periodic read-only verifier and serve an allowlisted JSON projection on loopback. Proxy only that endpoint behind the Tdarr site's existing access boundary. The browser requests the projection from the same origin. Tdarr credentials stay in the local environment file.
- Roll out the verifier, proxy route, and userscript only after separate authorization. Validate the API write semantics first against an isolated instance running the same Tdarr version.

See the [operator guide](../tdarr/deployment/README.md) for setup, commands, and recovery.
