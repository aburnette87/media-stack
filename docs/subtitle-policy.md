# Subtitle policy

## Implemented and retained

With English primary audio, the current planner clears the default flag on every retained subtitle. **Retain this behavior pending further evaluation.** For foreign primary audio, it chooses at most one default, preferring full non-SDH, then full SDH, then forced-only. This is a metadata ranking and can select a forced-only track without measuring translation coverage.

The planner keeps English non-commentary tracks distinct and carries forced and hearing-impaired flags. Prep's classic cleaner is configured to remove commentary/description with dedicated SDH removal off. Prep also converts retained `mov_text` to SubRip for MKV. A retry can extract subtitles, remove embedded tracks, and move selected sidecars to done staging. The graph lacks a sidecar reconciliation step for Radarr's final rename.

## Operational intent and evaluation

Keep useful English full, SDH, and forced tracks independently. For foreign dialogue, confirm translation coverage before accepting a default. A forced-only track can cover only a few lines. Record missing translations for separate sourcing. Compare language, titles, flags, cue counts, and timings across Prep, Audio, Video, and final import. Adding audio can shift indexes, so identify tracks by their content and metadata. Validate sidecar names and force-conform retries on isolated fixtures.

Regression cases include Insidious for English-audio default flags, Iron Lung for separate English and SDH tracks, and Ip Man 4 for two English forced tracks. The Garden of Words needs a different picture source to address burned-in Spanish.
