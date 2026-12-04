# S02 — Introducing RevClyra (`Act II` | Master `360–749` | Local `0–389`)

> **SIGNATURE MULTICOLOR COLOR OVERRIDE (Owner-confirmed 2026-11-25):** Color values in this document (Deep Teal `#073B3A`/`#092426`, Vibrant Orange `#FF6238`, Soft Mint `#9AC8B2`, Warm Pearl `#F7F6F2` and related tints) are **superseded** for the film by `02_Brand_Identity/REVCLYRA_SIGNATURE_MULTICOLOR_VIDEO_OVERRIDE.md` / `REVCLYRA_SIGNATURE_MULTICOLOR_TOKENS.json`.
> **S02 color mapping:** Lavender-led reveal (`env.lavenderReveal`, Lavender Dream gradient) with white + ink contrast. Official logo unchanged (white plate if needed).
> Timing, frames, shot/object IDs, motion, layout, copy and claim qualifications in this document remain authoritative and unchanged. Never recolor the official logo or authentic captures.

- **Environment:** Dark Intelligence
- **Duration:** `390 frames` (`13.0 s` at `30 fps`)
- **Approval Status:** Proposed Specification — Pending Owner Approval

---

## Shot `S02-SH01` (Beat `B-04` | Master `360–479` | Local `0–119` | `120 f`)

- **V2 Narration Refs:** V2-VO-04
- **On-Screen Copy:** `Meet RevClyra`
- **Background:** `#092426`
- **Initial Composition:** Diagonal wipe completes across frame (f360..383).
- **Final Composition:** Centered [LOGO PLACEHOLDER] + 'Meet RevClyra' on radial-lit Cinematic Teal studio stage.
- **Camera Behavior:** `{'id': 'cam.wideEstablish', 'scale': [1.0, 1.01], 'pivot': [960, 540], 'f': [360, 479], 'ease': 'ease.linear'}`
- **Cursor Behavior:** Hidden (opacity: 0)
- **Lighting Behavior:** Radial teal bloom #144649 centered behind logo.
- **Reading Hold:** 54 f (1.8s) brand settle [f414..468].
- **Transition Entry:** T-01 completes at f383.
- **Transition Exit:** Workspace silhouette rises below.
- **Audio Cue Opportunity:** CUE-05 (f384: warm harmonic reveal chord).
- **Asset Dependencies:** Official vector RevClyra logo (placeholder until supplied)
- **Product Evidence Requirements:** Public name RevClyra confirmed.
- **Quality Acceptance Criteria:** Zero replacement font wordmark claimed as official logo.

### Object Inventory & Frame Keyframes

| Object ID | Layer | Dimensions | Position `(x,y)` | Anchor | Initial Props | Final Props | Keyframes `[local_or_master_f, props]` | Easing |
|---|---|---|---|---|---|---|---|---|
| `obj.s02.radialGlow` | `L02` | `1200x800` | `[960, 500]` | `center` | `{'op': 0.0}` | `{'op': 0.85}` | `m360(l0): {'op': 0.0}; m395(l35): {'op': 0.85}` | `ease.entrance` |
| `obj.s02.logoPlaceholder` | `L11` | `560x160` | `[960, 440]` | `center` | `{'op': 0.0, 'scale': 0.94}` | `{'op': 1.0, 'scale': 1.0}` | `m384(l24): {'op': 0.0, 'scale': 0.94}; m410(l50): {'op': 1.0, 'scale': 1.0}` | `ease.entrance` |
| `obj.s02.meetHeadline` | `L07` | `720x120` | `[960, 580]` | `center` | `{'op': 0.0, 'dy': 20}` | `{'op': 1.0, 'dy': 0}` | `m392(l32): {'op': 0.0, 'dy': 20}; m414(l54): {'op': 1.0, 'dy': 0}` | `ease.entrance` |

## Shot `S02-SH02` (Beat `B-04` | Master `480–599` | Local `120–239` | `120 f`)

- **V2 Narration Refs:** V2-VO-05
- **On-Screen Copy:** `SAP BRIM AI Knowledge Assistant`
- **Background:** `#092426`
- **Initial Composition:** 'Meet RevClyra' centered; lower stage empty.
- **Final Composition:** Category subhead 'SAP BRIM AI Knowledge Assistant' upper third; clean #0E3235 workspace silhouette below.
- **Camera Behavior:** `{'id': 'cam.wideEstablish', 'scale': [1.0, 1.0], 'pivot': [960, 540], 'f': [480, 599], 'ease': 'ease.linear'}`
- **Cursor Behavior:** Hidden (opacity: 0)
- **Lighting Behavior:** Crisp 1px #2E6D6F rim highlight on workspace frame.
- **Reading Hold:** 45 f (1.5s) orientation.
- **Transition Entry:** Follows S02-SH01.
- **Transition Exit:** Axial zoom into Chat Composer.
- **Audio Cue Opportunity:** CUE-06 (f495: subtle pad sustain).
- **Asset Dependencies:** Approved rebranded workspace UI capture/shell
- **Product Evidence Requirements:** App.tsx route structure.
- **Quality Acceptance Criteria:** No cluttered sidebar text or real user emails.

### Object Inventory & Frame Keyframes

| Object ID | Layer | Dimensions | Position `(x,y)` | Anchor | Initial Props | Final Props | Keyframes `[local_or_master_f, props]` | Easing |
|---|---|---|---|---|---|---|---|---|
| `obj.s02.categorySubhead` | `L08` | `980x80` | `[960, 210]` | `center` | `{'op': 0.0, 'dy': 14}` | `{'op': 1.0, 'dy': 0}` | `m486(l126): {'op': 0.0, 'dy': 14}; m506(l146): {'op': 1.0, 'dy': 0}` | `ease.entrance` |
| `obj.s02.workspaceShell` | `L05` | `1480x660` | `[960, 620]` | `center` | `{'op': 0.0, 'dy': 50, 'scale': 0.96}` | `{'op': 1.0, 'dy': 0, 'scale': 1.0}` | `m495(l135): {'op': 0.0, 'dy': 50, 'scale': 0.96}; m525(l165): {'op': 1.0, 'dy': 0, 'scale': 1.0}` | `ease.entrance` |

## Shot `S02-SH03` (Beat `B-05` | Master `600–749` | Local `240–389` | `150 f`)

- **V2 Narration Refs:** V2-VO-06
- **On-Screen Copy:** `One focused conversation.`
- **Background:** `#092426`
- **Initial Composition:** Full workspace silhouette with sidebar.
- **Final Composition:** Cropped Chat Composer (1248px wide, >=65% frame) isolated cleanly on #0E3235; Scholar pill visible.
- **Camera Behavior:** `{'id': 'cam.axialPush', 'scale': [1.0, 1.2], 'pivot': [960, 480], 'f': [600, 749], 'ease': 'ease.transform'}`
- **Cursor Behavior:** Hidden (opacity: 0)
- **Lighting Behavior:** Studio vignette focuses eye on Composer.
- **Reading Hold:** 60 f (2.0s) composer framing [f660..720].
- **Transition Entry:** Follows S02-SH02.
- **Transition Exit:** T-02 continuous push into S03 (f720..765).
- **Audio Cue Opportunity:** CUE-07 (f660: soft UI focus chime).
- **Asset Dependencies:** Cropped ChatInput.tsx + ModeToggle.tsx shell/capture
- **Product Evidence Requirements:** ChatPage.tsx source path.
- **Quality Acceptance Criteria:** Exact composer rect aligns seamlessly across f749 -> f750.

### Object Inventory & Frame Keyframes

| Object ID | Layer | Dimensions | Position `(x,y)` | Anchor | Initial Props | Final Props | Keyframes `[local_or_master_f, props]` | Easing |
|---|---|---|---|---|---|---|---|---|
| `obj.s02.composerHeadline` | `L07` | `920x96` | `[960, 200]` | `center` | `{'op': 0.0, 'dy': 16}` | `{'op': 1.0, 'dy': 0}` | `m615(l255): {'op': 0.0, 'dy': 16}; m635(l275): {'op': 1.0, 'dy': 0}` | `ease.entrance` |
| `obj.chatComposer` | `L05` | `1248x340` | `[960, 500]` | `center` | `{'scale': 0.85, 'op': 0.7}` | `{'scale': 1.0, 'op': 1.0}` | `m600(l240): {'scale': 0.85, 'op': 0.7}; m645(l285): {'scale': 1.0, 'op': 1.0}` | `ease.transform` |
