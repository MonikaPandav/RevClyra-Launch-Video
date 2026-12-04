# RevClyra — Audio Mixing, Mastering & Deterministic Integration Specification

**Approval Status:** Proposed Pre-Production Mixing Spec — Pending Owner Approval  
**Target Timeline:** `120.0 s` (`3,600 frames @ 30 fps`, `0–3599`)  
**Important Measurement Rule:** No audio files currently exist in `09_Audio/`. All loudness, true-peak, noise-floor, and duration targets below are **post-recording acceptance targets**—never reported as measured results until actual WAV files are mastered and tested.

---

## 1. Technical Master & Stem Delivery Formats

| Deliverable | Channel Format | Sample Rate / Bit Depth | Target Integrated Loudness | Max True Peak | Clipping Tolerance | Target Path (Post-Approval) |
|---|---|---|---:|---:|---:|---|
| **VO Stem (`VO`)** | Mono (`Center`) | `48 kHz / 24-bit WAV` | `-16` to `-14 LUFS` (dialogue gated) | `-3.0 dBTP` | `0` samples | `09_Audio/Stems/REVCLYRA_STEM_VO.wav` |
| **Music Stem (`MUSIC`)** | Stereo | `48 kHz / 24-bit WAV` | `-24` to `-20 LUFS` pre-duck; `-28` to `-24 dBFS` under VO | `-3.0 dBTP` | `0` samples | `09_Audio/Stems/REVCLYRA_STEM_MUSIC.wav` |
| **SFX Stem (`SFX`)** | Stereo (max `±25%` pan) | `48 kHz / 24-bit WAV` | Subtle transient design (`-26` to `-18 dBFS` peaks) | `-3.0 dBTP` | `0` samples | `09_Audio/Stems/REVCLYRA_STEM_SFX.wav` |
| **Main Film Mix Master** | Stereo | `48 kHz / 24-bit WAV` | **`~ -14.0 LUFS` (`±1.0 LU`)** web launch norm | **`-1.0 dBTP`** | **`0` samples** | `09_Audio/Masters/REVCLYRA_MASTER_MIX_48K_24B.wav` |
| **Silent Exhibition Master** | Mute / Omitted | N/A (`0` audible output) | Silent (`-inf dBFS`) | N/A | N/A | Configured at export (`Phase 12`) |

---

## 2. Dynamic Ducking, Reading-Hold Protection & Frequency Separation

### 2.1 Voice-Over (`VO`) Processing Chain
- **Noise Floor Control:** Record in treated studio (`< -60 dBFS` noise floor). Apply gentle high-pass filter (`75–80 Hz @ 12 dB/oct`) to strip HVAC/desk rumble without thinning vocal chest warmth.
- **Tonal & Sibilance Control:** Gentle presence boost only if needed around `3–4 kHz` (`+1 to +2 dB` wide Q); calibrated de-essing (`5.5–8 kHz`, `2–4 dB` max reduction) so `"SAP"`, `"Scholar"`, `"sources"`, and `"Sprint"` remain crisp without harshness.
- **Compression:** Transparent studio leveling (`2:1`–`3:1` ratio, `~10 ms` attack, `~100 ms` release, `2–4 dB` gain reduction) to preserve natural dynamic expression while keeping quiet phrases legible.

### 2.2 Music Ducking & Recovery Envelopes
- **VO-Triggered Ducking:** Duck `MUSIC` smoothly by `6–9 dB` relative to instrumental bed when VO enters (`180 ms` attack, `550 ms` release) — optionally reinforced with a subtle dynamic EQ notch (`-2 to -3 dB`) in the `300 Hz–2.5 kHz` vocal body/clarity band while leaving low-end pulse warm.
- **Protected Reading Hold (`f1090–1209`, `4.0 s` in `S04`):** Begin thinning midrange/percussive density cleanly around `f1075` so the `A-01` answer hold sits inside a calm warm ambient bed, recovering smoothly on `f1210–1240` as `CITE-01/02` elevate (`CUE-13`).
- **Emotional Triad Peak (`f2910–2989`, `2.67 s` in `S09`):** Release ducking gently to allow the warm harmonic swell (`CUE-28`) before dipping again cleanly for `V2-VO-18` (`f2990`).
- **Final `5.0 s` Brand Hold Decay (`f3450–3599` in `S10`):** Zero abrupt cutoff. `MUSIC` + `SFX-16` (`CUE-32`) follow an exponential / S-curve decay tail settling cleanly to complete digital silence (`-inf dBFS`) on or before `f3599`.

### 2.3 SFX Placement & Restraint Rules
- **No Stereo Clutter:** Keep `VO` strictly centered; pan UI accents softly (`±15%` to `±25%` max, except L->R motion on `CUE-04`, `CUE-19`, `CUE-20`).
- **Zero VO Collisions:** Never trigger harsh high-frequency chimes (`2–5 kHz`) at full level on the exact onset frame of a consonant-heavy VO syllable.

---

## 3. Remotion Deterministic Audio Integration Requirements *(Pre-Handover Spec — No Code Here)*

When Phase 10 is approved and **Claude Code** implements `11_Remotion/` in Phase 11, Remotion audio integration must follow these deterministic rules:
1. **Frame-Locked Scheduling Only:** Every narration clip (`V2-VO-01`..`V2-VO-22` incl. `08a`/`08b`), music cue, and SFX instance must mount inside explicit Remotion `<Sequence from={startFrame} durationInFrames={duration}>` blocks matching `REVCLYRA_MASTER_AUDIO_TIMELINE.json` (`30 fps`, `0–3599`).
2. **Volume Envelopes as Pure Frame Functions:** Do not rely on live browser autoplay state or non-deterministic external timers; drive per-frame volume curves (`duck`, `HOLD-01` attenuation, `f3450–3599` decay to `0`) deterministically from `useCurrentFrame()` / `interpolate(...)` — or render from an already pre-mixed `48 kHz / 24-bit` master WAV paired with deterministic verification stems so `npx remotion render` produces bit-identical frame timing across runs.
3. **Zero Silent Timeline Shifts:** Remotion composition duration **must remain locked at `3,600` frames (`120.0 s @ 30 fps`)** unless an explicit approved timeline change request is issued.
4. **Dual Export Parity:** Provide a clean composition boolean/mode flag (e.g., `includeAudio: true | false`) so the **Silent Exhibition Master** renders from the exact same `3,600`-frame visual tree without altering any timing, layout, or caption frame.
5. **Pre-Flight Asset Check:** Claude Code must verify that `09_Audio/Masters/` or `09_Audio/Stems/` and `09_Audio/Licenses/` contain approved, non-empty audio and clearance files before compiling the final mixed video; if still absent, Remotion renders remain strictly visual/mock-review builds only.
