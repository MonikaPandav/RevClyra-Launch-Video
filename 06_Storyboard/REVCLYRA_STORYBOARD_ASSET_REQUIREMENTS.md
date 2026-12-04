# RevClyra — Storyboard Asset & Product Capture Requirements

**Rule:** Never use the 43 unapproved historical spec screenshots or stale counts as live product proof. Every depicted product interaction below requires fresh capture from an isolated synthetic demo deployment.

---

## 1. Mandatory Product UI Capture Matrix *(All Runtime Verification Pending)*

| Scene / Shots | Product Feature | Source Evidence (`SAP_BRIM_Ai`) | Required Role & Demo Account | Required Product State | Required Capture Type | Required Answer / Citation / Content | Privacy & Licensing Guardrails |
|---|---|---|---|---|---|---|---|
| **S02–S03** (`S02-SH03`, `S03-SH01..03`) | **Scholar Chat Composer & Mode Toggle** | `ChatPage.tsx`, `ChatInput.tsx`, `ModeToggle.tsx` | Individual BRIM practitioner (`demo.architect@synthetic.example`) | Logged-in `/app` chat, clean thread, **Scholar** selected | `1920×1080`+ clean UI capture or crisp HTML/UI frame recreation from approved build | Exact approved query `Q-01` typed cleanly; zero sidebar real names/emails | Scrub account avatar/email; no real chat history. |
| **S04** (`S04-SH01..02`) | **Scholar Streamed Answer** | `messages.py` (`POST /stream`), `rag_service.py` | Same synthetic practitioner | Active LLM provider + cleared synthetic BRIM corpus indexed | Live screen recording of stream (`30+ fps`) | Concise `<= 35`-word answer excerpt (`A-01`) verified from live run | No fabricated text; check latency/error state absent. |
| **S04** (`S04-SH03..04`) | **Supporting Source Citations** | `CitationModal.tsx`, `grounding_service.py` | Confirm whether depicted user role sees full citation details | Same `Q-01`/`A-01` session with citations expanded | High-res screenshot/capture of Citation drawer | Two real retrieved chunks (`CITE-01`, `CITE-02`) from cleared docs | Only use synthetic/cleared corpus PDFs (not unlicensed repo PDFs). |
| **S05** (`S05-SH01..02`) | **Scholar vs. Sprint Mode Selector** | `ModeToggle.tsx`, `README.md` (~188) | Synthetic practitioner + Product Owner Sprint approval | Mode toggle state showing both options | Clean UI capture of toggle control | Visible **Sprint — Model-Only (Unverified)** label | Zero unsupported speed/accuracy bars. |
| **S07** (`S07-SH04`) | **Admin Upload SSE & BRIM Folders** | `DocumentManagementPage.tsx`, `AdminBrimPage.tsx`, `knowledge_categories.py` | Super Admin (`demo.admin@synthetic.example`) | Isolated tenant with synthetic file upload + clean BRIM folder view | Short screen recording of SSE upload + folder screenshot | Synthetic filename + mandatory **`Preliminary Keyword Topic Evidence`** badge | Zero real user identifiers (`01-brim-overview` PII risk avoided); zero stale counts. |
| **S08** (`S08-SH01`) | **Intentional Answer Sharing** | `ShareModal.tsx`, `messages.py` (1068+) | Org Member A (`demo.member1@synthetic.example`) | Same helpful Scholar answer open w/ Share modal | Screen recording of clicking Share & choosing category | Synthetic category & clean context note | Show sharing as explicit manual click. |
| **S08** (`S08-SH02..03`) | **Organisation Knowledge Hub** | `KnowledgeHubView.tsx`, `KnowledgeAnswerCard.tsx`, `organisations.py` | Org Member B (`demo.member2@synthetic.example`) | Same org tenant; Member B searches, opens & reacts/comments | Screen recording of Member B discovering shared card | Synthetic colleague display name + clean comment | Verify two-user visibility live; no unrestricted access claim. |

---

## 2. Brand, Font & Audio Asset Dependencies

- **Vector / Transparent RevClyra Logos (`S02-SH01`, `S10-SH02..03`):** `.svg`/`.ai`/`.eps` + transparent `.png` variants for flat light, flat dark, 3D dark, and standalone `RC` monogram. **Do not reconstruct wordmark using substitute fonts.**
- **Typography Files & Licenses:** Commercial video-embedding clearance + `.woff2`/`.ttf` files for `Manrope`, `DM Sans`, and `JetBrains Mono` (and Apache 2.0 `NOTICE.txt`/`LICENSE.txt` preserved if `SAP 72` is used).
- **Audio Assets (Later Phase 9):** Approved VO recording (`V2` script once pronunciation `REV-kly-rah` confirmed), licensed music bed, and subtle UI SFX.

---

## 3. Placeholder Replacement Checklist

Before Phase 10 Handover:
1. Replace `[LOGO PLACEHOLDER]` in `S02` and `S10` with supplied official master vectors.
2. Replace `[DEMO PLACEHOLDER: Q-01]`, `[A-01]`, `[CITE-01/02]`, `[ADMIN-01]`, `[SHARE-01]`, and `[HUB-01]` strictly with verified captures from the controlled demo build.
3. Confirm whether the RevClyra web app itself will be captured with updated `RevClyra` branding or an approved demo build theme.
