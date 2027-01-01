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

## UHD flow changes

The development flow classifies the program stream under the UHD movie root before Prep, including MKV input and Prep retry entry. It uses FFprobe stream signaling and checks metadata throughout the video bitstream. It holds ambiguous streams, unknown signaling, Dolby Vision, and unsupported registered HDR metadata. Supported HEVC goes around Video's encoder selection. A failed copy-path Prep attempt stops before the fallback remux ladder.

Save File checks copied HEVC codec parameters, color and geometry, and every video packet's hash, duration, and relative presentation time before review or staging. A changed file or an unverifiable comparison stops the job. This check can also hold a remux whose container changes codec parameters or time precision. SDR AVC continues through the existing Video settings.

The full-file metadata scan and each video packet probe budget two minutes plus one second per 16 MiB of the file being read, with a 15-minute minimum and a two-hour maximum per scan. Interrupted or incomplete scans still hold the job before the next write.

A Matroska remux can clear the HEVC configuration record's array completeness flags. Save File accepts this change for VPS, SPS, PPS, and SEI arrays when every other configuration byte, every video packet, and relative timing match.

The UHD video-copy path skips Prep's in-place Matroska track-statistics update. Other Prep operations continue through the existing working-file path.

On that path Save File also skips its legacy track-statistics update after verification. The marker checks the verified working-file digest before editing container tags, then records the resulting digest for staging and import.

## UHD validation and rollout

| Input | First test |
|---|---|
| SDR AVC | Isolated HEVC encode. Compare motion, grain, and dark scenes. |
| SDR HEVC | Prefer video copy; confirm no unintended encode. |
| HDR10 HEVC | Copy first. Compare bit depth, primaries, transfer, matrix, and available mastering and light metadata. |
| HDR10+ HEVC | Copy only for in-band SMPTE ST 2094-40 application 4 version 1 with a supported HDR10 base. Require exact video packet coverage and unchanged codec parameters. |
| Dolby Vision, layered video, or unknown HDR | Hold before Prep or writes until the classification, profile, layers, metadata, and playback are verified. |

Record source/output duration, frame count, streams, language, flags, and marker. For copy paths compare video packet hashes and timestamps. Verify playback, A/V sync, and seeking on the Plex chain in addition to software checks.

Start with one isolated fixture per supported class, then 3–5 mixed titles after authorization. Verify a second scan skips completed files without another import. Stop on metadata loss, unexpected encoding, drift, wrong roots, or a pending transaction. Restore saved graph and library settings before resuming. Recover media separately under the [runbook](recovery-procedures.md).
