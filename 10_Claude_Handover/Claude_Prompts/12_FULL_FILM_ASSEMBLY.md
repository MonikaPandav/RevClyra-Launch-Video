# Task Title
RevClyra Remotion Implementation — Phase 13: Full-Film Timeline & Transition Assembly

> **SIGNATURE MULTICOLOR COLOR OVERRIDE (Owner-confirmed 2026-11-25):** Color values in this document (Deep Teal `#073B3A`/`#092426`, Vibrant Orange `#FF6238`, Soft Mint `#9AC8B2`, Warm Pearl `#F7F6F2` and related tints) are **superseded** for the film by `02_Brand_Identity/REVCLYRA_SIGNATURE_MULTICOLOR_VIDEO_OVERRIDE.md` / `REVCLYRA_SIGNATURE_MULTICOLOR_TOKENS.json`.
> Timing, frames, shot/object IDs, motion, layout, copy and claim qualifications in this document remain authoritative and unchanged. Never recolor the official logo or authentic captures.

## Objective
Assemble all ten approved scene modules (`S01`–`S10`) inside `RevClyraMainFilm.tsx` and `RevClyraSilentExhibition.tsx`, implement cross-scene boundary transition handoffs (`T-01`..`T-09`) and shared object continuity (`obj.chatComposer`, `obj.modeToggle`, `obj.deepTealAnchor`, `obj.modulePaths`, `obj.hubSharedCard`, `obj.horizonArc`), and produce an internal `3,600`-frame full-film visual preview.

## Strict Scope
Operate inside `11_Remotion/` and write WIP preview MP4 only under `12_Exports/Previews/`. Keep `includeAudio: false` cleanly wired for Silent Exhibition.

## Exclusions
- Do **not** integrate final audio yet (Phase 15) or claim Gate C public readiness if placeholders remain.
- Do **not** duplicate scene timing constants or break the `3,600`-frame (`0–3599`) lock.

## Mandatory Engineering Rules
- Incoming scenes retain foreground mask ownership (`L03–L11`) across transition overlaps (`T-01`..`T-09`)—zero double-counted frames (`totalDuration === 3600`).
- Verify continuous zero-black-flash transition edges (`T-01`..`T-09`) and unbroken shared anchor geometry.

## Inspect
- `06_Storyboard/REVCLYRA_MASTER_TIMELINE.json` & `06_Storyboard/REVCLYRA_TIMELINE_VALIDATION.md`
- `07_Animation_Specifications/REVCLYRA_TRANSITION_MOTION_SPEC.md` (`T-01`..`T-09`)
- `07_Animation_Specifications/REVCLYRA_ANIMATION_BLUEPRINT.json`
- `10_Claude_Handover/REVCLYRA_QUALITY_ACCEPTANCE.md`

## Identify Minimum Changes
Wire `RevClyraMainFilm.tsx`, `RevClyraSilentExhibition.tsx`, and `TransitionLayer.tsx` seam anchors across `S01..S10`.

## Implement
Mount `S01`–`S10` driven exclusively by `timeline.ts`, execute `T-01`..`T-09` visual continuity bridges, render transition-boundary stills (`f359/360`, `749/750`, `989/990`, `1439/1440`, `1709/1710`, `2009/2010`, `2459/2460`, `2909/2910`, `3149/3150`, plus `3450` & `3599`), and export internal `1920×1080` visual WIP preview (`_INTERNAL_WIP.mp4`).

## Verify
Run full automated timeline check (`3,600` frames, `0` gaps), check `f3450 == f3599` bit equality, inspect all `9` transition boundary frame pairs visually, and inspect end-to-end WIP preview playback timing (`120.0 s @ 30 fps`).

## Final Report
Report assembled composition duration/frame checks, transition seam still inspection results, internal preview file path, and open Gate B blockers (if any remain).

## Explicit Stop Condition
**STOP immediately after Phase 13 visual WIP review output.** Await Owner Picture-Review approval before `13_CINEMATIC_POLISH.md`.
