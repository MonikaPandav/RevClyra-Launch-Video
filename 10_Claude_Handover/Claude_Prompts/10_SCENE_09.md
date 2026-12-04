# Task Title
RevClyra Remotion Implementation — Phase 12 (Scene 09): Collective Understanding (`S09`)

> **SIGNATURE MULTICOLOR COLOR OVERRIDE (Owner-confirmed 2026-11-25):** Color values in this document (Deep Teal `#073B3A`/`#092426`, Vibrant Orange `#FF6238`, Soft Mint `#9AC8B2`, Warm Pearl `#F7F6F2` and related tints) are **superseded** for the film by `02_Brand_Identity/REVCLYRA_SIGNATURE_MULTICOLOR_VIDEO_OVERRIDE.md` / `REVCLYRA_SIGNATURE_MULTICOLOR_TOKENS.json`.
> **S09 color mapping:** Signature Spectrum gradient (`env.spectrumConvergence`) with full multicolor convergence; SH03 resolves (T-09) to off-white.
> Timing, frames, shot/object IDs, motion, layout, copy and claim qualifications in this document remain authoritative and unchanged. Never recolor the official logo or authentic captures.

## Objective
Implement `Scene09Understanding.tsx` (`S09`, Act V, master frames `2910–3149`, local frames `0–239`, `8.0 s @ 30 fps`, shots `S09-SH01..03`, beat `B-17`) converging the *Question / Evidence / Organization Hub* triad on Warm Pearl (`#F7F6F2`), articulating *"collective understanding"*, and sweeping cleanly upward along the horizon arc (`T-09` tail `f3120–3149`).

## Strict Scope
Modify only `S09` code inside `11_Remotion/src/`. Uses staged `AST-GFX-010`, `012`, `014` SVGs and staged `SIL OFL 1.1` fonts (subject to `DEC-01` style sign-off).

## Exclusions
- Do **not** copy NIVO's wave curve or proprietary gradient sweep; preserve `horizon_arc_geometry.svg` distinct geometry (`prim.horizonArc`).
- Do **not** auto-advance to `S10`.

## Mandatory Engineering Rules
- Include toggleable support for the Phase 9 silent-exhibition recommendation on `S09-SH01..02` (`09_Audio/REVCLYRA_SILENT_EXHIBITION_VALIDATION.md`: bottom-safe *"From individual questions to collective understanding"* strip across `local 50–200`) so muted viewers do not experience an empty narrative pause during the `2.67 s` music apex.

## Inspect
- `06_Storyboard/REVCLYRA_MASTER_STORYBOARD.md` (`S09`) & `REVCLYRA_SILENT_STORYBOARD.md` (`S09`)
- `07_Animation_Specifications/REVCLYRA_SCENE_ANIMATION_SPECS/S09_UNDERSTANDING.md`
- `08_Assets/REVCLYRA_SCENE_ASSET_MAPPING.md` (`S09-SH01..03`)
- `09_Audio/REVCLYRA_SILENT_EXHIBITION_VALIDATION.md` (`S09`)

## Identify Minimum Changes
Create `11_Remotion/src/scenes/Scene09Understanding.tsx`, wire `CollectiveTriad` + `TransitionLayer` (`T-09` outgoing), and register `S09` (`dur: 240`).

## Implement
Build `S09-SH01` (`local 0–79`: triad convergence via `AST-GFX-010`), `S09-SH02` (`80–169`: *collective understanding* typographic hold), and `S09-SH03` (`170–239`: vertical lift + `prim.horizonArc` clearing cleanly into `T-09`).

## Verify
Render stills at `localFrame = 0, 60, 125, 205, 239` plus preview; confirm triad balance, silent-exhibition caption clarity, zero stroke clipping on horizon arc, and `240` frames.

## Final Report
Report rendered stills, arc geometry inspection, `DEC-01` style status, and silent-exhibition caption check.

## Explicit Stop Condition
**STOP immediately after `S09` verification.** Await Owner approval before `11_SCENE_10.md`.
