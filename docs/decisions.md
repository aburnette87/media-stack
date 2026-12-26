# Media Stack decisions

| Decision | Reason |
| --- | --- |
| Establish a shared workspace with separate application directories. | Keep configuration evidence and operational ownership clear across the acquisition, processing, and playback chain. |
| Keep one root environment file and collect inventories through scoped read operations. | Preserve existing authentication and allow each application to be verified independently. |
| Keep freshly generated inventories local by default. | They can contain private path mappings. Review and sanitize any evidence promoted to tracked documents. |
| Preserve the existing Tdarr decision log and evidence with the application. | The recorded baseline and approved behavior remain the reference for UHD development. |

See the [Tdarr decision log](../tdarr/docs/decisions.md) for flow and production policy.
