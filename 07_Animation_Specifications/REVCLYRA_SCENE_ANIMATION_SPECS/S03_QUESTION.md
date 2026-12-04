# S03 — The Question (`Act III` | Master `750–989` | Local `0–239`)

> **SIGNATURE MULTICOLOR COLOR OVERRIDE (Owner-confirmed 2026-11-25):** Color values in this document (Deep Teal `#073B3A`/`#092426`, Vibrant Orange `#FF6238`, Soft Mint `#9AC8B2`, Warm Pearl `#F7F6F2` and related tints) are **superseded** for the film by `02_Brand_Identity/REVCLYRA_SIGNATURE_MULTICOLOR_VIDEO_OVERRIDE.md` / `REVCLYRA_SIGNATURE_MULTICOLOR_TOKENS.json`.
> **S03 color mapping:** Soft lavender stage (`env.lavenderSoft`) around a clean white chat interface; send button ink `#232323` / white label (was orange).
> Timing, frames, shot/object IDs, motion, layout, copy and claim qualifications in this document remain authoritative and unchanged. Never recolor the official logo or authentic captures.

- **Environment:** Dark Intelligence
- **Duration:** `240 frames` (`8.0 s` at `30 fps`)
- **Approval Status:** Proposed Specification — Pending Owner Approval

---

## Shot `S03-SH01` (Beat `B-06` | Master `750–829` | Local `0–79` | `80 f`)

- **V2 Narration Refs:** V2-VO-07
- **On-Screen Copy:** `Scholar Mode • Retrieved & Grounded`
- **Background:** `#092426`
- **Initial Composition:** Cropped Chat Composer at 1.20x macro scale.
- **Final Composition:** Cursor confirms Scholar mode pill (#9AC8B2); 'Scholar Mode • Retrieved & Grounded' clear.
- **Camera Behavior:** `{'id': 'cam.macroCloseUp', 'scale': [1.2, 1.24], 'pivot': [960, 440], 'f': [750, 829], 'ease': 'ease.linear'}`
- **Cursor Behavior:** Moves (520,480)->(420,385) f752..768; clicks Scholar f780..788.
- **Lighting Behavior:** Soft Mint rim glow on Scholar pill.
- **Reading Hold:** 30 f (1.0s) badge read.
- **Transition Entry:** T-02 completes at f765.
- **Transition Exit:** Cursor moves into input line.
- **Audio Cue Opportunity:** CUE-08 (f780: tactile mode select click).
- **Asset Dependencies:** ModeToggle.tsx capture
- **Product Evidence Requirements:** ModeToggle.tsx verified in source.
- **Quality Acceptance Criteria:** Cursor lands exact inside Scholar pill bounds.

### Object Inventory & Frame Keyframes

| Object ID | Layer | Dimensions | Position `(x,y)` | Anchor | Initial Props | Final Props | Keyframes `[local_or_master_f, props]` | Easing |
|---|---|---|---|---|---|---|---|---|
| `obj.modeToggle` | `L05` | `360x56` | `[440, 380]` | `center` | `{'glow': 0.0}` | `{'glow': 1.0}` | `m765(l15): {'glow': 0.0}; m790(l40): {'glow': 1.0}` | `ease.transform` |
| `obj.cursor` | `L09` | `28x32` | `[520, 480]` | `top-left` | `{'x': 520, 'y': 480, 'op': 0.0}` | `{'x': 420, 'y': 385, 'op': 1.0}` | `m752(l2): {'x': 520, 'y': 480, 'op': 0.0}; m768(l18): {'x': 420, 'y': 385, 'op': 1.0}; m780(l30): {'scale': 0.92}; m788(l38): {'scale': 1.0}` | `ease.transform` |

## Shot `S03-SH02` (Beat `B-06` | Master `830–929` | Local `80–179` | `100 f`)

- **V2 Narration Refs:** V2-VO-07
- **On-Screen Copy:** `[DEMO PLACEHOLDER: Q-01]`
- **Background:** `#092426`
- **Initial Composition:** Empty Composer input with blinking caret.
- **Final Composition:** Approved synthetic BRIM query [DEMO PLACEHOLDER: Q-01] fully typed at 32-40px.
- **Camera Behavior:** `{'id': 'cam.macroCloseUp', 'scale': [1.24, 1.28], 'pivot': [960, 440], 'f': [830, 929], 'ease': 'ease.linear'}`
- **Cursor Behavior:** Moves aside to resting park (1320, 560) f830..846.
- **Lighting Behavior:** Clean #FFFFFF query contrast on #0E3235.
- **Reading Hold:** 36 f (1.2s) readable query check [f893..929].
- **Transition Entry:** Follows S03-SH01.
- **Transition Exit:** Cursor glides to Submit button.
- **Audio Cue Opportunity:** CUE-09 (f836..920: soft deterministic keystroke rhythm).
- **Asset Dependencies:** Approved demo Q-01 string (shorter 10-word vs 16-word candidate pending live test)
- **Product Evidence Requirements:** Runtime Q-01 reproduction required.
- **Quality Acceptance Criteria:** Zero line-clipping; deterministic Math.floor(t*len) char count.

### Object Inventory & Frame Keyframes

| Object ID | Layer | Dimensions | Position `(x,y)` | Anchor | Initial Props | Final Props | Keyframes `[local_or_master_f, props]` | Easing |
|---|---|---|---|---|---|---|---|---|
| `obj.s03.queryText` | `L05` | `1100x96` | `[910, 475]` | `left` | `{'chars': 0}` | `{'chars': 'len(Q01)'}` | `m836(l86): {'chars': 0}; m920(l170): {'chars': 'len(Q01)'}` | `ease.linear` |
| `obj.s03.caret` | `L05` | `3x40` | `[360, 475]` | `center` | `{'op': 1.0}` | `{'op': 1.0}` | `m830(l80): {'op': 1.0}; m845(l95): {'op': 0.0}; m860(l110): {'op': 1.0}` | `ease.linear` |

## Shot `S03-SH03` (Beat `B-06` | Master `930–989` | Local `180–239` | `60 f`)

- **V2 Narration Refs:** None (intentional narration pause)
- **On-Screen Copy:** `Ask across SAP BRIM.`
- **Background:** `#092426`
- **Initial Composition:** Complete Q-01 visible in input bar; cursor parked.
- **Final Composition:** Cursor clicks Vibrant Orange #FF6238 Send button; ripple triggers vertical container expansion.
- **Camera Behavior:** `{'id': 'cam.macroCloseUp', 'scale': [1.28, 1.28], 'pivot': [960, 440], 'f': [930, 989], 'ease': 'ease.linear'}`
- **Cursor Behavior:** Glides (1320,560)->(1530,475) f930..948; clicks f950..960; fades out.
- **Lighting Behavior:** Vibrant Orange #FF6238 submit pulse.
- **Reading Hold:** 15 f.
- **Transition Entry:** Follows S03-SH02.
- **Transition Exit:** T-03 container expansion into S04 (f960..1005).
- **Audio Cue Opportunity:** CUE-10 (f950: crisp submit chime).
- **Asset Dependencies:** Send icon button
- **Product Evidence Requirements:** messages.py POST /stream path.
- **Quality Acceptance Criteria:** Zero implied processing speed claim.

### Object Inventory & Frame Keyframes

| Object ID | Layer | Dimensions | Position `(x,y)` | Anchor | Initial Props | Final Props | Keyframes `[local_or_master_f, props]` | Easing |
|---|---|---|---|---|---|---|---|---|
| `obj.s03.sendBtn` | `L05` | `64x64` | `[1530, 475]` | `center` | `{'scale': 1.0, 'ripple': 0.0}` | `{'scale': 1.0, 'ripple': 1.0}` | `m950(l200): {'scale': 1.0}; m954(l204): {'scale': 0.94}; m960(l210): {'scale': 1.0, 'ripple': 1.0}` | `ease.transform` |
| `obj.cursor` | `L09` | `28x32` | `[1320, 560]` | `top-left` | `{'x': 1320, 'y': 560}` | `{'x': 1530, 'y': 475, 'op': 0.0}` | `m930(l180): {'x': 1320, 'y': 560}; m948(l198): {'x': 1530, 'y': 475}; m970(l220): {'op': 0.0}` | `ease.transform` |
