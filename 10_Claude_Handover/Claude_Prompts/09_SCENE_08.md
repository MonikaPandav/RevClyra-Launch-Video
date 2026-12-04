# Task Title
RevClyra Remotion Implementation — Phase 12 (Scene 08): Knowledge, Connected (`S08`)

> **SIGNATURE MULTICOLOR COLOR OVERRIDE (Owner-confirmed 2026-11-25):** Color values in this document (Deep Teal `#073B3A`/`#092426`, Vibrant Orange `#FF6238`, Soft Mint `#9AC8B2`, Warm Pearl `#F7F6F2` and related tints) are **superseded** for the film by `02_Brand_Identity/REVCLYRA_SIGNATURE_MULTICOLOR_VIDEO_OVERRIDE.md` / `REVCLYRA_SIGNATURE_MULTICOLOR_TOKENS.json`.
> **S08 color mapping:** Soft apricot + white (`env.apricotCollab`, Peach Sunrise wash) for warm collaboration; `Separate Team Action` badge `#FFF5EE`/`#A84920`.
> Timing, frames, shot/object IDs, motion, layout, copy and claim qualifications in this document remain authoritative and unchanged. Never recolor the official logo or authentic captures.

## Objective
Implement `Scene08KnowledgeHub.tsx` (`S08`, Act V, master frames `2460–2909`, local frames `0–449`, `15.0 s @ 30 fps`, shots `S08-SH01..03`, beats `B-15..16`) lifting via `T-07` into Warm Pearl (`#F7F6F2`) to show explicit user **Share** modal action docking a card (`SHARE-01`) into the **Organisation Knowledge Hub** (`HUB-01`) and second-user discovery/discussion.

## Strict Scope
Modify only `S08` code inside `11_Remotion/src/`. Enforce `<PlaceholderFrame />` on `AST-MIS-UI-HUB` (`SHARE-01`, `HUB-01`, two-user views) until live two-user synthetic demo captures are supplied.

## Exclusions
- **CRITICAL:** Never imply private chats auto-publish into the Organization Hub or feed automatic RAG without user sharing; keep **`Separate Team Action`** unmistakable.
- Never show real user names/emails or invent unrestricted org tenant access.

## Mandatory Engineering Rules
- Use `prim.objectDock` cleanly mapping `obj.s08.shareCard` -> `obj.hubSharedCard` inside `KnowledgeHubModule` (`S08-SH02`), with `CursorLayer` clicking Share (`f2510` / `local 50`) and opening teammate card (`f2795` / `local 335`).
- Honor Phase 9 `09_Audio/REVCLYRA_SILENT_EXHIBITION_VALIDATION.md` recommendation (`Shared to Organization Knowledge Hub — Separate Team Action` clear pill).

## Inspect
- `06_Storyboard/REVCLYRA_MASTER_STORYBOARD.md` (`S08`) & `REVCLYRA_SILENT_STORYBOARD.md` (`S08`)
- `07_Animation_Specifications/REVCLYRA_SCENE_ANIMATION_SPECS/S08_KNOWLEDGE_HUB.md`
- `07_Animation_Specifications/REVCLYRA_UI_INTERACTION_SPEC.md` (`Share Modal`, `Org Knowledge Hub`)
- `08_Assets/REVCLYRA_SCENE_ASSET_MAPPING.md` (`S08-SH01..03`)
- `09_Audio/REVCLYRA_SILENT_EXHIBITION_VALIDATION.md` (`S08`)

## Identify Minimum Changes
Create `11_Remotion/src/scenes/Scene08KnowledgeHub.tsx`, bind `KnowledgeHubModule` + `CursorLayer`, and register `S08` (`dur: 450`).

## Implement
Build `S08-SH01` (`local 0–129`: Share modal click + `Separate Team Action`), `S08-SH02` (`130–289`: `prim.objectDock` settling into Hub grid + `cam.axialPull`), and `S08-SH03` (`290–449`: synthetic teammate review/comment card + `T-08` prep).

## Verify
Render stills at `localFrame = 0, 55, 190, 360, 449` plus preview; verify pixel-exact dock alignment, `Separate Team Action` legibility, zero real emails/PII, and `450` frames.

## Final Report
Report rendered stills, docking precision check, Gate B `AST-MIS-UI-HUB` dependency, and silent-caption check.

## Explicit Stop Condition
**STOP immediately after `S08` verification.** Await Owner approval before `10_SCENE_09.md`.
