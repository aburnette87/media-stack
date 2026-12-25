# Audio policy

Resolve originalLanguage from the matched Radarr movie or Sonarr series. Verify audio tags and titles; Plex labels and video language are insufficient. Normalize aliases before comparison (ell/gre/el = Greek, Radarr ID 20). Preserve Mandarin and Cantonese distinctions where known. Document manual corrections after listening.

- Prefer existing lossless premium audio. Preserve TrueHD Atmos 7.1 or an existing eight-channel master such as DTS-HD MA. Life retained DTS-HD MA plus two compatibility tracks.
- English compatibility target: EAC3 5.1 at 640 kb/s and AAC stereo at 256 kb/s when warranted. Respect stereo sources. Reuse suitable tracks. Never manufacture lossless audio from lossy input.
- Existing HD jobs converted some DTS-HD MA 5.1 to TrueHD 5.1. Stereo premium removal was deferred after The Miniaturist. Do not silently change either rule.
- Set exactly one default audio track, preferably premium, otherwise the appropriate primary. Three tracks are a common target, not a minimum.
- Protect original dialogue for movies and regular TV. City of God with Portuguese EAC3 and English subtitles was accepted. Do not require English audio globally.
- Sonarr-Anime prefers English premium/default, English EAC3 and English AAC when available. Without a dub retain playable original audio and allow passage.
- Seven channels are not 7.1. Check layout and encoder support before downmixing. Verify the live planner handles seven-channel sources before claiming support.
