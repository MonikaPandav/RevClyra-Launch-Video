# RevClyra — Typography Motion Specification

**Typefaces (Proposed Pending Licensing):** `Manrope` (Headlines), `DM Sans` (UI & Supporting/Captions), `JetBrains Mono` (Badges/Citations).  
**Rule:** Text **must settle completely** before reading holds begin; never distort, stretch, or obscure factual qualifications (`Sprint: Model-Only (Unverified)`, `Preliminary Keyword Topic Evidence`).

---

## 1. Typography Motion Behaviors (`1920 × 1080`)

| Text Category | Size (`px`) | Entrance Motion | Hold Rule | Exit Motion | Accessibility & Contrast Check |
|---|---:|---|---|---|---|
| **Hero Headlines** (`S01-SH01`, `S10-SH01`) | `120–150 px` | `prim.maskReveal` upward (`dy: +24 -> 0 px`, `op: 0 -> 1`, `18 f`, `ease.entrance`) | Min `45 f` (`1.5 s`) rock-steady | `prim.fade` + `dy: 0 -> -16 px` (`12 f`, `ease.exit`) | `#073B3A` on `#F7F6F2` (`11.45:1` AAA); `#FFFFFF` on `#092426` (`16.25:1` AAA). |
| **Major Statements** (`S02-SH01`, `S06-SH01`, `S09-SH02`) | `96–120 px` | Line-by-line stagger (`5 f` offset between lines, `16 f` each, `ease.entrance`) | Min `45–60 f` (`1.5–2.0 s`) | Diagonal mask or clean fade (`14 f`) | Never exceed 2 lines inside `1728 px` safe width. |
| **Feature Headlines** (`S01-SH02..03`, `S02-SH03`, `S07`, `S08`) | `64–88 px` | Word-group / phrase mask (`dy: +18 -> 0 px`, `16 f`) | Min `45 f` (`1.5 s`) | Clean fade (`12 f`) | Always placed in open perimeter above/beside UI cards. |
| **Supporting Statements** (`S02-SH02`, `S05`, `S06`) | `36–48 px` | `prim.slide` (`dy: +12 -> 0 px`, `14 f`), enters `6 f` after parent headline | Min `60 f` (`2.0 s`) | `prim.fade` (`10 f`) | `#2D5453` on `#F7F6F2` (`7.75:1` AAA); `#A9C5BF` on `#0E3235` (`7.49:1` AAA). |
| **Hero Chat Text** (`S03-SH02`, `S04-SH01..02`) | `32–40 px` | `Q-01`: `prim.textType` (`ease.linear`); `A-01`: `prim.textStream` (`ease.linear`) | **`120 f` (`4.0 s`) settled hold** in `S04-SH02` | Fades cleanly on container exit | Capped at `<= 35` words (`3–4` lines); `0°` flat angle required. |
| **Important Citations** (`S04-SH03..04`) | `26–32 px` | Enters attached to light `#FFFFFF`/`#EEF6F2` citation card (`20 f`, `ease.entrance`) | Min `75 f` (`2.5 s`) | Pulls back with drawer (`14 f`) | `#073B3A` & `#B8320E` (`5.55–12.38:1` AA/AAA). |
| **Module Labels** (`S06-SH02`) | `24–28 px` | Enters inside staggered module card (`4 f` per card) | Min `75 f` (`2.5 s`) | Docks into connector line | Full SAP BRIM names spelled out alongside `SOM/CC/CI/FI-CA`. |
| **Technical Qualifications** (`S04-SH04`, `S05-SH02`, `S07-SH04`) | `24–28 px` | Enters **simultaneously** with parent card (`0 f` lag)—never delayed after feature claim! | **Locked visible for 100% of parent shot** | Exits only when parent card exits | Mandatory `#073B3A` dark ink on `#CBE5D8`/`#ECEBE4` pills (`>= 4.95:1` AA). |
| **Silent-Exhibition Captions** (`L10`) | `36–44 px` | Clean `8 f` opacity fade inside bottom `110 px` scrim (`y = 975..1050`) | Min `60–90 f` (`2.0–3.0 s`) | Clean `8 f` fade before next scene | Max `<= 9` words per caption; `>= 7:1` scrimmed contrast. |
| **Final Tagline** (`S10-SH02..03`) | Master Logo | Horizon-arc mask sweep (`28 f`, `ease.entrance`) completing **before `f3450`** | **`150 f` (`5.0 s`) zero-motion hold (`f3450–3599`)** | Clean fade or loop end (`f3599`) | Exact verbatim string: *"Revenue intelligence, made clear."* |
