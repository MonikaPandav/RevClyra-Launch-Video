# RevClyra — Silent-Exhibition Comprehension Validation (`0 dB` Parity Audit)

**Objective:** Verify that viewers watching the muted exhibition cut (`0` audible narration, `0` music, `0` SFX) understand every core beat, UI workflow, product domain, and mandatory evidence qualification solely from on-screen visuals, UI overlays, badges, and bottom-safe (`110 px`, `36–44 px`) captions—without making any unapproved edits to `06_Storyboard/`.

**Reference Sources:** `06_Storyboard/REVCLYRA_SILENT_STORYBOARD.md`, `05_Scripts/REVCLYRA_ONSCREEN_COPY.md`, and `01_Product_Research/REVCLYRA_PRODUCT_CLAIMS_REGISTER.md`.

---

## 1. Scene-by-Scene Muted Parity Audit (`S01`–`S10`)

| Scene | Master Frames | What Audio Carries (`VO` + `SFX`) | What Visuals Already Show | Silent Comprehension Verdict | Recommended Visual/Caption Enhancement *(Proposal Only — Storyboard Unchanged)* |
|---|---|---|---|---|---|
| **`S01`** | `0–359` | Act I friction (`23` words) + `SFX-01..03` polarity cut | Staggered SAP BRIM doc clutter + problem statement + `T-01` flip | **Pass** (clear problem framing) | Keep high contrast on `SAP BRIM` doc tags (`SOM`, `CC`, `CI`, `FI-CA`). |
| **`S02`** | `360–749` | *Meet RevClyra...* + warm harmonic reveal (`CUE-05`) | Brand/wordmark introduction + isolated Chat Composer (`f660–749`) | **Pass** | Ensure bottom silent caption states category badge cleanly (*"Specialized AI knowledge assistant for SAP BRIM"*). |
| **`S03`** | `750–989` | `V2-VO-07` (*Explore complex SAP BRIM questions with Scholar*) + typing/Send SFX | Scholar pill active + `Q-01` typed into Composer + `#FF6238` Send click | **Watch Item (`Minor Gap`)** | Prior silent storyboard omitted a bottom caption on `S03-SH01..03` assuming `Q-01` is legible at `32–40 px`. **Recommend** adding a concise bottom-safe caption on `S03-SH01` (*"Scholar Mode: grounded SAP BRIM Q&A"*) on trade-show displays where distance legibility matters. |
| **`S04`** | `990–1439` | `V2-VO-08a` -> `4.0s` quiet reading hold -> `V2-VO-08b` + citation chime | `A-01` stream -> **`4.0 s` steady reading hold (`f1090–1209`)** -> `CITE-01/02` source cards | **Watch Item (`Moderate`)** | If `A-01` text wraps tightly at distance or `CITE-01/02` drawers open fast, silent viewers benefit from explicit header/caption cues (*"Retrieved knowledge with inspectable sources"*). Recommend ensuring `CITE-01/02` snippet callout remains held `>= 3.0 s` (`f1215–1415`). |
| **`S05`** | `1440–1709` | `V2-VO-09` (*Sprint — model-only with unverified responses*) + `V2-VO-10` | Split mode comparison contrasting Scholar vs Sprint (`Model-Only (Unverified)` visual disclosure) | **Pass (Verify Badge Legibility)** | **Critical Evidence Rule:** In muted exhibition mode, `Sprint` **must never** look equivalent to `Scholar`. Keep visible high-contrast **`Model-Only — Unverified Responses`** badge (`>= 24 px` / `36 px` exhibition caption) clearly visible across `f1480–1680`. |
| **`S06`** | `1710–2009` | 4 module names (`V2-VO-11`) + 4 ascending harmonic tones (`CUE-19`) | Staggered `SOM`, `CC`, `CI`, `FI-CA` architecture cards | **Pass** | Spelled-out subtitles (`Subscription Order Management`, etc.) must stay legible alongside acronyms without audio. |
| **`S07`** | `2010–2459` | Corpus/retrieval/grounding pipeline (`V2-VO-13`) + folder management (`V2-VO-14`) | Dark architecture planes + `S07-SH04` folder/admin view with **`Preliminary Keyword Topic Evidence`** qualification | **Pass (Preserve Qualification)** | Keep **`Preliminary Keyword Topic Evidence`** & pipeline role labels visible on screen—audio cannot be relied on to hedge corpus completeness. |
| **`S08`** | `2460–2909` | Sharing narrative (`V2-VO-15..17`) + Share lift SFX (`CUE-25`) | Intentional Share button click -> card docking into Org Knowledge Hub + second teammate view | **Watch Item (`Minor Gap`)** | Recommend clear visual **`Shared to Organization Knowledge Hub (Separate Team Action)`** callout pill so muted viewers immediately see that sharing is deliberate and distinct from automatic RAG retrieval. |
| **`S09`** | `2910–3149` | `2.67 s` narration-free triad swell + `V2-VO-18` (*individual -> collective*) | Triad convergence -> horizon-arc wipe (`T-09`) | **Watch Item (`Minor Gap`)** | Audio uses `f2910–2989` music apex to carry emotion before `V2-VO-18`. **Recommend** holding a brief bottom-safe silent caption (*"From individual questions to collective understanding"*) cleanly across `f2960–3110` so muted viewers don't feel an empty transition. |
| **`S10`** | `3150–3599` | `V2-VO-19..22` + sonic resolve (`CUE-31/32`) | Closing brand statement -> steady **`5.0 s` RevClyra + "Revenue intelligence, made clear." hold (`f3450–3599`)** | **Pass** | Full `5.0 s` steady finale guarantees clear booth readability with zero audio. |

---

## 2. Summary of Non-Destructive Recommendations (For Owner Review Before Phase 10)

1. Confirm whether to add concise bottom-safe (`110 px`) exhibition captions on **`S03-SH01`** and **`S09-SH01`** (marked optional enhancement; zero change to the `3,600`-frame timeline).
2. Re-verify during Phase 8 completion (once live captures exist) that **`Model-Only (Unverified)`** on `S05` and **`Preliminary Keyword Topic Evidence`** on `S07-SH04` remain readable in a full-screen `1920 × 1080` muted playback test from a 2–3 meter viewing distance.
3. Preserve a dedicated muted-export step (`includeAudio: false` / stripped audio track) in the Phase 10 handover spec so conference loops never emit unintentional clicks or partial tracks.
