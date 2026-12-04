# Task Title
RevClyra Remotion Implementation — Phase 16: Final Rendering, Technical QA & Release Package

## Objective
Execute final full-resolution rendering of the **Main Cinematic Launch Film** and **Silent Exhibition Version** into `12_Exports/Final/`, generate verified caption/stem packages, execute rigorous technical QA (`FFprobe` + playback checks), and prepare the completed `13_Quality_Assurance/REVCLYRA_RELEASE_CHECKLIST.md` evidence package for final Owner Release Sign-Off.

## Strict Scope
**Prerequisite:** **Gate C prerequisites MUST be cleared** (official vector RevClyra logos staged, `6 / 6` live isolated demo captures verified free of PII, `100%` audio/font/brand licenses signed, and `DEC-01`..`DEC-13` approved). Render deliverables inside `12_Exports/` and log QA evidence inside `13_Quality_Assurance/`.

## Exclusions
- **HARD BLOCK:** If any Gate B/C placeholder, unverified UI claim, missing license, or `SAP_BRIM_Ai` contamination remains, **STOP and refuse public-release render certification** (render only labeled `_INTERNAL` builds if requested).
- Do **not** alter the `SAP_BRIM_Ai` application checkouts or copy NIVO reference assets.

## Mandatory Engineering Rules
- Main film target: `1920 × 1080`, `30.00 fps` (`3,600` frames, `120.0 s`), MP4 (`H.264` High Profile, `yuv420p`, `BT.709`), stereo `AAC` audio (`48 kHz`) matching measured `-14 LUFS / -1 dBTP / 0 clip` master.
- Silent exhibition target: Identical `1920 × 1080`, `30.00 fps`, `H.264 BT.709` (`3,600` frames) with **NO audio stream present** (`ffprobe` confirms `0` audio streams—never `0 dB` gain).
- Verify actual `ffmpeg`/`ffprobe` binary availability before claiming media checks.

## Inspect
- `10_Claude_Handover/REVCLYRA_RENDERING_PLAN.md`
- `10_Claude_Handover/REVCLYRA_HANDOVER_READINESS.md` (`Gate C`)
- `13_Quality_Assurance/REVCLYRA_RELEASE_CHECKLIST.md`
- `08_Assets/REVCLYRA_ASSET_RIGHTS_REGISTER.md` & `09_Audio/REVCLYRA_AUDIO_RIGHTS_REGISTER.md`

## Identify Minimum Changes
Confirm final codec/bitrate flags per distribution target, clean export paths inside `12_Exports/Final/`, caption `.srt`/`.vtt` sync, and technical QA report creation in `13_Quality_Assurance/REVCLYRA_FINAL_TECHNICAL_QA.md`.

## Implement
Render Main MP4 (`RevClyra_Launch_Film_Master_1080p.mp4`), Silent Exhibition MP4 (`RevClyra_Launch_Film_Silent_Exhibition_1080p.mp4`), export synchronized `.srt`/`.vtt` captions, confirm final `48 kHz / 24-bit` WAV masters/stems, and compile complete technical QC + rights inventory.

## Verify
Run actual `ffprobe` / media checks on both MP4s verifying: exact `1920×1080`, `30 fps`, `3,600` frames, `120.0 s`, `bt709` tags, Main audio presence + measured loudness/peak, Silent Exhibition **zero audio streams**, end-to-end visual/audio playback inspection (`0` clipping, `0` truncated captions, `f3450–3599` steady hold), and complete checklist status in `REVCLYRA_RELEASE_CHECKLIST.md`.

## Final Report
Deliver: exact exported file paths & sizes, verbatim `ffprobe`/loudness QA outputs, rights & PII compliance confirmation, remaining human sign-off checkboxes (`Product / Brand / Legal Owner`), and release recommendation.

## Explicit Stop Condition
**STOP cleanly upon delivering the verified Final Technical QA report.** Do **not** publish, upload, or mark `Gate C` signed off autonomously—await written Product, Brand & Legal Owner publication approval.
