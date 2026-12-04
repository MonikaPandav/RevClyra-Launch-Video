# Task Title
RevClyra Remotion Implementation — Phase 12 (Scene 04): Intelligence in Action (`S04`)

> **SIGNATURE MULTICOLOR COLOR OVERRIDE (Owner-confirmed 2026-11-25):** Color values in this document (Deep Teal `#073B3A`/`#092426`, Vibrant Orange `#FF6238`, Soft Mint `#9AC8B2`, Warm Pearl `#F7F6F2` and related tints) are **superseded** for the film by `02_Brand_Identity/REVCLYRA_SIGNATURE_MULTICOLOR_VIDEO_OVERRIDE.md` / `REVCLYRA_SIGNATURE_MULTICOLOR_TOKENS.json`.
> **S04 color mapping:** White product surface on `env.productNeutral` (`#F5F5F7`); lavender = AI accents, lime = evidence highlights (reference card `#F7FBEA`/`#526A1C`), sky = supporting information.
> Timing, frames, shot/object IDs, motion, layout, copy and claim qualifications in this document remain authoritative and unchanged. Never recolor the official logo or authentic captures.

## Objective
Implement `Scene04Intelligence.tsx` (`S04`, Act III, master frames `990–1439`, local frames `0–449`, `15.0 s @ 30 fps`, shots `S04-SH01..04`, beats `B-07..08`) depicting Scholar answer expansion (`A-01` <=35w), the protected uninterrupted **`4.0 s` reading hold (`local 100–219` / master `1090–1209`)**, and elevated inspectable source citations (`CITE-01/02`) with grounding qualification.

## Strict Scope
Modify only `S04` scene/UI bindings inside `11_Remotion/src/`. Enforce `[DEMO PLACEHOLDER: A-01 / CITE-01 / CITE-02]` inside `<PlaceholderFrame />` until `AST-MIS-UI-SCHOLAR` live capture exists.

## Exclusions
- Do **not** fabricate synthetic SAP BRIM answers, citation page numbers, or claims of guaranteed accuracy / zero hallucinations.
- Do **not** shrink or tilt the `120 f` (`4.0 s`) reading hold (`local 100–219`).

## Mandatory Engineering Rules
- Guarantee `0°` card tilt (`prim.depthFlatten`) throughout reading holds and hide cursor during `f1090–1209`.
- Keep `"Grounding check aids verification"` qualification visible alongside `S04-SH04` without implicating runtime verification success.
- Protect `110 px` bottom exhibition caption clearance.

## Inspect
- `06_Storyboard/REVCLYRA_MASTER_STORYBOARD.md` (`S04`) & `REVCLYRA_SILENT_STORYBOARD.md` (`S04`)
- `07_Animation_Specifications/REVCLYRA_SCENE_ANIMATION_SPECS/S04_INTELLIGENCE.md`
- `07_Animation_Specifications/REVCLYRA_UI_INTERACTION_SPEC.md` (`Answer Streaming`, `Citation Cards`)
- `08_Assets/REVCLYRA_SCENE_ASSET_MAPPING.md` (`S04-SH01..04`)
- `01_Product_Research/REVCLYRA_PRODUCT_CLAIMS_REGISTER.md`

## Identify Minimum Changes
Create `11_Remotion/src/scenes/Scene04Intelligence.tsx` connecting `ScholarAnswerPanel`, `CursorLayer`, and `S04` registration (`dur: 450`).

## Implement
Build `S04-SH01` (`0–99`: Composer -> Answer panel expand + deterministic chunk reveal), `S04-SH02` (`100–219`: calm settled `4.0 s` reading hold with linear `1.5%` drift, cursor hidden), `S04-SH03` (`220–339`: `#FFFFFF` `CITE-01/02` drawer reveal), and `S04-SH04` (`340–449`: grounding qualification check & `T-04` prep).

## Verify
Render stills at `localFrame = 0, 60, 160` (mid-reading-hold), `280, 449` plus preview; confirm flat `0°` hold readability, `CITE-01/02` padding, cursor hidden during `HOLD-01`, and `450`-frame exact count.

## Final Report
Report rendered stills, reading-hold verification (`120 f`), Gate B dependency (`AST-MIS-UI-SCHOLAR`, `DEC-08`), and claim accuracy.

## Explicit Stop Condition
**STOP immediately after `S04` verification.** Await Owner approval before `06_SCENE_05.md`.
