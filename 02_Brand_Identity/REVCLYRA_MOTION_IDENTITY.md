# RevClyra — Motion Identity Principles *(Proposed Phase 3)*

**Scope:** Brand-level motion personality and behavioral guidelines only.  
**Exclusions:** No scene-specific frame counts, timelines, keyframe tables, or Remotion implementation code (reserved for Phase 7 after script and storyboard approval).

---

## 1. Brand-Level Movement Personality

RevClyra's motion language embodies **"Intelligence with Composure"**:
- **Decisive Start, Settled Arrival:** Elements enter cleanly with brisk initial velocity and decelerate smoothly into crisp stillness (`cubic-bezier ~0.16, 1, 0.3, 1` feel)—communicating engineering precision without frantic hype.
- **No Bouncy or Elastic Overshoot:** Avoid springy overshoot, wobble, or cartoon bounce; software clarity feels calm, grounded, and authoritative.
- **Purposeful Stillness:** Static holds are treated as an active design tool (`>= 1.5 s` for short titles; `>= 2.5–3.5 s` for readable UI answers/citations) so viewers absorb SAP BRIM concepts without eye fatigue.

---

## 2. Typography Animation Principles

- **Reveal Style:** Soft opacity + controlled `16–24 px` vertical rise or clean baseline mask wipe; never spin, scatter, or glitch letters.
- **Beat Grouping:** Reveal headlines phrase-by-phrase (`1–5` words per beat) rather than popping giant paragraphs all at once.
- **Reading Lock:** Once text settles into its reading position, keep it rock-steady—no jitter, drifting baseline, or background shimmer behind body copy.

---

## 3. UI Movement, Expansion & Object Continuity

- **Establishing -> Focus Push:** Move from brief full-workspace orientation smoothly into cropped UI cards (`ChatComposer`, `Scholar` answer card, `CitationModal`) using motivated camera push/scale rather than abrupt jump cuts.
- **Card-to-System Continuity:** When transitioning from individual Q&A to team collaboration, maintain visual continuity of the active answer card as it pulls back and docks into the **Organisation Knowledge Hub** grid.
- **Staggered Structural Entrances:** Sequence multi-item lists (citations, 4 BRIM module cards `SOM / CC / CI / FI-CA`) with crisp `3–5` frame (`~100–167 ms`) offsets so hierarchy reads naturally top-to-bottom or left-to-right.
- **Deliberate Cursor Cues:** Use subtle, smooth cursor paths exclusively at meaningful user choices (`Scholar` vs `Sprint` toggle, `Share to Hub`, `Upload Document`)—never aimless cursor wandering.

---

## 4. Camera Movement, Depth & Mask Transitions

- **Subtle Axial Motion:** Favor gentle `2–5%` dolly push-ins or lateral parallax drifts across layered cards rather than dizzying 3D orbits.
- **Controlled Perspective:** Slight `2.5D` card tilts (`<= 8°–12°`) add tactile depth to isolated UI panels without distorting text legibility; flatten back to `0°` whenever dense reading begins.
- **Mask-Based & Horizon-Arc Wipes:** Derive directional wipes from the `RevClyra` logo's angled `45°` cut and subtle horizon curve—sweeping cleanly between **Light Clarity (`#F7F6F2`)** and **Dark Intelligence (`#092426`)** environments.

---

## 5. Color Transitions & Logo Motion Principles

- **Intentional Polarity Flips:** Shift smoothly (`~0.4–0.6 s`) between Light Clarity and Dark Intelligence only at true act/chapter transitions (e.g., entering deep Scholar retrieval, or returning to Warm Pearl clarity).
- **Logo Reveal Grammar:**
  1. Angled Soft Mint ascent stroke (`R` leg geometry) ->
  2. Deep Teal `R` structural lock + Vibrant Orange `C` arc wrap ->
  3. Vertical divider rule draw -> `"RevClyra"` wordmark crisp settle (accenting the orange `"y"` tail) ->
  4. Tagline *"Revenue intelligence, made clear."* reveal accompanied by the subtle lower horizon-arc sweep.
- **Hold:** Maintain a clean, unobstructed final lockup hold before fade/loop.

---

## 6. Motion Treatments Strictly Avoided

- **Zero Rapid Flashing / Strobe:** Strictly `0` rapid luminance flashes or strobe cuts (accessibility & exhibition safety).
- **No Constant Background Oscillation:** Never keep floating shapes bobbing endlessly behind readable text.
- **No Unmotivated Spinning / Flipping:** Avoid 180°/360° card flips or rotating 3D logos during UI explanations.
- **No Micro-Scroll Text:** Never race through fast scrolling chat logs where text cannot be read in real time.
