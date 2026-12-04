# RevClyra — Proposed Script Refinement (`V2`) & Timing Resolution

**Approval Status:** **PROPOSED REVISION — NOT YET APPROVED**  
**Original Script Preserved:** All nine Phase 5 documents inside `05_Scripts/` remain intact and unmodified.

---

## 1. Why Refinement (`V2`) Was Needed

Phase 5's `REVCLYRA_SCRIPT_TIMING_VALIDATION.md` flagged an **Act I timing conflict**: the original Act I narration (`VO-01`–`VO-03`) contained **`34` spoken words**, requiring `~14.1 s` at `145 WPM` inside a `12.0 s` (`360`-frame) window. Rather than speeding up the voiceover unnaturally, `V2` tightens narration phrasing across all six acts for cleaner pauses and stronger silent-to-spoken rhythm.

---

## 2. Complete Proposed `V2` Narration (`153` Spoken Words)

| Line ID | Act / Scene | Proposed `V2` Narration | Words | Est. Time (`145 WPM`) |
|---|---|---|---:|---:|
| `V2-VO-01` | Act I / `S01` | Enterprise billing is complex. | 4 | `1.7 s` |
| `V2-VO-02` | Act I / `S01` | Across SAP BRIM, critical knowledge lives in technical manuals, configuration guides and team documentation. | 14 | `5.8 s` |
| `V2-VO-03` | Act I / `S01` | Finding clarity shouldn't be complicated. | 5 | `2.1 s` |
| `V2-VO-04` | Act II / `S02` | Meet RevClyra. | 2 | `0.8 s` |
| `V2-VO-05` | Act II / `S02` | A specialized AI knowledge assistant built for SAP BRIM. | 9 | `3.7 s` |
| `V2-VO-06` | Act II / `S02` | Start with a question. Discover a clearer perspective. | 8 | `3.3 s` |
| `V2-VO-07` | Act III / `S03` | Explore complex SAP BRIM questions with Scholar. | 7 | `2.9 s` |
| `V2-VO-08` | Act III / `S04` | Discover answers informed by retrieved knowledge, with supporting sources you can examine. | 12 | `5.0 s` |
| `V2-VO-09` | Act III / `S05` | For quick exploration, there's Sprint — a model-only mode with unverified responses. | 11 | `4.6 s` |
| `V2-VO-10` | Act III / `S05` | Different approaches. One conversational experience. | 5 | `2.1 s` |
| `V2-VO-11` | Act IV / `S06` | From Subscription Order Management to Convergent Charging, Convergent Invoicing and Contract Accounting. | 12 | `5.0 s` |
| `V2-VO-12` | Act IV / `S06` | RevClyra brings specialist knowledge into a focused conversational workspace. | 9 | `3.7 s` |
| `V2-VO-13` | Act IV / `S07` | Indexed documents, intelligent retrieval and answer-grounding checks support the Scholar experience. | 11 | `4.6 s` |
| `V2-VO-14` | Act IV / `S07` | Organize and manage the knowledge that matters. | 7 | `2.9 s` |
| `V2-VO-15` | Act V / `S08` | Understanding becomes more valuable when it's shared. | 7 | `2.9 s` |
| `V2-VO-16` | Act V / `S08` | Share useful answers with your organization. | 6 | `2.5 s` |
| `V2-VO-17` | Act V / `S08` | Discover insights. Explore different perspectives. Build knowledge together. | 8 | `3.3 s` |
| `V2-VO-18` | Act V / `S09` | From individual questions to collective understanding. | 6 | `2.5 s` |
| `V2-VO-19` | Act VI / `S10` | Complex knowledge. | 2 | `0.8 s` |
| `V2-VO-20` | Act VI / `S10` | A clearer perspective. | 3 | `1.2 s` |
| `V2-VO-21` | Act VI / `S10` | RevClyra. | 1 | `0.4 s` |
| `V2-VO-22` | Act VI / `S10` | Revenue intelligence, made clear. | 4 | `1.7 s` |
| **Total** | | | **153** | **`63.3 s`** |

---

## 3. Act-by-Act Comparison: Phase 5 (`V1`) vs. Proposed (`V2`)

| Act | Budget | `V1` Words (`145 WPM`) | `V2` Words (`145 WPM`) | `V2` Pause / UI Hold Space | Timing Verdict |
|---|---:|---|---|---:|---|
| **Act I** | `12.0 s` | `34` w (`14.1 s`) — **OVER** | **`23` w (`9.5 s`)** | `2.5 s` | **RESOLVED** (`+2.5 s` breath even at `145 WPM`) |
| **Act II** | `13.0 s` | `22` w (`9.1 s`) | `19` w (`7.9 s`) | `5.1 s` | Comfortable |
| **Act III** | `32.0 s` | `45` w (`18.6 s`) | `35` w (`14.5 s`) | `17.5 s` | Generous `4.0 s` Scholar answer + citation holds |
| **Act IV** | `25.0 s` | `44` w (`18.2 s`) | `39` w (`16.1 s`) | `8.9 s` | Balanced |
| **Act V** | `23.0 s` | `28` w (`11.6 s`) | `27` w (`11.2 s`) | `11.8 s` | Spacious Hub + collective synthesis |
| **Act VI** | `15.0 s` | `12` w (`5.0 s`) | `10` w (`4.1 s`) | `10.9 s` | Preserves full `5.0 s` steady finale hold |
| **Total** | **`120.0 s`** | `185` w (`76.6 s`) | **`153` w (`63.3 s`)** | **`56.7 s`** | **Fits cleanly at `130–155 WPM`** |

---

## 4. Factual Qualification Check on `V2`

- `V2-VO-08`: Uses *"informed by retrieved knowledge, with supporting sources you can examine"* — avoids any accuracy or zero-hallucination guarantee.
- `V2-VO-09`: Preserves *"model-only mode with unverified responses"* for **Sprint** verbatim.
- `V2-VO-14`: *"Organize and manage the knowledge that matters."* — paired in `S07-SH04` with the **mandatory on-screen badge `Preliminary Keyword Topic Evidence`** whenever BRIM folder metrics appear, preventing any impression of verified completeness.
- `V2-VO-15..16`: Frames **Organisation Knowledge Hub** sharing as an intentional human choice (*"Share useful answers"*), never automatic RAG retrieval.
