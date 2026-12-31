# Tdarr deployment operator guide

The [design](../../docs/tdarr-deployment.md) describes the observed Tdarr integration and proposed infrastructure. Use the repository tool for every separately authorized deployment. Run it from a reviewed tooling checkout with Node.js 24 and Git. An authenticated GitHub CLI is optional for matching a PR to the exact source commit. A GitHub merge changes the approved source only.

## Private setup

Keep the settings in the ignored root `.env` in the operator checkout. Pass `--env-file` if running the tool from a different worktree. Use the [environment template](../../.env.example). Set the confirmed `TDARR_URL` including any URL base, optional `TDARR_API_KEY`, a stable `TDARR_DEPLOYMENT_ENV`, and the absolute `TDARR_DEPLOYMENT_STATE_DIR`. Use a separate state directory per Tdarr instance and environment on an operator-controlled local disk. Restrict its file permissions or Windows ACL to the operators and verifier account. Back it up privately. It contains complete flow snapshots.

Set `TDARR_FLOW_REPLACEMENTS` to a single-quoted JSON object of literal text substitutions for the target environment. Review the resolved flow endpoints, path mappings, graph, and worker bindings before authorizing writes. Match unique placeholder text. Substitutions apply once to string values, including embedded JavaScript. Keep runtime application credentials in the existing worker environment. The compiler rejects unresolved HTTP endpoints under `.invalid`.

## Inspect and deploy

Use these PowerShell examples from the tooling checkout. Replace the sample path and values with reviewed inputs.

```powershell
$sourceWorktree = 'C:\worktrees\approved-tdarr-source'
node scripts/tdarr/deploy.mjs --source $sourceWorktree
node scripts/tdarr/deploy.mjs --source $sourceWorktree --apply --expect-candidate $candidateDigest
```

Inspection reads the source and Tdarr and returns the aggregate candidate and live hashes plus managed flow IDs. Assign `$candidateDigest` and `$liveDigest` from the reviewed `candidate` and `live` fields. On the first deployment, after an unsuccessful attempt, or when live hashes differ from the last successful deployment, add `--expect-live $liveDigest` only after reviewing the live state and obtaining explicit authorization for the observed differences. This guard never adopts drift on its own. If all live records already match the candidate, the authorized command verifies and records the deployment without updating flow records.

Use a clean worktree for normal operations. The tool reads committed blobs from the supplied source worktree and records its full Git SHA. A detached checkout requires `--branch` naming a local branch at the same commit. For an explicitly authorized dirty development snapshot, repeat `--allow-dirty` on both commands. The tool reads the five existing tracked flow paths from disk, identifies the base commit and dirty status, and binds the change to the reviewed candidate digest. Commit and PR links identify Git history. Unpublished commits or branches may not have a GitHub page. The default initiator is the operator's OS username. Use `--initiator` on application to record an approved operator identity.

Use one operator host per environment and pause manual flow edits during a deployment. Tdarr 2.86.01 exposes field-merge updates and has no documented multi-flow transaction or compare-and-swap. The deployer checks the current managed flows before each write and reads all five after the last update. A concurrent UI edit can still occur between a read and a write. Updates affect existing managed flow IDs only. The tool checks neither library settings nor job state. Confirm the [recovery runbook](../docs/recovery-procedures.md) and [operating permissions](../../docs/permissions.md) before deployment.

## Failed updates and rollback

- An attempt starts only after preflight and the private rollback snapshot succeed. The tool stops further writes on an API or concurrency failure and saves its readback results. A partial attempt has changed live records and at least one of the intended records still differs. The last verified record survives both failed and partial attempts.
- The verifier compares complete managed records against the recorded hashes. It reports mixed versions when every managed flow matches a historical deployment hash and the complete live set matches no single verified deployment. Unrecognized edits, missing managed IDs, or a full manual reversion show as drift. Extra unmanaged flows are outside the comparison. A Tdarr read failure shows as unreachable. A missing or unreadable local state file shows as unavailable.
- List the current and last verified attempt IDs with the verifier. Earlier successful IDs are in the private `state.json` under `verifiedHistory`. To restore a verified deployment, inspect with `--rollback $deploymentId`. Apply with `--rollback $deploymentId --apply --expect-live $liveDigest` when live review is required. Rollback reuses the saved candidate bytes, records the original Git provenance and the new operator and timestamp, and verifies all managed flows again.
- If the operator process dies, verify that it has stopped before clearing a leftover `writer.lock`. Preserve the state and receipt files. Run `node scripts/tdarr/deploy.mjs --recover --apply` to close the interrupted attempt with a fresh readback. Recovery reads Tdarr and records a failed or partial attempt. It does not write flow records. Keep the private `before` snapshot for comparison. If there is no verified rollback target, prepare a reviewed source that reproduces the intended recovery flow records and deploy it using the same tooling and authorization process.

```powershell
node scripts/tdarr/verify-deployment.mjs
```

The standalone verifier writes a JSON report and exits unsuccessfully for any status other than verified. The [JSON schema](deployment.schema.json) describes the public projection. The private state and attempt snapshots include additional operational fields.

## Install the badge after infrastructure approval

1. Run `node scripts/tdarr/verify-deployment.mjs --serve-port 8765` under the approved service manager on the operator host. Use the same environment and state directory as the deployer. Give the verifier read access. It polls Tdarr every 30 seconds and listens on loopback only.
2. On that host, add an exact reverse-proxy location under the authenticated Tdarr site and URL base, for example `/tdarr/deployment.json`, proxying to `http://127.0.0.1:8765/deployment.json`. Preserve the site's existing access controls. If the deployment currently accesses Tdarr directly, first provide an approved same-origin proxy for the UI and the status route. Keep the endpoint private and disable proxy caching.
3. In Tampermonkey, create a local copy of the [userscript](../userscripts/tdarr-deployment-badge.user.js). Replace the sample `@match` with the confirmed scheme, host, and URL base. Match patterns omit the port. In the `sites` table use the exact origin including any nondefault port, the base path with a trailing slash, and the same-origin metadata path. Remove the sample entry. The script skips origins outside this table.
4. Save the script and open Tdarr Home. The badge appears above the Home link and disappears on other views. In the collapsed sidebar it becomes a solid status-color box of the same height. Click either form to see the branch, full commit, PR, browser-local timestamps and flow results. The browser polls metadata every 15 seconds. It shows stale data in gray after three minutes and shows unavailable metadata in gray when the endpoint cannot be read.

The endpoint serves GET `/deployment.json` only. It exposes deployment identities and hashes without flow content or Tdarr credentials. The badge shows green for verified main, orange for verified development, blue while applying, red for mixed, drift, failed or partial, and gray for unavailable or stale states.

![Badge above Home in expanded and collapsed sidebars with sample deployment details](badge-preview.png)

## Start the local badge automatically on Windows

For a badge on one Windows PC, keep the verifier and Caddy on loopback. Add two Windows Task Scheduler tasks with **At log on** triggers for the Windows account that runs Edge. Choose **Run only when user is logged on**, leave **Run with highest privileges** clear, and remove the execution time limit so the tasks can keep running.

### Launch without terminal windows

Set **Program/script** in both task actions to the absolute path of `BadgeTaskLauncher.exe`. The current setup keeps it and its source file, `BadgeTaskLauncher.cs`, in `%USERPROFILE%\Documents\MediaStackRuntime\Tdarr\startup`. Keep the launcher in a stable directory the sign-in account can read.

Use the following values for **Add arguments** and **Start in**. Replace each placeholder with the corresponding absolute path.

| Task | Add arguments | Start in |
| --- | --- | --- |
| `Media Stack - Tdarr verifier` | `"<node.exe>" "<primary-checkout>\scripts\tdarr\verify-deployment.mjs" --env-file "<private-root-env>" --serve-port 8765` | The primary `media-stack` checkout. |
| `Media Stack - Caddy` | `"<caddy.exe>" run --config "<Caddyfile>" --adapter caddyfile` | The directory containing the Caddyfile. |

The launcher is built as a Windows application with the C# compiler's `/target:winexe` option. It starts the child with `UseShellExecute=false` and `CreateNoWindow=true`, waits for it, and returns its exit code to Task Scheduler. This avoids the Windows Terminal tabs that can appear when a task launches PowerShell with `-WindowStyle Hidden`.

The verifier needs read access to the private deployment state under the same Windows account and launch context as the scheduled task. Use a user-owned directory outside Git and restrict its permissions. When relocating existing state, copy and check the hashes of the manifest and all private attempt snapshots before changing `TDARR_DEPLOYMENT_STATE_DIR` in the ignored root `.env`. Preserve the original copies.

Run both tasks from Task Scheduler to check setup. Confirm both show **Running** and neither opens a terminal window. Then open [the badge metadata](http://127.0.0.1:8766/deployment.json) and check the branch, commit, and verification status. Open [Tdarr Home](http://127.0.0.1:8766/#/) in the Edge profile with the configured userscript. Both tasks start after Windows sign-in, and this loopback URL is scoped to the same PC.
