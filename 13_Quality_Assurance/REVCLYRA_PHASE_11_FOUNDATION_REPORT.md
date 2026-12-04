# RevClyra — Phase 11 Remotion Foundation: Verification Record

**Date:** 2026-11-25 · **Authorization:** Product Owner (Gate A, internal placeholder mode) · **Status:** Foundation complete. Gates B and C remain blocked. Phase 8 remains Partial Completion.

## 1. Environment

| Item | Value |
|---|---|
| Node.js / npm | v24.19.0 / 11.17.0. Supported by Remotion's official template (`^20.19 \|\| ^22.13 \|\| >=24`). The system install was not changed. |
| Pinned dependencies | `remotion` 4.0.547, `@remotion/cli` 4.0.547, `react` and `react-dom` 19.3.1, `typescript` 5.9.3, `@types/react` 19.3.0. These match the official template released alongside 4.0.547. |
| Headless browser | Chrome Headless Shell 158.0.8127.2, installed inside `11_Remotion/node_modules/.remotion/` |
| ffmpeg / ffprobe | Bundled with Remotion (`npx remotion ffprobe`); no system install needed |
| OneDrive | `11_Remotion` is an actively synced OneDrive folder. Install finished in 40 s with no file-lock errors, but `node_modules` is about 1.0 GB in 15,064 files, all of which OneDrive will try to sync. See §6. |

## 2. Verification results

| Check | Result | Evidence |
|---|---|---|
| Dependency install | PASS | `npm install`: 245 packages, exit 0 |
| Asset staging | PASS | 8 fonts and 15 v2 SVGs staged, SHA-256 identical to the manifest. The composite logo PNG is not staged. |
| Foundation validator | PASS (all checks) | `npm run validate`: timeline, blueprint, 55 object IDs, 9 transitions, holds, environments, contrast, audio timing, source hygiene |
| TypeScript | PASS | `tsc --noEmit` exit 0 |
| Composition registration | PASS | `remotion compositions`: Main and Silent at 1920×1080, 30 fps, 3,600 frames; FoundationPreview 360 frames; Scene-S01..S10 at canonical lengths; GraphicsPreviewSheet Still |
| Remotion Studio | PASS (server level) | Served HTTP 200 on `/` and the 12 MB bundle containing both masters. The interactive browser UI was not exercised. |
| Master timeline | PASS | 10 scenes, 32 shots, frames 0–3599 contiguous, matches the production lock |
| Font loading | PASS | Rendered specimens show distinct Manrope 600/700/800, DM Sans 400/500/600 and JetBrains Mono 400/600, loaded from local files with no network requests |
| v2 SVG rendering | PASS, with watch items | QA sheet inspected: correct palette and geometry, no clipping, no broken SVGs |
| Signature Multicolor theme | PASS | Five required environments rendered and inspected. Zero HEX literals in `src/`. |
| Contrast | PASS | All environment text is ≥ 5.48:1. Runtime guard blocks white text on signature fills. |
| Placeholders | PASS | Logo and UI slots render the `INTERNAL PLACEHOLDER — NOT FINAL` hazard frame. Missing assets cannot be loaded. |
| Determinism | PASS | Same frame rendered twice gave byte- and pixel-identical PNGs (FoundationPreview f72 and MainFilm f2200) |
| Final static hold | PASS | All 150 frames from f3450 to f3599 rendered; 1 distinct SHA-256 |
| Silent exclusion | PASS | Silent excerpt from ffprobe: 1 stream (h264 video), no audio stream |
| Short preview | PASS | `_INTERNAL_PREVIEW_RevClyraFoundationPreview.mp4`: h264, 1920×1080, 30 fps, 360 frames, 12.000 s |
| App repo preservation | PASS | Never accessed. Read-only metadata shows the newest file in `D:\Clyptus\SAP_BRIM_Ai` dated 2026-11-23 and in the frontend 2026-10-31. No git commands were run. |

## 3. Defects found and fixed during verification

1. **Camera stacking bug.** `CameraRig`'s transform created a z-index-0 stacking context, so the L01 background painted over all scene content. The rig is now pinned as one world stack at L03. Frames were re-rendered and re-inspected, and the determinism and final-hold tests were re-run on the corrected output.
2. **Badge layout.** Qualification badges stretched to full width inside column layouts. They now size to their content.
3. **TypeScript DOM typing gap.** TS 5.9's DOM types lack `FontFaceSet.add`. Solved with a narrow typed cast; no extra dependency.

## 4. Non-timing discrepancies: superseded color text in audio documents

Frame values are unchanged. The rendered send button uses Signature Ink `#232323` from the theme.

| Cue | Frame | Text in `09_Audio/REVCLYRA_MASTER_AUDIO_TIMELINE.json` | Treatment in the film |
|---|---|---|---|
| CUE-10 | f950 | "Purposeful UI submit chime on #FF6238 Send click" | The send button is ink `#232323` with white `#FFFFFF` |
| CUE-01 | f0 | "…opening Warm Pearl stage" | The stage is off-white `env.offWhiteClarity` |
| CUE-29 | f3120 | "…clearing S09 into S10 Warm Pearl finale (T-09)" | The finale is off-white `env.offWhiteClarity` |

The same orange send-click text also appears in `07_Animation_Specifications/REVCLYRA_AUDIO_CUE_MAP_PROPOSED.json` (CUE-10). The owner brief cited two orange send-click descriptions: those are CUE-10 in the audio timeline and CUE-10 in the cue map. The validator also found the two "Warm Pearl" descriptions, listed above. All of these are text-only; no audio file was edited.

## 5. Watch items for Phase 12

- **SVG `<text>` uses a system font.** Domain labels inside the module-card SVGs (SOM/CC/CI/FI-CA) render in system sans, because SVG loaded as an image cannot use page webfonts. Render those labels as real `<Text>` overlays.
- **Faint horizon arc.** GFX-012's pastel 300-level strokes are faint on off-white and on the Signature Spectrum. Strengthen the stroke or use 500-level colors at scene level.
- **Subtle dark-on-dark details.** In GFX-007 and GFX-008 the inner details on graphite are intentionally subtle; confirm they read as intended in context.
- **S04 crop.** S04-SH02 holds the camera at 1.18× about pivot (960, 460), so real S04 content must be composed around that pivot.

## 6. Open environment risk

`node_modules` (about 1 GB) and Remotion's render caches sit inside the OneDrive-synced folder. The owner should consider pausing OneDrive sync during renders or installs, or approve moving the workspace outside OneDrive. Claude Code has not changed any OneDrive settings.
