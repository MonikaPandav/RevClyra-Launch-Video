# RevClyra — Sound-Effect Library Specification (`16` Reusable SFX Types)

**Rule:** Restrained, purposeful tactile design only. Never add cartoonish clicks to every frame, copy NIVO audio, or use "verified success" chimes to imply unverified runtime behavior.

---

| Sound ID | Description | Narrative Purpose | Proposed Dur. | Frequency Character | Stereo Placement | Intensity | Intended Scenes | Mapped Cue IDs | Source & License Req. |
|---|---|---|---:|---|---|---|---|---|---|
| `SFX-01` | Soft atmospheric sub-air rise | Opens `S01` Warm Pearl stage | `0.8 s` | Warm low-mid (`60–250 Hz`) | Wide stereo | Low (`-24 dBFS`) | `S01` | `CUE-01` | Licensed/original synth bed |
| `SFX-02` | Gentle matte paper/card brush | Subtle doc layering (`S01-SH02`) | `0.15 s` | Soft mid (`400–2 kHz`), no harsh hiss | Center-right (`+15%`) | Very low | `S01` | `CUE-03` | Licensed clean foley (`WAV`) |
| `SFX-03` | Filtered air diagonal whoosh | Marks `45°` polarity cut `T-01` | `0.6 s` | Smooth band-pass sweep (`180–1.5 kHz`) | Left-to-right sweep | Medium | `S01->S02` | `CUE-04` | Licensed transition SFX |
| `SFX-04` | Warm glass-harmonic brand chord | Anchors `Meet RevClyra` (`S02`) | `1.2 s` | Warm harmonic (`250–3 kHz`) | Wide stereo | Medium | `S02` | `CUE-05` | Original/licensed tonal SFX |
| `SFX-05` | Subtle micro-tactile keystroke | Selective typing texture (`S03-SH02`) | `0.05 s`/hit | Soft dampened click (`1–3 kHz`) | Center | Very low | `S03` | `CUE-09` | Soft UI keystroke pack (no clatter) |
| `SFX-06` | Clean pill mode-select click | Scholar toggle / Mode contrast | `0.12 s` | Crisp damped (`800–2.5 kHz`) | Center | Low–Med | `S03`, `S05` | `CUE-08`, `CUE-16` | Licensed UI SFX |
| `SFX-07` | Purposeful UI submit chime | `#FF6238` Send click (`S03-SH03`) | `0.25 s` | Focused two-note soft bell (`1–4 kHz`) | Center | Medium | `S03` | `CUE-10` | Licensed UI SFX |
| `SFX-08` | Soft granular data stream whisper | Accompanies `A-01` stream (`S04`) | `1.5 s` | Airy low-level shimmer (`1.5–5 kHz`) | Slight stereo | Very low | `S04` | `CUE-11` | Subtle synth texture (stops at hold!) |
| `SFX-09` | Clean drawer slide + citation chime | Elevates `CITE-01/02` (`S04-SH03`) | `0.35 s` | Warm wood/glass transient (`500–3.5 kHz`) | Slight stereo | Low–Med | `S04`, `S07` | `CUE-13`, `CUE-14`, `CUE-23` | Licensed UI SFX |
| `SFX-10` | Soft weighted card dock thud | Dual modes / Hub card docking | `0.22 s` | Soft low-mid (`100–600 Hz`) | Center | Low–Med | `S05`, `S08` | `CUE-17`, `CUE-26` | Licensed UI SFX |
| `SFX-11` | Four coherent ascending module tones | Staggered `SOM/CC/CI/FI-CA` (`S06`) | `0.18 s` × 4 | Musical pentatonic/fifth steps (`300–2 kHz`) | L-to-R spread (`-25%..+25%`) | Low–Med | `S06` | `CUE-19` | Tuned cleanly to soundtrack key! |
| `SFX-12` | Clean orthogonal path flow sweep | Module paths -> dark retrieval (`T-06`) | `0.55 s` | Smooth filtered shimmer | L-to-R track | Low–Med | `S06->S07` | `CUE-20` | Licensed transition SFX |
| `SFX-13` | Deep architectural plane lock | Corpus/Retrieval/Grounding locks (`S07`) | `0.25 s` | Controlled sub-thump + crisp click | Center | Low–Med | `S07` | `CUE-21`, `CUE-22`, `CUE-24` | Licensed UI/tech SFX |
| `SFX-14` | Warm ascending Share / Hub lift | Intentional Share & teammate open (`S08`) | `0.30 s` | Warm open interval (`400–3 kHz`) | Center-right | Low–Med | `S08` | `CUE-25`, `CUE-27` | Licensed UI SFX |
| `SFX-15` | Soft upward horizon-arc air sweep | Clears `S09` into `S10` (`T-09`) | `0.65 s` | Smooth airy upward filter sweep | Wide stereo | Medium | `S09->S10` | `CUE-29` | Licensed transition SFX |
| `SFX-16` | Signature RevClyra sonic resolve | Settles final logo lockup (`f3376`) | `1.8 s` | Warm deep fundamental + crystalline harmonic | Wide stereo | Medium -> `0` | `S10` | `CUE-31`, `CUE-32` | Custom/licensed brand resolve |
