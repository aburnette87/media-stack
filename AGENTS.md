# Media Stack working instructions

Read [README.md](README.md), [operating permissions](docs/permissions.md), and the relevant application documentation. Use confirmed application addresses and URL bases from local configuration. Keep credentials in the ignored root environment file and review staged files before committing.

Read [Tdarr working instructions](tdarr/AGENTS.md) and [the implementation audit](tdarr/docs/implementation-audit.md) before changing flows. Preserve CT 222 for transcodes, CTs 223 and 224 for health checks, and the shared five-flow graph for seven planned libraries. UHD remains the next major development milestone. Protect production media, backups, journals, and recovery evidence.

The [permission register](docs/permissions.md) defines allowed operations across all applications. Determine whether an API operation changes state by its effect, regardless of HTTP method.
