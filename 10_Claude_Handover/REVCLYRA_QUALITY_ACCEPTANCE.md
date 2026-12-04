# RevClyra — Scene & Full-Film Quality Acceptance Criteria

**Inspection Standard:** TypeScript/Remotion compilation alone is **insufficient** to pass any scene or phase. Quality **must** be evaluated by rendering and visually inspecting representative PNG frames and MP4 previews.

---

## 1. Universal Requirements Across All `10` Scenes (`S01`–`S10`)

Every implemented scene must satisfy all `16` mandatory checks:
1. **Exact Master Frame Allocation:** Matches `REVCLYRA_PRODUCTION_LOCK.json` / `REVCLYRA_MASTER_TIMELINE.json` (`0–3599`).
2. **Exact Local Frame Allocation:** Scene starts cleanly at local frame `0` and ends cleanly at `durationFrames - 1`.
3. **Approved / Tracked Design Tokens:** Uses centralized `tokens.ts` (all color from `02_Brand_Identity/REVCLYRA_SIGNATURE_MULTICOLOR_TOKENS.json`; type/spacing from `REVCLYRA_DESIGN_TOKENS.json`) without ad-hoc hex overrides.
4. **Consistent Typography & Safe Margins:** `Manrope` / `DM Sans` / `JetBrains Mono` loaded via `delayRender()`; `96 px` horizontal margin, `72 px` top margin, bottom `110 px` clear for exhibition captions (`36–44 px`).
5. **Accurate Product Representation:** Zero invented capabilities; `Sprint` visibly carries **`Model-Only (Unverified)`** (`S05`); BRIM folders carry **`Preliminary Keyword Topic Evidence`** (`S07-SH04`); Hub sharing marks **`Separate Team Action`** (`S08`).
6. **Deterministic Rendering:** Re-rendering any frame twice in isolation yields pixel-identical PNG output (`0` clocks, CSS animations, or unseeded randomness).
7. **Stable Reading Holds:** Flat `0°` card angle during reading states (`prim.depthFlatten` completes before hold); `S04-SH02` protects uninterrupted `4.0 s` (`120 f`, `f1090–1209`) reading hold; `S10-SH03` holds `5.0 s` (`f3450–3599`) with **`0%` motion**.
8. **Proper Visual Hierarchy:** Foreground UI/headlines separate cleanly from muted backgrounds (`L01–L11` z-order intact).
9. **Appropriate Use of Color & Contrast:** WCAG legible text contrast across all seven Signature Multicolor environments (see `contrastRules` in the override tokens; never white text on signature 300/500 fills); Signature Multicolor is the primary film identity (owner override 2026-11-25) with white/off-white dominating light scenes and graphite limited to S07; official logo colors untouched.
10. **Zero Text Clipping:** Zero clipped descenders (`g, y, p, q`), truncated labels, or badge collisions at `1920 × 1080`.
11. **Zero Unwanted Empty Frames:** Continuous coverage across every frame (`0–3599`); zero black/blank flash frames at transition seams.
12. **Zero Accidental Motion Jumps:** Smooth `ease.*` curves across every entry/exit/camera pivot; no snap-jumps at shot cuts.
13. **No Missing Assets Disguised as Final:** Under Gate A placeholders, `<PlaceholderFrame />` banners must remain unmistakable (`[INTERNAL PLACEHOLDER — NOT FINAL]`).
14. **No Fabricated Product Behavior:** Zero synthetic citations (`CITE-01/02`), fake streaming latencies, or invented KPI counters.
15. **Zero Exposed PII / Secrets:** Zero real emails, tokens, `.env` strings, internal URLs, or real user names in any rendered crop.
16. **Zero Unlicensed Material:** Zero NIVO reference video frames/audio and zero unlicensed PDFs/brand marks.

---

## 2. Mandatory Representative Frame Checkpoints Per Scene

For **every** scene (`S01`–`S10`) in Phase 12, Claude Code must render and review still frames at these 5 checkpoints:
1. **Scene Beginning (`localFrame: 0` & `12`):** Verifies clean incoming state / zero dead frame.
2. **Principal Visual Moment:** Peak visual composition (e.g., `S01` staggered docs, `S03` typing/Send, `S05` dual mode split, `S06` 4 BRIM cards, `S07` layered architecture, `S08` Knowledge Hub grid, `S09` triad convergence).
3. **Key Reading State:** Verifies `0°` flat orientation, readable font scale, `>= 32 px` card padding, and unclipped compliance badges (especially `S04` `f1090`–`1209` mid-hold frame `f1150`, `S05-SH02`, `S07-SH04`).
4. **Scene Ending (`localFrame: durationFrames - 1`):** Confirms clean outgoing handoff before/during `T-01`..`T-09` (`S10`: steady frame `f3450` and `f3599` confirmed bit-identical).
5. **Transition Boundary Midpoints (`T-01`..`T-09` in Phase 13):** Verifies clean foreground ownership without z-fighting or muddy contrast dips.
