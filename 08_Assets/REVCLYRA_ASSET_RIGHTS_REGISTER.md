# RevClyra — Asset Rights, Licensing & Privacy Register

**Purpose:** Record copyright, font licenses, trademark clearances, privacy status, and quarantined/rejected materials for all production assets.

---

## 1. Cleared & Staged Licenses (`08_Assets/Fonts/Licenses/`)

| Item | License | Source Proof | Redistribution / Video Embedding Rules |
|---|---|---|---|
| **Manrope** (`AST-FNT-001A/B`) | **SIL Open Font License 1.1** | `manrope-OFL.txt` (`4,387 B`) | Commercial video rendering & bundling permitted; retain `manrope-OFL.txt` notice. |
| **DM Sans** (`AST-FNT-002A..D`) | **SIL Open Font License 1.1** | `dmsans-OFL.txt` (`4,482 B`) & `@fontsource-variable/dm-sans v5.3.0` | Commercial video rendering & bundling permitted; retain `dmsans-OFL.txt` notice. |
| **JetBrains Mono** (`AST-FNT-003A/B`) | **SIL Open Font License 1.1** | `jetbrainsmono-OFL.txt` (`4,399 B`) | Commercial video rendering & bundling permitted; retain `jetbrainsmono-OFL.txt` notice. |
| **Lucide Icons** (Optional Ref) | **ISC License** | `lucide-react-ISC-LICENSE.txt` (`3,208 B`) | Commercial use permitted if ISC copyright/permission notice preserved. |
| **Original Phase 8 SVGs** (`AST-GFX-001..015`) | Project-Authored | Authored inside workspace | 100% original geometry using proposed RevClyra design tokens; zero NIVO assets. |
| **SAP 72** *(If ever added later)* | **Apache License 2.0** | `SAP_BRIM_Ai/.../fonts/NOTICE.txt` | Must preserve `NOTICE.txt` and `LICENSE.txt` if used. |

---

## 2. Pending Trademark, Brand & Corpus Clearances

1. **RevClyra Name, `RC` Mark & Master Vectors:** Public-use broadcast ownership & official `.svg`/`.ai`/`.eps` delivery pending from brand owner.
2. **SAP & SAP BRIM Trademarks:** Domain terminology (`SAP BRIM`, `SOM`, `CC`, `CI`, `FI-CA`) requires standard legal/brand attribution review; do **not** imply SAP endorsement or use SAP corporate logos without written authorization.
3. **Sample SAP BRIM Demo Corpus:** Do **not** use `SAP_BRIM_Ai/knowledge_base/documents/*.pdf` or Desktop `doc.zip` PDFs until licensing clearance is confirmed; use synthetic/explicitly licensed documentation only.
4. **Live Product Captures:** Publication sign-off required after synthetic capture & PII scrub in `Product_Captures/Approved/`.

---

## 3. Privacy & Quarantine Status

- **Zero PII / Credentials:** Verified zero `.env` values, passwords, JWTs, activation codes, real emails, or customer documents exist in `08_Assets/`.
- **Rejected / Quarantined Assets:** Legacy `Clyptus.AI` logos, 8 legacy landing `.webp` files, Phase 0's missing 43 spec screenshots, unlicensed PDFs, and `NIVO` reference frames are explicitly barred from `Approved/` production use.
