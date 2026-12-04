# Task Title
RevClyra Remotion Implementation — Step 00: Handover Orientation & Workspace Context

## Objective
Orient Claude Code inside the RevClyra launch film workspace so you internalize all approved rules, read-only repo safeguards, readiness gates (`Gate A`, `Gate B`, `Gate C`), and authoritative source-of-truth files **before** creating any directories, `package.json`, or TypeScript code.

## Strict Scope
Read-only orientation inside the launch video workspace only. Confirm exact environment readiness (Node.js/npm availability, read-only asset visibility in `08_Assets/` and `09_Audio/`). Do not write video code in this step.

## Exclusions
- Do **not** modify `SAP_BRIM_Ai` checkouts, databases, `.env`, or run Git write commands in application repos.
- Do **not** initialize `11_Remotion/`, install npm packages, write React/Remotion code, generate audio, or copy assets out of `03_Reference_Analysis/*.mp4`.
- Do **not** mark any `PROPOSED` or `MISSING` item as approved or complete.

## Mandatory Engineering Rules
- Follow `Inspect -> Reconcile -> Identify minimum changes -> Report` (no code mutations yet).
- Use workspace-relative paths only.
- Honor `10_Claude_Handover/REVCLYRA_SOURCE_OF_TRUTH.md` and `AGENTS.md`.
- Maintain strict determinism and evidence-tier truthfulness (`Model-Only Unverified`, `Preliminary Keyword Topic Evidence`, `Separate Team Action`).

## Inspect
Read in strict order using relative paths:
1. `AGENTS.md`
2. `10_Claude_Handover/START_HERE.md`
3. `10_Claude_Handover/REVCLYRA_HANDOVER_READINESS.md`
4. `10_Claude_Handover/REVCLYRA_SOURCE_OF_TRUTH.md`
5. `10_Claude_Handover/REVCLYRA_PRODUCTION_LOCK.json`
6. `10_Claude_Handover/REVCLYRA_MASTER_HANDOVER.md`
7. `10_Claude_Handover/REVCLYRA_ASSET_DEPENDENCIES.md` & `08_Assets/REVCLYRA_ASSET_MANIFEST.json`
8. `10_Claude_Handover/REVCLYRA_DECISION_REGISTER.md`

## Identify Minimum Changes
Confirm there are zero code/package writes in Step 00; list exact prerequisites needed before executing `01_REMOTION_FOUNDATION.md` (`Gate A` owner authorization + Node.js/Remotion doc version check).

## Implement
No repository or file mutations (`0` files written in Step 00). Record any environment gaps honestly.

## Verify
Confirm you can resolve all authoritative JSON paths (`02_Brand_Identity/REVCLYRA_DESIGN_TOKENS.json`, `02_Brand_Identity/REVCLYRA_SIGNATURE_MULTICOLOR_TOKENS.json`, `06_Storyboard/REVCLYRA_MASTER_TIMELINE.json`, `07_Animation_Specifications/REVCLYRA_ANIMATION_BLUEPRINT.json`, `08_Assets/REVCLYRA_ASSET_MANIFEST.json`, `09_Audio/REVCLYRA_MASTER_AUDIO_TIMELINE.json`) and confirm `Gate A` authorization status.

## Final Report
Summarize: (1) Understood product/claim boundaries, (2) Verified `Gate A`/`B`/`C` statuses & missing assets, (3) Confirmed reading of all 8 core files, (4) Any environment checks observed, and (5) Readiness confirmation awaiting Step `01` launch command.

## Explicit Stop Condition
**STOP immediately after reporting workspace orientation.** Do **not** initialize `11_Remotion/` or execute `01_REMOTION_FOUNDATION.md` until the Product Owner explicitly instructs you to begin Phase 11.
