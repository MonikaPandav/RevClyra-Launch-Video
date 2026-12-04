# Task Title
RevClyra Remotion Implementation — Phase 12 (Scene 10): The Clarity Moment (`S10`)

> **SIGNATURE MULTICOLOR COLOR OVERRIDE (Owner-confirmed 2026-11-25):** Color values in this document (Deep Teal `#073B3A`/`#092426`, Vibrant Orange `#FF6238`, Soft Mint `#9AC8B2`, Warm Pearl `#F7F6F2` and related tints) are **superseded** for the film by `02_Brand_Identity/REVCLYRA_SIGNATURE_MULTICOLOR_VIDEO_OVERRIDE.md` / `REVCLYRA_SIGNATURE_MULTICOLOR_TOKENS.json`.
> **S10 color mapping:** Bright premium off-white (`env.offWhiteClarity`) with controlled multicolor accents and the unchanged official logo. DEC-10 RESOLVED (light finale). `f3450–3599` static hold preserved.
> Timing, frames, shot/object IDs, motion, layout, copy and claim qualifications in this document remain authoritative and unchanged. Never recolor the official logo or authentic captures.

## Objective
Implement `Scene10BrandFinale.tsx` (`S10`, Act VI, master frames `3150–3599`, local frames `0–449`, `15.0 s @ 30 fps`, shots `S10-SH01..03`, beat `B-18`) resolving *"Complex knowledge. A clearer perspective."* (`T-09` arrival) into the sequential **RevClyra** monogram/wordmark/tagline reveal (`prim.brandReveal`) settled **on or before master frame `3449`**, followed by the mandatory **`5.0 s` (`150 f`) completely static brand hold (`local 300–449` / master `3450–3599`)**.

## Strict Scope
Modify only `S10` code inside `11_Remotion/src/`. Enforce `<PlaceholderFrame />` for `AST-MIS-LOGO-01..03` unless verified owner vector masters exist; obey pending `DEC-10` surface polarity flag (`Dark Teal #092426/#073B3A` recommended default).

## Exclusions
- **CRITICAL:** Never trace `AST-BRD-001` or fake an official **RevClyra** vector logo using substitute typography (`AGENTS.md §5`).
- **CRITICAL:** Zero camera drift, opacity pulsing, particle shimmer, or pixel delta allowed across `local 300–449` (`master 3450–3599`).

## Mandatory Engineering Rules
- Use tagline verbatim: **`Revenue intelligence, made clear.`**
- Use `cam.lockedFinale` + `prim.finalHold` (`0%` motion across `local 300–449`, `>= 40%` open calm breathing perimeter).

## Inspect
- `06_Storyboard/REVCLYRA_MASTER_STORYBOARD.md` (`S10`) & `REVCLYRA_SILENT_STORYBOARD.md` (`S10`)
- `07_Animation_Specifications/REVCLYRA_SCENE_ANIMATION_SPECS/S10_BRAND_FINALE.md`
- `08_Assets/REVCLYRA_SCENE_ASSET_MAPPING.md` (`S10-SH01..03`)
- `10_Claude_Handover/REVCLYRA_DECISION_REGISTER.md` (`DEC-10`, `DEC-11`)

## Identify Minimum Changes
Create `11_Remotion/src/scenes/Scene10BrandFinale.tsx`, wire `BrandLockup` (with Gate A placeholder guard), and register `S10` (`dur: 450`).

## Implement
Build `S10-SH01` (`local 0–149`: `T-09` arrival + `Complex knowledge. A clearer perspective.`), `S10-SH02` (`150–299`: `prim.brandReveal` settling cleanly `<= local 278` with safety margin before `300`), and `S10-SH03` (`300–449`: bit-identical static `5.0 s` hold of RevClyra + *"Revenue intelligence, made clear."*).

## Verify
Render stills at `localFrame = 0, 90, 240, 300, 449` plus preview; run a pixel-equality check confirming PNG frame `local 300` (`master 3450`) and `local 449` (`master 3599`) are **bit-identical**; confirm exact tagline spelling and placeholder clarity if `AST-MIS-LOGO-*` still missing.

## Final Report
Report rendered stills, pixel-identity hash proof (`f3450 == f3599`), `DEC-10`/`DEC-11` dependency status, and preview verification.

## Explicit Stop Condition
**STOP immediately after `S10` verification.** Await Owner review of all 10 scenes before starting `12_FULL_FILM_ASSEMBLY.md`.
