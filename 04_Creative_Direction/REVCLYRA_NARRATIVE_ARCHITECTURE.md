# RevClyra — Narrative Architecture & Provisional Pacing

**Phase:** 4 — Creative Direction (`High-Level Narrative Structure Only`)  
**Status:** Proposed Architecture — Pending Owner Review (Not a Final Scene Plan or Script)

---

## 1. Provisional Six-Act Narrative Structure

### Act I — THE COMPLEXITY *(Light Clarity `#F7F6F2`)*
- **Narrative Objective:** Establish the real operational challenge of **SAP BRIM**—interlocking Subscription Order Management (SOM), Convergent Charging (CC), Convergent Invoicing (CI), and Contract Accounting (FI-CA) spread across dense technical guides, SPRO paths, and siloed team answers.
- **Product Capability Shown:** Domain framing only (no cluttered admin screens).
- **Emotional Beat:** Immediate practitioner recognition (*"Yes, finding answers across BRIM documentation is fragmented."*).
- **Transition Out:** Diagonal `45°` mask wipe inspired by the `RC` monogram sweeps Warm Pearl into deep Cinematic Teal.

### Act II — INTRODUCING REVCLYRA *(Light -> Dark Polarity Shift to `#092426`)*
- **Narrative Objective:** Reveal **RevClyra** cleanly as a purpose-built conversational knowledge assistant for SAP BRIM—orienting briefly in the workspace before isolating the **Chat Composer** (`ChatPage.tsx`, `ModeToggle.tsx`).
- **Product Capability Shown:** Clean chat entry point with **Scholar** mode selected (avoiding login/settings bloat).
- **Emotional Beat:** Relief and sharp focus.
- **Transition Out:** Motivated axial camera push onto the query composer.

### Act III — INTELLIGENCE IN ACTION *(Dark Intelligence `#092426` / `#0E3235`)*
- **Narrative Objective:** Deliver the emotional and functional centerpiece of the film: follow **one meaningful SAP BRIM question** through **Scholar** mode—streamed answer generation, concise readable excerpt, and source evidence/citations (`CitationModal.tsx`, `grounding_service.py`). Optionally show a brief cursor contrast with **Sprint** (*explicitly labeled "Fast / Model-Only / Unverified"* if approved).
- **Product Capability Shown:** Scholar Q&A + streaming + supporting citations/evidence *(pending runtime capture on controlled demo build)*.
- **Emotional Beat:** Trust earned through transparency—not magic hype.
- **Transition Out:** Source citation cards expand smoothly outward into structured module connections.

### Act IV — KNOWLEDGE, CONNECTED *(Multicolor Knowledge `#F7F6F2` + `#073B3A`)*
- **Narrative Objective:** Broaden from one question to **team and domain continuity**: show the four SAP BRIM subject domains using the proposed Signature Multicolor convention (`SOM` Lavender, `CC` Lime, `CI` Apricot, `FI-CA` Sky Blue) alongside the **separate Organisation Knowledge Hub** (`ShareModal.tsx`, `KnowledgeHubView.tsx`, `KnowledgeAnswerCard.tsx`) where colleagues publish, search, like, and comment on helpful answers.
- **Boundary Enforcement:** Visually and verbally distinguish **Organisation Knowledge Hub sharing** as a deliberate team collaboration action—**never** an automatic final stage of RAG retrieval.
- **Emotional Beat:** Empowerment and organizational alignment.
- **Transition Out:** Pull back smoothly from the shared Knowledge Hub into the curated corpus foundation.

### Act V — BUILT AROUND KNOWLEDGE *(Dark Intelligence / Light Clarity Bridge)*
- **Narrative Objective:** Explain *how* RevClyra organizes and grounds specialist knowledge without overclaiming: curated SAP BRIM corpus, **Admin Document Ingestion** (`DocumentManagementPage.tsx` SSE progress as a brief supporting capability), **BRIM Knowledge Folders** (`AdminBrimPage.tsx` explicitly labeled *"preliminary keyword evidence"*), hybrid retrieval, and Scholar grounding verification.
- **Emotional Beat:** Architectural credibility for solution architects and CoE leaders.
- **Transition Out:** Horizon-arc sweep clears away structural diagrams into pure perimeter whitespace.

### Act VI — THE CLARITY MOMENT *(Light Clarity `#F7F6F2` or Dark Studio Lockup)*
- **Narrative Objective:** Land the brand promise with an unhurried `4–5 s` hold of the **RevClyra** monogram, wordmark, lower horizon arc, and tagline *"Revenue intelligence, made clear."* (omitting YouTube/social channel end-card templates from master & silent exhibition cuts).
- **Emotional Beat:** Composed, memorable certainty.

---

## 2. Critical Evaluation of Act Ordering (Act IV vs. Act V)

- **Provisional Order (`Act III Scholar -> Act IV Knowledge, Connected -> Act V Built Around Knowledge`):** Keeps human-centered momentum high immediately after the Scholar answer—bridging naturally from *"I got a grounded answer"* -> *"Now my team can share and browse across BRIM domains"* -> *"And here is the curated corpus & retrieval backbone supporting it."*
- **Alternative Order to Consider in Phase 5 (`Act III Scholar -> Act V Built Around Knowledge -> Act IV Knowledge, Connected`):** Pulling directly from Scholar citations into the retrieval/grounding engine (mirroring NIVO's mid-film architectural explainer), then scaling out to BRIM folders and the Organisation Knowledge Hub before the finale.
- **Recommendation:** Retain the six-act structure above as our **provisional baseline**, and test both Act IV/V transitions during Phase 5 beat-sheet scripting so the smoothest vocal and visual continuity wins without forcing extra scenes.

---

## 3. Recurring Visual Continuity Motifs

| Motif | Narrative Purpose | Anti-Cliché Guardrail |
|---|---|---|
| **Question -> Structured Answer** | Shows natural language converting dense SAP BRIM topics into scannable guidance. | Hold readable excerpts `>= 2.5–3.5 s`; never scroll microscopic text. |
| **Document -> Source Citation Card** | Visually proves Scholar answers trace back to indexed corpus sections. | Never fabricate citations; show real cleared snippets only. |
| **Connected Info Paths & Converging Categories** | Ties fragmented SOM/CC/CI/FI-CA modules to a unified Deep Teal anchor. | Limit to clean orthogonal/curved paths; avoid chaotic web tangles. |
| **Answer Card -> Shared Hub Scale-Out** | Bridges individual relief to team-wide institutional memory. | Keep sharing clearly separate from automated retrieval. |
| **Diagonal `45°` Cut & Horizon Arc** | Embeds `RevClyra` monogram/tagline geometry into scene transitions without flashing logos. | Use subtly at act pivots; never repeat identically back-to-back. |
| **Typography Interacting with UI** | Guides eye between headline claim and live UI proof. | Keep headlines clear of UI reading zones. |

---

## 4. Provisional Duration Evaluation (`90 s` vs. `105 s` vs. `120 s`)

| Duration Option | Total Frames (`30 fps`) | Narrative & Pacing Assessment | Recommendation |
|---|---:|---|---|
| **90 seconds** (`1:30`) | `2,700` | Tight, high-momentum launch cut; fits Scholar Q&A + Knowledge Hub well, but leaves narrow reading holds if BRIM domains, corpus/grounding, and silent captions are all included. | Viable fallback if Act V is trimmed. |
| **105 seconds** (`1:45`) | `3,150` | Closely matches the reference film's natural `104.2 s` rhythm; comfortably supports opening hook, Scholar deep dive, team sharing, concise architecture, and 5s brand hold without padding. | **Strongest pacing balance** if script needs zero padding. |
| **120 seconds** (`2:00`) | `3,600` | Matches the original provisional production brief; gives generous `3–4 s` reading holds for complex SAP BRIM citations, optional Sprint vs. Scholar contrast, and unhurried silent-exhibition captions. | **Keep 120s (`3,600` frames) as provisional planning ceiling**, with strict rule: **trim to 105s in Phase 5/6 if any act feels padded.** |

---

## 5. Audio & Silent-Exhibition Parity Strategy

- **Soundtrack & Narrator:** Calm, modern minimalist electronic pulse paired with an unhurried, technically credible voiceover (conversational authority, zero sales hype), leaving `0.5–1.0 s` vocal pauses when key UI evidence and titles settle.
- **Silent Exhibition Design:** Every act must communicate its full meaning with audio muted using:
  1. Large, crisp display titles (`1–5` words/beat) and `36–44 px` exhibition captions in the bottom `110 px` safe zone.
  2. Self-explanatory UI badges (`Scholar — Retrieved & Grounded`, `Sprint — Fast / Model-Only / Unverified`, `Preliminary Keyword Evidence`).
  3. High-contrast Light Clarity <-> Dark Intelligence polarity shifts visible from a distance.
