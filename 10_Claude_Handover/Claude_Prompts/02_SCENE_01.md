# Task Title
RevClyra Remotion Implementation — Phase 12 (Scene 01): The Complexity (`S01`)

> **SIGNATURE MULTICOLOR COLOR OVERRIDE (Owner-confirmed 2026-11-25):** Color values in this document (Deep Teal `#073B3A`/`#092426`, Vibrant Orange `#FF6238`, Soft Mint `#9AC8B2`, Warm Pearl `#F7F6F2` and related tints) are **superseded** for the film by `02_Brand_Identity/REVCLYRA_SIGNATURE_MULTICOLOR_VIDEO_OVERRIDE.md` / `REVCLYRA_SIGNATURE_MULTICOLOR_TOKENS.json`.
> **S01 color mapping:** Bright off-white canvas (`env.offWhiteClarity`) with lavender + sky accents; SH03 wipes (T-01) into `env.lavenderReveal`.
> Timing, frames, shot/object IDs, motion, layout, copy and claim qualifications in this document remain authoritative and unchanged. Never recolor the official logo or authentic captures.

## Objective
Implement `Scene01Complexity.tsx` (`S01`, Act I, master frames `0–359`, local frames `0–359`, `12.0 s @ 30 fps`, shots `S01-SH01..03`, beats `B-01..02`) communicating fragmented SAP BRIM enterprise billing knowledge complexity on Warm Pearl (`#F7F6F2`) before the `T-01` diagonal polarity transition (`f336–359`).

## Strict Scope
Modify only `S01` scene code/registration inside `11_Remotion/src/`. Use staged `08_Assets/` fonts (`Manrope`, `DM Sans`) and original SVGs (`AST-GFX-001`, `003..006`, `011`, `014`) per Gate A / Gate B status.

## Exclusions
- Do **not** implement `S02`–`S10`, acquire audio, touch `SAP_BRIM_Ai`, or mark proposed SVG style/palette decisions as approved.
- Do **not** alter `0–359` frame bounds or clip bottom `110 px` exhibition safe lane.

## Mandatory Engineering Rules
- Reuse `SceneContainer`, `BackgroundStage`, `CameraRig`, `stagePrimitives`, and `textPrimitives`—zero duplicate timing constants.
- Deterministic `useCurrentFrame()` interpolation only; keep staggered doc cards dimmed (`op <= 0.92` / `<= 8°` tilt) behind foreground headlines (`contrast >= 11.45:1`).

## Inspect
- `06_Storyboard/REVCLYRA_MASTER_STORYBOARD.md` (`S01`) & `06_Storyboard/REVCLYRA_SILENT_STORYBOARD.md` (`S01`)
- `07_Animation_Specifications/REVCLYRA_SCENE_ANIMATION_SPECS/S01_COMPLEXITY.md`
- `07_Animation_Specifications/REVCLYRA_ANIMATION_BLUEPRINT.json` (`S01`)
- `08_Assets/REVCLYRA_SCENE_ASSET_MAPPING.md` (`S01-SH01..03`)
- `01_Product_Research/REVCLYRA_PRODUCT_CLAIMS_REGISTER.md`

## Identify Minimum Changes
Identify exact files in `11_Remotion/src/scenes/Scene01Complexity.tsx` and `Root.tsx` scene preview entry (`dur: 360`).

## Implement
Build `S01-SH01` (`f0–119`: Warm Pearl opening, `Complex billing. Fragmented knowledge.`, 4 BRIM tags), `S01-SH02` (`f120–239`: staggered doc layers `parallaxLayer` + `< 8°` tilt), and `S01-SH03` (`f240–359`: doc convergence toward `45°` seam + `T-01` outgoing prep at `f336`), plus bottom exhibition captions.

## Verify
Render PNG stills at `localFrame = 0, 32, 160, 290, 359` and short `S01` preview MP4; visually inspect contrast, zero text clipping, margin clearance (`96×72 px` + bottom `110 px`), and `360`-frame duration.

## Final Report
Return still paths, preview status, adherence to `S01_COMPLEXITY.md`, Gate A/style-approval status, and any layout issues noticed.

## Explicit Stop Condition
**STOP immediately after rendering and verifying `S01` stills/preview.** Wait for Owner approval before starting `03_SCENE_02.md`.
