# S07 — Behind the Intelligence (`Act IV` | Master `2010–2459` | Local `0–449`)

> **SIGNATURE MULTICOLOR COLOR OVERRIDE (Owner-confirmed 2026-11-25):** Color values in this document (Deep Teal `#073B3A`/`#092426`, Vibrant Orange `#FF6238`, Soft Mint `#9AC8B2`, Warm Pearl `#F7F6F2` and related tints) are **superseded** for the film by `02_Brand_Identity/REVCLYRA_SIGNATURE_MULTICOLOR_VIDEO_OVERRIDE.md` / `REVCLYRA_SIGNATURE_MULTICOLOR_TOKENS.json`.
> **S07 color mapping:** Selective graphite (`env.graphiteCinematic`, `#19191D`) — the only dark scene; lavender / lime / sky knowledge pathways; `Preliminary Keyword Topic Evidence` badge sky.
> Timing, frames, shot/object IDs, motion, layout, copy and claim qualifications in this document remain authoritative and unchanged. Never recolor the official logo or authentic captures.

- **Environment:** Dark Intelligence
- **Duration:** `450 frames` (`15.0 s` at `30 fps`)
- **Approval Status:** Proposed Specification — Pending Owner Approval

---

## Shot `S07-SH01` (Beat `B-11` | Master `2010–2119` | Local `0–109` | `110 f`)

- **V2 Narration Refs:** V2-VO-13
- **On-Screen Copy:** `Indexed Knowledge Documents`
- **Background:** `#092426`
- **Initial Composition:** Incoming Mint stream lands on #092426 stage.
- **Final Composition:** Original horizontal rounded plane (#0E3235, 8-deg tilt) showing 'Indexed Knowledge Documents'.
- **Camera Behavior:** `{'id': 'cam.tilt25D', 'rx': 8, 'ry': -5, 'pivot': [960, 540], 'f': [2010, 2119], 'ease': 'ease.transform'}`
- **Cursor Behavior:** Hidden (opacity: 0)
- **Lighting Behavior:** #9AC8B2 Mint rim on plane.
- **Reading Hold:** 45 f (1.5s).
- **Transition Entry:** T-06 completes at f2030.
- **Transition Exit:** Connectors draw to Retrieval & Grounding.
- **Audio Cue Opportunity:** CUE-21 (f2016: crisp layer lock).
- **Asset Dependencies:** Original rounded architecture planes (NO NIVO pyramid)
- **Product Evidence Requirements:** documents.py / embedding_service.py.
- **Quality Acceptance Criteria:** Original geometry distinct from NIVO 3-tier pyramid.

### Object Inventory & Frame Keyframes

| Object ID | Layer | Dimensions | Position `(x,y)` | Anchor | Initial Props | Final Props | Keyframes `[local_or_master_f, props]` | Easing |
|---|---|---|---|---|---|---|---|---|
| `obj.s07.corpusPlane` | `L04` | `420x260` | `[340, 540]` | `center` | `{'op': 0.0, 'dx': -40, 'rx': 8}` | `{'op': 1.0, 'dx': 0, 'rx': 8}` | `m2016(l6): {'op': 0.0, 'dx': -40}; m2040(l30): {'op': 1.0, 'dx': 0}` | `ease.entrance` |

## Shot `S07-SH02` (Beat `B-11` | Master `2120–2239` | Local `110–229` | `120 f`)

- **V2 Narration Refs:** V2-VO-13
- **On-Screen Copy:** `Hybrid Retrieval -> Answer Grounding Checks`
- **Background:** `#092426`
- **Initial Composition:** Corpus plane visible left.
- **Final Composition:** Hybrid Retrieval plane + Answer Generation & Grounding Checks plane linked left-to-right.
- **Camera Behavior:** `{'id': 'cam.tilt25D', 'rx': 8, 'ry': -3, 'pivot': [960, 540], 'f': [2120, 2239], 'ease': 'ease.linear'}`
- **Cursor Behavior:** Hidden (opacity: 0)
- **Lighting Behavior:** Vibrant Orange #FF6238 rim highlights Grounding plane.
- **Reading Hold:** 60 f (2.0s) sequence read.
- **Transition Entry:** Follows S07-SH01.
- **Transition Exit:** Connects into Citation output node.
- **Audio Cue Opportunity:** CUE-22 (f2125, f2155: soft rhythmic node pulses).
- **Asset Dependencies:** Vector planes
- **Product Evidence Requirements:** rag_service.py -> retrieval_service.py -> grounding_service.py.
- **Quality Acceptance Criteria:** Order matches source code: retrieval -> generation -> grounding checks.

### Object Inventory & Frame Keyframes

| Object ID | Layer | Dimensions | Position `(x,y)` | Anchor | Initial Props | Final Props | Keyframes `[local_or_master_f, props]` | Easing |
|---|---|---|---|---|---|---|---|---|
| `obj.s07.retrievalPlane` | `L05` | `420x260` | `[820, 540]` | `center` | `{'op': 0.0, 'dy': 24}` | `{'op': 1.0, 'dy': 0}` | `m2125(l115): {'op': 0.0, 'dy': 24}; m2148(l138): {'op': 1.0, 'dy': 0}` | `ease.entrance` |
| `obj.s07.groundingPlane` | `L05` | `420x260` | `[1300, 540]` | `center` | `{'op': 0.0, 'dy': 24}` | `{'op': 1.0, 'dy': 0}` | `m2155(l145): {'op': 0.0, 'dy': 24}; m2178(l168): {'op': 1.0, 'dy': 0}` | `ease.entrance` |

## Shot `S07-SH03` (Beat `B-11` | Master `2240–2349` | Local `230–339` | `110 f`)

- **V2 Narration Refs:** None (intentional narration pause)
- **On-Screen Copy:** `Supporting Citation Evidence`
- **Background:** `#092426`
- **Initial Composition:** 3-plane retrieval/grounding pipeline.
- **Final Composition:** Pipeline resolves strictly into 'Supporting Citation Evidence' card (terminates cleanly—zero auto-share line to Hub).
- **Camera Behavior:** `{'id': 'cam.tilt25D', 'rx': 6, 'ry': 0, 'pivot': [960, 540], 'f': [2240, 2349], 'ease': 'ease.transform'}`
- **Cursor Behavior:** Hidden (opacity: 0)
- **Lighting Behavior:** Soft Mint output glow.
- **Reading Hold:** 45 f (1.5s).
- **Transition Entry:** Follows S07-SH02.
- **Transition Exit:** Flattens into brief admin/folder view.
- **Audio Cue Opportunity:** CUE-23 (f2272: citation output chime).
- **Asset Dependencies:** Vector plane
- **Product Evidence Requirements:** Org sharing strictly excluded from automatic RAG chain.
- **Quality Acceptance Criteria:** No arrow connecting RAG pipeline automatically to Org Hub.

### Object Inventory & Frame Keyframes

| Object ID | Layer | Dimensions | Position `(x,y)` | Anchor | Initial Props | Final Props | Keyframes `[local_or_master_f, props]` | Easing |
|---|---|---|---|---|---|---|---|---|
| `obj.s07.citeOutPlane` | `L06` | `340x240` | `[1660, 540]` | `center` | `{'op': 0.0, 'scale': 0.92}` | `{'op': 1.0, 'scale': 1.0}` | `m2248(l238): {'op': 0.0, 'scale': 0.92}; m2272(l262): {'op': 1.0, 'scale': 1.0}` | `ease.entrance` |

## Shot `S07-SH04` (Beat `B-12` | Master `2350–2459` | Local `340–449` | `110 f`)

- **V2 Narration Refs:** V2-VO-14
- **On-Screen Copy:** `Structured BRIM Folders • Preliminary Keyword Topic Evidence`
- **Background:** `#092426`
- **Initial Composition:** 2.5D pipeline flattens cleanly to 0 deg (f2350..2375).
- **Final Composition:** Cropped synthetic Admin Upload SSE card + BRIM Knowledge Folders w/ mandatory 'Preliminary Keyword Topic Evidence' badge.
- **Camera Behavior:** `{'id': 'cam.depthFlatten', 'rx': [6, 0], 'pivot': [960, 540], 'f': [2350, 2459], 'ease': 'ease.entrance'}`
- **Cursor Behavior:** Hidden (opacity: 0)
- **Lighting Behavior:** Flat 0-deg crisp contrast (#073B3A on #CBE5D8 badge).
- **Reading Hold:** 54 f (1.8s) badge read.
- **Transition Entry:** Follows S07-SH03.
- **Transition Exit:** T-07 upward Share card reveal into S08 (f2435..2480).
- **Audio Cue Opportunity:** CUE-24 (f2410: gentle upload completion ping).
- **Asset Dependencies:** Live synthetic upload + folder capture ADMIN-01 (no stale screenshots!)
- **Product Evidence Requirements:** AdminBrimPage.tsx + DocumentManagementPage.tsx.
- **Quality Acceptance Criteria:** Zero stale counts; Preliminary Keyword Topic Evidence badge 100% legible.

### Object Inventory & Frame Keyframes

| Object ID | Layer | Dimensions | Position `(x,y)` | Anchor | Initial Props | Final Props | Keyframes `[local_or_master_f, props]` | Easing |
|---|---|---|---|---|---|---|---|---|
| `obj.s07.adminFolderUI` | `L05` | `1280x380` | `[960, 540]` | `center` | `{'op': 0.0, 'dy': 20}` | `{'op': 1.0, 'dy': 0}` | `m2360(l350): {'op': 0.0, 'dy': 20}; m2382(l372): {'op': 1.0, 'dy': 0}` | `ease.entrance` |
| `obj.s07.prelimBadge` | `L08` | `460x48` | `[960, 770]` | `center` | `{'op': 0.0}` | `{'op': 1.0}` | `m2360(l350): {'op': 0.0}; m2382(l372): {'op': 1.0}` | `ease.entrance` |
