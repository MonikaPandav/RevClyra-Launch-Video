# RevClyra — Camera, Composition & UI Framing Guide

**Canvas:** `1920 × 1080` (`16:9` landscape) | **Design Tokens:** `02_Brand_Identity/REVCLYRA_DESIGN_TOKENS.json`

---

## 1. Safe Areas & Spatial Grid

- **Title-Safe Box:** `96 px` left/right margins, `72 px` top/bottom margins -> active safe region `1728 × 936 px`.
- **Silent-Exhibition Bottom Clearance:** Reserve the bottom `110 px` (`y = 970..1080`) clear of critical UI buttons or permanent footers so `36–44 px` exhibition captions sit cleanly without obscuring product UI.
- **Single Primary Focal Point Rule:** Every shot (`S01-SH01`..`S10-SH03`) defines exactly one primary focal point (hero headline, Composer input, answer excerpt, citation pair, 4-module grid, or final logo lockup).

---

## 2. Typography Size Evaluation (`1920 × 1080`)

| Typography Role | Proposed Starting Size | Storyboard Application | Composition Check |
|---|---:|---|---|
| **Hero Headlines** | `120–150 px` (`Manrope` Bold) | `S01-SH01` opener (`Complex billing.`) | Works cleanly for 1–2 short words; keep max 2 lines inside `1728 px` safe width. |
| **Major Statements** | `96–120 px` (`Manrope` Bold) | `S02-SH01`, `S06-SH01`, `S09-SH02`, `S10-SH01` | Ideal for 2–5 word anchor phrases (`Meet RevClyra`, `Built for SAP BRIM`). |
| **Feature Headlines** | `64–88 px` (`Manrope` Bold) | `S01-SH02`–`S01-SH03`, `S02-SH03`, `S07-SH01`, `S08-SH01`–`S08-SH02` | Leaves ample vertical room above cropped `65–75%`-width UI cards. |
| **Supporting Statements** | `36–48 px` (`DM Sans` Medium) | `S02-SH02`, `S05-SH02`–`S05-SH03`, `S06-SH02`–`S06-SH03`, `S08-SH03` | High legibility; cap at `<= 2` lines above or beside cards. |
| **Hero Chat Text** | `32–40 px` (`DM Sans` Regular/Med) | `S03-SH02` (`Q-01`), `S04-SH01`–`S04-SH02` (`A-01`) | Readable at 1080p distance during `3.5–4.0 s` reading holds if capped at `<= 35` words. |
| **Important Citations** | `26–32 px` (`DM Sans` / `JetBrains Mono`) | `S04-SH03`–`S04-SH04` (`CITE-01/02`), `S07-SH02` | Crisp inside `CitationModal` light cards; keep excerpts concise (`1–2` lines per card). |
| **Technical Labels** | `24–28 px` (`JetBrains Mono` Med/Semi) | Mode badges (`Scholar`, `Sprint Unverified`), `SOM/CC/CI/FI-CA`, `Preliminary Keyword Evidence` | Guarantees mandatory product qualifications remain legible across exhibition floors. |
| **Exhibition Captions** | `36–44 px` (`DM Sans` SemiBold) | Bottom `110 px` zone (`REVCLYRA_SILENT_STORYBOARD.md`) | High contrast `#FFFFFF` on `#092426` scrim or `#073B3A` on `#F7F6F2` scrim. |

---

## 3. Product-Interface Framing Rules

1. **Full Workspace Only for Orientation (`S02-SH02`):** Limit full-window framing to one `4.0 s` silhouette/establishing beat—never shrink full browser screens for reading workflows.
2. **Aggressive Cropping (`S03`, `S04`, `S05`, `S08`):** Crop UI modules (`ChatInput`, `ChatMessage`, `CitationModal`, `ModeToggle`, `ShareModal`, `KnowledgeHubView`) to `65–75%` of frame width on clean `#092426` or `#F7F6F2` studio stages, removing browser tabs, bookmarks, and unrelated navigation.
3. **Controlled 2.5D Depth:** Use subtle `<= 8–10°` card tilts during transitions (`S01-SH02`, `S07-SH01`), flattening cleanly to `0°` whenever the viewer reads chat text or citations (`S03-SH02`, `S04-SH02`, `S04-SH03`).
4. **Axial Drift Over Hard Static Frames:** During `2.5–4.0 s` UI reading holds, maintain a whisper-quiet `1.5–2.5%` axial dolly drift (except `S10-SH03` final brand hold, which locks `100%` still).
