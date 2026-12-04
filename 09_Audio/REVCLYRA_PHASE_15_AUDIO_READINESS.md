# RevClyra — Phase 15 Audio Readiness & Recording Preparation *(Phase 15A)*

**Status:** Pre-Acquisition Readiness & Cue Verification Complete — **No Audio Synthesized, Recorded, Purchased, or Integrated Yet**  
**Baseline Frozen Inputs Preserved:**  
- `09_Audio/REVCLYRA_MASTER_AUDIO_TIMELINE.json` (`3,600 frames @ 30 fps`, `120.0 s`, `6` Acts, `10` Scenes, `32` Shots, `32` Visual Audio Cues, `23` Narration Segments / `22` logical script lines, `16` SFX Types)  
- `11_Remotion/` visual timeline untouched; `Phase 14D` visual integration masters (`Minimal Premium Peach` theme, light `S07`) retain identical frame geometry (`0..3599`) and hold ranges.

---

## 1. Phase 14D Visual Sync & Legacy Descriptor Note

Per `PRODUCTION_STATUS.md` (updated `2026-11-28`), **Phase 14D** applied the Minimal Premium Peach visual theme film-wide (including transitioning Scene `S07` from dark graphite to light surfaces) while leaving the **3,600-frame timeline, 10 scenes, 32 shots, 23 narration windows, 32 cue frames, and 3 protected holds unchanged**.

- **Preservation Guarantee:** Do **not** alter `startFrame` / `endFrame` in `REVCLYRA_MASTER_AUDIO_TIMELINE.json` for Phase 15A.
- **Note for Sound Design Mixer:** A few legacy color labels remain inside historical `REVCLYRA_MASTER_AUDIO_TIMELINE.json` cue descriptions (`"Warm Pearl"`, `"Deep Petrol"`, `"#FF6238"`). Treat those labels purely as historical editorial prose — the sonic character of every cue (`SFX-01`..`SFX-16`) remains fully compatible with the Minimal Premium Peach visual aesthetic (`S01` subtle opening atmosphere, `S07` clean architectural plane locks).

---

## 2. Voice Profile, Pronunciation Standard & Phonetic Input Templates

| Setting | Specification |
|---|---|
| **Voice Persona** | AI-generated female narration, neutral international English accent, warm, calm, technically credible, natural conversational poise (never trailer-dramatic, never rushed robotic cadence). |
| **Target Speech Rate** | **`~135–140 WPM`** (`153` words total = `~65.57 s` speech @ `140 WPM` / `~68.00 s` speech @ `135 WPM`, preserving `~52–54 s` of intentional visual silence/music breathing room). |
| **Mandatory Brand Pronunciation** | **`RevClyra`** -> **`REV-kly-rah`** *(IPA: `/ˈrɛv.klaɪ.rə/`)*. **Must receive explicit Owner phonetic audition sign-off before locking `V2-VO-04`, `V2-VO-12`, and `V2-VO-21`.** |
| **SAP Domain Pronunciation** | **`SAP BRIM`** -> Spell **`S-A-P`** cleanly (not *"sap"*), followed by **`BRIM`** (`/brɪm/`, single syllable rhyming with *trim*). Modules: **`Subscription Order Management`**, **`Convergent Charging`**, **`Convergent Invoicing`**, **`Contract Accounting`**. |

### Ready-to-Audition Phonetic Templates *(For Phase 15B Use Only)*

- **Kokoro-82M (`Misaki` G2P inline IPA):**
  `[RevClyra](/ˈɹɛv.klaɪ.ɹə/)` · `[SAP BRIM](/ˌɛs.eɪˈpiː ˈbɹɪm/)`
- **Azure AI Speech / Google Cloud TTS (SSML):**
  ```xml
  <phoneme alphabet="ipa" ph="ˈrɛv.klaɪ.rə">RevClyra</phoneme>
  <say-as interpret-as="characters">SAP</say-as> <phoneme alphabet="ipa" ph="bɹɪm">BRIM</phoneme>
  ```
  *(Note: Verify `Google Studio` voice tag restrictions before sending `<prosody pitch>` or `<emphasis>`; `Azure Neural` and `Google Neural2` support `<phoneme>` cleanly.)*

---

## 3. Canonical Narration Master Sheet (`23` Segments, `153` Words)

Every segment below must be generated as an **individual mono `.wav` clip (`48 kHz / 24-bit`)**, measured in exact milliseconds (`ms`) / frames after rendering, and verified **strictly inside its allocated frame window** with zero overrun across cut points or protected holds.

| Seg ID | Exact Canonical Text (`V2`) | Words | Scene / Shot | Frame Window | Avail. Dur | Est. Speech `@135–140 WPM` | Timing Status & Prep Instruction |
|---|---|---:|---|---|---:|---:|---|
| `V2-VO-01` | *Enterprise billing is complex.* | 4 | `S01` / `SH01` | `f8–84` | `2.57 s` | `1.71–1.78 s` | **CLEAN** — `8 f` silence lead-in from `f0`. |
| `V2-VO-02` | *Across SAP BRIM, critical knowledge lives in technical manuals, configuration guides and team documentation.* | 14 | `S01` / `SH02` | `f94–285` | `6.40 s` | `6.00–6.22 s` | **FLAG (SNUG)** — `"S-A-P BRIM"` adds syllables; render `@ 140 WPM` (`~0.94–0.96` rate) and verify `< 6.10 s` measured clip duration. |
| `V2-VO-03` | *Finding clarity shouldn't be complicated.* | 5 | `S01` / `SH03` | `f292–354` | `2.10 s` | `2.14–2.22 s` | **FLAG (SNUG)** — Raw estimate `~2.14 s` edges `2.10 s` slot (`f292–354`, `6 f` guard before `T-01` cut at `f360`); render slightly brisk (`~145 WPM` equivalent or crisp phrasing) to clear cleanly by `f354`. |
| `V2-VO-04` | *Meet RevClyra.* | 2 | `S02` / `SH01` | `f384–426` | `1.43 s` | `0.86–0.89 s` | **PRONUNCIATION GATE** — Confirm **`REV-kly-rah`**; warm balanced landing. |
| `V2-VO-05` | *A specialized AI knowledge assistant built for SAP BRIM.* | 9 | `S02` / `SH02` | `f438–576` | `4.63 s` | `3.86–4.00 s` | **CLEAN** — Enunciate `"A-I"` and `"S-A-P BRIM"`. |
| `V2-VO-06` | *Start with a question. Discover a clearer perspective.* | 8 | `S02` / `SH03` | `f590–726` | `4.57 s` | `3.43–3.56 s` | **CLEAN** — Preserve natural `~0.35–0.40 s` mid-line breath between sentences. |
| `V2-VO-07` | *Explore complex SAP BRIM questions with Scholar.* | 7 | `S03` / `SH01` | `f755–868` | `3.80 s` | `3.00–3.11 s` | **CLEAN** — Must end before `f869` so `f869–994` showcases typing & Send click cleanly. |
| `V2-VO-08a` | *Discover answers informed by retrieved knowledge,* | 6 | `S04` / `SH01` | `f995–1078` | `2.80 s` | `2.57–2.67 s` | **HOLD-01 PRE-GATE** — Open ending comma intonation (`knowledge,`); must finish cleanly **by `f1078`** (`11 f` before **`HOLD-01` `f1090–1209`** silent reading window). |
| `V2-VO-08b` | *with supporting sources you can examine.* | 6 | `S04` / `SH03` | `f1215–1332` | `3.93 s` | `2.57–2.67 s` | **HOLD-01 POST-ENTRY** — Enters `f1215` after `HOLD-01` (`f1090–1209`); matches drawer elevation (`CUE-13`). |
| `V2-VO-09` | *For quick exploration, there's Sprint — a model-only mode with unverified responses.* | 11 | `S05` / `SH01–02` | `f1450–1615` | `5.53 s` | `4.71–4.89 s` | **MANDATORY DISCLOSURE** — Never paraphrase/trim `"model-only mode with unverified responses"`; add crisp `~200 ms` beat at em-dash. |
| `V2-VO-10` | *Different approaches. One conversational experience.* | 5 | `S05` / `SH03` | `f1625–1700` | `2.53 s` | `2.14–2.22 s` | **CLEAN** — `~0.25–0.30 s` pause between two sentences. |
| `V2-VO-11` | *From Subscription Order Management to Convergent Charging, Convergent Invoicing and Contract Accounting.* | 12 | `S06` / `SH01–03` | `f1720–1904` | `6.17 s` | `5.14–5.33 s` | **FLAG (SYLLABLE DENSITY)** — Dense multi-syllable SAP modules (`31` syllables total); generate `@ 140–145 WPM` with crisp module pauses so it finishes comfortably **before `f1904`** (`4 f` before `V2-VO-12`!). |
| `V2-VO-12` | *RevClyra brings specialist knowledge into a focused conversational workspace.* | 9 | `S06` / `SH03` | `f1908–2005` | `3.27 s` | `3.86–4.00 s` | **HIGH TIMING FLAG** — Estimated raw `@135–140 WPM` (`3.86–4.00 s`) exceeds `3.27 s` window + only **`4 f` (`0.13 s`)** gap after `V2-VO-11` (`f1904`). Either: (a) tighten `V2-VO-11` to finish by `~f1890` + start `V2-VO-12` at `~f1900` *(only if timeline offset approved in Phase 15B)*, OR (b) render `V2-VO-12` cleanly paced (`~160–165 WPM` natural phrasing, `<= 3.15 s` measured) so both fit strictly inside `f1720–1904` & `f1908–2005` with zero timeline change! Confirm **`REV-kly-rah`**. |
| `V2-VO-13` | *Indexed documents, intelligent retrieval and answer-grounding checks support the Scholar experience.* | 11 | `S07` / `SH01–03` | `f2020–2215` | `6.53 s` | `4.71–4.89 s` | **CLEAN** — Clear diction on `"answer-grounding checks"`; guarded phrasing preserved. |
| `V2-VO-14` | *Organize and manage the knowledge that matters.* | 7 | `S07` / `SH04` | `f2352–2448` | `3.23 s` | `3.00–3.11 s` | **CLEAN** — Verify `<= 3.10 s` clip duration prior to `f2460` transition. |
| `V2-VO-15` | *Understanding becomes more valuable when it's shared.* | 7 | `S08` / `SH01` | `f2470–2575` | `3.53 s` | `3.00–3.11 s` | **CLEAN** — Slight warm lift entering Act V. |
| `V2-VO-16` | *Share useful answers with your organization.* | 6 | `S08` / `SH02` | `f2595–2690` | `3.20 s` | `2.57–2.67 s` | **CLEAN** — Aligns cleanly with `S08` share action. |
| `V2-VO-17` | *Discover insights. Explore different perspectives. Build knowledge together.* | 8 | `S08` / `SH03` | `f2755–2895` | `4.70 s` | `3.43–3.56 s` | **CLEAN** — Crisp beats between three short sentences; finishes cleanly before **`HOLD-02` `f2910–2989`**. |
| `V2-VO-18` | *From individual questions to collective understanding.* | 6 | `S09` / `SH02` | `f2990–3085` | `3.20 s` | `2.57–2.67 s` | **CLEAN** — Follows `HOLD-02` (`f2910–2989`); leaves `f3086–3167` VO-free across `T-09`. |
| `V2-VO-19` | *Complex knowledge.* | 2 | `S10` / `SH01` | `f3168–3212` | `1.50 s` | `0.86–0.89 s` | **CLEAN** — Measured weight entering Act VI. |
| `V2-VO-20` | *A clearer perspective.* | 3 | `S10` / `SH01` | `f3218–3280` | `2.10 s` | `1.29–1.33 s` | **CLEAN** — Precedes `~2.0 s` pause (`f3281–3339`) before brand resolve. |
| `V2-VO-21` | *RevClyra.* | 1 | `S10` / `SH02` | `f3340–3375` | `1.20 s` | `0.43–0.44 s` | **PRONUNCIATION GATE** — Confirm **`REV-kly-rah`**; poised standalone beat. |
| `V2-VO-22` | *Revenue intelligence, made clear.* | 4 | `S10` / `SH03` | `f3380–3442` | `2.10 s` | `1.71–1.78 s` | **HOLD-03 HARD STOP** — Must resolve cleanly **by `f3442`** (`8 f` before **`HOLD-03` `f3450–3599`** zero-VO static brand hold). |

---

## 4. Protected Holds & `32` Master Audio Cue Timings *(Preserved Unchanged)*

### Protected Narration-Free Holds

| Hold ID | Frame Range | Duration | Narrative Function & Mix Rule |
|---|---|---:|---|
| **`HOLD-01`** | `f1090–1209` | `4.00 s` (`120 f`) | Silent `A-01` Scholar answer reading window (`S04-SH02`). Zero VO, zero distracting SFX clicks (`SFX-08` completes by `f1089`), music density attenuated gently (`f1075–1240`). |
| **`HOLD-02`** | `f2910–2989` | `2.67 s` (`80 f`) | Triad synthesis crest in `S09-SH01` (`CUE-28`). Zero VO; music swells warmly to Act V peak before `V2-VO-18` (`f2990`). |
| **`HOLD-03`** | `f3450–3599` | `5.00 s` (`150 f`) | Final static brand lockup hold (`S10-SH03`, `DEC-10`). Zero VO (`V2-VO-22` finishes by `f3442`); `SFX-16` + music tail decay cleanly from `-18 LUFS` to `-inf` by `f3599`. |

### Full `32`-Cue Timeline Verification Map (`CUE-01`..`CUE-32`)

| Cue ID | Exact Frame | Time (s) | Scene | Layer / Target ID | Action / Mix Target |
|---|---:|---:|---|---|---|
| `CUE-01` | `f0` | `0.00 s` | `S01` | `SFX` -> `SFX-01` | Soft atmospheric sub-air rise enters (`-24 dBFS`) |
| `CUE-02` | `f12` | `0.40 s` | `S01` | `MUSIC` -> `MUS-ACT-1` | Low-mid ambient pad + soft muted pulse fades in underneath `V2-VO-01` |
| `CUE-03` | `f130` | `4.33 s` | `S01` | `SFX` -> `SFX-02` | Subtle matte paper/card brush on `S01-SH02` fragment layering |
| `CUE-04` | `f336` | `11.20 s` | `S01->S02` | `SFX` -> `SFX-03` | Filtered diagonal air sweep marking `T-01` wipe (`f336–360`) |
| `CUE-05` | `f384` | `12.80 s` | `S02` | `SFX` -> `SFX-04` | Warm glass-harmonic brand chord anchoring `"Meet RevClyra"` |
| `CUE-06` | `f495` | `16.50 s` | `S02` | `MUSIC` -> `MUS-ACT-2` | Clean warm chord lift introducing focused workspace |
| `CUE-07` | `f660` | `22.00 s` | `S02` | `SFX` -> `SFX-04` | Subtle soft harmonic tail echo (lower level) on composer card settle |
| `CUE-08` | `f780` | `26.00 s` | `S03` | `SFX` -> `SFX-06` | Clean pill mode-select click (`Scholar` active) |
| `CUE-09` | `f836` | `27.87 s` | `S03` | `SFX` -> `SFX-05` | `5–6` soft dampened micro-keystrokes ending cleanly before `Send` |
| `CUE-10` | `f950` | `31.67 s` | `S03` | `SFX` -> `SFX-07` | Focused two-note UI submit chime on Send press |
| `CUE-11` | `f990` | `33.00 s` | `S04` | `SFX` -> `SFX-08` | Airy granular data-stream whisper fading out **strictly before `f1090`** |
| `CUE-12` | `f1090` | `36.33 s` | `S04` | `MUSIC` -> `MUS-HOLD-01` | Music midrange/density lowers smoothly across `HOLD-01` (`f1090–1209`) |
| `CUE-13` | `f1215` | `40.50 s` | `S04` | `SFX` -> `SFX-09` | Drawer slide + soft citation chime (`CITE-01/02` elevation) |
| `CUE-14` | `f1345` | `44.83 s` | `S04` | `SFX` -> `SFX-09` | Softer secondary drawer cue as evidence inspection focuses |
| `CUE-15` | `f1440` | `48.00 s` | `S05` | `MUSIC` -> `MUS-ACT-3B` | Focused light pulse resumes gently for `Scholar vs Sprint` split |
| `CUE-16` | `f1528` | `50.93 s` | `S05` | `SFX` -> `SFX-06` | Mode contrast click marking `Sprint` (`Model-Only`) highlight |
| `CUE-17` | `f1695` | `56.50 s` | `S05` | `SFX` -> `SFX-10` | Soft weighted card dock thud closing Act III |
| `CUE-18` | `f1716` | `57.20 s` | `S06` | `MUSIC` -> `MUS-ACT-4` | Structured rhythmic electronic pulse enters for Act IV architecture |
| `CUE-19` | `f1804` | `60.13 s` | `S06` | `SFX` -> `SFX-11` | `4` ascending pentatonic/fifth tones (`SOM`, `CC`, `CI`, `FI-CA`) L->R |
| `CUE-20` | `f1985` | `66.17 s` | `S06->S07` | `SFX` -> `SFX-12` | Clean orthogonal path flow sweep carrying transition into `S07` |
| `CUE-21` | `f2016` | `67.20 s` | `S07` | `SFX` -> `SFX-13` | Deep architectural plane lock #1 (`Corpus Indexing`) |
| `CUE-22` | `f2125` | `70.83 s` | `S07` | `SFX` -> `SFX-13` | Deep architectural plane lock #2 (`Intelligent Retrieval`) |
| `CUE-23` | `f2272` | `75.73 s` | `S07` | `SFX` -> `SFX-09` | Clean panel settle cue (`Answer-Grounding Checks` inspection) |
| `CUE-24` | `f2410` | `80.33 s` | `S07` | `SFX` -> `SFX-13` | Architectural plane lock #3 (`Admin / Knowledge Folder` organization) |
| `CUE-25` | `f2514` | `83.80 s` | `S08` | `SFX` -> `SFX-14` | Warm ascending Share lift (`Share with Org` trigger) |
| `CUE-26` | `f2624` | `87.47 s` | `S08` | `SFX` -> `SFX-10` | Soft card dock thud as shared card lands in Knowledge Hub |
| `CUE-27` | `f2822` | `94.07 s` | `S08` | `SFX` -> `SFX-14` | Warm secondary open interval as teammate explores shared insight |
| `CUE-28` | `f2910` | `97.00 s` | `S09` | `MUSIC` -> `MUS-ACT-5-PEAK` | Uplifting Act V triad swell through `HOLD-02` (`f2910–2989`) |
| `CUE-29` | `f3120` | `104.00 s` | `S09->S10` | `SFX` -> `SFX-15` | Soft upward horizon-arc air sweep into `S10` finale (`T-09`) |
| `CUE-30` | `f3168` | `105.60 s` | `S10` | `MUSIC` -> `MUS-ACT-6` | Controlled minimal harmonic resolve supporting `V2-VO-19..20` |
| `CUE-31` | `f3376` | `112.53 s` | `S10` | `SFX` -> `SFX-16` | Signature RevClyra sonic resolve landing on `"RevClyra"` lockup |
| `CUE-32` | `f3450` | `115.00 s` | `S10` | `SFX+MUSIC` -> `MUS-HOLD-03` | Gentle harmonic decay + soft ambient tail fading to **`-inf` at `f3599`** |

---

## 5. Audio Format Conversion & Mastering Preparation Plan

1. **Sample Rate & Bit Depth Standardization:**
   - Kokoro-82M generates at `24 kHz`; Mixkit/Pixabay/Incompetech music tracks arrive as compressed `.mp3`; Kenney SFX arrives as `.ogg`.
   - Before mixing or staging in `09_Audio/`, all selected source stems must be decoded/resampled cleanly to **`48 kHz / 24-bit` PCM `.wav`** (zero lossy double-encoding before final mix).
2. **Loudness & Ducking Targets (`REVCLYRA_AUDIO_MIXING_SPEC.md`):**
   - Integrated Mix Loudness: **`-14.0 LUFS ±1.0 LU`** | True Peak Ceiling: **`-1.0 dBTP`**.
   - Spoken Narration Peak Zone: **`-16` to `-14 LUFS`** (`mono` centered, clean high-pass `80 Hz`).
   - Underscore Ducking Envelope: **`6–9 dB`** gain reduction (`180 ms` attack / `550 ms` release) under `VO`, releasing organically across `HOLD-01` (`f1090–1209`, attenuated gently), `HOLD-02` (`f2910–2989`, musical peak), and `HOLD-03` (`f3450–3599`, smooth fade to silence at `f3599`).
3. **Track Length & Key Tuning Prep:**
   - If **Mixkit *"Digital Clouds"* (`1:41`)** is chosen, prepare a bar-aligned `19 s` seamless extension (`101 s -> 120.0 s`) + Act VI ending tail before stem approval.
   - Generate `SFX-04`, `SFX-11`, and `SFX-16` in the **exact musical key** of the chosen background track.
4. **Silent Exhibition Parity:**
   - Exported muted master (`120.0 s`) remains visually identical (`HOLD-01` and captions/visual beats stand completely on their own without audio).

---

## 6. Flagged Limitations & Phase 15B Entry Gate Checklist

Before any owner authorization to synthesize, download, mix, or integrate audio in Phase 15B:

- [ ] **Pronunciation Confirmation (`DEC-05`):** Owner explicitly confirms **`REV-kly-rah`** (`/ˈrɛv.klaɪ.rə/`) after hearing a 1-sentence voice audition clip (`V2-VO-04` + `V2-VO-21`).
- [ ] **AI Voice Candidate Sign-Off:** Owner chooses **1** verified free female voice from `REVCLYRA_FREE_AUDIO_RESOURCE_RESEARCH.md` (**Kokoro-82M `af_heart`/`bf_emma`**, **Azure `F0` `en-GB-SoniaNeural`/`en-US-AvaNeural`**, or **Google Cloud TTS `en-US-Neural2-F`/`en-GB-Neural2-A`**) and archives license proof in `09_Audio/Licenses/`.
- [ ] **Music Candidate & License Conflict Resolution:** Owner selects music track AND resolves either:
  - *Pixabay Music (`>= 2:00` track)* -> Download **Pixabay Audio License Certificate** + pass unlisted YouTube/social **Content-ID dry run**; OR
  - *Mixkit ("Digital Clouds")* -> Confirm non-broadcast digital booth exhibition scope + approve `19 s` seamless extension; OR
  - *Incompetech / Chosic (`CC BY 4.0`)* -> Explicitly update `REVCLYRA_AUDIO_RIGHTS_REGISTER.md` to permit visible credit text on LinkedIn/website/exhibition.
- [ ] **`V2-VO-11` & `V2-VO-12` Post-Generation Frame Verification Gate:** After synthesizing individual segments, measure exact durations of **`V2-VO-02`**, **`V2-VO-03`**, **`V2-VO-11`**, **`V2-VO-12`**, and **`V2-VO-22`** in milliseconds before Phase 15B placement; never compress `V2-VO-09`'s Sprint `model-only / unverified` qualification or cut into `HOLD-01` / `HOLD-03`.
- [ ] **SFX Clearance Proof Staged (`09_Audio/Licenses/`):** Archive license summary snapshots / track IDs (`Mixkit SFX`, `Freesound CC0`, `Kenney CC0`, `Sonniss GDC`), plus original synth ownership note for brand reveal `SFX-04` / `SFX-16`.
