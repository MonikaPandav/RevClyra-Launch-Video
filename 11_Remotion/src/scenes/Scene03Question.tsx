// S03 — The Question (Act III, master 750–989, local 0–239). Phase 12 internal implementation, V1.
//
// Concept — one continuous macro move on the composer S02 handed over (shared anchor obj.chatComposer).
//   SH01 (750–829) T-02 lands: the same conceptual workspace and composer continue with zero jump at
//                  f749→750 (world geometry is re-derived from the S02 camera so the screen rect matches).
//                  Phase 14D: the cursor HOVERS the single "High" toggle (off = RAG Pipeline / Scholar default); the real
//                  tooltip appears; the mode does not change. The mode headline reads.
//   SH02 (830–929) The cursor parks and leaves. The proposed, disclosed demo question Q-01 types
//                  character by character (prim.textType, f836–920) and holds fully readable.
//   SH03 (930–989) "Ask across SAP BRIM." The cursor glides to the ink send button and clicks (f950);
//                  the composer lifts under the workspace header (T-03 preparation), leaving the open
//                  area below for the S04 answer container. No answer, citation or processing state.
//
// Pure function of the master frame. Deviations: 13_Quality_Assurance/REVCLYRA_S03_QUALITY_REPORT.md.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import type { AudioMode } from '../components/AudioTrackLayer';
import { composerGeometry, ConceptualComposer } from '../components/ConceptualComposer';
import { CursorLayer } from '../components/CursorLayer';
import { ExhibitionCaption } from '../components/ExhibitionCaption';
import { Layer } from '../components/SceneContainer';
import { Text } from '../components/Typography';
import { getBlueprintObject, getBlueprintShot, getTransition, layerZ, type EaseName } from '../data/blueprint';
import { DEMO_Q01 } from '../data/demoQuery';
import { DEFAULT_RENDER_MODE, type RenderMode } from '../data/renderConfig';
import { BRIM_DOMAINS, NEUTRAL, SHADOWS, type EnvironmentName } from '../data/theme';
import { getScene, SHOTS, type TimelineScene } from '../data/timeline';
import { evaluateCamera } from '../motion/camera';
import { progress } from '../motion/easing';
import { evaluateObject } from '../motion/evaluateObject';
import { cursorClick, cursorMove, objectDock, textType } from '../motion/primitives';
import { S02_COMPOSER_HANDOFF } from './Scene02Introduction';
import type { BrimDomain } from '../components/ModuleCard';
import { WorkspaceBackdrop, WorkspaceNote } from './workspaceStage';

const ENV: EnvironmentName = 'lavenderSoft';
const DOMAINS: BrimDomain[] = ['SOM', 'CC', 'CI', 'FI-CA'];

// ---------- Canonical anchors ----------
const shot = (id: string) => {
  const s = SHOTS.find((x) => x.shotId === id);
  if (!s) throw new Error(`Unknown shot ${id}`);
  return s;
};
const SH1 = shot('S03-SH01');
const SH2 = shot('S03-SH02');
const SH3 = shot('S03-SH03');
const S02 = getScene('S02');
const S02_SH3 = shot('S02-SH03');
const T02 = getTransition('T-02');
const T03 = getTransition('T-03');
const MODE_TOGGLE = getBlueprintObject('obj.modeToggle'); // glow 765 -> 790
const QUERY = getBlueprintObject('obj.s03.queryText'); // chars 836 -> 920
const SEND = getBlueprintObject('obj.s03.sendBtn'); // scale 950 -> 954 -> 960
const CURSOR_KF = getBlueprintShot('S03-SH01').objects.find((o) => o.id === 'obj.cursor');
const CURSOR3_KF = getBlueprintShot('S03-SH03').objects.find((o) => o.id === 'obj.cursor');
if (!CURSOR_KF || !CURSOR3_KF) throw new Error('S03 cursor keyframes missing from blueprint');
const kf = (o: { kf: Array<[number, Record<string, number>]> }, i: number) => o.kf[i][0];

// ---------- Choreography windows (master frames, all derived from canonical anchors) ----------
type Win = readonly [number, number];
const TYPE_START = kf(QUERY, 0); // 836
const TYPE_END = kf(QUERY, 1); // 920
const CLICK1: Win = [kf(CURSOR_KF, 2), kf(CURSOR_KF, 2) + 10]; // Scholar click 780 -> 790 (CUE-08)
const CLICK2: Win = [kf(SEND, 0), kf(SEND, 2)]; // send click 950 -> 960 (CUE-10)
const W = {
  cursorIn: [kf(CURSOR_KF, 0), kf(CURSOR_KF, 1)], // 752 -> 768
  modeHeadIn: [CLICK1[0] + 4, CLICK1[0] + 20], // 784 -> 800 (motivated by the click)
  modeHeadOut: [SH2.masterStart - 4, SH2.masterStart + 8], // 826 -> 838
  park: [SH2.masterStart, SH2.masterStart + 16], // 830 -> 846 (blueprint)
  cursorHide: [SH2.masterStart + 16, SH2.masterStart + 26], // presence policy: hidden while reading
  skeletonOut: [SH2.masterStart, TYPE_START + 1],
  cursorShow: [SH3.masterStart - 4, SH3.masterStart + 2],
  glide: [kf(CURSOR3_KF, 0), kf(CURSOR3_KF, 1)], // 930 -> 948
  cursorOut: [CLICK2[0] + 8, kf(CURSOR3_KF, 2)], // 958 -> 970
  askIn: [SH3.masterStart + 1, SH3.masterStart + 17], // 931 -> 947
  askOut: [SH3.masterEnd - 15, SH3.masterEnd - 3], // 974 -> 986
  dock: [T03.masterRange[0] + 2, T03.masterRange[0] + 28], // 962 -> 988 (prim.objectDock)
  caption: [CLICK1[0] + 10, SH2.masterStart - 4], // silent-only SH01 caption 790 -> 826
  tipIn: [CLICK1[0] + 2, CLICK1[0] + 12], // Phase 14D: hover tooltip 782 -> 792
  tipOut: [SH2.masterStart - 18, SH2.masterStart - 8], // clears 812 -> 822 before the Q-01 tag
} as const satisfies Record<string, Win>;

// ---------- Copy ----------
const MODE_COPY = SH1.onScreenCopy; // Phase 14E: "Scholar • Knowledge-Grounded AI"
const MODE_PARTS = MODE_COPY.split(' • ');
if (MODE_PARTS.length !== 2) throw new Error('S03-SH01 copy changed; re-check the mode headline split');
const ASK_COPY = SH3.onScreenCopy; // "Ask across SAP BRIM."
if (SH2.onScreenCopy !== '[DEMO PLACEHOLDER: Q-01]') throw new Error('S03-SH02 slot changed; re-check Q-01 binding');
// Phase 14E supporting label (owner wording) + honest qualifier: retrieval-based approach, no accuracy guarantee,
// and the depicted UI is not a runtime-verified result.
const SUPPORT_LABEL = 'RAG Pipeline · High off';
const SUPPORT_QUALIFIER = 'retrieval-based · not an accuracy guarantee';
const SUPPORT_PX = 30;
// Phase 14D: the real ModeToggle tooltip while High is off (ModeToggle.tsx, read-only audit).
const TOOLTIP_COPY = ['Turn on High for a direct response from the configured LLM', '(the RAG Pipeline is the default).'];
// Optional silent-exhibition caption for S03-SH01 (09_Audio/REVCLYRA_SILENT_EXHIBITION_VALIDATION.md, watch item).
const SILENT_SH01_CAPTION_ENABLED = true;
const SILENT_CAPTION = 'Scholar (RAG Pipeline) is the default mode.';

// ---------- Continuity geometry (T-02) ----------
// The world is authored in S02's coordinate space (same integer layout as S02). The S03 blueprint camera
// (scale s about its own pivot P3) is applied as the mathematically identical transform "scale s about
// S02's pivot P2, plus translate T(s)", with T chosen so screen positions equal the blueprint camera's.
// At f750 T = 0 and s equals S02's final scale, so the matrix AND layer structure match S02 at f749
// exactly (an extra wrapper transform or fractional re-layout left a ~0.5 px text/edge shift).
const C2 = evaluateCamera(getBlueprintShot(S02_SH3.shotId).camera, S02.masterEnd);
const C3 = evaluateCamera(getBlueprintShot(SH1.shotId).camera, SH1.masterStart);
if (Math.abs(C2.scale - C3.scale) > 1e-9) throw new Error('T-02: S03 must start at S02 final camera scale');
// S03 world offset that makes the S03 camera reproduce S02's screen rect at the boundary.
const OFF = {
  x: C3.pivotX + (C2.pivotX * (1 - C2.scale) + C2.translateX - C3.pivotX - C3.translateX) / C3.scale,
  y: C3.pivotY + (C2.pivotY * (1 - C2.scale) - C3.pivotY) / C3.scale,
};
type Cam = ReturnType<typeof evaluateCamera>;
/** Translation (about S02's pivot) equivalent to the S03 camera at scale s. */
const matchedT = (c: Cam) => ({
  x: c.scale * OFF.x + (c.pivotX - C2.pivotX) * (1 - c.scale) + c.translateX,
  y: c.scale * OFF.y + (c.pivotY - C2.pivotY) * (1 - c.scale),
});
const MatchedCameraRig: React.FC<{ c: Cam; children: React.ReactNode }> = ({ c, children }) => {
  const t = matchedT(c);
  return (
    <AbsoluteFill
      style={{ zIndex: layerZ('L03_EnvironmentalGraphics'), transform: `perspective(2400px) translateX(${t.x}px) translateY(${t.y}px) scale(${c.scale}) rotateX(${c.rotateX}deg) rotateY(${c.rotateY}deg)`, transformOrigin: `${C2.pivotX}px ${C2.pivotY}px` }}
      data-camera={c.cameraId}
    >
      {children}
    </AbsoluteFill>
  );
};
// Workspace window — mirrors Scene02Introduction (WIN), continuity verified by the f749/f750 pixel diff.
const WIN = { x: 220, y: 300, w: 1480, h: 620, header: 64, radius: 30 } as const;
const COMP = { w: S02_COMPOSER_HANDOFF.size[0], h: S02_COMPOSER_HANDOFF.size[1], cx: S02_COMPOSER_HANDOFF.worldCenter[0], cy: S02_COMPOSER_HANDOFF.worldCenter[1] } as const;
const COMP_BOX = { x: COMP.cx - COMP.w / 2, y: COMP.cy - COMP.h / 2, width: COMP.w, height: COMP.h };
// T-03 preparation: the composer lifts to sit just under the workspace header.
const DOCK_BOX = { ...COMP_BOX, y: WIN.y + WIN.header + 22 };
const GEO = composerGeometry(COMP.w, COMP.h);
const QUERY_PX = 31; // world px: ~37-40 px on screen at cam 1.20-1.28 (spec: 32-40 px)

// ---------- Typography helpers (mirror the S02 editorial treatment) ----------
const HEAD_TOP = 84;
const MODE_PX = 76;
const ASK_PX = 88;
const win = (f: number, w: Win, e: EaseName = 'ease.entrance') => progress(f, w[0], w[1], e);
// Phase 14 RC-P1-01..03: px clip padding. em padding resolved against the wrapper's inherited 16 px and clipped
// descenders of 60-150 px display type; the negative margins keep layout identical.
const MASK_PAD_TOP = 12;
const MASK_PAD_BOTTOM = 40;
const Masked: React.FC<{ inT: number; outT?: number; children: React.ReactNode }> = ({ inT, outT = 0, children }) => (
  <div style={{ overflow: 'hidden', paddingTop: MASK_PAD_TOP, paddingBottom: MASK_PAD_BOTTOM, marginTop: -MASK_PAD_TOP, marginBottom: -MASK_PAD_BOTTOM }}>
    <div style={{ transform: `translateY(${(1 - inT) * 100 - outT * 100}%)`, opacity: Math.min(inT, 1 - outT) }}>{children}</div>
  </div>
);
const Display: React.FC<{ px: number; children: React.ReactNode }> = ({ px, children }) => (
  <Text role="heroHeadline" env={ENV} weight={700} style={{ fontSize: px, lineHeight: 1.02, letterSpacing: '-0.03em', whiteSpace: 'nowrap' }}>{children}</Text>
);

// ---------- Scene ----------
export const Scene03Question: React.FC<{ scene: TimelineScene; mode?: AudioMode; renderMode?: RenderMode }> = ({ scene, mode = 'main', renderMode = DEFAULT_RENDER_MODE }) => {
  const m = useCurrentFrame() + scene.masterStart;
  const shotId = m <= SH1.masterEnd ? SH1.shotId : m <= SH2.masterEnd ? SH2.shotId : SH3.shotId;
  const camera = getBlueprintShot(shotId).camera;
  const cam = evaluateCamera(camera, m);
  const camT = matchedT(cam);
  const toScreen = (x: number, y: number) => ({ x: C2.pivotX + (x - C2.pivotX) * cam.scale + camT.x, y: C2.pivotY + (y - C2.pivotY) * cam.scale + camT.y });

  // Composer state
  const dock = objectDock(m, { start: W.dock[0], end: W.dock[1] }, COMP_BOX, DOCK_BOX);
  const compTop = dock.y;
  // Lift as a transform (sub-pixel smooth; layout `top` snapped to whole pixels). At rest = S02's scale(1).
  const lift = compTop - COMP_BOX.y;
  const liftTransform = lift !== 0 ? `translateY(${lift}px) scale(1)` : 'scale(1)';
  const typed = textType(m, { start: TYPE_START, end: TYPE_END }, DEMO_Q01.text);
  const typing = m >= TYPE_START && m <= TYPE_END;
  // Caret: continues S02's blink phase; solid while typing; blinks again on the finished question;
  // hidden once the question is submitted.
  const blink = (origin: number) => Math.floor(Math.max(0, m - origin) / 15) % 2 === 0;
  const caret = m > CLICK2[1] ? false : typing ? true : m < TYPE_START ? blink(S02_SH3.masterStart) : blink(TYPE_END + 1);
  const glow = evaluateObject(MODE_TOGGLE, m).glow;
  const click1 = cursorClick(m, { start: CLICK1[0], end: CLICK1[1] });
  const click2 = cursorClick(m, { start: CLICK2[0], end: CLICK2[1] });
  const send = evaluateObject(SEND, m);
  const focus = 1 - 0.6 * win(m, W.dock, 'ease.transform');

  // Screen-space targets (track the camera so the cursor stays locked on its target)
  // Scholar target: the chip's right padding, lower half — inside the chip, cursor body hangs below the label.
  const chipS = toScreen(COMP_BOX.x + GEO.chip.cx + GEO.chip.w / 2 - 26, compTop + GEO.chip.cy + 4);
  const sendS = toScreen(COMP_BOX.x + GEO.send.cx, compTop + GEO.send.cy);
  const tip = (p: { x: number; y: number }) => ({ x: p.x - 6, y: p.y - 6 }); // cursor tip lands just inside the target centre
  const park = { x: sendS.x - 70, y: toScreen(0, compTop + COMP.h).y + 70 };

  // Cursor path
  let cur = chipS;
  const cursorStart = { x: cur.x + 100, y: cur.y + 95 }; // blueprint delta (520,480) -> (420,385)
  if (m < W.cursorIn[1]) cur = cursorMove(m, { start: W.cursorIn[0], end: W.cursorIn[1] }, cursorStart, chipS, -40);
  else if (m >= W.park[0] && m < W.glide[0]) cur = cursorMove(m, { start: W.park[0], end: W.park[1] }, chipS, park, 60);
  else if (m >= W.glide[0]) cur = cursorMove(m, { start: W.glide[0], end: W.glide[1] }, park, tip(sendS), -50);
  const cursorOp = m < W.park[0]
    ? win(m, W.cursorIn, 'ease.transform')
    : m < W.cursorShow[0] ? 1 - win(m, W.cursorHide, 'ease.exit') : win(m, W.cursorShow) * (1 - win(m, W.cursorOut, 'ease.exit'));
  const onScholar = m >= CLICK1[0] && m <= CLICK1[1];
  const onSend = m >= CLICK2[0] && m <= CLICK2[1];
  const pressScale = onScholar ? click1.scale : onSend ? click2.scale : 1;

  // Headlines
  const modeIn = MODE_PARTS.map((_, i) => progress(m, W.modeHeadIn[0] + i * 5, W.modeHeadIn[1] + i * 5, 'ease.entrance'));
  const modeOut = win(m, W.modeHeadOut, 'ease.exit');
  const askIn = win(m, W.askIn);
  const askOut = win(m, W.askOut, 'ease.exit');
  const tipOp = win(m, W.tipIn) * (1 - win(m, W.tipOut, 'ease.exit'));
  const captionOpacity = mode === 'silent' && SILENT_SH01_CAPTION_ENABLED ? win(m, [W.caption[0], W.caption[0] + 8]) * (1 - win(m, [W.caption[1] - 8, W.caption[1]], 'ease.exit')) : 0;

  return (
    <AbsoluteFill>
      {/* ===== World: conceptual workspace + composer under cam.macroCloseUp ===== */}
      <MatchedCameraRig c={cam}>
        <Layer id="L05_ProductInterfaces">
          <div style={{
            position: 'absolute', left: WIN.x, top: WIN.y, width: WIN.w, height: WIN.h, transform: 'scale(1)', opacity: 1,
            background: NEUTRAL.white, border: `1.5px solid ${NEUTRAL.border}`, borderRadius: WIN.radius, boxShadow: SHADOWS.lightCardHero, overflow: 'hidden',
          }}>
            <div style={{ position: 'absolute', left: 0, top: 0, width: WIN.w, height: 8, display: 'flex' }}>
              {DOMAINS.map((d) => <div key={d} style={{ flex: 1, background: BRIM_DOMAINS[d].fill }} />)}
            </div>
            <WorkspaceBackdrop renderMode={renderMode} veil={1} />
            <WorkspaceNote renderMode={renderMode} />
          </div>
          <div style={{ position: 'absolute', left: COMP_BOX.x, top: COMP_BOX.y, transform: liftTransform, opacity: 1 }}>
            <ConceptualComposer
              width={COMP.w} height={COMP.h} caretVisible={caret} focus={focus}
              interaction={{
                text: typed.visibleText, textPx: QUERY_PX, skeletonOpacity: 1 - win(m, W.skeletonOut, 'ease.exit'),
                scholarGlow: glow, scholarPress: 1,
                sendScale: send.scale, sendRipple: { radius: click2.ringRadius * 0.9, opacity: click2.ringOpacity },
              }}
            />
          </div>
          {/* High-toggle hover tooltip (real copy). Hover only: the mode does NOT change (RAG Pipeline stays active). */}
          {tipOp > 0 ? (
            <div style={{ position: 'absolute', left: COMP_BOX.x + GEO.chip.x - 6, top: COMP_BOX.y + COMP.h + 16, opacity: tipOp, transform: `translateY(${(1 - tipOp) * -8}px)` }}>
              <div style={{ background: NEUTRAL.white, border: `1.5px solid ${NEUTRAL.border}`, borderRadius: 14, padding: '12px 18px', boxShadow: SHADOWS.lightCardElevated, whiteSpace: 'nowrap' }}>
                {TOOLTIP_COPY.map((line) => (
                  <Text key={line} role="uiBodyExcerpt" env={ENV} surface={NEUTRAL.white} tone="secondary" style={{ fontSize: 22, lineHeight: 1.3 }}>{line}</Text>
                ))}
              </div>
            </div>
          ) : null}
          {/* Q-01 disclosure: the typed question is a proposed demo candidate, not runtime evidence */}
        </Layer>
      </MatchedCameraRig>

      {/* ===== Screen-space editorial type (stationary while read) ===== */}
      <Layer id="L07_Headlines">
        {m >= W.modeHeadIn[0] - 2 && modeOut < 1 ? (
          <>
            <div style={{ position: 'absolute', left: 0, top: HEAD_TOP, width: '100%', display: 'flex', justifyContent: 'center', gap: MODE_PX * 0.2 }}>
              {MODE_PARTS.map((part, i) => (
                <Masked key={part} inT={modeIn[i]} outT={modeOut}><Display px={MODE_PX}>{i === 0 ? part : `• ${part}`}</Display></Masked>
              ))}
            </div>
            <div style={{ position: 'absolute', left: 0, top: HEAD_TOP + MODE_PX * 1.02 + 12, width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 18, opacity: Math.min(modeIn[1], 1 - modeOut) }}>
              <Text role="subheadline" env={ENV} weight={600} style={{ fontSize: SUPPORT_PX, lineHeight: 1.2, whiteSpace: 'nowrap' }}>{SUPPORT_LABEL}</Text>
              <Text role="technicalBadge" env={ENV} tone="secondary" style={{ fontSize: 19, letterSpacing: '0.02em', whiteSpace: 'nowrap' }}>{SUPPORT_QUALIFIER}</Text>
            </div>
          </>
        ) : null}
        {m >= W.askIn[0] - 2 && askOut < 1 ? (
          <div style={{ position: 'absolute', left: 0, top: HEAD_TOP, width: '100%', display: 'flex', justifyContent: 'center' }}>
            <Masked inT={askIn} outT={askOut}><Display px={ASK_PX}>{ASK_COPY}</Display></Masked>
          </div>
        ) : null}
      </Layer>

      {cursorOp > 0 ? (
        <AbsoluteFill style={{ zIndex: layerZ('L09_Cursor'), opacity: cursorOp }}>
          <CursorLayer x={cur.x} y={cur.y} pressScale={pressScale} ringRadius={onScholar ? click1.ringRadius : 0} ringOpacity={onScholar ? click1.ringOpacity : 0} />
        </AbsoluteFill>
      ) : null}
      {captionOpacity > 0 ? <ExhibitionCaption env={ENV} text={SILENT_CAPTION} opacity={captionOpacity} /> : null}
    </AbsoluteFill>
  );
};

/** Composer rect at the last S03 frame (T-03 shared anchor hand-off for S04): S02-space box + the world transform. */
export const S03_COMPOSER_HANDOFF = { s02SpaceBox: DOCK_BOX, worldOffset: OFF, camera: C3.cameraId, t02: T02.masterRange, t03: T03.masterRange } as const;
