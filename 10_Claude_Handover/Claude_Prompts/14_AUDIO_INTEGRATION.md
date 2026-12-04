# Task Title
RevClyra Remotion Implementation — Phase 15: Audio Acquisition Validation, Synchronization & Mixing

## Objective
Integrate **authorized, licensed, and actually recorded** narration (`VO`), music (`MUSIC`), and sound-effect (`SFX`) WAV assets staged inside `09_Audio/` into `11_Remotion/`, synchronize them against measured narration durations (`V2-VO-01..22` incl. `08a`/`08b`), master to web/launch loudness targets (`~ -14.0 LUFS`, `-1.0 dBTP`), and keep `RevClyraSilentExhibition` strictly devoid of audio.

## Strict Scope
Operate inside `09_Audio/` (measuring/mastering verified WAVs) and `11_Remotion/src/components/AudioTrackLayer.tsx` + `RevClyraMainFilm.tsx`. **Prerequisite:** Signed licenses/releases must exist in `09_Audio/Licenses/` and pronunciation (`DEC-05`) / script (`DEC-04`) must be approved.

## Exclusions
- **HARD BLOCK:** If actual WAV assets or licenses in `09_Audio/` are still missing, **STOP immediately and report the missing files**—do **not** synthesize unapproved TTS, download unlicensed stock tracks, copy NIVO audio, or fake loudness measurements.
- **CRITICAL:** Never implement Silent Exhibition via `0 dB` gain; ensure `RevClyraSilentExhibition` omits all audio tracks completely.

## Mandatory Engineering Rules
- Measure exact real duration (ms / frames) of every recorded `V2-VO` WAV file before locking offsets. Specifically inspect Act I (`~140 WPM`), `V2-VO-11 -> V2-VO-12` (`4 f` gap), and `S04` `A-01` reading-hold alignment (`HOLD-01` `f1090–1209` stays silent of VO/SFX).
- Implement frame-locked `<Sequence>` mounts matching `09_Audio/REVCLYRA_MASTER_AUDIO_TIMELINE.json` (`32` cues `CUE-01..32`, exponential fade to silence across `f3450–3599`).

## Inspect
- `09_Audio/REVCLYRA_MASTER_AUDIO_TIMELINE.json` & `REVCLYRA_AUDIO_MIXING_SPEC.md`
- `09_Audio/REVCLYRA_NARRATION_TIMING_VALIDATION.md` & `REVCLYRA_AUDIO_RIGHTS_REGISTER.md`
- Actual files staged inside `09_Audio/Narration/`, `Music/`, `Sound_Effects/`, `Licenses/`

## Identify Minimum Changes
Verify tool availability (FFmpeg/FFprobe or audio measurement libraries), map verified filenames into `11_Remotion/public/audio/`, and outline exact `AudioTrackLayer.tsx` envelope implementation.

## Implement
Measure every VO stem duration, verify zero collision with `f1090–1209` and `f3450–3599`, assemble/master stems (`48 kHz / 24-bit WAV` in `09_Audio/Stems/` & `Masters/`), mount deterministic `<Sequence>` tracks in `RevClyraMainFilm.tsx`, and verify `RevClyraSilentExhibition.tsx` renders zero audio components.

## Verify
Run actual loudness/true-peak measurement (`LUFS`, `dBTP`, clipping count `== 0`) on the mixed master, verify frame sync on key cues (`CUE-04`, `CUE-10`, `CUE-12`, `CUE-19`, `CUE-31/32`), and confirm Silent Exhibition produces zero audio streams.

## Final Report
Report: verified license checklist, actual measured VO stem table (ms/frames vs. budget), measured master loudness (`LUFS` / `dBTP` / `0` clip), sync verification notes, and updated preview path.

## Explicit Stop Condition
**STOP immediately after Phase 15 audio verification.** Await Owner Audio-Lock approval before `15_FINAL_RENDER.md`.
