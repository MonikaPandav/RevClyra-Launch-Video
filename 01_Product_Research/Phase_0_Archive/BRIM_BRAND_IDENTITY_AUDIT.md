# BRIM / Clyptus.AI Brand Identity Audit

Audit date: 2026-11-25  
Evidence: frontend source, local assets and font notices. This records the existing product look; it does not propose cinematic styling.

## Product name and logo

- The root README title and frontend assets identify the application as **Clyptus.AI** (`README.md` line 1; `frontend/src/assets/clyptusap-logo.png`, `clyptusap-logo-darktext.png`, `clyptusap-icon.png`). BRIM is the SAP product domain; confirm whether the launch film should name the product “Clyptus.AI”, “BRIM”, or both.
- Logo variants: orange mark/wordmark on transparent or light background, dark-text wordmark variant, and icon. Approximate dimensions: `clyptusap-logo.png` 1024×648; `clyptusap-logo-darktext.png` 1024×648; `clyptusap-icon.png` 648×648. `company-logo.png` duplicates the same dimensions and file size as `clyptusap-logo.png` in this checkout.
- `BrandLogo.tsx` and `index.css` include a masked glint animation for the site logo (CSS around lines 24–30). This is existing UI behavior, not approval for a film logo reveal.
- Asset ownership, trademark status and logo usage rights are not documented in the inspected frontend files; product-owner/brand-owner approval is pending.

## Colors

Canonical palette is explicitly documented in `frontend/src/index.css` (root custom properties around lines 7–12) and `frontend/tailwind.config.js` (brand ramp at lines 1–14).

| Role | HEX / value | Source |
|---|---|---|
| Core orange | `#FF6600` | `index.css` `--orange`; Tailwind brand 500 |
| Orange hover / highlight | `#FF8A38` | `index.css`; Tailwind 400 |
| Deep orange | `#D95700` | `--orange-dark`; Tailwind 600 |
| Orange text on light | `#B34700` | `--orange-text`; Tailwind 700 |
| Pale orange surfaces | `#FFF4EB`, `#FFE6D1`, `#FFC9A1`, `#FFA766` | Tailwind 50–300; `index.css` tokens |
| Orange dark ramp | `#8C3800`, `#662900`, `#3D1900` | Tailwind 800–950 |
| Light canvas / white / raised | `#F8FAFC`, `#FFFFFF`, `#F1F5F9` | `index.css` `--paper`, `--surface`, `--raised` |
| Ink / body text / muted / faint / border | `#0F172A`, `#334155`, `#64748B`, `#94A3B8`, `#E2E8F0` | `index.css` root tokens |
| Dark canvas / surface / raised / line | `#000000`, `#0A0A0E`, `#12121A`, `#1C1C24` | `.dark` token override in `index.css` around line 663 |
| Orange-on-orange button text | `#0F172A` | `--on-orange`; source comment records contrast intent |

The palette is mainly orange with white, charcoal and slate neutrals. Admin and chat components contain local overrides and explicit colors. A campaign palette should not be inferred from only one page; no palette was selected for cinematic production.

## Typography

- Global root CSS specifies `DM Sans`, with sans-serif fallback (`frontend/src/index.css` line 7). Tailwind config specifies sans stack DM Sans / Inter / system-ui, display Manrope, and monospace JetBrains Mono (`frontend/tailwind.config.js` around lines 39–44).
- Local `SAP 72` regular, semibold, and bold WOFF2 files are registered via `@font-face` (`index.css` lines 4–6), but the global root family is DM Sans; registration alone does not prove that SAP 72 is used across the UI.
- `frontend/src/assets/fonts/NOTICE.txt` identifies SAP 72 files as sourced from SAP theming-base-content and says Apache License 2.0; accompanying `LICENSE.txt` contains Apache 2.0 terms. Preserve notices if redistributing these font files. Confirm separate web font availability/rights for DM Sans, Inter, Manrope and JetBrains Mono before embedding in a video project.

## Components and design conventions

- Public landing content uses a centered max-width layout and spacious sections (`index.css` `.section-wrap`, `.section`); widths vary in component-level rules.
- Buttons generally use 8px/7px radius and 46px/38px heights for public styles (`index.css` `.button`, `.button-small`). Org controls use 8–14px radii (`organisation.css`). Admin shell has its own design system (`components/admin/shell/admin-shell.css`); no single global spacing scale was verified.
- Lucide icon components are used; `lucide-react` is a dependency (`frontend/package.json`).
- Light and dark themes are supported using a class-based dark mode (`tailwind.config.js` `darkMode: 'class'`; `index.css` `.dark` tokens; `useAppearance.ts`).
- Existing motion includes Framer Motion on landing and welcome screens, CSS transitions, a brand-glint animation, modal entrance and organization spinner/skeleton animations (`LandingPage.tsx`, `WelcomeScreen.tsx`, `index.css`, `organisation.css`). Reduced-motion coverage and whole-app motion consistency were not reviewed.

## Visual assets and rights

Asset paths, formats, sizes and licensing status are detailed in `BRIM_ASSET_INVENTORY.md`. The repository includes logos, favicon/icons, a small hero PNG, UI screenshots and SAP 72 fonts. No product demo recording or approved launch media library was found in the inspected frontend assets. Source presence does not establish commercial rights. Obtain explicit approval for logo, product name, fonts, screenshots and any third-party SAP marks before public release.

## Pending approvals

- Confirm Clyptus.AI vs BRIM naming and the product's legal/brand owner.
- Approve logo variant and use of SAP-associated wording/marks.
- Confirm rights to use all fonts in Remotion renders and final distribution.
- Approve a cinematic treatment only after reference-film analysis; no final campaign color grading, type treatment or logo reveal is selected here.


