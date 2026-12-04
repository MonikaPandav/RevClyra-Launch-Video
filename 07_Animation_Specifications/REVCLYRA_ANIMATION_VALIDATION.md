# RevClyra — Animation Specification Validation & Deterministic Requirements

**Validated Files:** [REVCLYRA_ANIMATION_BLUEPRINT.json](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/07_Animation_Specifications/REVCLYRA_ANIMATION_BLUEPRINT.json), [REVCLYRA_AUDIO_CUE_MAP_PROPOSED.json](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/07_Animation_Specifications/REVCLYRA_AUDIO_CUE_MAP_PROPOSED.json), and all `10` scene files in `REVCLYRA_SCENE_ANIMATION_SPECS/`.

---

## 1. Frame, Boundary & Coverage Verification

| Check | Result | Evidence |
|---|---|---|
| **Master Frame Coverage** | **PASS (`0–3599`)** | `10` scenes sum to exactly `3,600` frames (`30 fps`, `120.0 s`) with zero gaps or overlaps. |
| **Scene-Local Offsets** | **PASS (`0..dur-1`)** | Every scene starts at local frame `0` and ends at `durationFrames - 1`. |
| **Shot & Beat Coverage** | **PASS (`32` shots / `18` beats)** | Every shot `S01-SH01`..`S10-SH03` maps cleanly to `REVCLYRA_MASTER_TIMELINE.json` and covers all `18` beats (`B-01`..`B-18`). |
| **Transition Overlap Ownership** | **PASS (`T-01`–`T-09`)** | All `9` transitions remain inside the `3,600`-frame timeline; incoming scenes hold foreground mask ownership (`L03–L11`) over settling outgoing scenes (`L01–L06`), creating zero duplicate frames. |
| **Keyframe Bounds** | **PASS** | Every object keyframe falls strictly inside its parent scene's master frame interval. |
| **Reading Holds** | **PASS (In Principle)** | `S04-SH02` reserves `120 f` (`4.0 s`) narration-free hold on `A-01` (capped `<= 35` words); `S04-SH03` (`75 f`), `S05-SH02` (`75 f`), `S06-SH02` (`75 f`), `S08-SH02..03` (`75 f` each), `S09-SH02` (`60 f`)—all subject to live re-validation once exact approved `A-01` & `CITE-01/02` text lengths are captured. |
| **Final Brand Hold (`S10-SH03`)** | **PASS (`f3450–3599`)** | Logo & tagline settle `<= f3428` (`21 f` safety buffer before `f3450`); `cam.lockedFinale` enforces `0%` camera/text motion across `150 f` (`5.00 s`). |

---

## 2. Deterministic Remotion Implementation Requirements (For Later Phase 11)

Without writing executable Remotion code in Phase 7, any future Claude Code implementation **must** obey these determinism rules:
1. **Frame-Driven Pure Functions:** Compute every transform, opacity, character substring (`Math.floor(progress * len)`), and mask offset exclusively from Remotion's `useCurrentFrame()` and `fps` (`interpolate` / `spring`).
2. **Prohibited Non-Deterministic APIs:** Strictly **no** `Date.now()`, `performance.now()`, `Math.random()` (seeded PRNG only if ever needed, though none required here), `setTimeout`/`setInterval`, CSS `@keyframes` or CSS `transition`, or live `fetch()` calls during frame rendering.
3. **Font & Asset Readiness:** All approved fonts (`Manrope`, `DM Sans`, `JetBrains Mono`) and local raster/vector assets must load locally via `delayRender()` / `continueRender()` before frame `0` renders.
4. **Centralized Single Sources of Truth:** Import visual tokens from `02_Brand_Identity/REVCLYRA_DESIGN_TOKENS.json`, scene bounds from `06_Storyboard/REVCLYRA_MASTER_TIMELINE.json`, and choreography parameters from `07_Animation_Specifications/REVCLYRA_ANIMATION_BLUEPRINT.json`.
5. **Reproducible Frame Guarantee:** Rendering frame `N` twice in isolation (e.g., `npx remotion still --frame=1150`) must yield bit-identical pixels.

---

## 3. Product Claims, Silent Exhibition & Asset Dependencies

- **Mandatory Qualifications Preserved:** `Sprint: Model-Only (Unverified)` (`S05-SH02`), `Grounding check aids verification` (`S04-SH04`), `Preliminary Keyword Topic Evidence` (`S07-SH04`), and `Separate Team Action` (`S08-SH01`) enter at `0 f` lag alongside parent cards and stay visible for 100% of each shot.
- **Silent-Exhibition Parity (`L10`):** Every scene maintains `110 px` bottom caption clearance (`y = 970..1080`), flat `0°` reading angles during text holds, and standalone comprehension without voiceover.
- **Pending Asset Dependencies:** Official vector **RevClyra** logos (`S02`, `S10`), licensed font files (`Manrope`, `DM Sans`, `JetBrains Mono`), and live synthetic demo captures (`Q-01`, `A-01`, `CITE-01/02`, `ADMIN-01`, `SHARE-01`, `HUB-01`).
