# RevClyra Launch Film — Claude Code Entry Point (`START_HERE.md`)

**Role Handoff:** Antigravity *(Pre-Production Phases 1–10)* → **Claude Code** *(Post-Handover Remotion Implementation Phases 11–16)*  
**Handover Status:** **PRE-PRODUCTION COMPLETE — AWAITING EXPLICIT OWNER HANDOVER AUTHORIZATION & GATE CHECK**  
**Product:** **RevClyra** — *"Revenue intelligence, made clear."* | **Domain:** SAP BRIM (`SOM`, `CC`, `CI`, `FI-CA`)  
**Provisional Master Spec:** `1920 × 1080` (`16:9`) | `30 fps` | `120.0 s` | `3,600` frames (`0–3599`) | `6` Acts | `10` Scenes | `32` Shots | `18` Beats | `9` Transitions

> **CRITICAL GATE NOTICE BEFORE WRITING CODE:**  
> 1. **Do NOT begin Phase 11** until the Product Owner explicitly authorizes Claude Code implementation (choosing **Gate A Placeholder Foundation Mode** or **Full Cleared Mode**).  
> 2. **Gate B (Final Scenes) & Gate C (Public Release) are currently BLOCKED:** Official vector **RevClyra** logos (`AST-MIS-LOGO-01..03`), live isolated demo captures (`AST-MIS-UI-*`, `0 / 6` captured), audio recordings/licenses (`09_Audio/` media empty), and formal owner sign-offs remain outstanding (`Phase 8: PARTIAL COMPLETION`).  
> 3. Never fabricate UI answers, citations, product metrics, vector RevClyra logos, audio files, or runtime verification claims.

---

## 1. Mandatory Reading Order Before Touching `11_Remotion/`

Read strictly in this order using workspace-relative paths:
1. `AGENTS.md` — Permanent safety, repository isolation, evidence-tier, and privacy rules.
1a. `02_Brand_Identity/REVCLYRA_SIGNATURE_MULTICOLOR_VIDEO_OVERRIDE.md` & `02_Brand_Identity/REVCLYRA_SIGNATURE_MULTICOLOR_TOKENS.json` — **Owner-confirmed Signature Multicolor film color override (2026-11-25); governs every color value.**
2. `10_Claude_Handover/REVCLYRA_HANDOVER_READINESS.md` — Exact status of **Gate A**, **Gate B**, and **Gate C**.
3. `10_Claude_Handover/REVCLYRA_SOURCE_OF_TRUTH.md` — Authoritative documents vs. superseded historical docs.
4. `10_Claude_Handover/REVCLYRA_PRODUCTION_LOCK.json` — Machine-readable proposed specs, gates, and dependencies.
5. `10_Claude_Handover/REVCLYRA_MASTER_HANDOVER.md` — Consolidated creative, narrative, brand, visual, and audio foundation.
6. `10_Claude_Handover/REVCLYRA_TECHNICAL_ARCHITECTURE.md` & `10_Claude_Handover/REVCLYRA_COMPONENT_REGISTRY.md` — Required `11_Remotion/` TypeScript/React architecture & shared primitives.
7. `10_Claude_Handover/REVCLYRA_ASSET_DEPENDENCIES.md` & `08_Assets/REVCLYRA_ASSET_MANIFEST.json` — Cleared vs. missing assets (`SHA-256` verified).
8. `10_Claude_Handover/REVCLYRA_IMPLEMENTATION_SEQUENCE.md` — Strict Phase `11` → `16` step-by-step gates.
9. `10_Claude_Handover/Claude_Prompts/00_INITIAL_CONTEXT.md` → execute prompts sequentially only upon explicit approval.

---

## 2. Immediate First Task (Only When Authorized)

- **Only after owner authorization:** Execute `10_Claude_Handover/Claude_Prompts/00_INITIAL_CONTEXT.md`, followed by `01_REMOTION_FOUNDATION.md` (`Phase 11`) to scaffold `11_Remotion/`, configure central JSON/token loading, motion primitives, and register the `3,600`-frame composition—**without** implementing all 10 scenes at once or silently promoting placeholder assets to final.

---

## 3. Non-Negotiable Restrictions

- **Zero Source Repo Touching:** Never modify `SAP_BRIM_Ai` checkouts, databases, `.env`, or Git state. Never copy the application repository into the launch workspace.
- **Zero Proprietary Copying:** Never extract/copy video frames, music, waveforms, or proprietary creative motifs from `03_Reference_Analysis/*.mp4` (NIVO benchmark).
- **Evidence Integrity:** Keep `Sprint` explicitly labeled **`Model-Only (Unverified)`** and BRIM folder views labeled **`Preliminary Keyword Topic Evidence`**.
- **Deterministic Rendering Only:** Pure frame functions (`useCurrentFrame()` / `interpolate()`), zero wall-clock timers, zero CSS animations, zero unseeded randomness, and static `0%` motion across `f3450–3599`.
- **Dual Delivery Parity:** Build support for both the **Main Audio Film** and a **truly silent** Exhibition Master (no audio track / omitted stream—`0 dB` gain is **not** silence).
