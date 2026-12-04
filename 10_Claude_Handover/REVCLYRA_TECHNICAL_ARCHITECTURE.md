# RevClyra — Future `11_Remotion/` Technical Architecture Specification

**Status:** Pre-Production Technical Architecture Plan *(Do NOT initialize or create code until Phase 11 is authorized)*  
**Target Directory:** `11_Remotion/` *(inside launch video workspace only)*  
**Runtime Verification Note:** Exact `remotion`, `@remotion/*`, React, TypeScript, and Node.js package compatibility versions **must** be checked against official Remotion documentation when Phase 11 starts—never guess package versions ahead of time.

---

## 1. Proposed Modular `11_Remotion/` Directory Layout

```text
11_Remotion/
├── package.json                  # Verified Remotion + TypeScript dependencies (created only in Phase 11)
├── tsconfig.json                 # Strict TypeScript settings
├── remotion.config.ts            # Deterministic rendering settings & image/video output rules
├── public/                       # Verified/cleared staged symlinks or local copies from 08_Assets/ & 09_Audio/ ONLY
│   ├── fonts/                    # Manrope, DM Sans, JetBrains Mono (.woff2 + LICENSE/OFL notices)
│   ├── graphics/                 # Cleared SVG/PNG assets (and explicitly labeled placeholders in Gate A)
│   ├── captures/                 # Cleared isolated synthetic UI captures (zero PII)
│   └── audio/                    # Cleared WAV stems / master mix (when Phase 15 authorized)
└── src/
    ├── index.ts                  # Remotion registerRoot entry
    ├── Root.tsx                  # Composition & Still registrations (Main, SilentExhibition, Scene Previews)
    ├── data/
    │   ├── productionLock.ts     # Reads / validates 10_Claude_Handover/REVCLYRA_PRODUCTION_LOCK.json
    │   ├── timeline.ts           # Reads 06_Storyboard/REVCLYRA_MASTER_TIMELINE.json (single frame source)
    │   ├── tokens.ts             # ALL color from 02_Brand_Identity/REVCLYRA_SIGNATURE_MULTICOLOR_TOKENS.json (owner override 2026-11-25); type/spacing/radii/motion from REVCLYRA_DESIGN_TOKENS.json
    │   ├── blueprint.ts          # Reads 07_Animation_Specifications/REVCLYRA_ANIMATION_BLUEPRINT.json
    │   ├── assets.ts             # Maps asset IDs -> public/ paths & placeholder flags
    │   └── audioTimeline.ts      # Reads 09_Audio/REVCLYRA_MASTER_AUDIO_TIMELINE.json
    ├── primitives/
    │   ├── motion.ts             # Pure frame curves (ease.entrance/transform/exit/linear, clamped spring)
    │   ├── stagePrimitives.tsx   # prim.fade, slide, scale, maskReveal, diagonalWipe, stagger, etc.
    │   └── textPrimitives.tsx    # prim.textType, prim.textStream, baseline clip reveals (0% descender clip)
    ├── components/
    │   ├── CameraRig.tsx         # 9 camera behaviors (`cam.wideEstablish`..`cam.lockedFinale`)
    │   ├── SceneContainer.tsx    # Enforces local 0..dur-1 mapping, 11-layer z-index, bottom 110px safe zone
    │   ├── BackgroundStage.tsx   # 7 Signature Multicolor environments (env.offWhiteClarity..env.graphiteCinematic) resolved from tokens
    │   ├── TransitionLayer.tsx   # T-01..T-09 deterministic cross-scene mask & shared-anchor bridges
    │   ├── CursorLayer.tsx       # 28x32px high-contrast teal cursor + click pulse
    │   ├── ExhibitionCaption.tsx # Optional/silent-mode bottom 110px caption strip (36-44px safe framing)
    │   ├── PlaceholderFrame.tsx  # Visually distinct "[INTERNAL PLACEHOLDER — NOT FINAL]" warning overlay
    │   ├── ui/                   # ChatComposer, ModeToggle, AnswerPanel, CitationCards, AdminFolders, OrgHub
    │   └── AudioTrackLayer.tsx   # Frame-locked <Sequence> VO/Music/SFX or omitted completely in Silent mode
    ├── scenes/
    │   ├── Scene01Complexity.tsx ... Scene10BrandFinale.tsx   # One file per scene (`S01`..`S10`)
    ├── compositions/
    │   ├── RevClyraMainFilm.tsx         # Master `3,600`-frame film with full AudioTrackLayer
    │   └── RevClyraSilentExhibition.tsx # Exact `3,600`-frame visual composition (`includeAudio: false`)
    └── utils/
        ├── fontLoader.ts         # delayRender/continueRender font verification before frame 0
        └── validation.ts         # Runtime sanity checks: 3600f sum, zero scene overlap, static f3450-3599
```

---

## 2. Deterministic Rendering & Asset Staging Rules

- **Strict Determinism:** All coordinates, opacities, substring counts (`Math.floor(progress * len)`), and audio ducks must be pure functions of `useCurrentFrame()` and `fps` (`30`).
- **Prohibited APIs:** Strictly forbid `Date.now()`, `performance.now()`, `Math.random()`, `setTimeout`, `setInterval`, CSS `transition` / `@keyframes`, and live network `fetch()` calls.
- **Zero Duplicated Constants:** Every scene duration (`S01`=`360`..`S10`=`450`), color hex, spacing margin (`96 px` X, `72 px` Y, bottom `110 px` caption lane), and cue frame must come from the centralized JSON blueprints—never hardcoded inline across 10 files.
- **Repository Separation:** Copy/stage only cleared assets into `11_Remotion/public/` from `08_Assets/` and `09_Audio/`. Never symlink, import from, or read `SAP_BRIM_Ai` or external reference MP4s.
- **Placeholder Transparency:** Whenever **Gate A** preview components render `AST-MIS-LOGO-*` or `AST-MIS-UI-*`, wrap them in `<PlaceholderFrame />` showing unmistakable internal draft framing so screenshots can never be mistaken for verified captures.
- **Validation Utilities:** Provide a lightweight validation script in Phase 11 verifying timeline sum (`3,600`), transition boundaries (`T-01`..`T-09`), `S04` reading hold integrity (`f1090–1209`), and `S10` zero-delta lock across `f3450–3599`.
