# RevClyra — Rendering, Mastering & Final Delivery Plan (Phases `13`–`16`)

**Status:** Proposed Pre-Production Delivery Specification — **Zero rendering tools, FFmpeg binaries, or packages installed in Phase 10.**  
**Toolchain Pre-Flight Requirement:** `PRODUCTION_STATUS.md` notes standalone `ffmpeg` / `ffprobe` binaries were absent on this machine during Phase 2 inspection. When Phase 11–16 implementation starts, Claude Code **must verify actual local Node.js, Remotion CLI, Chrome/Chromium headless renderer, and FFmpeg/FFprobe availability** before rendering rather than assuming installed paths.

---

## 1. Proposed Delivery Matrix (`12_Exports/` — Created Only Post-Approval)

| Deliverable | Target Filename Pattern (`12_Exports/`) | Video Spec | Audio Spec | Purpose & Gate |
|---|---|---|---|---|
| **1. Internal WIP Previews** | `12_Exports/Previews/RevClyra_SXX_Preview_INTERNAL.mp4` & `FullFilm_WIP_INTERNAL.mp4` | `1920×1080`, `30 fps`, H.264 | Optional temp / silent; clearly watermarked `INTERNAL PREVIEW` if Gate B incomplete | Phase 12–14 visual review only; **never distributed externally**. |
| **2. Full-Resolution Main Cinematic Launch Film** | `12_Exports/Final/RevClyra_Launch_Film_Master_1080p.mp4` | **MP4 (H.264 High Profile)**, `1920×1080` (`16:9`), `30.00 fps` (`3,600 f`, `120.0 s`), **BT.709** (`colorPrimaries/Transfer/Matrix: bt709`) | **AAC Stereo (`48 kHz`, `256–320 kbps`)** sourced from `48 kHz / 24-bit WAV` master (`~ -14.0 LUFS ±1.0 LU`, `-1.0 dBTP` max, `0` clipping) | Website hero, keynote launch, digital release (**Gate C required**). |
| **3. Silent Exhibition Version** | `12_Exports/Final/RevClyra_Launch_Film_Silent_Exhibition_1080p.mp4` | Identical `1920×1080`, `30 fps`, H.264 BT.709 (`3,600 f`) + bottom-safe `36–44 px` captions | **NO AUDIBLE AUDIO STREAM** *(audio track omitted completely via `includeAudio: false` / `--muted`; a `0 dB` gain setting is NOT silence)* | Trade-show booths, silent autoplay displays (**Gate C required**). |
| **4. Audio Master & Stems** | `09_Audio/Masters/REVCLYRA_MASTER_MIX_48K_24B.wav` & `09_Audio/Stems/*.wav` | N/A | Stereo `48 kHz / 24-bit WAV` master + separate `VO` (mono), `MUSIC` (stereo), `SFX` (stereo) stems where available | Archival localization & future recuts (**Phase 15**). |
| **5. Subtitles & Timed Captions** | `12_Exports/Captions/RevClyra_EN_Subtitles.srt` / `.vtt` | N/A | Time-aligned to verified `V2` measured VO WAV timestamps (`0–3599`) | Accessibility & social embeds (**Phase 15–16**). |
| **6. Complete Remotion Source + Rights/QA Package** | `11_Remotion/` + `08_Assets/` + `09_Audio/Licenses/` + `13_Quality_Assurance/REVCLYRA_FINAL_TECHNICAL_QA.md` | Complete reproducible TS project | Verified license receipts mapped `1:1` to every font/graphic/capture/audio asset | Auditability & commercial clearance (**Gate C**). |

---

## 2. Final Codec, Bitrate & Technical QA Confirmation Rule

- Exact CRF / CBR/VBR bitrate targets (e.g., high-bitrate web master `15–25 Mbps` vs. ProRes 422 HQ mezzanine if archival intermediate is requested), pixel format (`yuv420p` for universal browser/event hardware compatibility), and BT.709 color tagging **must be confirmed against target distribution platforms and verified on actual Remotion + FFprobe render outputs in Phase 16**.
- Technical QA must run actual `ffprobe` / media checks confirming exact `3,600` frames (`120.00 s` at `30 fps`), BT.709 metadata, Main film AAC stream + measured LUFS/dBTP, and **zero audio stream presence** on the Silent Exhibition export before Gate C sign-off.
