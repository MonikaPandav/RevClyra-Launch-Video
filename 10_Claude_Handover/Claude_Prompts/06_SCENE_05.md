# Task Title
RevClyra Remotion Implementation — Phase 12 (Scene 05): Scholar and Sprint (`S05`)

> **SIGNATURE MULTICOLOR COLOR OVERRIDE (Owner-confirmed 2026-11-25):** Color values in this document (Deep Teal `#073B3A`/`#092426`, Vibrant Orange `#FF6238`, Soft Mint `#9AC8B2`, Warm Pearl `#F7F6F2` and related tints) are **superseded** for the film by `02_Brand_Identity/REVCLYRA_SIGNATURE_MULTICOLOR_VIDEO_OVERRIDE.md` / `REVCLYRA_SIGNATURE_MULTICOLOR_TOKENS.json`.
> **S05 color mapping:** Bright neutral canvas (`env.offWhiteClarity`, entered via T-04 from `env.productNeutral`); lavender Scholar card, lime Sprint card. `Model-Only (Unverified)` badge stays neutral `#F5F5F7`/`#48484E` and always visible (DEC-15).
> Timing, frames, shot/object IDs, motion, layout, copy and claim qualifications in this document remain authoritative and unchanged. Never recolor the official logo or authentic captures.

## Objective
Implement `Scene05Modes.tsx` (`S05`, Act III, master frames `1440–1709`, local frames `0–269`, `9.0 s @ 30 fps`, shots `S05-SH01..03`, beats `B-09..10`) performing the `T-04` light polarity shift into Warm Pearl (`#F7F6F2`) and clearly contrasting **Scholar** (retrieval + citations) against **Sprint** (**mandatory `Model-Only (Unverified)` disclosure**), before docking into `obj.deepTealAnchor`.

## Strict Scope
Modify only `S05` scene code inside `11_Remotion/src/`. Respect `<PlaceholderFrame />` for `AST-MIS-UI-MODES` and pending `DEC-09` Sprint sign-off.

## Exclusions
- **CRITICAL:** Never depict **Sprint** as citation-backed, verified, or equivalent to Scholar, and never exaggerate Sprint speed metrics.
- Do **not** auto-advance to `S06`.

## Mandatory Engineering Rules
- Display **`Model-Only (Unverified)`** badge at `0 f` lag alongside Sprint card and keep readable (`>= 24 px` card / `36 px` caption) across `S05-SH02` (`local 80–189`) in both audio and silent modes.
- Reuse `ModeToggleControl` and `BackgroundStage` polarity transition (`T-04`).

## Inspect
- `06_Storyboard/REVCLYRA_MASTER_STORYBOARD.md` (`S05`) & `REVCLYRA_SILENT_STORYBOARD.md` (`S05`)
- `07_Animation_Specifications/REVCLYRA_SCENE_ANIMATION_SPECS/S05_MODES.md`
- `08_Assets/REVCLYRA_SCENE_ASSET_MAPPING.md` (`S05-SH01..03`)
- `01_Product_Research/REVCLYRA_PRODUCT_CLAIMS_REGISTER.md` (`Sprint` rule)

## Identify Minimum Changes
Create `11_Remotion/src/scenes/Scene05Modes.tsx`, bind `ModeToggleControl` + `obj.deepTealAnchor` anchor card, and register `S05` (`dur: 270`).

## Implement
Build `S05-SH01` (`local 0–79`: Warm Pearl flip & mode toggle focus), `S05-SH02` (`80–189`: split comparison cards with prominent `Model-Only (Unverified)` badge), and `S05-SH03` (`190–269`: dual cards contract cleanly into `obj.deepTealAnchor` for `T-05`).

## Verify
Render stills at `localFrame = 0, 50, 140, 220, 269` plus preview; confirm unambiguous `Model-Only (Unverified)` legibility on `#F7F6F2`, zero z-fighting during `prim.cardContract`, and `270` frames.

## Final Report
Report rendered stills, compliance badge contrast/size check, and remaining `AST-MIS-UI-MODES` / `DEC-09` dependency.

## Explicit Stop Condition
**STOP immediately after `S05` verification.** Await Owner approval before `07_SCENE_06.md`.
