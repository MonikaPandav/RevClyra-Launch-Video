# Task Title
RevClyra Remotion Implementation — Phase 12 (Scene 06): SAP BRIM Knowledge Domains (`S06`)

> **SIGNATURE MULTICOLOR COLOR OVERRIDE (Owner-confirmed 2026-11-25):** Color values in this document (Deep Teal `#073B3A`/`#092426`, Vibrant Orange `#FF6238`, Soft Mint `#9AC8B2`, Warm Pearl `#F7F6F2` and related tints) are **superseded** for the film by `02_Brand_Identity/REVCLYRA_SIGNATURE_MULTICOLOR_VIDEO_OVERRIDE.md` / `REVCLYRA_SIGNATURE_MULTICOLOR_TOKENS.json`.
> **S06 color mapping:** Off-white canvas; SOM `#C9B8FA`, CC `#C9E96D`, CI `#FFB88B`, FI-CA `#A9D7FA`, ink foregrounds; `obj.deepTealAnchor` keeps its ID but renders ink `#232323`. SH03 transitions (T-06) to graphite.
> Timing, frames, shot/object IDs, motion, layout, copy and claim qualifications in this document remain authoritative and unchanged. Never recolor the official logo or authentic captures.

## Objective
Implement `Scene06BrimDomains.tsx` (`S06`, Act IV, master frames `1710–2009`, local frames `0–299`, `10.0 s @ 30 fps`, shots `S06-SH01..03`, beats `B-11..12`) unfolding **Subscription Order Management (`SOM`)**, **Convergent Charging (`CC`)**, **Convergent Invoicing (`CI`)**, and **Contract Accounting (`FI-CA`)** using staged domain SVGs, before flowing along orthogonal convergence paths into `T-06`.

## Strict Scope
Modify only `S06` scene code inside `11_Remotion/src/`. Uses staged `AST-GFX-003..006` SVGs and staged `SIL OFL 1.1` fonts (note `DEC-01` style/multicolor approval remains pending).

## Exclusions
- Do **not** abbreviate or misspell SAP BRIM module names, blindly replace `SAP BRIM` with `RevClyra`, or imply automated SAP ERP billing execution.

## Mandatory Engineering Rules
- Use exact module SVGs (`module_som_card.svg`, `module_cc_card.svg`, `module_ci_card.svg`, `module_fica_card.svg`) and Signature Multicolor accents (`#C9B8FA`, `#C9E96D`, `#FFB88B`, `#A9D7FA`) as proposed domain tokens.
- Keep `prim.stagger` uniform across all 4 cards (`f1804–1822` master -> `local 94–112`) and smooth lateral glide (`cam.lateralGlide`) out into `T-06`.

## Inspect
- `06_Storyboard/REVCLYRA_MASTER_STORYBOARD.md` (`S06`) & `02_Brand_Identity/REVCLYRA_COLOR_SYSTEM.md`
- `07_Animation_Specifications/REVCLYRA_SCENE_ANIMATION_SPECS/S06_BRIM_DOMAINS.md`
- `08_Assets/REVCLYRA_SCENE_ASSET_MAPPING.md` (`S06-SH01..03`)
- `01_Product_Research/REVCLYRA_PRODUCT_CLAIMS_REGISTER.md`

## Identify Minimum Changes
Create `11_Remotion/src/scenes/Scene06BrimDomains.tsx` + `BrimDomainCards`, and register `S06` (`dur: 300`).

## Implement
Build `S06-SH01` (`local 0–89`: `T-05` arrival on `obj.deepTealAnchor` + Act IV headline), `S06-SH02` (`90–209`: staggered 4 SAP BRIM module cards with legible full module titles + hold), and `S06-SH03` (`210–299`: `prim.pathReveal` orthogonal paths + lateral glide into `T-06`).

## Verify
Render stills at `localFrame = 0, 94, 150, 250, 299` plus preview; confirm legible module names + contrast on Warm Pearl `#F7F6F2`, zero clipped strokes during `cam.lateralGlide`, and exact `300`-frame count.

## Final Report
Report rendered stills, staged SVG usage (`AST-GFX-003..006`), `DEC-01` pending palette approval note, and verification results.

## Explicit Stop Condition
**STOP immediately after `S06` verification.** Await Owner approval before `08_SCENE_07.md`.
