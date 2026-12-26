# SSH permissions audit

Audit performed on 2026-12-26 UTC. All four aliases passed known-host verification and authenticated on port 22 as `codex`, UID/GID `2000:2000`, with no additional supplementary groups. The initial batch authentication failed while the Windows OpenSSH agent was unavailable. Authentication succeeded once the operator made the key available.

| Alias | Guest | Address |
| --- | --- | --- |
| `plex` | CT 210 | `192.168.68.210` |
| `servarr` | CT 220 | `192.168.68.220` |
| `downloaders` | CT 221 | `192.168.68.221` |
| `tdarr` | CT 222 | `192.168.68.222` |

## Existing read access

Directory access means the account could list and traverse the named directories. File access means the account passed an effective read check. The audit kept file contents and log messages out of the output.

| Guest | Application directories, logs and Compose | Storage |
| --- | --- | --- |
| CT 210 | Native `plexmediaserver.service` was running. `/usr/lib/plexmediaserver` and `/var/lib/plexmediaserver` were accessible. Under the app-data root `Library/Application Support/Plex Media Server`, `Logs/Plex Media Server.log` and the main library database were readable. `Preferences.xml` was inaccessible (mode `0600`). Docker was absent from PATH and no Compose manifest surfaced in the bounded scan. | `/media` and sampled library, hidden and staging directories were accessible. The local ZFS `/transcode` directory and sampled files were readable. `/media/transcode` is a separate directory on NFS. |
| CT 220 | `/config/compose.yaml` and `/config/{radarr,sonarr,sonarr-anime,prowlarr}` were readable. The current logs under each app's `logs/` were readable (`radarr.txt`, `sonarr.txt` for both Sonarr instances, and `prowlarr.txt`). All four `config.xml` files and primary databases were readable. | `/media` and the sampled library, hidden and staging directories were accessible. So were `/downloads/sabnzbd/complete` and `/downloads/qbittorrent` on shared ext4. |
| CT 221 | `/config/compose.yaml`, both app directories, `/config/sabnzbd/logs/sabnzbd.log`, `sabnzbd.ini` and `/config/qBittorrent/qBittorrent.conf` were readable. The qBittorrent log directory was listable. Its current `qbittorrent.log` was inaccessible (mode `0600`). | Shared ext4 `/downloads` was accessible, including both clients' directories and SABnzbd's complete and incomplete directories. `/media` resolved to a local ZFS directory with no separate NFS mount. |
| CT 222 | `/config/compose.yml`, `/srv/tdarr/{configs,node,server,logs}`, both inspected Tdarr JSON configs and the current `Tdarr_Server_Log.txt` were readable. Rotated logs `.1` and `.2` were inaccessible (mode `0600`). The server mounts `/srv/tdarr/logs` at `/app/logs`. A readable worker log path was not located. | NFS library, hidden and staging directories were accessible. `/srv/tdarr/transcode` on ext4 and `/srv/tdarr/cache` on guest ZFS were listable. The server and worker see these as `/transcode` and `/temp`. Sampled bulk transcode files were readable. |

The media sample included up to 12 files and 12 directories per selected root, within three levels. HD/UHD movies, anime and HD movie staging returned readable files on CTs 210, 220 and 222. The TV sample returned directory results only because no file was reached at the sampled depth. SABnzbd complete and qBittorrent returned readable files on CTs 220 and 221. Results are point-in-time and bounded. [Prior filesystem mapping](architecture.md#filesystem-mapping-matrix)

## Unexpected write access

- **All four guests:** `/etc/vzdump/pct.fw` is an empty regular file with ownership `1024:100` and mode `0777`. Effective access as `codex` was `rwx`. The file resides on each guest's distinct ZFS root dataset, including CT 221, and its root-owned parent is mode `0755`. Ask the Proxmox operator to verify its role in the backup workflow and restrict the file to the required owner and mode. Its importance to any host-side backup or restore operation was outside the guest audit.
- No effective writes surfaced on the checked application directories, Compose manifests, Docker sockets, selected media/download/cache roots or sampled files. The account's home and sticky temporary directories were writable as expected. The mounts themselves being `rw` does not give `codex` permission to change their contents.

## Diagnostic gaps and available utilities

| Area | Observation and scoped diagnostic need |
| --- | --- |
| Baseline tools | `stat`, `namei`, `find`, `findmnt`, `df`, `lsblk`, `systemctl`, `journalctl`, `timeout`, `curl`, `ss` and `lsof` were on PATH everywhere. `getfacl`, `nfs4_getfacl` and `nfsstat` were absent from PATH everywhere. The audit measured effective access and numeric ownership. Full ACL entry inspection is an operator-side follow-up or a utility installation gap. |
| Host logs | All four system journal files checked were mode `0640` and inaccessible, and no queried service entry was visible. CT 210's `/var/log/syslog` was inaccessible. It was readable on CTs 220, 221 and 222, and empty on CT 222 at inspection. A unit-filtered diagnostic view would cover the relevant journal gaps. |
| App logs | Supply a sanitized view for the CT 221 qBittorrent log, CT 222 rotated Tdarr server logs, and Tdarr worker output after confirming its source. Existing current logs suffice for the basic file-access checks on CT 210, CT 220, SABnzbd and the Tdarr server. |
| Docker | `docker` and `docker compose` were available on CTs 220, 221 and 222. The Compose versions were v2.40.3 on CTs 220/221 and v5.0.2 on CT 222. `/run/docker.sock` was `0660`, owned by `0:996`, and inaccessible. A local read-only `docker ps` probe failed on all three. Per-service state, runtime mount summaries and filtered stdout need a restricted diagnostic interface. |
| Media and GPU | FFmpeg and FFprobe passed version checks on CTs 220 and 222, and Tdarr's guest also had working MKVToolNix versions for `mkvmerge`, `mkvextract` and `mkvpropedit`. Plex had a working `vainfo` version check. `mediainfo` and `nvidia-smi` were absent from PATH everywhere. CTs 210 and 222 could list `/dev/dri` and stat `card0` and `renderD128`, but had no effective access to those device nodes. Use service-scoped GPU telemetry for runtime diagnosis. Version checks establish tool availability only. |
| Configuration exposure | CTs 220/221/222 could read the observed production Compose and application config files. CTs 210/220 could also read the application databases listed above. Treat these as potential sensitive-data exposure and verify which access the operator intends. File contents were outside scope. Use sanitized manifests for routine diagnostics. |

## Recommended filesystem ACLs

The checked media and download roots already support traversal, listing and representative stream-file access. They need no additional ACL for those checks. The rights below use POSIX ACL notation where supported. Check the effective mask and numeric principal on each target before and after any future authorized change. [Linux ACL access checks](https://www.man7.org/linux/man-pages/man5/acl.5.html)

| Diagnostic need | Proposed scope and rights |
| --- | --- |
| Resolve known paths and mount boundaries | Named `codex` search-only access (`--x`) on the necessary ancestors. Add `r-x` on individual directories where enumeration is needed. |
| Investigate a failed media import or transcode | Restrict listing to the relevant library and staging leaves. Give `r--` to explicitly approved sample files only if probing media streams is needed. For downloads and transcode caches, start with path metadata and capacity checks and grant listing only at the affected leaf. |
| Read diagnostic logs | Start with the specific CT 221 and CT 222 log gaps and the required unit journal messages. Give `u:codex:r-x` on a dedicated export directory and `u:codex:r--` on sanitized log files. Preserve access through rotation in that directory. Keep the underlying system journal permissions scoped to the existing readers. |
| Understand Compose and app layout | Give `r--` on an operator-reviewed, sanitized service and mount manifest and search access to its parents. Keep production Compose originals, override files, `.env`, app config and databases restricted because they can contain credentials. |
| Inspect Tdarr state | Use a sanitized status or metadata view for pending imports. Keep journals, locks, skip records, backups and recovery material under their existing service controls. |

Keep diagnostics free of production write grants. Limit any default ACL to a dedicated diagnostics directory. Check existing ACL masks for side effects before deployment. For a confirmed ownership collision, resolve the identity first, since POSIX owner matching takes precedence over a named-user ACL. [Linux ACL access checks](https://www.man7.org/linux/man-pages/man5/acl.5.html)

## Recommended Docker diagnostic wrappers

Where Docker is present, keep its daemon socket outside the direct permissions of `codex`. Docker documents that its group grants root-level privileges. A narrowly scoped design is a root-owned local service with a dedicated caller socket and peer UID verification, forwarding only fixed operations with allowlisted service identifiers and no caller-supplied flags, templates, paths, endpoint, or environment. Derive the allowlist from verified deployments. [Docker Engine post-installation](https://docs.docker.com/engine/install/linux-postinstall/)

| Wrapper operation | Permitted fields and targets |
| --- | --- |
| `status <service>` | State, health, restart count and image identifier for locally allowlisted containers. |
| `mounts <service>` | Fixed projections for approved mount source, destination, type and read-only flag. Use a fixed template or programmatic field selection. |
| `logs <service>` | Service-reviewed, sanitized output for the last 15 minutes, capped at 200 lines and a fixed byte limit. Disable follow mode. Publish only approved fields or message types, because application output may contain credentials. |

Set short timeouts and return bounded structured output. Use an absolute executable path and a pinned local daemon endpoint. Exclude raw inspect output, environment and secret data, arbitrary Docker or Compose commands, host-wide logs, container exec, archive/copy APIs, lifecycle operations and all direct daemon access. A read-only bind of the daemon socket does not restrict Docker API operations. [Docker inspect](https://docs.docker.com/reference/cli/docker/container/inspect/), [Docker logging](https://docs.docker.com/engine/logging/)

## Shared storage UID and GID findings

- **No `codex` collision was observed.** All four SSH sessions showed UID/GID `2000:2000` and identity mappings in `/proc/self/{uid,gid}_map`. The same media paths appeared as `1000:1000` on CTs 210, 220 and 222, with matching device and inode for HD movie and staging directories. Sampled NFS directories commonly used `2775` and files `0664`. The account's effective access was `r-x` on those directories and `r--` on the sampled files. CTs 220/221 also showed matching ownership, directory identities and effective rights for their shared ext4 downloads.
- **The services reuse a numeric identity.** The inspected Arr and downloader processes and Tdarr server and worker ran as `1000:1000`. Plex ran as `999:999` with supplementary GID `1000`. This is consistent with the observed shared storage ownership. On the sampled group-writable paths, GID `1000` is a write-capable service identity, so it is unsuitable for a diagnostics-only grant. [Linux ACL access checks](https://www.man7.org/linux/man-pages/man5/acl.5.html)
- **NAS policy remains outside guest visibility.** The three media guests reported NFSv4.1 with `sec=sys`. The guest evidence supports consistent numeric ownership. Server-side squash settings, principal mappings and complete ACLs require NAS or Proxmox operator verification if an access discrepancy appears or before adding a storage ACL. Grant any future NFS access to the verified NAS-side principal and only on the required leaves. [NFS exports](https://man7.org/linux/man-pages/man5/exports.5.html), [NFSv4 ID mapping](https://www.man7.org/linux/man-pages/man8/nfsidmap.8.html)

The audit used SSH, metadata and effective access checks, bounded directory sampling and read-only diagnostic queries. It used no sudo, permission changes, remote file modifications, credential output or service restarts.
