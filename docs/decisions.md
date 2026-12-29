# Media Stack decisions

| Decision | Reason |
| --- | --- |
| Establish a shared workspace with separate application directories. | Keep configuration evidence and operational ownership clear across the acquisition, processing, and playback chain. |
| Keep one root environment file and collect inventories through scoped read operations. | Preserve existing authentication and allow each application to be verified independently. |
| Keep freshly generated inventories local by default. | They can contain private path mappings. Review and sanitize any evidence promoted to tracked documents. |
| Preserve the existing Tdarr decision log and evidence with the application. | The recorded baseline and approved behavior remain the reference for UHD development. |
| Use GitHub `origin/main` as the authoritative baseline for approved project content. | One reviewed history covers project definitions, scripts, sanitized configurations, and documentation. Live systems remain authoritative for observed runtime state. |
| Use one development branch and PR per independent change, with Andrew reviewing and merging. | Keep validation, review, and any follow-up commits together. Standing authorization covers development branch pushes and PR creation on the designated repository. |
| Require local validation before pushing and monitor repository CI for every PR update. | Catch errors before review and verify the outcome on GitHub through the stable `media-stack-ci` check. CI runs against the checkout and isolated fixtures. See [continuous integration](continuous-integration.md). |
| Report production drift and propose changes through a PR. | Repository approval and production deployment are separate decisions. Preserve private originals and recovery evidence for authorized operations. |
| Keep tracked Tdarr flow JSON authoritative and commit deterministic [JavaScript review files](../tdarr/flows/javascript/README.md) generated from it. | GitHub can show line-by-line function changes. CI formats the embedded code in memory and compares the resulting bytes and inventory with the tracked files. |
| Track authorized Tdarr deployments through the [deployment tooling](tdarr-deployment.md). | Preserve verified source provenance and report drift independently of GitHub merges. Keep deployment state and rollback exports private. |

See the [Tdarr decision log](../tdarr/docs/decisions.md) for flow and production policy.
