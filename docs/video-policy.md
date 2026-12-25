# Video and UHD rollout

## Implemented and retained

The normal path favors MKV. The audited HD library enables HEVC processing and uses QSV with CQ. It can bypass video based on library flags, but `do_hevc=true` allows an existing HEVC source to enter encoding. The current MKV path bypasses Input's HDR check. Recognized HDR can bypass encoding downstream, while unclassified HDR may reach an ordinary encode. The dedicated 4K-HDR bitrate path is unreachable from the live entry graph.

Preserve the existing limits. Save File's installed health-check node defaults to a quick check.

| Check | Baseline |
|---|---|
| Live CQ size monitor | 85% upper threshold on estimated final size, beginning after a 40-second delay |
| Final output size | 3%–103% of original |
| Final duration | 99.5%–100.5% of original |

A CQ live-size error sets `low_bitrate_skip` and proceeds to Save File. Other encode errors fail. Too-small and duration outliers may become content exceptions. An oversize output usually fails, with a separate branch for an existing low-bitrate skip flag.

## Intended policy

Prefer HEVC in MKV and preserve display dimensions, aspect, cadence, bit depth, and color characteristics. Probe program streams directly. Allow audio and container work with video copied when the video policy calls for it. Assess container-size changes separately from the video encode decision.

## Proposed UHD gate and first tests

Classify the program video before Prep or any output writes. Carry the classification through retries, and require a final source/output check before staging.

| Input | First test |
|---|---|
| SDR AVC | Isolated HEVC encode. Compare motion, grain, and dark scenes. |
| SDR HEVC | Prefer video copy; confirm no unintended encode. |
| HDR10 HEVC | Copy first; compare bit depth, primaries, transfer, matrix, mastering and light metadata where present. |
| Dolby Vision, HDR10+, hybrid or unknown HDR | Hold before Prep or writes until the classification, profile, layers, metadata, and playback are verified. |

Record source/output duration, frame count, streams, language, flags, and marker. For copy paths compare video packet hashes and timestamps. Verify playback, A/V sync, and seeking on the Plex chain in addition to software checks.

Start with one isolated fixture per supported class, then 3–5 mixed titles after authorization. Verify a second scan skips completed files without another import. Stop on metadata loss, unexpected encoding, drift, wrong roots, or a pending transaction. Restore saved graph and library settings before resuming. Recover media separately under the [runbook](recovery-procedures.md).
