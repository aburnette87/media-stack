# Video and UHD rollout

Prefer HEVC in MKV. Preserve display dimensions, aspect, cadence, bit depth and color characteristics. Probe actual streams rather than stale release names. A successful audio change may copy video. Extra tracks can increase overall size; keep current limits pending measurements and distinguish live CQ abort thresholds from final ratios.

## Proposed UHD gate — not validated
Earlier Input and Video exports warn about Dolby Vision and HDR10+. A 4K node does not establish safe HDR handling. Trace live routes first.

| Input | First test |
|---|---|
| SDR AVC | Isolated HEVC encode; compare motion, grain and dark scenes. |
| SDR HEVC | Prefer video copy; confirm no unintended encode. |
| HDR10 HEVC | Copy first; compare bit depth, primaries, transfer, matrix, mastering and light metadata where present. |
| Dolby Vision, HDR10+, hybrid or unknown HDR | Hold outside bulk processing until profile, layers, dynamic metadata and playback are verified. No generic SDR fallback. |

Record source/output duration, frame count, streams, language, flags and marker. For copy paths compare video packet hashes and timestamps. Test playback, A/V sync and seeking on the Plex chain. Decode success alone cannot confirm HDR.

Start with one isolated fixture per supported class, then 3–5 mixed titles. Verify a second scan skips completed files without another import. Stop on metadata loss, unexpected encode, drift, wrong root or pending transaction. Restore saved graph and library settings before resuming; recover media separately.
