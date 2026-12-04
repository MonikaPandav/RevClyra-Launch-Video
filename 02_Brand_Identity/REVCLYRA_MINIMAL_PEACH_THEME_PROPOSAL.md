# RevClyra — Proposed Minimal Premium Peach Theme Specification

**Document Status:** `PROPOSED_SPECIFICATION_ONLY` *(Not applied to `11_Remotion/src/data/theme.ts` or `REVCLYRA_SIGNATURE_MULTICOLOR_TOKENS.json`; awaiting owner review and representative frame approval before any global visual theme change.)*  
**Date:** 2026-11-28  
**Phase:** Phase 14C (Theme Preparation)  
**Primary Application Reference (Read-Only):** `D:\Clyptus\BRIM_Deployment-\frontend\src\index.css` & `D:\Clyptus\BRIM_Deployment-\frontend\src\styles\admin-shell.css` (commit `6a6c48b`, `main`)

---

## 1. Purpose & Alignment with Latest Frontend Reference

Recent product updates in `D:\Clyptus\BRIM_Deployment-` introduced a light, clean editorial workspace built around white surfaces, soft light-neutral navigation, restrained warm peach washes, and intentional orange primary actions (`#FF6600`) paired with high-contrast dark charcoal ink (`#0F172A`, `6.1:1` on `#FF6600`).

This proposal defines a **Minimal Premium Peach** film palette for future global harmonization **without** modifying any existing Phase 10/12/14 **Signature Multicolor** tokens or rendered scene frames during Phase 14C.

---

## 2. Core Palette Specification (Proposed Tokens)

| Role | Proposed Hex | Reference Origin (`BRIM_Deployment-`) | Contrast & Usage Rule |
| :--- | :--- | :--- | :--- |
| **Pure White Canvas / Cards** | `#FFFFFF` | Main workspace surface (`index.css`) | Primary card & hero workspace surface (>= 60% of frame) |
| **Warm Ivory Background** | `#FFFBF7` | Warm editorial harmonization of `#F9F9F9` | Primary bright film canvas (replaces cool gray where warmth is desired) |
| **Light Neutral Sidebar / Chrome** | `#F9F9F9` | `.app-sidebar` (`index.css:308`) | Restrained sidebar / panel container surface |
| **Soft Peach Surface / Highlight** | `#FFF4EB` | `--orange-soft` (`index.css:11`) | Restrained background halo, selected row tint, subtle wash |
| **Warm Peach Border / Accent Tint** | `#FFE6D1` | Derived soft peach tint | Secondary highlight & warm card divider |
| **Peach Rim / Active Glow Border** | `#FFC9A1` | Workflow node highlight (`index.css:127`) | Hover / active frame edge |
| **Intentional Action Orange** | `#FF6600` | `--orange` (`index.css:11`) | Primary CTA buttons, send/share triggers, active cursor pulse only |
| **Deep Action Orange** | `#D95700` | `--orange-dark` (`index.css:11`) | Pressed / active CTA state |
| **Editorial Orange Index Ink** | `#B34700` | `--orange-text` (`index.css:11`) | Small eyebrow / section index numerals on white (`> 5.0:1` AA) |
| **Primary Charcoal Ink** | `#0F172A` | `--on-orange` / main dark ink | Primary headlines & text on `#FFFFFF`, `#FFFBF7`, `#FFF4EB`, and **`#FF6600` (`6.1:1`)** |
| **Secondary Slate Ink** | `#1E293B` | Secondary readable copy | Supporting subtitles & UI excerpts on light/peach surfaces |
| **Hairline Border** | `#E5E5E5` / `#E6EBF3` | Sidebar & topbar borders (`index.css:308,394`) | Crisp 1px–1.5px window and card borders |

### Contrast Guardrail (Mandatory)
- **Never place `#FFFFFF` white text on `#FF6600` orange** (`2.9:1` fails WCAG AA; matches explicit rule in `D:\Clyptus\BRIM_Deployment-\frontend\src\index.css:35`). Always use `#0F172A` charcoal ink on `#FF6600` (`6.1:1`).
- Keep **soft peach washes (`#FFF4EB`) restrained** (`<= 30–35%` visual weight) so white/ivory remains crisp and editorial rather than pastel-heavy.

---

## 3. Functional Accent Retention (Strict Scope)

Where scenes require clear semantic differentiation between product behaviors or BRIM domains, retain existing functional accents sparingly:

1. **Lavender (`#B59CFF` / `#F3F0FF`):** Retained exclusively for **Scholar / RAG Pipeline** reasoning & **SOM** domain differentiation so Scholar remains visually distinct from primary orange CTA controls.
2. **Lime (`#D5F24E` / `#F2FCD0`):** Retained exclusively for **Supporting Citation / Evidence** highlights and **CC** domain badges. **Never** applied to `Sprint` or `Model-Only (Unverified)`.
3. **Sky (`#6DB3F8` / `#EAF4FF`):** Retained exclusively for informational retrieval/grounding checks (`Grounding check aids verification`, `Members of your organisation`) and **CI** domain differentiation.
4. **Neutral Cool Slate (`#F1F5F9` bg / `#334155` fg / `#CBD5E1` border):** Mandatory permanent treatment for **`Model-Only (Unverified)`** qualification badges (`DEC-15`) across all themes.

---

## 4. Scene Mapping Preview (For Future Approval Only)

| Scene Range | Proposed Treatment Under Minimal Peach |
| :--- | :--- |
| **S01** *(Problem Complexity)* | Warm ivory (`#FFFBF7`) editorial canvas with restrained `#E5E5E5` document chaos planes and dark `#0F172A` type |
| **S02–S03** *(Brand Reveal & Question)* | Pure white (`#FFFFFF`) / soft peach (`#FFF4EB`) workspace shell, `#F9F9F9` sidebar rail, intentional `#FF6600` send/action CTA, lavender Scholar chip |
| **S04** *(Scholar Intelligence)* | Clean white workspace with `#FFF4EB` ambient halo, lavender reasoning indicator, lime/sky citation slots |
| **S05** *(Scholar vs. Sprint)* | Clear functional split: lavender Scholar vs. neutral/lime Sprint with mandatory neutral `Model-Only (Unverified)` badge |
| **S06** *(BRIM Domains)* | White editorial canvas with functional SOM / CC / CI / FI-CA lane accents |
| **S07** *(Architecture & Admin)* | Either dark graphite studio contrast (`#19191D`) OR light admin shell (`#FFFFFF` + `#F9F9F9` sidebar + `#FF6600` upload action, matching `AdminBrimPage` / `DocumentManagementPage`) — requires owner choice before implementation |
| **S08–S09** *(Knowledge Hub & Convergence)* | Soft peach `#FFF4EB` / warm ivory `#FFFBF7` with `#FF6600` Share CTA (`#0F172A` ink) |
| **S10** *(Finale)* | Pure white `#FFFFFF` / `#FFFBF7` canvas with authentic approved **RevClyra** brand artwork and tagline `"Revenue intelligence, made clear."` |

---

## 5. Implementation Gate

This specification **does not alter** `11_Remotion/src/data/theme.ts` or `02_Brand_Identity/REVCLYRA_SIGNATURE_MULTICOLOR_TOKENS.json`. Transitioning any scene to **Minimal Premium Peach** requires:
1. Explicit owner sign-off on this specification (`DEC-16`).
2. Representative static frame mockups across S02, S03, S07, S08, and S10 reviewed before modifying Remotion theme tokens.
