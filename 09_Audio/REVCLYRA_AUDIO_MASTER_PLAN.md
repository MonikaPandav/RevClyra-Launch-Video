# RevClyra — Master Audio Production Plan *(Proposed Phase 9)*

**Approval Status:** Proposed Pre-Production Audio Plan — Pending Owner Approval  
**Provisional Master Timeline:** `120.0 s` (`3,600 frames @ 30 fps`, `0–3599`) | **Scenes:** `10` | **Existing Visual Cues:** `32` (`CUE-01`..`CUE-32`)  
**Upstream Status Note:** Phase 8 remains **Partial Completion** (missing official vector RevClyra logos and live runtime demo captures). Audio planning proceeds independently without altering the `3,600`-frame timeline or fabricating unavailable media measurements.

---

## 1. Three-Layer Audio Architecture

| Layer | Primary Responsibility | Creative & Technical Boundaries | Mixing Role |
|---|---|---|---|
| **1. Voice-Over (`Stem: VO`)** | Communicates the core narrative, SAP BRIM domain context, and essential spoken qualifications (`V2-VO-01`..`V2-VO-22`, `153` words). | Calm, warm, technically credible international English (`~135–140 WPM`); **zero** spoken hype or unsupported claims; respects the `4.0 s` reading hold (`f1090–1209`) and `5.0 s` finale hold (`f3450–3599`). | **Primary intelligibility anchor** (`-16` to `-14 LUFS` target speech presence; triggers subtle music ducking). |
| **2. Background Music (`Stem: MUSIC`)** | Shapes emotional arc from atmospheric complexity (`Act I`) -> warm focus (`Act II–III`) -> architectural lift (`Act IV`) -> collaborative warmth (`Act V`) -> calm clarity (`Act VI`). | Minimalist cinematic electronic instrumental (`~95–115 BPM` proposed range; zero vocals; original composition/licensed stem—never copied from NIVO). | Supports rhythm without competing with VO (`-24` to `-28 dBFS` under speech; recovers smoothly during `f1090–1209`, `f2910–2989`, `f3450–3599`). |
| **3. Sound Effects (`Stem: SFX`)** | Tactilely reinforces purposeful camera shifts, cursor clicks, typing rhythm, citation draws, and domain chords (`16` reusable SFX types across `32` cues). | Restrained density (only narratively justified hits); **must never imply unverified runtime processing speed or success states**. | Subtle precision accents (`-18` to `-26 dBFS` peaks); panned gently (`±15–25%` max) around centered mono VO. |

---

## 2. Scene-by-Scene Audio Choreography Summary (`0–3599`)

- **`S01` (`0–359`):** Atmospheric electronic pulse opens (`CUE-01`), soft typography lift (`CUE-02`), restrained staggered doc ticks (`CUE-03`), filtered diagonal transition whoosh (`CUE-04`) bridging cleanly into `S02` while protecting the condensed `23`-word Act I VO.
- **`S02` (`360–749`):** Warm harmonic chord reveal (`CUE-05`) on `"Meet RevClyra"`, ambient pad sustain (`CUE-06`), and soft UI focus chime (`CUE-07`) as Chat Composer centers.
- **`S03` (`750–989`):** Crisp Scholar mode-select click (`CUE-08`), subtle controlled typing cadence (`CUE-09`, `f836–920`—not harsh clatter), and `#FF6238` Send click (`CUE-10`).
- **`S04` (`990–1439`):** Soft answer-stream texture (`CUE-11`), **`4.0 s` (`f1090–1209`) narration-free restrained ambient drop (`CUE-12`)** protecting `A-01` reading (`V2-VO-08` cleanly splits `08a` before and `08b` after the hold!), then tactile citation drawer chime (`CUE-13`) and confirmation tone (`CUE-14`).
- **`S05` (`1440–1709`):** Bright harmonic shift (`CUE-15`), contrasting soft mode-split pluck (`CUE-16`—zero exaggerated speed whooshes), and clean dock resolve (`CUE-17`).
- **`S06` (`1710–2009`):** Warm low-end build (`CUE-18`) + **four musically coherent ascending harmonic tones (`CUE-19`, `f1804–1822`)** paired to `SOM`, `CC`, `CI`, and `FI-CA`, followed by downward architectural sweep (`CUE-20`).
- **`S07` (`2010–2459`):** Layered electronic textures for Corpus lock (`CUE-21`), Retrieval/Grounding pulses (`CUE-22`), Citation output chime (`CUE-23`), and subtle admin SSE completion ping (`CUE-24`—pending verified runtime capture).
- **`S08` (`2460–2909`):** Purposeful Share click (`CUE-25`), warm Hub dock lift (`CUE-26`), and subtle collaboration chime (`CUE-27`—contingent on live two-user runtime verification).
- **`S09` (`2910–3149`):** Narration-free warm harmonic build (`CUE-28`) across triad convergence + ascending horizon-arc whoosh (`CUE-29`).
- **`S10` (`3150–3599`):** Music thins to sparse clean pulse (`CUE-30`), signature brand chime settles at `f3376` (`CUE-31`), and **gentle harmonic decay to silence (`CUE-32`)** across `f3450–3599`—avoiding abrupt cuts.

---

## 3. Dual-Delivery Parity

1. **Main Film Master:** Stereo `48 kHz / 24-bit WAV` source mix (`~ -14 LUFS` web recommendation, `-1 dBTP` max true peak, `0` clipping) + synchronized H.264/ProRes video.
2. **Silent Exhibition Master:** Strictly **no audible audio track** (`0 dBFS` silent or audio track omitted per exhibition spec), relying 100% on bottom-safe captions (`36–44 px`), self-explanatory badges, and visual continuity (`REVCLYRA_SILENT_EXHIBITION_VALIDATION.md`).
