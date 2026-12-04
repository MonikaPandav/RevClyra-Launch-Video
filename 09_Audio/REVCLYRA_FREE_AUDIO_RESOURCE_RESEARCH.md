# RevClyra — Free Commercially Cleared Audio Resource Research *(Phase 15A)*

**Status:** Pre-Acquisition Research & Licensing Audit Only — **No Audio Purchased, Generated, Synthesized, or Approved Yet**  
**Governing Rules:** `AGENTS.md §8` (no assumed commercial rights; staged license proof required in `09_Audio/Licenses/`) & `09_Audio/REVCLYRA_AUDIO_RIGHTS_REGISTER.md`  
**Intended Commercial Distribution:** Industry **Exhibitions**, **LinkedIn**, and **RevClyra Company Website** *(Free resources only; zero attribution strongly preferred for clean corporate product film presentation)*  
**Target Film Spec:** `120.0 s` (`3,600 frames @ 30 fps`), stereo master target `48 kHz / 24-bit WAV` (`-14.0 LUFS ±1.0 LU`, `-1.0 dBTP`) + silent exhibition variant

---

## Executive Summary & Disqualified Free-Tier Traps

Many widely promoted "free" audio tools and libraries **prohibit commercial launch films, require mandatory on-screen attribution incompatible with an uncredited corporate launch video, or restrict usage outside a single video platform**. This audit verified current official provider documentation across AI text-to-speech (TTS), instrumental music libraries, and sound-effects (SFX) archives before recommending candidates.

### Critical Disqualified / Rejected Free Options *(Do Not Use)*

| Category | Resource / Provider | Official Policy Finding | Reason Rejected / Flagged |
|---|---|---|---|
| **AI TTS** | **ElevenLabs Free Plan** (`https://help.elevenlabs.io/`) | Explicitly non-commercial (`$0` tier covers personal/testing only; mandatory visible `"elevenlabs.io"` credit; commercial rights start at paid *Starter* plan `~$6/mo`). | Fails commercial exhibition/LinkedIn/website launch clearance on Free tier. |
| **AI TTS** | **`edge-tts` Python Wrappers** (`rany2/edge-tts`) | Unofficial open-source scraper targeting Microsoft Edge's consumer Read-Aloud endpoint (`GPLv3` wrapper code only; no Microsoft commercial audio license). | High copyright/ToS breach risk; Microsoft directs commercial TTS to Azure AI Speech. |
| **AI TTS** | **Piper TTS — `en_US-amy` / `libritts_r`** (`https://huggingface.co/rhasspy/piper-voices`) | Engine code is MIT, but individual voice models inherit upstream dataset terms (`amy` traces through Mycroft Mimic 3 / Blizzard lineages without blanket commercial warranty; `libritts_r` is `CC BY 4.0` requiring attribution). | Uncertain upstream voice dataset commercial provenance (`amy`) or forced credit (`libritts_r`). |
| **AI TTS** | **Microsoft Clipchamp Free Tier** (`https://app.clipchamp.com/`) | Commercially allowed *only* inside Clipchamp-rendered video projects; prohibits extracting raw standalone `.wav`/`.mp3` audio stems. | Incompatible with standalone `48 kHz / 24-bit WAV` multi-stem Remotion audio pipeline. |
| **Music** | **YouTube Audio Library** (`https://support.google.com/youtube/answer/3376882`) | Standard tracks are licensed for YouTube creators; Google explicitly disclaims legal guidance/coverage for **off-YouTube** commercial websites, ads, or physical exhibitions. | Fails guaranteed LinkedIn, company website, and exhibition distribution clearance. |
| **Music** | **FreePD.com** | Original FreePD website has closed (`CC0` tracks survive only via community mirrors without single-party official hosting warranty). | Prefer verified active platforms with downloadable license certificates or explicit ToS. |
| **SFX** | **BBC Sound Effects** *(RemArc License)* (`https://sound-effects.bbcrewind.co.uk/`) | Strictly personal, educational, and research only; commercial use requires paid Pro Sound Effects licensing. | Fails commercial launch clearance. |
| **SFX** | **Zapsplat Free Tier** (`https://www.zapsplat.com/licensing/`) | Commercial use permitted on Free account, **but mandatory credit** (`"ZapSplat"`) required unless paid Gold/Premium plan is purchased. | Triggers uncredited-product-film conflict (`REVCLYRA_AUDIO_RIGHTS_REGISTER.md`). |

---

## 1. AI Text-to-Speech Narration — 3 Verified Free Female Candidates

**Owner Creative Target:** AI-generated female voice, **neutral international English accent**, **warm, composed, and professional** delivery at `~135–140 WPM` (`153` words across `23` segments), accurate pronunciation of **`Rev-Kly-Rah`** (`/ˈrɛv.klaɪ.rə/`) and **`S-A-P BRIM`** (`/brɪm/`).

### Candidate VO-1 *(Primary Recommended — Unlimited Local Open-Weight)*: Kokoro-82M (`af_heart` / `bf_emma`)

| Attribute | Verified Specification |
|---|---|
| **Provider Name** | `hexgrad` (Kokoro-82M — StyleTTS 2 + ISTFTNet open-weight model) |
| **Official Website** | `https://huggingface.co/hexgrad/Kokoro-82M` |
| **Specific Voice / Asset Name** | **`af_heart`** (US English female, Grade `A` warm natural reference) or **`bf_emma`** (British English female, crisp neutral international register); alternate **`af_bella`** (`A-`) |
| **Free-Tier Limitations** | 100% free & unlimited local execution (no character quotas, subscriptions, or API throttling). Requires Python local inference (`kokoro` + `misaki` G2P) and local WAV upsampling (`24 kHz -> 48 kHz / 24-bit`). No built-in studio web GUI required unless run via local script. |
| **Download / Output Format** | Uncompressed **`24 kHz` mono WAV** (`soundfile.write(..., 24000)`); resample cleanly offline to `48 kHz / 24-bit` WAV for mix parity. |
| **Commercial-Use Permissions** | **Permitted** — weights & code distributed under **Apache License 2.0**. |
| **Exhibition-Use Permissions** | **Permitted** (worldwide offline/trade-show playback covered under Apache 2.0). |
| **Social-Media (LinkedIn) Permissions** | **Permitted** without platform or monetization caps. |
| **Website Distribution Permissions** | **Permitted** on RevClyra product landing/launch pages. |
| **Attribution Requirements** | **Not required** on rendered commercial launch video outputs *(Apache 2.0 notice requirement applies only if redistributing model code/weights)*. |
| **Licensing Restrictions** | Standard Apache 2.0 trademark non-use and "AS-IS" no-warranty clauses; retain archived Hugging Face model card + `LICENSE` snapshot in `09_Audio/Licenses/`. Note: verify third-party brand pronunciation (`Rev-Kly-Rah`) via Misaki inline IPA syntax `[RevClyra](/ˈɹɛv.klaɪ.ɹə/)` during auditioning. |
| **Official Licensing Evidence URL** | `https://huggingface.co/hexgrad/Kokoro-82M` · `https://www.apache.org/licenses/LICENSE-2.0` |
| **Suitability for RevClyra** | **Highest autonomy & zero recurring cost:** Allows unlimited frame-accurate segment-by-segment timing tweaks (`V2-VO-01..22`), custom IPA stress tuning, and zero cloud billing card requirements. Blend `af_heart` + `bf_emma` or select `bf_emma`/`af_heart` after 3-line voice test. |

---

### Candidate VO-2 *(Cloud Enterprise SSML Precision — Perpetual Free Tier)*: Microsoft Azure AI Speech (`F0`)

| Attribute | Verified Specification |
|---|---|
| **Provider Name** | Microsoft Azure AI Speech *(Foundry Tools / Cognitive Services Speech)* |
| **Official Website** | `https://azure.microsoft.com/en-us/pricing/details/cognitive-services/speech-services/` |
| **Specific Voice / Asset Name** | **`en-GB-SoniaNeural`** (UK English female — soft, gentle, clear narration register; ~150 WPM baseline) or **`en-US-AvaNeural`** (US English female — warm, pleasant, conversational tone) |
| **Free-Tier Limitations** | **`F0` Free Tier:** `500,000` prebuilt neural characters/month perpetually free (`0` expiration after trial), strictly capped at **1 `F0` resource per region per Azure subscription** and low throttling (~20 requests/min). *Note:* RevClyra's entire `153`-word script is `~950` characters (`< 0.2%` of monthly allowance). Excludes Neural **HD** voices and Custom Neural Voice on `F0`. Requires an active Azure account/subscription. |
| **Download / Output Format** | Uncompressed **`48 kHz` or `24 kHz` RIFF PCM WAV** via REST/CLI/Speech Studio (`riff-48khz-16bit-mono-pcm`); convert bit-depth cleanly to `24-bit` for DAW mastering. |
| **Commercial-Use Permissions** | **Permitted** on a valid Azure subscription resource (`F0` or `S0`) per Microsoft Azure Online Services Terms. *(Must use official Azure Speech endpoint, never unofficial `edge-tts` wrappers.)* |
| **Exhibition-Use Permissions** | **Permitted** across commercial events, kiosks, and sales decks. |
| **Social-Media (LinkedIn) Permissions** | **Permitted**. |
| **Website Distribution Permissions** | **Permitted**. |
| **Attribution Requirements** | **Not required**. |
| **Licensing Restrictions** | Must obey Microsoft Responsible AI / Acceptable Use Policy (no impersonation without consent; comply with any regional synthetic-voice transparency disclosure laws; do not misrepresent synthetic narration as human if queried). Archive Azure `F0` resource pricing & Service Terms PDF in `09_Audio/Licenses/`. |
| **Official Licensing Evidence URL** | `https://azure.microsoft.com/en-us/pricing/details/cognitive-services/speech-services/` · `https://learn.microsoft.com/en-us/azure/ai-services/speech-service/speech-synthesis-markup-pronunciation` |
| **Suitability for RevClyra** | **Best SSML timing & pronunciation control:** Native `<phoneme alphabet="ipa" ph="...">` + `<prosody rate="...">` lets an audio editor dial in `V2-VO-02`, `V2-VO-11`, and `V2-VO-12` to exact frame windows before export, plus native `48 kHz` WAV support. |

---

### Candidate VO-3 *(Cloud Studio / Neural2 — Monthly Free Allowance)*: Google Cloud Text-to-Speech

| Attribute | Verified Specification |
|---|---|
| **Provider Name** | Google Cloud Text-to-Speech |
| **Official Website** | `https://cloud.google.com/text-to-speech` |
| **Specific Voice / Asset Name** | **`en-US-Neural2-F`** (US female, full SSML `<phoneme>` + `<prosody>` support) or **`en-GB-Neural2-A`** (UK female, neutral international register); optional **`en-US-Studio-O`** (broadcast narration voice, *with SSML tag restrictions flagged below*) |
| **Free-Tier Limitations** | Monthly recurring free tier covers **`1,000,000` characters/month** for **Neural2** and **Studio** voices (`4,000,000` characters/month for WaveNet/Standard). Requires a Google Cloud account with billing enabled to authenticate API requests (remains `$0.00` within free quota). |
| **Download / Output Format** | Uncompressed **`LINEAR16` (16-bit PCM WAV)** with explicit **`sampleRateHertz: 48000`** (`MP3` and `OGG_OPUS` also supported). Convert bit-depth cleanly to `24-bit` for mix master. |
| **Commercial-Use Permissions** | **Permitted** — stateless/resourceless API (`Customer Data` text and audio are neither logged nor used for model training per Service Terms); commercial distribution owned/permitted cleanly. |
| **Exhibition-Use Permissions** | **Permitted**. |
| **Social-Media (LinkedIn) Permissions** | **Permitted**. |
| **Website Distribution Permissions** | **Permitted**. |
| **Attribution Requirements** | **Not required** (standard Cloud TTS usage carries no attribution mandate). |
| **Licensing Restrictions** | Comply with Google Cloud Terms of Service & Acceptable Use Policy (strictly no reverse-engineering/cloning Google voices). **Technical SSML Caveat:** **`en-US-Studio-O`** does **not** support `<mark>`, `<emphasis>`, `<prosody pitch>`, or `<lang>` tags — use `Neural2` (`en-US-Neural2-F` or `en-GB-Neural2-A`) if pitch/emphasis SSML tuning is needed for `Rev-Kly-Rah`. |
| **Official Licensing Evidence URL** | `https://cloud.google.com/text-to-speech/pricing` · `https://cloud.google.com/terms/service-terms` · `https://cloud.google.com/text-to-speech/docs/ssml` |
| **Suitability for RevClyra** | **Best broadcast clarity + native `48 kHz` PCM:** High-intelligibility delivery on SAP BRIM multi-syllable technical terminology (`Subscription Order Management`, `Convergent Charging`, `Convergent Invoicing`, `Contract Accounting`). |

---

## 2. Cinematic Instrumental Background Music — 3 Verified Free Candidates

**Owner Creative Target:** Minimalist cinematic electronic instrumental (`~95–115 BPM` target, **strictly zero vocals**, subtle 6-act arc, quiet density through `HOLD-01` reading window `f1090–1209`, controlled decay to `-inf` across `HOLD-03` `f3450–3599`).

### Candidate MUS-1 *(Zero Attribution, Verified Tech Track — Loop/Extension & Broadcast Caveat)*: Mixkit — *"Digital Clouds"* *(or "Close Up" / "Infinity")*

| Attribute | Verified Specification |
|---|---|
| **Provider Name** | Mixkit *(Envato)* |
| **Official Website** | `https://mixkit.co/free-stock-music/technology/` |
| **Specific Voice / Asset Name** | ***"Digital Clouds"*** by Alejandro Magaña *(A.M.)* (`1:41`, Chillout / Electronic / Technology); alternates on same license: ***"Close Up"*** by Michael Ramir C. (`1:35`, Corporate / Technology) or ***"Infinity"*** by Arulo (`1:43`, Electronic / Ambient) |
| **Free-Tier Limitations** | Unlimited free downloads with zero sign-up required. **Format & Duration Limitation:** Mixkit serves Stock Music in **MP3** only (no WAV or separated stems), and all three matching tracks run **`95–103 s`** (`< 120.0 s` film runtime). Requires bar-aligned DAW loop/extension to reach `120.0 s` (`3,600 frames`) + high-quality conversion to `48 kHz / 24-bit WAV`. |
| **Download Format** | **MP3** (`mixkit.co` does not provide lossless WAV or multitrack stems for free Stock Music). |
| **Commercial-Use Permissions** | **Permitted** for online marketing ads, corporate/product videos, podcasts, and internet video-on-demand under the **Mixkit Stock Music Free License**. |
| **Exhibition-Use Permissions** | **Conditional / Flagged:** Permitted inside online/digital video presentations shown on booth screens or sales decks, **but Mixkit Stock Music Free License explicitly excludes TV & Radio broadcasts, video games, and physical CDs/DVDs**. Confirm exhibition usage remains strictly digital/booth video playback (never live PA radio/TV broadcast). |
| **Social-Media (LinkedIn) Permissions** | **Permitted** (`Mixkit Free License` explicitly covers social media video posts and paid social ads). |
| **Website Distribution Permissions** | **Permitted** (explicitly allows internet streaming and company website video embeds). |
| **Attribution Requirements** | **Not required** under Mixkit Free License. |
| **Licensing Restrictions** | Cannot redistribute raw audio standalone, sell as stock, remix into standalone music-only releases, or register the track with Content ID / rights management. If a third-party Content ID claim ever hits YouTube/social, email `team@mixkit.co` for release. |
| **Official Licensing Evidence URL** | `https://mixkit.co/license/` |
| **Suitability for RevClyra** | **Best zero-credit immediate tech match** if an audio editor performs a seamless `19 s` bar-aligned extension (`101 s -> 120.0 s`) and confirms exhibition use stays digital kiosk/booth rather than TV broadcast. |

---

### Candidate MUS-2 *(Zero Attribution, Broad Exhibition Clearance — Catalog Selection & Content-ID Verification Required)*: Pixabay Music *(Curated `>= 2:00` Minimal Tech Instrumental)*

| Attribute | Verified Specification |
|---|---|
| **Provider Name** | Pixabay Audio Library *(Canva / Pixabay)* |
| **Official Website** | `https://pixabay.com/music/` *(Tags: `technology`, `minimal`, `ambient`, `instrumental`)* |
| **Specific Voice / Asset Name** | **Pending Owner Audition Selection** (`>= 2:00` duration, `95–115 BPM` instrumental filter under `https://pixabay.com/music/`). *(Audit note: Pixabay's live search catalog requires interactive account-based selection & **Pixabay Audio License Certificate** download rather than trusting unverified third-party mirrors.)* |
| **Free-Tier Limitations** | Free Pixabay account recommended/needed to download and retain your timestamped **Pixabay Audio License Certificate** for Content-ID disputes. Track quality varies by contributor (mostly MP3; select contributors upload higher-bitrate MP3/WAV). No separated stems provided. |
| **Download Format** | Typically **MP3** *(occasional WAV if uploaded by creator)*. |
| **Commercial-Use Permissions** | **Permitted** — irrevocable, worldwide, non-exclusive, royalty-free right for commercial videos, client work, and paid promotions integrated into a larger work. |
| **Exhibition-Use Permissions** | **Permitted** — Pixabay Content License permits public performance/playback inside exhibitions, installations, and corporate events (no Mixkit-style TV/radio/DVD carve-out, though Pixabay disclaims absolute guarantee on third-party underlying samples). |
| **Social-Media (LinkedIn) Permissions** | **Permitted** (YouTube, LinkedIn, Instagram, etc.). |
| **Website Distribution Permissions** | **Permitted** (company website product launch embed). |
| **Attribution Requirements** | **Not required** under Pixabay Content License. |
| **Licensing Restrictions** | **High Operational Caveat — Content ID & Third-Party Disclaimer:** Contributors occasionally register Pixabay tracks with YouTube/social Content-ID distributors, causing automated claims upon upload. Owner **must** save the per-track **Pixabay License Certificate** PDF/TXT to `09_Audio/Licenses/` and run a pre-premiere unlisted Content-ID check before public launch. Also note Pixabay provides audio "as-is" without indemnification for third-party sample claims. Cannot redistribute audio standalone. |
| **Official Licensing Evidence URL** | `https://pixabay.com/service/license-summary/` · `https://pixabay.com/service/terms/` |
| **Suitability for RevClyra** | **Strongest free zero-attribution option for physical exhibitions + >= 2:00 native length** *once* a specific track (`>= 2:00`, zero vocals, minimal piano/synth pulse) passes an unlisted Content-ID dry run and its License Certificate is archived. |

---

### Candidate MUS-3 *(Full `2:30+` Uncut Length & Broad Commercial Rights — Attribution Waiver Caveat)*: Incompetech (`"Chill Wave"` / `"Clean Soul"`) or Chosic CC-BY (`"Minimal Technology Corporate | Startup"`)

| Attribute | Verified Specification |
|---|---|
| **Provider Name** | **Incompetech** *(Kevin MacLeod)* or **Chosic** *(Alex-Productions)* |
| **Official Website** | `https://incompetech.com/music/royalty-free/` · `https://www.chosic.com/free-music/tag/technology/` |
| **Specific Voice / Asset Name** | Option 3A: ***"Chill Wave"*** by Kevin MacLeod (`100 BPM`, electronic/ambient synth, `CC BY 4.0`) · Option 3B: ***"Clean Soul"*** by Kevin MacLeod (`5:07`, calming minimal ambient, `CC BY 4.0`) · Option 3C: ***"Minimal Technology Corporate \| Startup"*** by Alex-Productions (`02:33`, corporate minimal tech, `CC BY 4.0` on Chosic) |
| **Free-Tier Limitations** | Free high-bitrate download with zero duration shortfall (`2:33–5:07` covers full `120.0 s` film cleanly without looping). Single stereo mix only (no stems); must edit clean `120.0 s` tail fade at `f3450–3599`. |
| **Download Format** | **MP3** *(high-bitrate standard free download; WAV stems unavailable on free CC-BY tier)*. |
| **Commercial-Use Permissions** | **Permitted** under **Creative Commons Attribution 4.0 International (`CC BY 4.0`)**, including commercial films, corporate ads, and monetized uploads. |
| **Exhibition-Use Permissions** | **Permitted** (`CC BY 4.0` grants worldwide public performance and exhibition rights without broadcast carve-outs). |
| **Social-Media (LinkedIn) Permissions** | **Permitted**. |
| **Website Distribution Permissions** | **Permitted**. |
| **Attribution Requirements** | **MANDATORY on Free Tier:** Must display exact title, artist, source URL, and CC BY 4.0 license link visibly (e.g., inside LinkedIn post caption, website footer/player caption, and exhibition signage or discrete end-frame text). *To omit attribution, a paid single-track commercial waiver must be purchased.* |
| **Licensing Restrictions** | **Governance Conflict Flag (`09_Audio/REVCLYRA_AUDIO_RIGHTS_REGISTER.md` §1):** Current Rights Register rejects attribution-required CC-BY libraries *unless* clean visible placement is approved in LinkedIn caption, webpage caption, and exhibition placard without cluttering Scene 10's protected clean lockup (`f3450–3599`). |
| **Official Licensing Evidence URL** | `https://creativecommons.org/licenses/by/4.0/` · `https://incompetech.com/` · `https://www.chosic.com/free-music/` |
| **Suitability for RevClyra** | **Reliable tempo (`100 BPM` on *"Chill Wave"*) and full runtime (`2:33+`) backup** if the owner accepts mandatory written music credit in LinkedIn post/page/exhibition metadata, or serves as cleanest `CC BY 4.0` option without Mixkit's broadcast restriction. |

---

## 3. Minimum Necessary Sound-Effects Collection (`SFX-01`..`SFX-16`)

Our film design (`REVCLYRA_SFX_LIBRARY_SPEC.md`) reuses **`16` restrained tactile SFX types** across **`32` timeline cues (`CUE-01`..`CUE-32`)**. Unlike Mixkit's music license, **Mixkit's Sound Effects Free License permits broad commercial projects, exhibitions/events, websites, social media, and filmmaking** in native **`WAV` + `MP3`** formats with **zero attribution**. Pairing Mixkit SFX with lossless **`CC0 1.0` Public Domain WAVs** (`Freesound CC0` + `Kenney.nl Interface Sounds`) and **Sonniss GDC Game Audio Bundle** (`24-bit/48 kHz+ WAV` beds & risers) covers all 16 SFX slots for **`$0`**.

### Approved Free SFX Pool Overview *(All Categories)*

| Pool ID | Provider & Website | Free-Tier Limits & Download Formats | Commercial / Exhibition / LinkedIn / Website | Attribution & Restrictions | Official Licensing Evidence URL |
|---|---|---|---|---|---|
| **SFX-POOL-A** | **Mixkit Free Sound Effects** (`https://mixkit.co/free-sound-effects/`) | Unlimited free downloads; **`.wav` & `.mp3`** available on SFX pages; zero account required. | **Yes / Yes / Yes / Yes** *(SFX license explicitly covers filmmaking, commercial projects, social media, web marketing, TV/radio, CD/DVD — broader than Mixkit Music license)*. | **No attribution required.** Prohibits standalone SFX redistribution, reselling, or Content-ID ownership claims. | `https://mixkit.co/license/` |
| **SFX-POOL-B1** | **Freesound (`CC0 1.0` filter)** (`https://freesound.org/search/`) | Free account needed to download original lossless **`.wav` / `.flac`** (`48 kHz / 24-bit` on verified picks). Must strictly filter **`Creative Commons 0`** (`CC0`) — *never `CC BY` or `CC BY-NC`*. | **Yes / Yes / Yes / Yes** (`CC0` waives copyright globally for any commercial use). | **No attribution required**; save per-sound Freesound URL + `CC0` badge screenshot in `09_Audio/Licenses/`. | `https://creativecommons.org/publicdomain/zero/1.0/` |
| **SFX-POOL-B2** | **Kenney — *Interface Sounds*** (`https://kenney.nl/assets/interface-sounds`) | Single zip pack download; native **`.ogg`** *(lossless batch-decode to `48 kHz / 24-bit WAV` for mix)*. | **Yes / Yes / Yes / Yes** (`CC0 1.0 Universal`). | **No attribution required**; zero Content-ID conflict. | `https://kenney.nl/assets/interface-sounds` · `https://creativecommons.org/publicdomain/zero/1.0/` |
| **SFX-POOL-C** | **Sonniss GDC Game Audio Bundle** (`https://sonniss.com/gameaudiogdc`) | Large free archive downloads (multi-GB `.zip` packs); native **`48–96 kHz / 24-bit WAV`**. | **Yes / Yes / Yes / Yes** (lifetime unlimited commercial media sync rights across film, ads, games, presentations). | **No attribution required.** Strictly **prohibits AI/ML training** and raw file redistribution. | `https://sonniss.com/gameaudiogdc` |

### Minimum `16`-Asset Acquisition Map (`SFX-01`..`SFX-16`)

| Sound ID | Spec Role & Timeline Cues | Recommended Free Resource & Specific Verified Asset / Category | Format & Prep Needed | Rights & Content-ID Notes |
|---|---|---|---|---|
| **`SFX-01`** | Soft atmospheric sub-air rise (`CUE-01` @ `f0`, `0.8 s`) | **SFX-POOL-C** *(Sonniss GDC Ambient/Drone pack)* or **SFX-POOL-A** (`Mixkit Free Cinematic SFX` low swell: `https://mixkit.co/free-sound-effects/cinematic/`) | Native `WAV` (`48 kHz / 24-bit`); low-pass filter `60–250 Hz`, normalize `-24 dBFS`. | Zero attribution; check zero harsh sub-rumble `< 40 Hz`. |
| **`SFX-02`** | Gentle matte paper/card brush (`CUE-03` @ `f130`, `0.15 s`) | **SFX-POOL-B1** (`Freesound CC0 WAV` paper brush/slide filter) or **SFX-POOL-C** *(Sonniss Foley paper)* | `WAV`; trim to crisp `150 ms`, pan `+15%` right, attenuate hiss `> 2.5 kHz`. | Strictly `CC0` or Sonniss `GDC` sync license. |
| **`SFX-03`** | Filtered air diagonal whoosh (`CUE-04` @ `f336`, `0.6 s`) | **SFX-POOL-B1** (**`Whoosh #1` by Kinoton**, ID `431106`, `https://freesound.org/people/Kinoton/sounds/431106/`, `0.8 s`, **`48 kHz / 24-bit WAV`**, `CC0`) OR **SFX-POOL-A** (*Fast small sweep transition*) | Trim `0.8 s -> 0.6 s`, band-pass `180–1,500 Hz`, automate L-to-R pan (`-40% -> +40%`). | Verified `CC0 48kHz/24-bit WAV`; zero attribution. |
| **`SFX-04`** | Warm glass-harmonic brand chord (`CUE-05` @ `f384`, `1.2 s`) & subtle chime (`CUE-07` @ `f660`) | **SFX-POOL-A** (*Mixkit Notification / Cinematic Harmonic*: `https://mixkit.co/free-sound-effects/notification/`) + harmonic pitch alignment in DAW, OR custom synth render synced to chosen music track key *(Recommended for `CUE-05`/`SFX-16` brand mnemonic IP purity!)* | `WAV` `48 kHz / 24-bit`, `250–3,000 Hz`, pitch-tuned to soundtrack tonic. | **Flag:** Exclusive brand mnemonic ownership (`REVCLYRA_AUDIO_RIGHTS_REGISTER.md` §1) favors **original in-house synth chord** or verified `CC0` tone rather than shared stock chimes to avoid lookalike fingerprints. |
| **`SFX-05`** | Subtle micro-tactile keystroke (`CUE-09` @ `f836`, `0.05 s`/hit) | **SFX-POOL-B2** (`Kenney Interface Sounds` click variants, `CC0`) or **SFX-POOL-A** (*Select click* — `Mixkit Click SFX`: `https://mixkit.co/free-sound-effects/click/`) | Decode/trim `50 ms` dampened envelope (`1–3 kHz`), gentle velocity variation (`5–6` soft taps max). | `CC0` / Mixkit SFX Free License; zero clatter. |
| **`SFX-06`** | Clean pill mode-select click (`CUE-08` @ `f780`, `CUE-16` @ `f1528`, `0.12 s`) | **SFX-POOL-A** (*Cool interface click tone* / *Sci-fi click*: `https://mixkit.co/free-sound-effects/interface/`) or **SFX-POOL-B2** (`Kenney Interface Sounds` switch/toggle `CC0`) | `WAV`, `120 ms` crisp damped (`800–2.5 kHz`). | Reused identically across `S03` & `S05` for UI coherence. |
| **`SFX-07`** | Purposeful UI submit chime (`CUE-10` @ `f950`, `0.25 s`) | **SFX-POOL-A** (*Software interface start* / *Interface hint notification*: `https://mixkit.co/free-sound-effects/interface/`) | `WAV`, soften upper edge (`1–4 kHz`), neutral focused timbre (no "verified-truth" fanfare). | Mixkit SFX Free License (`no credit`). |
| **`SFX-08`** | Soft granular data stream whisper (`CUE-11` @ `f990`, `1.5 s`) | **SFX-POOL-C** *(Sonniss GDC soft digital texture)* or **SFX-POOL-A** (`Mixkit High-Tech SFX`: `https://mixkit.co/free-sound-effects/high-tech/`) | `WAV`, high-pass `1.2 kHz`, fade out **completely by `f1089`** before `HOLD-01` (`f1090–1209`). | Preserves quiet focus during `4.0 s` answer reading hold. |
| **`SFX-09`** | Clean drawer slide + citation chime (`CUE-13` @ `f1215`, `CUE-14` @ `f1345`, `CUE-23` @ `f2272`, `0.35 s`) | **SFX-POOL-A** (*Interface option select* + soft glass layer from `Mixkit Interface/Notification`) or **SFX-POOL-B2** (`Kenney CC0`) | `WAV`, subtle stereo (`+10%`), `500–3.5 kHz`. | Clean commercial clearance. |
| **`SFX-10`** | Soft weighted card dock thud (`CUE-17` @ `f1695`, `CUE-26` @ `f2624`, `0.22 s`) | **SFX-POOL-A** (`Mixkit Click/Impact` soft damped thump) or **SFX-POOL-B2** (`Kenney` soft panel dock `CC0`) | `WAV`, warm low-mid (`100–600 Hz`), zero metallic ring. | `CC0` / Mixkit SFX Free License. |
| **`SFX-11`** | Four coherent ascending module tones (`CUE-19` @ `f1804`, `0.18 s` × 4) | **SFX-POOL-B1** (`Freesound CC0` tuned bell/marimba plucks) OR clean DAW soft sine/marimba render pitched precisely to the chosen soundtrack's pentatonic fifth scale (`300–2 kHz`) | `WAV`, L-to-R stereo spread (`-25%..+25%`) syncing `SOM/CC/CI/FI-CA` nodes. | **Mandatory Tuning:** Must match chosen music key cleanly. |
| **`SFX-12`** | Clean orthogonal path flow sweep (`CUE-20` @ `f1985`, `0.55 s`) | **SFX-POOL-A** (*Technology slide transition* / *Fast sci-fi transition sweep*: `https://mixkit.co/free-sound-effects/transition/`) or **SFX-POOL-B1** (**`Whoosh - Long Bamboo stick - OS ST 13` by Sadiquecat**, ID `782245`, `https://freesound.org/people/Sadiquecat/sounds/782245/`, `48 kHz / 24-bit WAV`, `CC0`) | Trim `550 ms`, filtered L-to-R shimmer track into `S07`. | Clean `CC0` / Mixkit SFX clearance. |
| **`SFX-13`** | Deep architectural plane lock (`CUE-21` @ `f2016`, `CUE-22` @ `f2125`, `CUE-24` @ `f2410`, `0.25 s`) | **SFX-POOL-A** (*Cinematic whoosh deep impact* trimmed transient: `https://mixkit.co/free-sound-effects/impact/`) or **SFX-POOL-C** *(Sonniss GDC tactile mechanical/sub-lock WAV)* | Tight `250 ms` sub-thump + crisp high micro-click. | Reused across `S07` step locks (`Phase 14D` light theme preserves exact timing). |
| **`SFX-14`** | Warm ascending Share / Hub lift (`CUE-25` @ `f2514`, `CUE-27` @ `f2822`, `0.30 s`) | **SFX-POOL-A** (*Positive notification / Interface hint notification*: `https://mixkit.co/free-sound-effects/notification/`) or tuned interval from `SFX-04` tonal family | `WAV`, warm open interval (`400–3 kHz`), center-right pan (`+15%`). | Cohesive harmonic family with `SFX-04` & `SFX-16`. |
| **`SFX-15`** | Soft upward horizon-arc air sweep (`CUE-29` @ `f3120`, `0.65 s`) | **SFX-POOL-A** (*Cinematic whoosh fast transition*: `https://mixkit.co/free-sound-effects/cinematic/`) or **SFX-POOL-B1** (`Kinoton 431106` `CC0` upward filter sweep) | Trim `650 ms`, wide stereo upward HPF sweep into `S10` (`f3150`). | Clean `CC0` / Mixkit SFX clearance. |
| **`SFX-16`** | Signature RevClyra sonic resolve (`CUE-31` @ `f3376`, tail through `CUE-32` @ `f3450–3599`, `1.8 s`) | **Original In-House Synth Render (`CC0`-clean)** paired optionally with **SFX-POOL-A** (*Movie logo intro impact* warm low pad layer from `https://mixkit.co/free-sound-effects/intro/`), decaying cleanly to `-inf` by `f3599`. | `48 kHz / 24-bit WAV` stereo tail, wide harmonic resolution settling smoothly before/across `HOLD-03`. | **Sonic IP Recommendation:** Generate the signature 2–3 note interval (`SFX-04`/`SFX-16`) cleanly in-house rather than using an off-the-shelf pre-made logo stinger so RevClyra owns an unencumbered brand mnemonic with zero Content-ID overlap. |

---

## 4. Recommended Free-Only Production Stack Summary

1. **Narration (`VO`):** Primary **Kokoro-82M (`af_heart` or `bf_emma`, Apache 2.0)** for unlimited offline `Rev-Kly-Rah` IPA tuning and zero billing friction — with **Microsoft Azure AI Speech Free Tier `F0` (`en-GB-SoniaNeural` / `en-US-AvaNeural`)** or **Google Cloud TTS (`en-US-Neural2-F` / `en-GB-Neural2-A`)** as zero-cost cloud SSML backups (`< 0.2%` of free monthly limits).
2. **Music (`MUSIC`):** Owner auditions **Pixabay Music (`>= 2:00` Technology/Minimal Instrumental + archived Pixabay License Certificate + unlisted Content-ID check)** for unrestricted physical exhibition + web + LinkedIn rights without attribution, OR **Mixkit Stock Music (*"Digital Clouds"*, `1:41` looped to `2:00` in DAW)** if exhibition playback stays digital/non-broadcast, OR **Incompetech / Chosic (`CC BY 4.0`)** only if written music credit is approved in post/web/exhibition metadata.
3. **Sound Effects (`SFX-01`..`SFX-16`):** Combine **Mixkit SFX (`WAV`, zero attribution)** + **Freesound `CC0` (`48 kHz / 24-bit WAV`)** + **Kenney Interface Sounds (`CC0`)** + **Sonniss GDC (`24-bit WAV`)**, plus a **custom in-house synth chord pair for `SFX-04` and `SFX-16`** so RevClyra's brand reveal mnemonic has zero third-party Content-ID collision risk.
