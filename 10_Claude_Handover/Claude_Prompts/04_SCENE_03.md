# Task Title
RevClyra Remotion Implementation — Phase 12 (Scene 03): The Question (`S03`)

> **SIGNATURE MULTICOLOR COLOR OVERRIDE (Owner-confirmed 2026-11-25):** Color values in this document (Deep Teal `#073B3A`/`#092426`, Vibrant Orange `#FF6238`, Soft Mint `#9AC8B2`, Warm Pearl `#F7F6F2` and related tints) are **superseded** for the film by `02_Brand_Identity/REVCLYRA_SIGNATURE_MULTICOLOR_VIDEO_OVERRIDE.md` / `REVCLYRA_SIGNATURE_MULTICOLOR_TOKENS.json`.
> **S03 color mapping:** Soft lavender stage (`env.lavenderSoft`) around a clean white chat interface; send button ink `#232323` / white label (was orange).
> Timing, frames, shot/object IDs, motion, layout, copy and claim qualifications in this document remain authoritative and unchanged. Never recolor the official logo or authentic captures.

## Objective
Implement `Scene03Question.tsx` (`S03`, Act III, master frames `750–989`, local frames `0–239`, `8.0 s @ 30 fps`, shots `S03-SH01..03`, beats `B-05..06`) showing intentional `Scholar` mode selection, deterministic frame-driven typing of approved query `Q-01`, and the `#FF6238` Send click (`T-03` tail `f960–989`).

## Strict Scope
Modify only `S03` scene/UI bindings inside `11_Remotion/src/`. Display `[DEMO PLACEHOLDER: Q-01]` cleanly inside `<PlaceholderFrame />` until `DEC-08` and `AST-MIS-UI-CHAT` are captured live.

## Exclusions
- Do **not** invent a final SAP BRIM question, imply measured typing/API speed, or modify `06_Storyboard/` directly.
- Do **not** advance to `S04` automatically.

## Mandatory Engineering Rules
- Use `prim.textType` deterministic character slicing (`Math.floor(progress * len)` + steady `15 f` on / `15 f` off caret) and `CursorLayer` (`28×32 px` `#073B3A` pointer w/ `2 px` white stroke).
- Include optional toggleable support for the Phase 9 `09_Audio/REVCLYRA_SILENT_EXHIBITION_VALIDATION.md` recommendation (bottom-safe `S03-SH01` exhibition caption if enabled).

## Inspect
- `06_Storyboard/REVCLYRA_MASTER_STORYBOARD.md` (`S03`) & `05_Scripts/REVCLYRA_DEMO_QUERY_PLAN.md`
- `07_Animation_Specifications/REVCLYRA_SCENE_ANIMATION_SPECS/S03_QUESTION.md`
- `07_Animation_Specifications/REVCLYRA_UI_INTERACTION_SPEC.md` (`Mode Control`, `Typing`, `Submit`)
- `08_Assets/REVCLYRA_SCENE_ASSET_MAPPING.md` (`S03-SH01..03`)
- `09_Audio/REVCLYRA_SILENT_EXHIBITION_VALIDATION.md` (`S03`)

## Identify Minimum Changes
Create `11_Remotion/src/scenes/Scene03Question.tsx`, bind `ChatComposer`, `ModeToggleControl`, and `CursorLayer`, and register `S03` (`dur: 240`).

## Implement
Build `S03-SH01` (`local 0–79`: `T-02` axial push arrival + `Scholar` toggle click), `S03-SH02` (`80–179`: deterministic `Q-01`/placeholder typing + macro close-up), and `S03-SH03` (`180–239`: cursor glide to `#FF6238` Send click + click dip `scale 0.96 -> 1.0`).

## Verify
Render stills at `localFrame = 0, 50, 140, 200, 239` plus `S03` preview; verify cursor alignment on Submit, caret determinacy across dual renders, zero overlapping caption text, and `240`-frame duration.

## Final Report
Report rendered stills, cursor hit-box alignment, placeholder status (`AST-MIS-UI-CHAT` / `DEC-08`), and silent-caption watch-item handling.

## Explicit Stop Condition
**STOP immediately after `S03` verification.** Await Owner approval before `05_SCENE_04.md`.
