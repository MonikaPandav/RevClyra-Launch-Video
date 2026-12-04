# RevClyra — Master Frame-Level Animation Specification

> **SIGNATURE MULTICOLOR COLOR OVERRIDE (Owner-confirmed 2026-11-25):** Color values in this document (Deep Teal `#073B3A`/`#092426`, Vibrant Orange `#FF6238`, Soft Mint `#9AC8B2`, Warm Pearl `#F7F6F2` and related tints) are **superseded** for the film by `02_Brand_Identity/REVCLYRA_SIGNATURE_MULTICOLOR_VIDEO_OVERRIDE.md` / `REVCLYRA_SIGNATURE_MULTICOLOR_TOKENS.json`.
> Timing, frames, shot/object IDs, motion, layout, copy and claim qualifications in this document remain authoritative and unchanged. Never recolor the official logo or authentic captures.

**Specs:** `1920 × 1080` | `30 fps` | `120.0 s` | `3,600` frames (`0–3599` inclusive) | `10` Scenes | `32` Shots | `18` Beats
**Machine-Readable Companion:** [REVCLYRA_ANIMATION_BLUEPRINT.json](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/07_Animation_Specifications/REVCLYRA_ANIMATION_BLUEPRINT.json)

---

## Master Scene Index & Detailed Spec Files

| Scene | Title | Act | Master Frames | Local Range | Dur (f/s) | Shots | Environment | Spec File |
|---|---|---|---:|---:|---:|---:|---|---|
| `S01` | The Complexity | Act I | `0–359` | `0–359` | `360f / 12.0s` | `3` | Light Clarity | [S01_COMPLEXITY.md](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/07_Animation_Specifications/REVCLYRA_SCENE_ANIMATION_SPECS/S01_COMPLEXITY.md) |
| `S02` | Introducing RevClyra | Act II | `360–749` | `0–389` | `390f / 13.0s` | `3` | Dark Intelligence | [S02_INTRODUCTION.md](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/07_Animation_Specifications/REVCLYRA_SCENE_ANIMATION_SPECS/S02_INTRODUCTION.md) |
| `S03` | The Question | Act III | `750–989` | `0–239` | `240f / 8.0s` | `3` | Dark Intelligence | [S03_QUESTION.md](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/07_Animation_Specifications/REVCLYRA_SCENE_ANIMATION_SPECS/S03_QUESTION.md) |
| `S04` | Intelligence in Action | Act III | `990–1439` | `0–449` | `450f / 15.0s` | `4` | Dark Intelligence + Light Card | [S04_INTELLIGENCE.md](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/07_Animation_Specifications/REVCLYRA_SCENE_ANIMATION_SPECS/S04_INTELLIGENCE.md) |
| `S05` | Scholar and Sprint | Act III | `1440–1709` | `0–269` | `270f / 9.0s` | `3` | Light Clarity + Multicolor | [S05_MODES.md](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/07_Animation_Specifications/REVCLYRA_SCENE_ANIMATION_SPECS/S05_MODES.md) |
| `S06` | SAP BRIM Knowledge Domains | Act IV | `1710–2009` | `0–299` | `300f / 10.0s` | `3` | Multicolor Knowledge | [S06_BRIM_DOMAINS.md](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/07_Animation_Specifications/REVCLYRA_SCENE_ANIMATION_SPECS/S06_BRIM_DOMAINS.md) |
| `S07` | Behind the Intelligence | Act IV | `2010–2459` | `0–449` | `450f / 15.0s` | `4` | Dark Intelligence | [S07_ARCHITECTURE.md](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/07_Animation_Specifications/REVCLYRA_SCENE_ANIMATION_SPECS/S07_ARCHITECTURE.md) |
| `S08` | Knowledge, Connected | Act V | `2460–2909` | `0–449` | `450f / 15.0s` | `3` | Light Clarity + Mint & Multicolor | [S08_KNOWLEDGE_HUB.md](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/07_Animation_Specifications/REVCLYRA_SCENE_ANIMATION_SPECS/S08_KNOWLEDGE_HUB.md) |
| `S09` | Collective Understanding | Act V | `2910–3149` | `0–239` | `240f / 8.0s` | `3` | Light Clarity | [S09_UNDERSTANDING.md](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/07_Animation_Specifications/REVCLYRA_SCENE_ANIMATION_SPECS/S09_UNDERSTANDING.md) |
| `S10` | The Clarity Moment | Act VI | `3150–3599` | `0–449` | `450f / 15.0s` | `3` | Cinematic Teal -> Approved Brand Finale | [S10_BRAND_FINALE.md](file:///c:/Users/Pandav%20Monika/OneDrive/Desktop/launch%20video/07_Animation_Specifications/REVCLYRA_SCENE_ANIMATION_SPECS/S10_BRAND_FINALE.md) |

---

## All 32 Shots Choreography Summary

| Shot | Beat | Master Frames | Local Frames | Primary Objects | Camera | Hold | QA Criterion |
|---|---|---:|---:|---|---|---|---|
| `S01-SH01` | `B-01` | `0–119` | `0–119` | `obj.s01.bgPearl, obj.s01.heroHeadline, obj.s01.moduleTagsCluster` | `cam.wideEstablish` | 45 f (1.5s) headline read [f32..77]. | Title settled by f32; clear inside 96px/72px margins; contrast >= 11.45:1. |
| `S01-SH02` | `B-02` | `120–239` | `120–239` | `obj.s01.probHeadline, obj.s01.docStackA, obj.s01.docStackB` | `cam.parallaxLayer` | 30 f (1.0s) settled read. | No unreadable tiny document body text; tilt <= 8 deg. |
| `S01-SH03` | `B-03` | `240–359` | `240–359` | `obj.s01.clarityHeadline, obj.s01.diagonalSeam` | `cam.lateralGlide` | 45 f (1.5s) headline read [f262..307]. | Clean single-seam sweep; zero white flash. |
| `S02-SH01` | `B-04` | `360–479` | `0–119` | `obj.s02.radialGlow, obj.s02.logoPlaceholder, obj.s02.meetHeadline` | `cam.wideEstablish` | 54 f (1.8s) brand settle [f414..468]. | Zero replacement font wordmark claimed as official logo. |
| `S02-SH02` | `B-04` | `480–599` | `120–239` | `obj.s02.categorySubhead, obj.s02.workspaceShell` | `cam.wideEstablish` | 45 f (1.5s) orientation. | No cluttered sidebar text or real user emails. |
| `S02-SH03` | `B-05` | `600–749` | `240–389` | `obj.s02.composerHeadline, obj.chatComposer` | `cam.axialPush` | 60 f (2.0s) composer framing [f660..720]. | Exact composer rect aligns seamlessly across f749 -> f750. |
| `S03-SH01` | `B-06` | `750–829` | `0–79` | `obj.modeToggle, obj.cursor` | `cam.macroCloseUp` | 30 f (1.0s) badge read. | Cursor lands exact inside Scholar pill bounds. |
| `S03-SH02` | `B-06` | `830–929` | `80–179` | `obj.s03.queryText, obj.s03.caret` | `cam.macroCloseUp` | 36 f (1.2s) readable query check [f893..929]. | Zero line-clipping; deterministic Math.floor(t*len) char count. |
| `S03-SH03` | `B-06` | `930–989` | `180–239` | `obj.s03.sendBtn, obj.cursor` | `cam.macroCloseUp` | 15 f. | Zero implied processing speed claim. |
| `S04-SH01` | `B-07` | `990–1089` | `0–99` | `obj.answerPanel, obj.s04.streamText` | `cam.axialPull` | Streaming completes by f1085. | Excerpt capped at <= 35 words (3-4 short lines). |
| `S04-SH02` | `B-07` | `1090–1209` | `100–219` | `obj.s04.streamText` | `cam.wideEstablish` | 120 f (4.0s) narration-free reading hold [f1090..1209]. | Zero text motion during 120-frame hold. |
| `S04-SH03` | `B-08` | `1210–1329` | `220–339` | `obj.s04.citeCard1, obj.s04.citeCard2` | `cam.axialPull` | 75 f (2.5s) citation scan [f1243..1318]. | Zero fabricated citations; >= 26px citation type. |
| `S04-SH04` | `B-08` | `1330–1439` | `340–449` | `obj.s04.qualBadge` | `cam.axialPull` | 45 f (1.5s) qualification read. | Never phrases grounding as 100% accuracy. |
| `S05-SH01` | `B-09` | `1440–1519` | `0–79` | `obj.modeToggle` | `cam.axialPush` | 30 f. | Zero mid-flip text contrast failure. |
| `S05-SH02` | `B-09` | `1520–1629` | `80–189` | `obj.s05.scholarCard, obj.s05.sprintCard` | `cam.axialPull` | 75 f (2.5s) dual card read [f1552..1627]. | Zero comparative speed bars or accuracy scores. |
| `S05-SH03` | `B-09` | `1630–1709` | `190–269` | `obj.deepTealAnchor` | `cam.wideEstablish` | 45 f (1.5s). | Anchor bounds match S06-SH01 exact rect. |
| `S06-SH01` | `B-10` | `1710–1799` | `0–89` | `obj.s06.domainTitle` | `cam.wideEstablish` | 36 f (1.2s). | Clean safe-margin alignment at x=96. |
| `S06-SH02` | `B-10` | `1800–1919` | `90–209` | `obj.s06.modSOM, obj.s06.modCC, obj.s06.modCI, obj.s06.modFICA` | `cam.wideEstablish` | 75 f (2.5s) module read [f1837..1912]. | Full module names spelled cleanly; zero completeness claim. |
| `S06-SH03` | `B-10` | `1920–2009` | `210–299` | `obj.modulePaths` | `cam.lateralGlide` | 36 f (1.2s). | Zero overlap between connector strokes and card labels. |
| `S07-SH01` | `B-11` | `2010–2119` | `0–109` | `obj.s07.corpusPlane` | `cam.tilt25D` | 45 f (1.5s). | Original geometry distinct from NIVO 3-tier pyramid. |
| `S07-SH02` | `B-11` | `2120–2239` | `110–229` | `obj.s07.retrievalPlane, obj.s07.groundingPlane` | `cam.tilt25D` | 60 f (2.0s) sequence read. | Order matches source code: retrieval -> generation -> grounding checks. |
| `S07-SH03` | `B-11` | `2240–2349` | `230–339` | `obj.s07.citeOutPlane` | `cam.tilt25D` | 45 f (1.5s). | No arrow connecting RAG pipeline automatically to Org Hub. |
| `S07-SH04` | `B-12` | `2350–2459` | `340–449` | `obj.s07.adminFolderUI, obj.s07.prelimBadge` | `cam.depthFlatten` | 54 f (1.8s) badge read. | Zero stale counts; Preliminary Keyword Topic Evidence badge 100% legible. |
| `S08-SH01` | `B-13` | `2460–2589` | `0–129` | `obj.s08.shareCard, obj.s08.sepBadge, obj.cursor` | `cam.axialPush` | 54 f (1.8s). | Clearly communicates deliberate user action. |
| `S08-SH02` | `B-14` | `2590–2749` | `130–289` | `obj.hubSharedCard, obj.s08.hubShell` | `cam.axialPull` | 75 f (2.5s) Hub layout scan [f2640..2715]. | Card docks pixel-exact inside Hub grid slot. |
| `S08-SH03` | `B-14` | `2750–2909` | `290–449` | `obj.s08.teammateBadge, obj.s08.commentPill` | `cam.axialPush` | 75 f (2.5s) readable reaction. | Zero real employee names; zero unrestricted access claim. |
| `S09-SH01` | `B-15` | `2910–2989` | `0–79` | `obj.s09.triadQ, obj.s09.triadEv, obj.hubSharedCard` | `cam.axialPull` | 36 f (1.2s). | All 3 cards symmetrically spaced inside 1728px safe width. |
| `S09-SH02` | `B-15` | `2990–3079` | `80–169` | `obj.s09.collectiveTitle` | `cam.wideEstablish` | 60 f (2.0s) headline read [f3016..3076]. | Zero empty static dead hold. |
| `S09-SH03` | `B-15` | `3080–3149` | `170–239` | `obj.horizonArc` | `cam.wideEstablish` | 15 f. | Clears triad completely prior to S10 headline. |
| `S10-SH01` | `B-16` | `3150–3299` | `0–149` | `obj.s10.closeLine1, obj.s10.closeLine2` | `cam.wideEstablish` | 54 f (1.8s) paired read [f3230..3284]. | Statements clear out cleanly by f3298 before logo reveal. |
| `S10-SH02` | `B-17` | `3300–3449` | `150–299` | `obj.s10.rcMonogram, obj.s10.wordmarkPlaceholder, obj.s10.taglineAndArc` | `cam.wideEstablish` | 21 f settle buffer [f3428..3449] before locked hold. | All logo & tagline animations 100% settled <= f3449. |
| `S10-SH03` | `B-18` | `3450–3599` | `300–449` | `obj.s10.rcMonogram, obj.s10.wordmarkPlaceholder, obj.s10.taglineAndArc` | `cam.lockedFinale` | 150 f (5.00s) mandatory unobstructed finale hold [f3450..3599]. | Zero decorative camera/text motion across f3450..3599. |