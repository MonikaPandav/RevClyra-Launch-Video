# S04 — Intelligence in Action (`Act III` | Master `990–1439` | Local `0–449`)

> **SIGNATURE MULTICOLOR COLOR OVERRIDE (Owner-confirmed 2026-11-25):** Color values in this document (Deep Teal `#073B3A`/`#092426`, Vibrant Orange `#FF6238`, Soft Mint `#9AC8B2`, Warm Pearl `#F7F6F2` and related tints) are **superseded** for the film by `02_Brand_Identity/REVCLYRA_SIGNATURE_MULTICOLOR_VIDEO_OVERRIDE.md` / `REVCLYRA_SIGNATURE_MULTICOLOR_TOKENS.json`.
> **S04 color mapping:** White product surface on `env.productNeutral` (`#F5F5F7`); lavender = AI accents, lime = evidence highlights (reference card `#F7FBEA`/`#526A1C`), sky = supporting information.
> Timing, frames, shot/object IDs, motion, layout, copy and claim qualifications in this document remain authoritative and unchanged. Never recolor the official logo or authentic captures.

- **Environment:** Dark Intelligence + Light Card
- **Duration:** `450 frames` (`15.0 s` at `30 fps`)
- **Approval Status:** Proposed Specification — Pending Owner Approval

---

## Shot `S04-SH01` (Beat `B-07` | Master `990–1089` | Local `0–99` | `100 f`)

- **V2 Narration Refs:** V2-VO-08
- **On-Screen Copy:** `Streamed from indexed docs.`
- **Background:** `#092426`
- **Initial Composition:** Input bar locks at top (y:230); answer panel h=0.
- **Final Composition:** Answer panel expanded (1400x340) with [DEMO PLACEHOLDER: A-01] streamed cleanly to completion.
- **Camera Behavior:** `{'id': 'cam.axialPull', 'scale': [1.28, 1.18], 'pivot': [960, 440], 'f': [990, 1089], 'ease': 'ease.transform'}`
- **Cursor Behavior:** Hidden (opacity: 0)
- **Lighting Behavior:** Soft #123C3F card glow.
- **Reading Hold:** Streaming completes by f1085.
- **Transition Entry:** T-03 completes at f1005.
- **Transition Exit:** Settles into 4.0s reading hold.
- **Audio Cue Opportunity:** CUE-11 (f990: soft stream texture).
- **Asset Dependencies:** Live Scholar stream recording / verbatim excerpt A-01
- **Product Evidence Requirements:** Runtime Scholar capture required.
- **Quality Acceptance Criteria:** Excerpt capped at <= 35 words (3-4 short lines).

### Object Inventory & Frame Keyframes

| Object ID | Layer | Dimensions | Position `(x,y)` | Anchor | Initial Props | Final Props | Keyframes `[local_or_master_f, props]` | Easing |
|---|---|---|---|---|---|---|---|---|
| `obj.answerPanel` | `L05` | `1400x340` | `[960, 470]` | `top-center` | `{'h': 0, 'op': 0.0}` | `{'h': 340, 'op': 1.0}` | `m990(l0): {'h': 0, 'op': 0.0}; m1014(l24): {'h': 340, 'op': 1.0}` | `ease.transform` |
| `obj.s04.streamText` | `L05` | `1280x220` | `[960, 480]` | `top-center` | `{'tokens': 0}` | `{'tokens': 'all'}` | `m1016(l26): {'tokens': 0}; m1085(l95): {'tokens': 'all'}` | `ease.linear` |

## Shot `S04-SH02` (Beat `B-07` | Master `1090–1209` | Local `100–219` | `120 f`)

- **V2 Narration Refs:** None (intentional narration pause)
- **On-Screen Copy:** `[DEMO PLACEHOLDER: A-01]`
- **Background:** `#092426`
- **Initial Composition:** Complete A-01 excerpt settled inside flat 0-deg panel.
- **Final Composition:** Identical steady readable excerpt after 4.0s (120f) narration-free hold with gentle 1.5% drift.
- **Camera Behavior:** `{'id': 'cam.wideEstablish', 'scale': [1.18, 1.16], 'pivot': [960, 460], 'f': [1090, 1209], 'ease': 'ease.linear'}`
- **Cursor Behavior:** Hidden (opacity: 0)
- **Lighting Behavior:** Steady high-contrast #F7F6F2 on #123C3F (13.7:1+).
- **Reading Hold:** 120 f (4.0s) narration-free reading hold [f1090..1209].
- **Transition Entry:** Follows S04-SH01.
- **Transition Exit:** Citation drawer elevates.
- **Audio Cue Opportunity:** CUE-12 (f1090..1209: quiet ambient bed, zero VO clash).
- **Asset Dependencies:** Approved A-01 excerpt
- **Product Evidence Requirements:** Runtime verified A-01 required; re-validate hold once final word count locked.
- **Quality Acceptance Criteria:** Zero text motion during 120-frame hold.

### Object Inventory & Frame Keyframes

| Object ID | Layer | Dimensions | Position `(x,y)` | Anchor | Initial Props | Final Props | Keyframes `[local_or_master_f, props]` | Easing |
|---|---|---|---|---|---|---|---|---|
| `obj.s04.streamText` | `L05` | `1280x220` | `[960, 480]` | `top-center` | `{'op': 1.0}` | `{'op': 1.0}` | `m1090(l100): {'op': 1.0}; m1209(l219): {'op': 1.0}` | `ease.linear` |

## Shot `S04-SH03` (Beat `B-08` | Master `1210–1329` | Local `220–339` | `120 f`)

- **V2 Narration Refs:** V2-VO-08
- **On-Screen Copy:** `[DEMO PLACEHOLDER: CITE-01/02]`
- **Background:** `#092426`
- **Initial Composition:** Answer panel centered; citation drawer hidden.
- **Final Composition:** Two light-surface citation cards [DEMO PLACEHOLDER: CITE-01/02] elevated below answer.
- **Camera Behavior:** `{'id': 'cam.axialPull', 'scale': [1.16, 1.06], 'pivot': [960, 540], 'f': [1210, 1329], 'ease': 'ease.transform'}`
- **Cursor Behavior:** Hidden (opacity: 0)
- **Lighting Behavior:** Crisp Warm Pearl #EEF6F2 / #FFFFFF cards on #092426 stage.
- **Reading Hold:** 75 f (2.5s) citation scan [f1243..1318].
- **Transition Entry:** Follows S04-SH02.
- **Transition Exit:** Highlights CITE-01 & verification label.
- **Audio Cue Opportunity:** CUE-13 (f1215: citation drawer chime).
- **Asset Dependencies:** Live cleared CITE-01 / CITE-02 snippets
- **Product Evidence Requirements:** CitationModal.tsx + non-admin visibility check.
- **Quality Acceptance Criteria:** Zero fabricated citations; >= 26px citation type.

### Object Inventory & Frame Keyframes

| Object ID | Layer | Dimensions | Position `(x,y)` | Anchor | Initial Props | Final Props | Keyframes `[local_or_master_f, props]` | Easing |
|---|---|---|---|---|---|---|---|---|
| `obj.s04.citeCard1` | `L06` | `660x190` | `[610, 740]` | `center` | `{'op': 0.0, 'dy': 32}` | `{'op': 1.0, 'dy': 0}` | `m1215(l225): {'op': 0.0, 'dy': 32}; m1237(l247): {'op': 1.0, 'dy': 0}` | `ease.entrance` |
| `obj.s04.citeCard2` | `L06` | `660x190` | `[1310, 740]` | `center` | `{'op': 0.0, 'dy': 32}` | `{'op': 1.0, 'dy': 0}` | `m1221(l231): {'op': 0.0, 'dy': 32}; m1243(l253): {'op': 1.0, 'dy': 0}` | `ease.entrance` |

## Shot `S04-SH04` (Beat `B-08` | Master `1330–1439` | Local `340–449` | `110 f`)

- **V2 Narration Refs:** None (intentional narration pause)
- **On-Screen Copy:** `Grounding check aids verification`
- **Background:** `#092426`
- **Initial Composition:** Two citation cards visible.
- **Final Composition:** CITE-01 rim highlights in Soft Mint; 'Grounding check aids verification' badge clear; pulls back to ModeToggle.
- **Camera Behavior:** `{'id': 'cam.axialPull', 'scale': [1.06, 1.0], 'pivot': [960, 420], 'f': [1330, 1439], 'ease': 'ease.transform'}`
- **Cursor Behavior:** Hidden (opacity: 0)
- **Lighting Behavior:** Soft Mint highlight ring on CITE-01.
- **Reading Hold:** 45 f (1.5s) qualification read.
- **Transition Entry:** Follows S04-SH03.
- **Transition Exit:** T-04 Mode Toggle morph into S05 (f1415..1460).
- **Audio Cue Opportunity:** CUE-14 (f1345: soft confirmation tone).
- **Asset Dependencies:** Grounding qualification badge
- **Product Evidence Requirements:** grounding_service.py (non-guarantee).
- **Quality Acceptance Criteria:** Never phrases grounding as 100% accuracy.

### Object Inventory & Frame Keyframes

| Object ID | Layer | Dimensions | Position `(x,y)` | Anchor | Initial Props | Final Props | Keyframes `[local_or_master_f, props]` | Easing |
|---|---|---|---|---|---|---|---|---|
| `obj.s04.qualBadge` | `L08` | `460x48` | `[960, 880]` | `center` | `{'op': 0.0}` | `{'op': 1.0}` | `m1330(l340): {'op': 0.0}; m1345(l355): {'op': 1.0}` | `ease.entrance` |
