# RevClyra — Signature Multicolor Video Color Override

**Version:** `2.0.0` | **Status:** **OWNER-CONFIRMED FILM COLOR OVERRIDE** (Product Owner written direction, 2026-11-25)
**Machine-readable tokens:** `02_Brand_Identity/REVCLYRA_SIGNATURE_MULTICOLOR_TOKENS.json` (the only color source for the film)
**Product:** RevClyra — *"Revenue intelligence, made clear."* (unchanged)

---

## 1. Owner Decision

The original **Signature Multicolor** identity is the final primary visual direction for the RevClyra launch film. The Deep Teal / Vibrant Orange / Soft Mint / Warm Pearl dominant cinematic direction (Phase 3 proposal) is **superseded for the film environment**.

The film must read as **bright, expressive, premium, minimalist, modern and editorial**: roughly 50% neutral foundations, 50% signature color, with white/off-white dominating light environments and graphite used only for selective cinematic contrast.

### What does not change

| Item | Status |
|---|---|
| Product name, tagline | Unchanged |
| Official RevClyra logo artwork & colors | **Unchanged — never recolor, tint, filter or blend** |
| Narration (V2, 153 words), on-screen copy wording | Unchanged |
| 10 scenes, 32 shots, scene/shot IDs, 120 s / 3,600 frames | Unchanged |
| Motion primitives, easing curves, frame allocations, transitions T-01..T-09 | Unchanged (color semantics only) |
| Audio cue timing, holds HOLD-01..03 | Unchanged |
| Typography (Manrope / DM Sans / JetBrains Mono) | Unchanged (see §9) |
| Claim qualifications (`Model-Only (Unverified)`, `Preliminary Keyword Topic Evidence`, `Separate Team Action`) | Unchanged and mandatory |
| Phase 8 Partial Completion; Gate B / Gate C restrictions | Unchanged |

---

## 2. Core Palette (authoritative)

| Token | HEX | Role |
|---|---|---|
| Signature Lavender | `#C9B8FA` | Intelligence, AI, discovery |
| Citrus Lime | `#C9E96D` | Progress, transformation, purposeful reveals |
| Sunset Apricot | `#FFB88B` | Warmth, human connection, collaboration |
| Clear Sky Blue | `#A9D7FA` | Structured information, knowledge flow, evidence, clarity |
| Pure White | `#FFFFFF` | Negative space, product presentation |
| Signature Ink | `#232323` | High-contrast type, cinematic statements |

Extended scales (50/100/300/500/700), neutrals, the graphite dark environment and all seven gradients are recorded verbatim in the tokens JSON (`scales`, `neutral`, `dark`, `gradients`). One derived stage wash was added — `offWhiteSweep` (`#FCFCFD → #FFFFFF → #F6F2FF`) — composed only of owner-supplied values.

**Distribution guideline (artistic, not pixel-enforced):** white/off-white ~35%, ink/graphite ~15%, lavender ~15%, lime ~15%, apricot ~10%, sky ~10%.

---

## 3. Old → New Semantic Migration

No blind global HEX replacement was performed. Each legacy value was remapped by **role**:

| Legacy value (role) | New value (role) |
|---|---|
| `#F7F6F2` Warm Pearl — light canvas | `#FCFCFD` Off-white (`env.offWhiteClarity.canvas`) |
| `#073B3A` Deep Teal — light-mode primary text | `#232323` Signature Ink |
| `#073B3A` Deep Teal — hub/anchor fill (`obj.deepTealAnchor`) | `#232323` Signature Ink (object ID retained) |
| `#2D5453` / `#54706E` teal secondary / muted text | `#48484E` Graphite / `#66666D` Muted |
| `#092426` Cinematic Teal — dark canvas | `#19191D` Graphite canvas — **S07 only**; S02, S03, S04, S10 move to light environments |
| `#0E3235` / `#123C3F` dark elevated / card | `#232328` / `#29292F` |
| `#1E4D50` / `#2E6D6F` dark borders | `#414149` |
| `#FF6238` Vibrant Orange — send button | `#232323` ink button, `#FFFFFF` label |
| `#FF6238` — AI signal / cursor pulse | `#A18AE8` Lavender 500 |
| `#FF6238` — warm / collaboration signal | `#F28E55` Apricot 500 |
| `#B8320E` accessible orange text | `#A84920` Apricot 700 |
| `#9AC8B2` Soft Mint — knowledge/evidence lines | `#A9D7FA` / `#6DB7F0` Sky |
| `#9AC8B2` Soft Mint — AI rim | `#C9B8FA` Lavender |
| `#5B967B` / `#EEF6F2` grounded source match / surface | `#526A1C` on `#F7FBEA` (reference card) |
| `#CBE5D8` preliminary evidence badge | `#F0F8FF` bg / `#24669B` text |
| `#ECEBE4` / `#54706E` unverified badge | `#F5F5F7` bg / `#48484E` text (deliberately neutral) |
| Module tints `#EFE9FE #F0F9D2 #FFEADA #E5F3FE` | `#E9DFFF #E7F5C4 #FFE3CF #DCEEFF` |
| Module foreground `#073B3A` | `#232323` |

**Protected originals (never remapped):** the official logo (`AST-BRD-001`, future `AST-MIS-LOGO-01..03`), authentic product captures (`AST-MIS-UI-*`), Phase 0 archive, NIVO reference, and the preserved v1 SVG files.

**Stable object IDs kept for continuity:** `obj.s01.bgPearl` (now renders off-white) and `obj.deepTealAnchor` (now renders ink, still the T-05 shared anchor). Renaming them would break blueprint references; their names are historical only.

---

## 4. Cinematic Environments

| Environment token | Canvas / gradient | Text | Used in |
|---|---|---|---|
| `env.offWhiteClarity` | `#FCFCFD` + `offWhiteSweep` | Ink / Graphite | S01, S05, S06, S10 |
| `env.lavenderReveal` | `#F6F2FF` + `lavenderDream` | Ink | S02 |
| `env.lavenderSoft` | `#F6F2FF`, halo `#E9DFFF` | Ink | S03 |
| `env.productNeutral` | `#F5F5F7`, white product surface | Ink | S04 |
| `env.graphiteCinematic` | `#19191D` + `cinematicDark` | `#F5F5F7` / `#C4C4CD` | S07 |
| `env.apricotCollab` | `#FFF5EE` + `peachSunrise` (lighting wash) | Ink | S08 |
| `env.spectrumConvergence` | `#FCFCFD` + `signatureSpectrum` | Ink | S09 |

Dark is now **one scene of ten (S07, 15 s / 12.5%)**, replacing the previous five dark-led scenes.

---

## 5. Scene Color Mapping (S01–S10)

| Scene | Owner direction | Environment | Shot backgrounds (blueprint) |
|---|---|---|---|
| **S01** The Complexity | Bright off-white canvas, lavender + sky accents | `offWhiteClarity` | SH01–02 off-white; SH03 off-white → lavenderReveal (T-01 diagonal wipe) |
| **S02** Introducing RevClyra | Lavender-led reveal, white + ink contrast | `lavenderReveal` | SH01–03 lavenderReveal |
| **S03** The Question | Soft lavender surrounding a clean white chatbot interface | `lavenderSoft` | SH01–03 lavenderSoft |
| **S04** Intelligence in Action | White product surface; lavender AI, lime evidence, sky supporting info | `productNeutral` | SH01–04 productNeutral |
| **S05** Scholar and Sprint | Bright neutral canvas; lavender Scholar card, lime Sprint card | `offWhiteClarity` | SH01 productNeutral → offWhiteClarity (T-04); SH02–03 off-white |
| **S06** SAP BRIM Domains | SOM `#C9B8FA`, CC `#C9E96D`, CI `#FFB88B`, FI-CA `#A9D7FA` | `offWhiteClarity` | SH01–02 off-white; SH03 off-white → graphiteCinematic (T-06) |
| **S07** Behind the Intelligence | Selective graphite; lavender, lime, sky pathways | `graphiteCinematic` | SH01–04 graphite |
| **S08** Knowledge, Connected | Soft apricot + white, warm collaboration | `apricotCollab` | SH01–03 apricotCollab |
| **S09** Collective Understanding | Signature Spectrum gradient, multicolor convergence | `spectrumConvergence` | SH01–02 spectrum; SH03 spectrum → off-white (T-09 horizon arc) |
| **S10** The Clarity Moment | Bright off-white, controlled multicolor, unchanged logo | `offWhiteClarity` | SH01–03 off-white; **f3450–3599 static hold preserved** |

The blueprint now stores these as token references (`env.*`), never as duplicated HEX values. This resolves `DEC-10` (finale polarity) in favour of the light off-white finale.

---

## 6. Product Interface Direction (cinematic reconstructions only)

User message `#E9DFFF`/`#232323` · Assistant `#FFFFFF`/`#232323` · AI avatar `#C9B8FA` · Reference card `#F7FBEA`/`#526A1C` · Information card `#F0F8FF`/`#24669B` · Suggested prompts `#F5F5F7` · Important highlight `#FFF5EE` · Composer `#FFFFFF` with `#DADAE0` border · Send `#232323`/`#FFFFFF`.

**Authenticity rules:**
1. These tokens style **labelled reconstructions and Gate A placeholders only**.
2. Authentic captures are shown with their real colors — never recolored to match the film palette.
3. A reconstruction must never be presented as a capture. `<PlaceholderFrame />` keeps ink/white hazard framing (`[INTERNAL PLACEHOLDER — NOT FINAL]`), deliberately distinct from the brand palette.

**Qualification badges:**
- `Model-Only (Unverified)`: `#F5F5F7` / `#48484E` — **deliberately neutral**. It must never take lime or evidence styling.
- `Preliminary Keyword Topic Evidence`: `#F0F8FF` / `#24669B` (dark: `#243A50` / `#F5F5F7`).
- `Separate Team Action`: `#FFF5EE` / `#A84920`.

---

## 7. Contrast & Readability

All intended text pairs pass WCAG AA (≥ 4.5:1). Full ratios are in the tokens file under `contrastRules.verifiedPairs`. Key values:

- Ink on white: 15.7:1. Ink on lavender 300: 8.8:1. Ink on lime 300: 11.5:1.
- Reference card text: 5.8:1. Information card text: 5.7:1.
- Graphite-scene primary text: 16.1:1; secondary text: 10.1:1.

**Prohibited:**
- White text on any signature 300/500 fill. White on lavender 300 is 1.79:1 and fails.
- Signature 300 colors used as text on light backgrounds.
- Muted `#66666D` in the 110 px exhibition caption lane.

---

## 8. Claims-Integrity Watch Item (requires owner acknowledgement — `DEC-15`)

The owner mapping uses **lime for Sprint (S05)** and **lime for evidence highlights (S04)**. Because lime also signals "evidence/grounded" in S04, a viewer could read a lime Sprint card as evidence-backed.

**Mitigations now encoded:**
- The Sprint card may use lime as its card color, but its `Model-Only (Unverified)` badge stays neutral graphite-on-gray and is always visible.
- Sprint never receives reference-card, citation or grounding styling.

The owner may keep this as specified or choose an alternative. The mapping is implemented exactly as directed.

---

## 9. Open Brand Items (not decided by this override)

- **Typography:** Instrument Serif / Geist are **optional recommendations only** (`DEC-14`). The staged Manrope / DM Sans / JetBrains Mono system remains active.
- **Official vector logos** (`AST-MIS-LOGO-01..03`, `DEC-11`) are still missing. With the light finale, the **light-background lockup (`LOGO-01`)** becomes the primary required variant. The logo's own teal/orange/mint colors are preserved and will contrast against the lavender S02 stage; use a white/off-white plate there if legibility requires.

---

## 10. Graphics Revision Record

All 15 Phase 8 SVGs (`AST-GFX-001..015`) used superseded teal/mint/orange values and were re-issued as **v2** recolors with the same geometry. The v1 files remain on disk, unmodified, under `supersededAssets` in the manifest.

| Asset | v2 file | Change summary |
|---|---|---|
| GFX-001 | `Documents/doc_abstract_layer_v2.svg` | Ink/graphite lines, lavender tag, sky panel, lavender signal arc |
| GFX-002 | `Documents/knowledge_doc_card_v2.svg` | Graphite card, sky tag, lavender/lime chips |
| GFX-003..006 | `BRIM_Modules/module_*_card_v2.svg` | Domain fills kept; teal → ink; new 100-level tints |
| GFX-007 | `Architecture/knowledge_retrieval_plane_v2.svg` | Graphite plane, lavender/sky pathways |
| GFX-008 | `Architecture/grounding_check_plane_v2.svg` | Graphite plane, lime grounding, sky row |
| GFX-009 | `Architecture/citation_connection_paths_v2.svg` | Sky 500 + lime 500 paths, lavender origin (works light + dark) |
| GFX-010 | `Architecture/org_knowledge_connection_v2.svg` | Ink hub; lavender/apricot/sky paths and member cards |
| GFX-011 | `Shapes/diagonal_mask_45_v2.svg` | Lavender wipe, lavender 500 edge |
| GFX-012 | `Shapes/horizon_arc_geometry_v2.svg` | Signature Spectrum outer arc, lime 500 inner arc |
| GFX-013 | `Icons/revclyra_ui_icons_v2.svg` | Ink strokes; lavender/lime 700/apricot/sky accents |
| GFX-014 | `Backgrounds/light_offwhite_gradient_v2.svg` | Off-white sweep; scenes S01, S05, S06, S10 |
| GFX-015 | `Backgrounds/dark_ambient_graphite_glow_v2.svg` | Graphite radial with lavender-dark core; S07 only |

**Stale:** the preview sheet `AST-PRV-001` still shows v1 colors. Regenerate it before any visual review.

---

## 11. Implementation Rules for `11_Remotion/`

- `src/data/tokens.ts` loads **all color** from `REVCLYRA_SIGNATURE_MULTICOLOR_TOKENS.json`. Typography, spacing, radii and motion principles still come from `REVCLYRA_DESIGN_TOKENS.json`.
- Blueprint `background` / `color` values (`env.<name>`, `env.<name>.canvas`, `A -> B`) resolve through one central resolver. Scene files never hardcode HEX values.
- `<BackgroundStage>` implements the seven environments. `<TransitionLayer>` interpolates between environment tokens across the unchanged T-01..T-09 frame ranges.
- Environment changes at T-02 (lavenderReveal → lavenderSoft), T-03 (lavenderSoft → productNeutral), T-07 (graphite → apricotCollab) and T-08 (apricotCollab → spectrumConvergence) are not written into shot `background` fields. The original blueprint already handled T-07 this way. `<TransitionLayer>` carries these changes using each transition's existing `masterRange` (for example T-07 `2435–2480`).
