# Task Title
RevClyra Remotion Implementation — Phase 11: Remotion Project Foundation (`11_Remotion/`)

## Objective
Initialize the standalone TypeScript/React **Remotion** project inside `11_Remotion/`, build centralized design-token and timeline loaders, implement the `26` deterministic motion primitives, core camera/stage/transition/placeholder components, and register the `1920 × 1080`, `30 fps`, `3,600`-frame root composition—without implementing the ten individual scenes yet.

## Strict Scope
Operate exclusively inside `11_Remotion/`. Verify actual current supported Remotion + Node.js versions against live documentation before writing `package.json`. Stage cleared SIL OFL 1.1 fonts (`Manrope`, `DM Sans`, `JetBrains Mono`) and staged SVGs from `08_Assets/` into `11_Remotion/public/` using labeled placeholders for missing items.

## Exclusions
- Do **not** implement scenes `S01`–`S10` inside this foundation task.
- Do **not** invent package compatibility versions without checking docs.
- Do **not** touch `SAP_BRIM_Ai` repos, invent official RevClyra vector logos, fabricate UI screenshots, or acquire audio.
- Do **not** use `Date.now()`, `Math.random()`, CSS `@keyframes`/transitions, or wall-clock timers.

## Mandatory Engineering Rules
- `Inspect -> Identify minimum changes -> Implement -> Verify -> Report`.
- Centralize all timing (`REVCLYRA_MASTER_TIMELINE.json`), colors (`REVCLYRA_SIGNATURE_MULTICOLOR_TOKENS.json`, owner-confirmed override), type/spacing (`REVCLYRA_DESIGN_TOKENS.json`), and motion parameters (`REVCLYRA_ANIMATION_BLUEPRINT.json`). Zero hardcoded duplicate constants.
- Wrap all unavailable logo/UI slots inside visually unmistakable `<PlaceholderFrame />` banners (`[INTERNAL PLACEHOLDER — NOT FINAL]`).
- Build deterministic frame validation utility checking `3,600` frames (`0–3599`).

## Inspect
- `10_Claude_Handover/REVCLYRA_TECHNICAL_ARCHITECTURE.md`
- `10_Claude_Handover/REVCLYRA_COMPONENT_REGISTRY.md`
- `10_Claude_Handover/REVCLYRA_PRODUCTION_LOCK.json`
- `02_Brand_Identity/REVCLYRA_DESIGN_TOKENS.json` (typography/spacing/radii/motion only)
- `02_Brand_Identity/REVCLYRA_SIGNATURE_MULTICOLOR_TOKENS.json` + `02_Brand_Identity/REVCLYRA_SIGNATURE_MULTICOLOR_VIDEO_OVERRIDE.md` (all film color; resolve blueprint `env.*` references centrally)
- `06_Storyboard/REVCLYRA_MASTER_TIMELINE.json`
- `07_Animation_Specifications/REVCLYRA_ANIMATION_PRIMITIVES.md`, `REVCLYRA_CAMERA_MOTION_SPEC.md`, & `REVCLYRA_TRANSITION_MOTION_SPEC.md`
- `08_Assets/REVCLYRA_ASSET_MANIFEST.json`

## Identify Minimum Changes
List exact files to initialize inside `11_Remotion/` (`package.json`, `tsconfig.json`, `remotion.config.ts`, `src/Root.tsx`, `src/data/*`, `src/primitives/*`, `src/components/*`, `src/utils/*`) + minimal stub placeholders for `S01..S10` timing verification only.

## Implement
Scaffold `11_Remotion/`, stage local fonts/SVGs + `Licenses/`, implement pure frame primitives (`prim.fade`..`prim.finalHold`), `<SceneContainer>`, `<BackgroundStage>`, `<CameraRig>`, `<TransitionLayer>`, `<CursorLayer>`, `<ExhibitionCaption>`, `<PlaceholderFrame>`, font preload (`delayRender`), and register `RevClyraMainFilm` (`3,600 f`) and `RevClyraSilentExhibition` (`3,600 f`, no audio).

## Verify
Run TypeScript type-check (`tsc --noEmit`), Remotion composition inspection/list (`npx remotion compositions` or equivalent verified CLI), deterministic timeline validation utility (`3,600` frames, `0` gaps), and render at least 1 foundation sanity still PNG confirming font load and placeholder banner legibility.

## Final Report
Report: verified dependency versions installed, created `11_Remotion/` tree, primitive/component coverage, sanity validation & CLI output, and open Gate B blockers.

## Explicit Stop Condition
**STOP immediately after Phase 11 foundation verification.** Do **not** begin `02_SCENE_01.md` until the Product Owner reviews foundation output and authorizes Scene 01.
