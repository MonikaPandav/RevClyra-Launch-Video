# RevClyra — Camera Movement & Depth Specification

> **SIGNATURE MULTICOLOR COLOR OVERRIDE (Owner-confirmed 2026-11-25):** Color values in this document (Deep Teal `#073B3A`/`#092426`, Vibrant Orange `#FF6238`, Soft Mint `#9AC8B2`, Warm Pearl `#F7F6F2` and related tints) are **superseded** for the film by `02_Brand_Identity/REVCLYRA_SIGNATURE_MULTICOLOR_VIDEO_OVERRIDE.md` / `REVCLYRA_SIGNATURE_MULTICOLOR_TOKENS.json`.
> Timing, frames, shot/object IDs, motion, layout, copy and claim qualifications in this document remain authoritative and unchanged. Never recolor the official logo or authentic captures.

**Composition:** `1920 × 1080` | **Master Range:** `0–3599` | **Rule:** Never repeat identical camera motions consecutively; always flatten 2.5D tilts (`<= 12°`) to `0°` prior to reading holds.

---

## 1. Camera Movement Library (`9` Standard Behaviors)

| Camera ID | Behavior | Scale Range | Pivot / Focal Target | Perspective (`deg`) | Reading-State Rule |
|---|---|---|---|---|---|
| `cam.wideEstablish` | Static or `<= 1.5%` drift | `1.00 -> 1.015` | Center `(960, 540)` | `0°` | Safe for opening/closing statements. |
| `cam.axialPush` | Motivated dolly-in | `1.00 -> 1.25` | Target UI control `(x, y)` | `0°` | Settles `>= 12 f` before typing/reading begins. |
| `cam.axialPull` | Context-revealing pull-back | `1.25 -> 1.00` | Center `(960, 540)` | `0°` | Reveals Hub grid or surrounding architecture. |
| `cam.lateralGlide` | Controlled horizontal track | `1.00` (`dx: ±120 px`) | Mid-axis `(960, 540)` | `0°` | Used for `S06 -> S07` module path handoff. |
| `cam.macroCloseUp` | Tight UI hero framing (`>= 75%` width) | `1.15 -> 1.32` | Composer/Button center | `0°` | Requires vector UI or `>= 1080p` sharp capture. |
| `cam.parallaxLayer` | Multi-plane depth drift (`L04` vs `L06`) | `1.00` (`L04` `0.6x` speed) | Center `(960, 540)` | `0°` | Used gently in `S01-SH02` doc stack. |
| `cam.tilt25D` | Controlled spatial plane tilt | `0.95 -> 1.00` | Plane center | `rotateX: 6–10°`, `rotateY: -6..+6°` | **Strictly `< 12°`** (`S01-SH02`, `S07-SH01..02`). |
| `cam.depthFlatten` | Restore flat plane for reading | `1.00` | Active card center | `8° -> 0°` | Completes before `2.5–4.0 s` reading hold. |
| `cam.lockedFinale` | Zero-motion brand composition | `1.00` (fixed) | Lockup center `(960, 540)` | `0°` | **Mandatory `0%` motion across `f3450–3599`.** |

---

## 2. Scene-by-Scene Camera Schedule (`0–3599`)

| Scene | Master Frames | Camera Sequence & Start/End Values | Focal Target & Constraint |
|---|---:|---|---|
| **S01** | `0–359` | `cam.wideEstablish` (`f0–119`, `scale 1.0->1.015`) -> `cam.parallaxLayer` + `8°` doc tilt (`f120–239`) -> lateral diagonal track (`f240–359`) | Hero text left; docs right (`<= 8°` tilt). |
| **S02** | `360–749` | `cam.wideEstablish` (`f360–599`, `1.0`) -> `cam.axialPush` (`f600–749`, `1.0 -> 1.20` pivoted `(960, 480)`) | Brand mark -> workspace -> isolated Composer. |
| **S03** | `750–989` | `cam.macroCloseUp` (`f750–929`, `1.20 -> 1.28` pivoted `(960, 440)`) -> static micro-lock on Submit (`f930–989`) | Input line & `#FF6238` Send button (`0°` flat). |
| **S04** | `990–1439` | Counter-pan `dy: -36 px` (`f990–1030`) -> **steady `1.5%` linear drift (`f1090–1209`)** -> gentle pull-back `1.22 -> 1.04` (`f1210–1439`) | Answer excerpt & citations flat at `0°`. |
| **S05** | `1440–1709` | Mode pill push (`1.04 -> 1.15`, `f1440–1500`) -> `cam.axialPull` (`1.15 -> 1.0`, `f1500–1709`) | Mode Toggle -> balanced 2-card split (`0°`). |
| **S06** | `1710–2009` | Wide centered (`1.0`, `f1710–1919`) -> `cam.lateralGlide` right (`dx: 0 -> -140 px`, `f1920–2009`) | Anchor -> 4 BRIM module cards -> convergence paths. |
| **S07** | `2010–2459` | `cam.tilt25D` (`rotateX: 8°, rotateY: -5°`, `f2010–2349`) -> `cam.depthFlatten` (`8° -> 0°`, `f2350–2375`) for Admin/Folder readability | Architectural layers -> flat crisp folder badge. |
| **S08** | `2460–2909` | Tight UI (`1.12`, `f2460–2589`) -> `cam.axialPull` (`1.12 -> 1.0`, `f2590–2749`) -> gentle `1.0 -> 1.05` push on teammate review (`f2750–2909`) | Share button -> Org Knowledge Hub grid (`0°`). |
| **S09** | `2910–3149` | `cam.axialPull` (`1.05 -> 0.98`, `f2910–3079`) -> upward vertical lift (`dy: +60 px`, `f3080–3149`) | Card triad -> collective headline -> horizon arc. |
| **S10** | `3150–3599` | Centered `1.0` (`f3150–3449`) -> **`cam.lockedFinale` (`f3450–3599`, `0` delta)** | Official RevClyra lockup & exact tagline (`0°`). |
