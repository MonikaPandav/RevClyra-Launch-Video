# RevClyra — Script Timing & Duration Validation

**Provisional Target:** `120.0 s` (`00:00–02:00`) | `30 fps` | `3,600 frames` (`0–3599`)  
**Mathematical Verification:** `360 + 390 + 960 + 750 + 690 + 450 = 3,600 frames` (`12 + 13 + 32 + 25 + 23 + 15 = 120 s`). Zero overlaps; zero unintended gaps.

---

## 1. Act-by-Act Timing & Frame Table (`120 s` Provisional)

| Act | Title | Time Range | Duration | Frame Range | Frame Count | Spoken Words | Est. Speech (`145 WPM`) | Reading Holds / Breaths |
|---|---|---|---:|---|---:|---:|---:|---:|
| **Act I** | The Complexity | `00:00–00:12` | `12.0 s` | `0–359` | `360` | `34` | `14.1 s` *(see Risk #1)* | `~0.8 s` *(tight)* |
| **Act II** | Introducing RevClyra | `00:12–00:25` | `13.0 s` | `360–749` | `390` | `22` | `9.1 s` | `~3.9 s` |
| **Act III** | Intelligence in Action | `00:25–00:57` | `32.0 s` | `750–1709` | `960` | `45` | `18.6 s` | **`~13.4 s`** (incl. `3.5s` `A-01` hold) |
| **Act IV** | Built Around Knowledge | `00:57–01:22` | `25.0 s` | `1710–2459` | `750` | `44` | `18.2 s` | `~6.8 s` |
| **Act V** | Knowledge, Connected | `01:22–01:45` | `23.0 s` | `2460–3149` | `690` | `28` | `11.6 s` | **`~11.4 s`** (incl. `3.5s` synthesis hold) |
| **Act VI** | The Clarity Moment | `01:45–02:00` | `15.0 s` | `3150–3599` | `450` | `12` | `5.0 s` | **`~10.0 s`** (incl. `5.0s` logo hold) |
| **Total** | | **`00:00–02:00`** | **`120.0 s`** | **`0–3599`** | **`3,600`** | **`185`** | **`~76.6 s`** | **`~43.4 s` total pauses/holds** |

---

## 2. Speaking Pace Sensitivity Analysis (`185` Words)

| Delivery Pace | Spoken Audio Duration | Available Breathing / UI Hold Time | Assessment |
|---|---:|---:|---|
| `130 WPM` (Very deliberate) | `85.4 s` | `34.6 s` | Comfortable overall, though Act I (`34` words) needs `~15.7 s` (`3.7 s` over `12 s`). |
| `140 WPM` (Measured executive) | `79.3 s` | `40.7 s` | Balanced; Act I still runs `~14.6 s` unless trimmed or overlapped slightly. |
| `145 WPM` (Recommended norm) | `76.6 s` | `43.4 s` | Ideal international launch cadence; leaves `> 43 s` for visual comprehension. |
| `155 WPM` (Crisp energetic) | `71.6 s` | `48.4 s` | Very spacious; Act I takes `13.2 s`. |

---

## 3. Identified Timing Risks & Resolution Options

1. **Risk #1 — Act I Word Density (`34 words` in `12.0 s`):**
   - *Finding:* At `130–145 WPM`, `VO-01` + `VO-02` + `VO-03` (`34` words) takes `~14.1–15.7 s`, exceeding Act I's `12.0 s` window by `2.1–3.7 s`.
   - *Clean Fix (For Phase 6 Storyboard / Phase 9 VO):* Either extend Act I from `12 s` -> `15 s` (shifting `3 s` from Act V/II) **OR** trim `VO-02` to 10 words (*"Across SAP BRIM, critical logic lives in dense technical manuals."*) -> Act I becomes `28` words (`~11.6 s` at `145 WPM`).
2. **Risk #2 — Unverified `[A-01]` Excerpt Length:**
   - Reading hold `B-07` (`3.5 s`) assumes `A-01` is capped at `<= 35` words (`3–4` short lines). Longer excerpts must be trimmed at UI crop level or given extra hold frames during Phase 6.
3. **Risk #3 — Silent Exhibition Caption Pace:**
   - Caption reading speeds assume `~3` words/sec comfortable booth distance reading; all silent captions (`REVCLYRA_SILENT_EXHIBITION_SCRIPT.md`) are `<= 9` words (`1.5–3.0 s`), subject to visual frame testing in Phase 7/8.

---

## 4. Comparison: `120-Second` Target vs. `105-Second` Alternative

| Act | `120 s` Provisional (`3,600 f`) | `105 s` Tight Alternative (`3,150 f`) | What Changes in `105 s` |
|---|---:|---:|---|
| Act I — The Complexity | `12 s` (`360 f`) | `11 s` (`330 f`) | Trims `VO-02` by 6 words |
| Act II — Introducing RevClyra | `13 s` (`390 f`) | `11 s` (`330 f`) | Faster cut to Composer |
| Act III — Intelligence in Action | `32 s` (`960 f`) | `27 s` (`810 f`) | Omits optional Sprint contrast (`B-09`), keeps full Scholar + Citations |
| Act IV — Built Around Knowledge | `25 s` (`750 f`) | `22 s` (`660 f`) | Condenses admin ingestion glimpse (`B-12`) into folder overview |
| Act V — Knowledge, Connected | `23 s` (`690 f`) | `20 s` (`600 f`) | Shortens `B-15` hold from `7 s` -> `4 s` |
| Act VI — The Clarity Moment | `15 s` (`450 f`) | `14 s` (`420 f`) | Retains full `5 s` final brand hold |
| **Total** | **`120 s` (`3,600 f`)** | **`105 s` (`3,150 f`)** | |

### Duration Recommendation *(Subject to Owner Approval)*
- **If Sprint contrast (`B-09`) and Admin Document Upload (`B-12`) are included:** Retain **`120 s` (`3,600 frames`)**—the extra `15 s` is genuinely earned by `3.5 s` reading holds and mandatory mode/evidence disclosures, with zero filler.
- **If the owner prefers focusing strictly on Scholar Q&A + BRIM Domains + Organisation Hub (omitting Sprint & Admin Upload):** Adopt **`105 s` (`3,150 frames`)**, matching the natural `104.2 s` rhythm of the NIVO reference benchmark without any wasted frames.
