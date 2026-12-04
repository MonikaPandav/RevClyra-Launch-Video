# RevClyra — Planned Reusable Component Registry (`11_Remotion/src/`)

**Purpose:** Prevent duplicated scene logic by assigning clear ownership across shared primitives, camera/UI surfaces, placeholders, and scenes. All UI capture slots remain explicitly tied to Gate B verification (`08_Assets/REVCLYRA_SCENE_ASSET_MAPPING.md`).

---

## 1. Core Infrastructure & Motion Primitives

| Component / Module | Responsibility | Authoritative Spec Source | Scene Usage | Dependencies / Notes |
|---|---|---|---|---|
| `SceneContainer.tsx` | Enforces `1920 × 1080`, local `0..dur-1` frame context, `L01–L11` z-stacking, safe margins (`96×72 px`), optional caption lane (`110 px`) | `07_Animation_Specifications/REVCLYRA_GLOBAL_MOTION_SYSTEM.md` | All (`S01`–`S10`) | Reads `timeline.ts` & `tokens.ts` |
| `BackgroundStage.tsx` | Seven Signature Multicolor environments (`env.offWhiteClarity`, `lavenderReveal`, `lavenderSoft`, `productNeutral`, `graphiteCinematic`, `apricotCollab`, `spectrumConvergence`) + v2 stage SVGs (`AST-GFX-014/015`) | `02_Brand_Identity/REVCLYRA_SIGNATURE_MULTICOLOR_TOKENS.json` | All (`S01`–`S10`) | Contrast check auto-locks text color |
| `CameraRig.tsx` | Implements `9` camera behaviors (`cam.wideEstablish`, `axialPush`, `axialPull`, `lateralGlide`, `macroCloseUp`, `parallaxLayer`, `tilt25D`, `depthFlatten`, `lockedFinale`) | `07_Animation_Specifications/REVCLYRA_CAMERA_MOTION_SPEC.md` | All (`S01`–`S10`) | Forces `< 12°` tilt; `0%` drift `f3450–3599` |
| `stagePrimitives.tsx` & `textPrimitives.tsx` | Implements all `26` animation primitives (`prim.fade`..`prim.finalHold`) + pure curves (`ease.*`) | `07_Animation_Specifications/REVCLYRA_ANIMATION_PRIMITIVES.md` | All (`S01`–`S10`) | Zero CSS transitions or clocks |
| `TransitionLayer.tsx` | Executes `T-01`..`T-09` cross-scene transitions (`diagonalWipe45`, `axialPush`, `cardExpand`, `modeToggleMorph`, `cardContractAnchor`, `pathConvergence`, `upwardCardReveal`, `objectDockPull`, `horizonArcWipe`) | `07_Animation_Specifications/REVCLYRA_TRANSITION_MOTION_SPEC.md` | Scene bounds (`9` cuts) | Incoming scene owns foreground mask |
| `CursorLayer.tsx` | `28 × 32 px` `#073B3A` vector pointer w/ `2 px` `#FFFFFF` outline, quadratic glide & click pulse (`prim.cursorMove`, `prim.cursorClick`) | `07_Animation_Specifications/REVCLYRA_UI_INTERACTION_SPEC.md` | `S03`, `S04`, `S05`, `S08` | Hidden (`op: 0`) during holds & finale |
| `ExhibitionCaption.tsx` | Renders bottom-safe (`y = 970..1080`) `36–44 px` captions & compliance badges (`L10`) | `06_Storyboard/REVCLYRA_SILENT_STORYBOARD.md` + `09_Audio/REVCLYRA_SILENT_EXHIBITION_VALIDATION.md` | All (`S01`–`S10`) | Supports `S03`/`S09` enhancement toggle |
| `PlaceholderFrame.tsx` | Renders unmistakable dashed/labeled `[PLACEHOLDER — PENDING ASSET]` state when Gate B assets are absent | `10_Claude_Handover/REVCLYRA_HANDOVER_READINESS.md` | `S02`–`S05`, `S07`, `S08`, `S10` (Gate A only) | Strictly disabled/stripped before Gate C |
| `AudioTrackLayer.tsx` | Frame-locked `<Sequence>` mounts for VO (`23`), Music (`6` acts), SFX (`32` cues) w/ `f1090–1209` & `f3450–3599` envelopes | `09_Audio/REVCLYRA_MASTER_AUDIO_TIMELINE.json` & `REVCLYRA_AUDIO_MIXING_SPEC.md` | Main Film only | **Omitted completely** in Silent Exhibition build |

---

## 2. Domain & Product UI Components (`12` Interactive Surfaces + Visual Anchors)

| Component | Stable Object Anchors | Intended Scenes | Evidence / Asset Dependency |
|---|---|---|---|
| `BrandLockup.tsx` | `obj.s02.logoPlaceholder`, `obj.s10.rcMonogram`, `obj.s10.wordmarkPlaceholder`, `obj.s10.taglineAndArc` | `S02`, `S10` | **`AST-MIS-LOGO-01..03` (Gate B blocked; Gate A uses placeholder)** |
| `DocumentStack.tsx` | `obj.s01.docStackA`, `obj.s01.docStackB`, `obj.s01.moduleTagsCluster` | `S01` | `AST-GFX-001`, `AST-GFX-003..006` (staged; pending style sign-off) |
| `ChatComposer.tsx` | `obj.chatComposer`, `obj.s03.queryText`, `obj.s03.caret`, `obj.s03.sendBtn` | `S02`, `S03`, `S04` | Clean UI shell + **`AST-MIS-UI-CHAT`** (`Q-01` approval + live capture) |
| `ModeToggleControl.tsx` | `obj.modeToggle`, `obj.s05.scholarCard`, `obj.s05.sprintCard` | `S03`, `S05` | **`AST-MIS-UI-MODES`** + Mandatory `Model-Only (Unverified)` badge |
| `ScholarAnswerPanel.tsx` | `obj.answerPanel`, `obj.s04.streamText`, `obj.s04.citeCard1`, `obj.s04.citeCard2`, `obj.s04.qualBadge` | `S04` | **`AST-MIS-UI-SCHOLAR`** (`A-01` <=35w & live `CITE-01/02`) |
| `BrimDomainCards.tsx` | `obj.deepTealAnchor`, `obj.s06.modSOM`, `modCC`, `modCI`, `modFICA`, `obj.modulePaths` | `S05`, `S06` | `AST-GFX-003..006` (staged; pending color approval) |
| `ArchitecturePlanes.tsx` | `obj.s07.corpusPlane`, `retrievalPlane`, `groundingPlane`, `citeOutPlane` | `S07` | `AST-GFX-002`, `AST-GFX-007..009` (staged; pending style approval) |
| `AdminFoldersPanel.tsx` | `obj.s07.adminFolderUI`, `obj.s07.prelimBadge` | `S07-SH04` | **`AST-MIS-UI-ADMIN`** + Mandatory `Preliminary Keyword Topic Evidence` badge |
| `KnowledgeHubModule.tsx` | `obj.s08.shareCard`, `hubSharedCard`, `hubShell`, `sepBadge`, `teammateBadge`, `commentPill` | `S08` | **`AST-MIS-UI-HUB`** (live two-user synthetic demo + `Separate Team Action`) |
| `CollectiveTriad.tsx` | `obj.s09.triadQ`, `obj.s09.triadEv`, `obj.horizonArc` | `S09`, `S10` | `AST-GFX-010`, `AST-GFX-012` (staged; pending style approval) |
