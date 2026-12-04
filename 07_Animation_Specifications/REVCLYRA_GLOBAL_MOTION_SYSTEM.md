# RevClyra — Global Motion System (`Intelligence with Composure`)

> **SIGNATURE MULTICOLOR COLOR OVERRIDE (Owner-confirmed 2026-11-25):** Color values in this document (Deep Teal `#073B3A`/`#092426`, Vibrant Orange `#FF6238`, Soft Mint `#9AC8B2`, Warm Pearl `#F7F6F2` and related tints) are **superseded** for the film by `02_Brand_Identity/REVCLYRA_SIGNATURE_MULTICOLOR_VIDEO_OVERRIDE.md` / `REVCLYRA_SIGNATURE_MULTICOLOR_TOKENS.json`.
> Timing, frames, shot/object IDs, motion, layout, copy and claim qualifications in this document remain authoritative and unchanged. Never recolor the official logo or authentic captures.

**Phase:** 7 — Frame-Level Animation Specifications  
**Status:** Proposed Technical Specification — Pending Owner Approval (Not Executable Remotion Code)  
**Master Composition:** `1920 × 1080` (`16:9`) | `30 fps` | `120.0 s` | `3,600 frames` (`0–3599` inclusive)

---

## 1. Motion Personality: *Intelligence with Composure*

- **Character:** Purposeful, precise, calm when information must be read, and decisively kinetic across structural chapter shifts.
- **Interval vs. Endpoint Convention:** A shot or animation occupying frames `[f0, f1]` has an occupied frame count of `(f1 - f0 + 1)` frames, while deterministic interpolation spans `[f_start, f_end]` where `f_end <= f1`. Motion **must settle cleanly** before reading holds begin (zero ongoing scale/position oscillation on readable text during holds).
- **Deterministic Rendering Rules (For Future Remotion Implementation):**
  - 100% frame-driven interpolation (`frame -> value`), **no** `Date.now()`, `requestAnimationFrame`, wall-clock timers, CSS `@keyframes`/`transition` timings, or unseeded randomness.
  - Preloaded local approved assets & fonts only (`delayRender` / font-ready gating before frame 0); zero external network requests during render.
  - Identical requested frame numbers must always produce bit-identical visual states.

---

## 2. Named Easing Library & Spring Policy

| Easing ID | Curve / Definition | Use Case | Overshoot Policy |
|---|---|---|---|
| `ease.entrance` | `cubic-bezier(0.22, 1.0, 0.36, 1.0)` | Headline entrances, UI card arrivals, citation drawer slides, logo element reveals. | `0%` overshoot; smooth settled deceleration. |
| `ease.transform` | `cubic-bezier(0.4, 0.0, 0.2, 1.0)` | Card expansions/contractions, mode-toggle morphs, camera push/pull moves, polarity transitions. | `0%` overshoot; balanced S-curve. |
| `ease.exit` | `cubic-bezier(0.4, 0.0, 1.0, 1.0)` | Outgoing card dismissals, headline exits prior to diagonal cuts. | Accelerates cleanly out of frame. |
| `ease.linear` | `linear(0, 1)` | Continuous subtle `1.5–2.5%` reading-hold camera drift, deterministic character typing/streaming, subtle cursor linear segments. | Constant velocity. |

### Optional Spring Motion Policy *(No Executable Code)*
Where tactile UI weight is desired (e.g., `ModeToggle` switch, `ShareModal` pop-in, module card dock), springs are **optional** and **strictly non-bouncy**:
- **Recommended Parameters:** `damping: 26–30`, `stiffness: 180–220`, `mass: 1.0`, `overshootClamping: true` (settles within `~18–24` frames with `0` elastic bounce). Never use under-damped springs (`damping < 20`).

---

## 3. Standard Duration Ranges (`30 fps`)

| Motion Category | Frame Range | Time Range | Rule / Constraint |
|---|---:|---:|---|
| **Typography Entrance** | `14–22 f` | `0.47–0.73 s` | Must finish `>= 45 f` (`1.5 s`) before exit on headlines. |
| **Typography Exit** | `10–16 f` | `0.33–0.53 s` | Faster than entrance; clean opacity + `<= 16 px` drift. |
| **Micro-Interactions / Cursor Click** | `6–12 f` | `0.20–0.40 s` | Scale dip `1.0 -> 0.96 -> 1.0` over `8 f`. |
| **Card Entrances** | `16–24 f` | `0.53–0.80 s` | Stagger multi-card grids by `4–6 f` per item. |
| **Card Transformations** | `20–30 f` | `0.67–1.00 s` | Expansion/contraction/docking using `ease.transform`. |
| **Mask / Diagonal Reveals** | `22–30 f` | `0.73–1.00 s` | Driven by `45°` cut or curved horizon arc. |
| **Scene Transitions** | `24–30 f` | `0.80–1.00 s` | Contained strictly inside the `3,600`-frame timeline. |
| **Camera Push-Ins / Pull-Backs** | `30–60 f` | `1.00–2.00 s` | Never repeat identical axial zooms back-to-back. |
| **Reading Holds (UI / Citations)** | `60–120 f` | `2.00–4.00 s` | Excerpt & card motion settled; max `<= 2%` drift (`ease.linear`). |
| **Logo Reveal (`S10-SH02`)** | `90–120 f` | `3.00–4.00 s` | Must settle completely **before master frame `3450`**. |
| **Final Steady Hold (`S10-SH03`)** | `150 f` | `5.00 s` | Master frames `3450–3599`; **`0%` camera or text motion**. |

---

## 4. Coordinate, Transform & 11-Layer Hierarchy System

- **Origin & Axes:** Top-left `(0, 0)` to bottom-right `(1920, 1080)`; `+X` right, `+Y` downward.
- **Anchor & Transform-Origin:** Center-anchor `(50%, 50%)` default for cards, logos, and headlines; top-left `(0%, 0%)` for expanding UI containers (`ChatInput -> AnswerPanel`); camera pivot at composition center `(960, 540)` unless targeting a specific UI focal point (`ModeToggle`, `SendButton`, `ShareButton`).
- **Units:** `scale` normalized (`1.0` = 100%), `rotation` in degrees (`deg`, temporary 2.5D `rotateX`/`rotateY` capped at `<= 12°` and flattened to `0°` before reading), `perspective: 1200 px`, `opacity` in `[0.0, 1.0]`.
- **Safe Area & Clipping:** Active title/UI safe zone `[96..1824, 72..1008]`; bottom `110 px` (`y = 970..1080`) reserved for silent-exhibition captions; `overflow: hidden` on masked containers only (`diagonalWipe`, `horizonArc`, `textMask`).

### Canonical 11-Layer Stack (`z-index` Order)
1. **L01 Background:** Solid/gradient studio canvas (`#F7F6F2` or `#092426`).
2. **L02 Ambient Lighting:** Soft radial teal bloom (`#144649`), subtle rim glows.
3. **L03 Environmental Graphics:** Diagonal seams, horizon arcs, subtle grid rules.
4. **L04 Back-Layer Objects:** Recessed depth cards (`S01`, `S07` planes).
5. **L05 Product Interfaces:** Cropped UI cards, Composer, Citations, Mode Toggle, Org Hub.
6. **L06 Foreground Objects:** Elevated modal drawers (`CitationModal`, `ShareModal`), module cards.
7. **L07 Headlines:** `Manrope` display titles (`64–150 px`).
8. **L08 Supporting Text:** `DM Sans` subheads, `JetBrains Mono` badges & mandatory qualifications.
9. **L09 Cursor:** Vector pointer (`28 × 32 px`) with soft ripple click ring.
10. **L10 Exhibition Captions:** Bottom `110 px` silent-exhibition scrimmed captions (`36–44 px`).
11. **L11 Brand Overlays:** Official RevClyra logo lockup & tagline (in `S02`, `S10`).
