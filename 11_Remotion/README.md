# RevClyra Launch Film — Remotion Project (`11_Remotion`)

Phase 11 technical foundation. Internal placeholder mode: Gate A authorized; Gates B and C blocked.
Nothing rendered from this project may be shared externally.

## Commands (PowerShell)

```powershell
Set-Location "C:\Users\Pandav Monika\OneDrive\Desktop\launch video\11_Remotion"
npm install          # first time only (exact pinned versions)
npm run studio       # stages assets, then opens Remotion Studio (http://localhost:3000)
npm run verify       # stage + validate + tsc + composition list
```

| Script | What it does |
|---|---|
| `npm run stage` | Copies the active manifest fonts and v2 SVGs into `public/assets/` and checks each SHA-256 |
| `npm run validate` | Checks timeline, blueprint, holds, environments, contrast, audio timing, staged assets and source hygiene |
| `npm run typecheck` | Runs `tsc --noEmit` |
| `npm run compositions` | Lists the registered compositions through the real bundler |

Preview exports go to `../12_Exports/_INTERNAL_PREVIEW/` and every filename starts with `_INTERNAL_PREVIEW`. Render the Silent Exhibition master with `--muted`.

## Single source of truth

`src/data/canonical.ts` is the only file that imports pre-production data. Nothing is copied into this project.

| Data | Canonical file |
|---|---|
| Frames, scenes, shots | `06_Storyboard/REVCLYRA_MASTER_TIMELINE.json` |
| Easing, layers, camera, objects, transitions | `07_Animation_Specifications/REVCLYRA_ANIMATION_BLUEPRINT.json` |
| **All color** | `02_Brand_Identity/REVCLYRA_SIGNATURE_MULTICOLOR_TOKENS.json` (owner override) |
| Typography, spacing, radii | `02_Brand_Identity/REVCLYRA_DESIGN_TOKENS.json` (its color sections are never read) |
| Assets | `08_Assets/REVCLYRA_ASSET_MANIFEST.json` |
| Audio timing | `09_Audio/REVCLYRA_MASTER_AUDIO_TIMELINE.json` |
| Gates | `10_Claude_Handover/REVCLYRA_PRODUCTION_LOCK.json` |

`public/assets/` and `build/` are generated. Do not edit them.

## Rules enforced in code

- **Determinism.** No `Date.now`, `Math.random`, timers, CSS animations or `fetch`. `npm run validate` scans for these, along with HEX literals and master-timing literals.
- **Readable text.** `<Text>` and `<QualificationBadge>` throw if contrast is below WCAG AA, and also throw on white text over a lavender, lime, apricot or sky fill.
- **Placeholders.** Missing logos and UI must render as `<PlaceholderFrame>` labelled `INTERNAL PLACEHOLDER — NOT FINAL`. `assetSrc()` refuses missing assets and the reference-only composite logo PNG.
- **Layering.** `<CameraRig>` is a single world stack at L03. Cursor, captions and brand overlays (L09–L11) are screen-space and must be rendered outside the rig.
- **Silent master.** `AudioTrackLayer` is never mounted in the Silent Exhibition.
- **Scenes.** Every scene is currently `SceneScaffold` (see `src/scenes/sceneRegistry.ts`). Phase 12 replaces them one scene at a time.
