# Continuous integration

[Repository CI](../.github/workflows/ci.yml) runs for every pull request targeting `main`, for pushes to `main`, and on manual dispatch. This includes documentation-only changes. A new run for a pull request cancels superseded runs for that PR.

| Job | Validation |
| --- | --- |
| `validate-json` | Parses tracked JSON files. |
| `validate-yaml` | Parses all documents in tracked `.yml` and `.yaml` files as YAML 1.2 and rejects duplicate mapping keys. |
| `validate-tdarr-flows` | Checks tracked flow exports under `tdarr/flows/` for graph structure, unique flow, node and edge IDs in their respective scopes, edge endpoints and handles, and same-flow and cross-flow jumps. Disconnected nodes and jumps to a flow's start are valid. |
| `validate-tdarr-custom-functions` | Runs isolated fixture tests and compares the [tracked JavaScript review files and inventory](../tdarr/flows/javascript/README.md) with the deterministic output from the tracked flow JSON. Checks still run when a PR changes only generated files. |
| `validate-javascript` | Syntax-checks tracked `.js`, `.mjs` and `.cjs` files and the CommonJS bodies of embedded Tdarr custom functions. Embedded code is compiled without execution. Runtime bindings are allowed. |
| `validate-markdown` | Checks tracked Markdown for consistent headings, spacing and link syntax. Resolves relative and repository-root Markdown links and images against Git paths with exact casing. Checks Markdown heading anchors, including duplicate heading slugs. External URLs are outside this check's scope. |
| `detect-secrets` | Uses [Gitleaks](https://github.com/gitleaks/gitleaks) with redaction on the checked-out tree. It also scans commits introduced by PRs and pushes, so removing a value in a later commit still produces a finding. |
| `unit-tests` | Runs Node.js tests against fixture data for graph validation, syntax, Markdown, and the aggregate job's dependencies. |
| `media-stack-ci` | Summarizes the mandatory jobs and succeeds only when each succeeds. Failed, cancelled, and skipped dependencies prevent a passing aggregate. |

Jobs run on GitHub-hosted Ubuntu. The workflow token has read-only repository contents access and checkout does not persist credentials. Actions use full commit SHAs, npm dependencies come from the lockfile with lifecycle scripts disabled, and the Gitleaks archive is verified against its pinned SHA-256 digest. The workflow uses the GitHub checkout, public tool sources, and isolated tests. It uses no production credentials, SSH, media, live configuration, or deployments.

## Local validation

Install Node.js 24 LTS with its bundled npm and run these commands from the repository root in PowerShell. Add new files to the Git index before validating so they are included. Validators read the working copies of files listed in the index.

```powershell
npm ci --ignore-scripts --no-audit --no-fund
npm run validate
npm test
```

For targeted work, run the relevant subset of the static checks.

```powershell
npm run validate:json
npm run validate:yaml
npm run validate:tdarr
npm run validate:javascript
npm run validate:markdown
```

After changing embedded Tdarr JavaScript or importing a reviewed flow export, regenerate the review files and stage the results. Run the synchronization check before committing and pushing. Also run the fixture tests when changing the generator.

```powershell
npm run tdarr:js:generate
npm run tdarr:js:test
npm run tdarr:js:check
```

For local secret preflight, install the same [Gitleaks release](https://github.com/gitleaks/gitleaks/releases/tag/v8.30.1) used in CI and scan staged changes from the repository root. This leaves ignored local credentials outside the scan.

```powershell
gitleaks git --staged --redact=100 --no-banner .
```

## Pull requests and rulesets

Run the appropriate local checks before each push and record the commands and outcomes in the PR description. Monitor GitHub Actions after opening or updating the PR. Investigate unsuccessful jobs, correct them on the same branch, and verify the checks for the updated revision. Include the Actions run link and results in the PR description. Never bypass a required check. Andrew personally reviews and merges every PR.

After GitHub records a successful run, Andrew can add an active branch ruleset targeting `main`. Enable **Require a pull request before merging** and **Require status checks to pass**. Require the exact check `media-stack-ci` from GitHub Actions and enable **Require branches to be up to date before merging**. Use the aggregate as the required CI check so component jobs can change without altering the ruleset.

## Add a validation job

Add the job to the workflow and add its ID to `media-stack-ci` under `needs`. The aggregate automatically reports every dependency and the unit test checks that all validation jobs are included.
