# Audio policy

## Implemented and retained

- Resolve `originalLanguage` from the matched Radarr movie or Sonarr series after an exact file match. Normalize language aliases, including Greek (ell/gre/el, Radarr ID 20) and separate Mandarin and Cantonese identifiers. Verify tags and titles. Manual overrides are scoped to an exact file and track fingerprint and should follow listening and documentation.
- The planner selects an existing eight-channel program track first, then an existing TrueHD track. Other eligible lossless sources with at most six channels can be encoded to TrueHD after encoder and layout checks. **Retain stereo TrueHD creation**, as well as the existing multichannel behavior, pending further evaluation. Lossy sources use lossy compatibility codecs.
- Reuse suitable compatibility tracks. When encoding is warranted, English targets are EAC3 5.1 at 640 kb/s and AAC stereo at 256 kb/s. Compatibility outputs respect the available source channels. The planner makes the first planned track the sole default and blocks plans requiring more than three tracks.
- Movies and regular TV prefer original-language program audio and can fall back to English when the original is absent. Sonarr-Anime prefers English when available and otherwise uses original-language audio. A plan lacking both English audio and retained English subtitles can still reach content review.
- The explicit seven-channel copy case is DTS-HD MA with a reported `6.1` layout. Other layouts can block. FFmpeg preflight checks encoder, layout, sample properties, and stream mapping before command activation and execution.
- When the initial scan of the working file leaves metadata incomplete for a six-channel DTS program track, the inventory can run a bounded FFprobe rescan. It records missing 5.1 layout, profile, sample format, and bit depth for the matching stream in the job inventory. The planner and preflight can use those values when a fresh Tdarr scan omits them. Conflicting values or a changed working file stop the job. The eight-channel `7.1` probe follows the same checks.

## Operational intent and evaluation

Protect original dialogue and prefer a suitable existing premium track. The current ordering prioritizes eight channels and does not separately score Atmos. Verify a layout before approving resampling or downmixing. Stereo TrueHD merits a separate quality, compatibility, and size comparison before any policy change. Use seven-channel and other atypical sources to extend support only after fixture validation.

Historical examples remain useful for regression design. Life retained DTS-HD MA plus two compatibility tracks. The Miniaturist informed the decision to defer stereo premium removal. City of God with Portuguese EAC3 and English subtitles was accepted.

## Deprecated library variables

`audio_language`, `bitrate_audio`, `bitrate_audio_cutoff`, and `do_audio_encode` are marked for deprecation. They are stored on HD but have no consumer in the five baseline flows. `do_audio_clean` controls entry to the custom Audio path. The planner and resolver implement the bitrates and language policies. Retire the unused records only after compatibility and rollback review and explicit authorization for live configuration changes.
