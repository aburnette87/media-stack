# Media Stack roadmap

1. Review CT 220 root usage and validate UHD subpaths against the verified Proxmox mount map. Check Plex's visibility into staging in an isolated import fixture.
2. Implement the shared Tdarr manager and library path resolver using disposable fixtures. Validate HD behavior and explicit instance selection.
3. Add the early UHD program-video classification and copy/encode gate. Validate SDR AVC, SDR HEVC, and HDR10 HEVC, and hold ambiguous or unsupported HDR before processing.
4. Verify the full UHD path in isolation, including import identity, recovery, second-scan behavior, and Plex playback. Seek explicit authorization before production rollout.

## Future security improvement

Plan a separately authorized rollout of Tdarr authentication. The current server runs with `auth=false`. The inventory checker accepts an empty `TDARR_API_KEY` and omits the authentication header. Before enabling authentication, confirm the procedure for the installed version, prepare private credentials for the server's three workers and API clients, and document rollback. Validate CT 222 transcoding and CTs 223–224 health checks after an authorized change. [Tdarr authentication documentation](https://docs.tdarr.io/docs/other/authentication/)

See the [Tdarr roadmap](../tdarr/docs/roadmap.md) for the full seven-library sequence.

## Tdarr deployment visibility

Validate the [deployment tooling and badge](tdarr-deployment.md) on an isolated Tdarr instance before separately authorizing the operator-host verifier, same-origin proxy route, and userscript rollout. UHD remains the next major flow milestone.
