// S04 — Intelligence in Action (Act III, master 990–1439, local 0–449). Phase 12 internal implementation, V1.
//
// Concept — the question becomes a conversation, inside the same disclosed conceptual workspace.
//   SH01 (990–1089)  T-03 lands on S03's docked composer with zero jump. The composer morphs into the user
//                    question bubble (text stays readable), the Scholar chip migrates into the header of the
//                    answer panel, which expands (obj.answerPanel) while the workspace grows into the
//                    conversation container. The reserved A-01 answer area streams ABSTRACT line geometry
//                    (prim.textStream, f1016–1085): no answer text exists, none is generated.
//   SH02 (1090–1209) Protected 4.0 s reading hold: camera, panel and every element are frame-identical.
//   SH03 (1210–1329) The camera pulls back; connectors draw from the answer to two EMPTY, disclosed source
//                    slots (CITE-01 lime, CITE-02 sky). No document names, links, pages, quotes or scores.
//   SH04 (1330–1439) "Grounding check aids verification" information badge (non-guarantee wording); CITE-01
//                    takes a lime rim. T-04 prep: the workspace recedes and the Scholar chip (obj.modeToggle,
//                    T-04 shared anchor) stays lit for the S05 mode-toggle morph.
//
// Pure function of the master frame. Evidence slots: src/data/demoEvidence.ts.
// Deviations: 13_Quality_Assurance/REVCLYRA_S04_QUALITY_REPORT.md.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import type { AudioMode } from '../components/AudioTrackLayer';
import { COMPOSER_LAYOUT, ConceptualComposer, ScholarChip, SendButton } from '../components/ConceptualComposer';
import { DisclosureTab } from '../components/DisclosureTab';
import { ExhibitionCaption } from '../components/ExhibitionCaption';
import { Layer } from '../components/SceneContainer';
import { Text } from '../components/Typography';
import { getBlueprintObject, getBlueprintShot, getTransition, layerZ, type EaseName } from '../data/blueprint';
import { DEMO_EVIDENCE } from '../data/demoEvidence';
import { DEMO_Q01 } from '../data/demoQuery';
import { BRIM_DOMAINS, mixColor, NEUTRAL, SCALES, SHADOWS, UI, type EnvironmentName } from '../data/theme';
import { getScene, SHOTS, VIDEO, type TimelineScene } from '../data/timeline';
import { FONT_STACKS, safeArea } from '../data/typography';
import { evaluateCamera } from '../motion/camera';
import { mix, progress } from '../motion/easing';
import { evaluateObject } from '../motion/evaluateObject';
import { pathReveal, textStream } from '../motion/primitives';
import { S02_COMPOSER_HANDOFF } from './Scene02Introduction';
import { S03_COMPOSER_HANDOFF } from './Scene03Question';
import type { BrimDomain } from '../components/ModuleCard';

const ENV: EnvironmentName = 'productNeutral';
const DOMAINS: BrimDomain[] = ['SOM', 'CC', 'CI', 'FI-CA'];

// ---------- Canonical anchors ----------
const shot = (id: string) => {
  const s = SHOTS.find((x) => x.shotId === id);
  if (!s) throw new Error(`Unknown shot ${id}`);
  return s;
};
const SH1 = shot('S04-SH01');
const SH2 = shot('S04-SH02');
const SH3 = shot('S04-SH03');
const SH4 = shot('S04-SH04');
const S02 = getScene('S02');
const S03 = getScene('S03');
const T03 = getTransition('T-03');
const T04 = getTransition('T-04');
const CAM = [SH1, SH2, SH3, SH4].map((s) => getBlueprintShot(s.shotId).camera);
const PANEL_OBJ = getBlueprintObject('obj.answerPanel'); // h 0 -> 340, op 0 -> 1 (990 -> 1014)
const STREAM_OBJ = getBlueprintObject('obj.s04.streamText'); // tokens 1016 -> 1085
const CITE_OBJ = [getBlueprintObject('obj.s04.citeCard1'), getBlueprintObject('obj.s04.citeCard2')]; // op/dy 1215.. / 1221..
const BADGE_OBJ = getBlueprintObject('obj.s04.qualBadge'); // op 1330 -> 1345
const PANEL_H_SCREEN = Number(PANEL_OBJ.final.h); // 340 (blueprint, screen px)
const STREAM: readonly [number, number] = [STREAM_OBJ.kf[0][0], STREAM_OBJ.kf[1][0]]; // 1016, 1085
if (SH2.durationFrames !== 120 || SH2.masterStart !== STREAM[1] + 5) throw new Error('S04 reading hold changed; re-check the protected 4.0 s hold');

// ---------- Choreography windows (master frames, derived from canonical anchors) ----------
type Win = readonly [number, number];
const C1 = CITE_OBJ.map((o) => o.kf[0][0]); // card entrance starts (1215, 1221)
const W = {
  morph: [SH1.masterStart, SH1.masterStart + 20], // composer -> question bubble (prim.cardExpand, 20 f)
  sendOut: [SH1.masterStart, SH1.masterStart + 10],
  qTab: [SH1.masterStart, SH1.masterStart + 20], // Q-01 disclosure: fades out, relocates under the bubble, fades back in
  qTabOut: [SH1.masterStart, SH1.masterStart + 6],
  qTabIn: [SH1.masterStart + 16, SH1.masterStart + 26],
  answerTab: [SH1.masterStart + 14, PANEL_OBJ.kf[1][0] + 2],
  frameSources: [SH3.masterStart, C1[1] + 29], // focus pans to the sources while the blueprint pull runs
  chip: [SH1.masterStart + 2, SH1.masterStart + 26], // Scholar chip migrates into the answer header
  window: [SH1.masterStart, SH1.masterStart + 20], // container grows in lock-step with the morph (bubble never crosses the header)
  headIn: [STREAM[0] + 2, STREAM[0] + 18], // "Streamed from indexed docs." (motivated by the stream start)
  headOut: [STREAM[1] - 11, STREAM[1] + 1], // clears before the protected hold
  link: [[SH3.masterStart + 2, SH3.masterStart + 18], [SH3.masterStart + 8, SH3.masterStart + 24]] as Win[], // connectors draw, then cards land
  rim: [BADGE_OBJ.kf[1][0] + 5, BADGE_OBJ.kf[1][0] + 23], // CITE-01 lime rim after the badge reads in
  caption: [C1[1] + 29, SH3.masterEnd - 11], // silent-only SH03 caption (after both cards have landed)
  recede: [T04.masterRange[0], SH4.masterEnd], // T-04 prep inside S04 (1415 -> 1439)
} as const;

// ---------- Copy ----------
const STREAM_COPY = SH1.onScreenCopy; // "Streamed from indexed docs."
const BADGE_COPY = SH4.onScreenCopy; // "Grounding check aids verification"
if (SH2.onScreenCopy !== '[DEMO PLACEHOLDER: A-01]' || SH3.onScreenCopy !== '[DEMO PLACEHOLDER: CITE-01/02]') throw new Error('S04 placeholder slots changed; re-check evidence bindings');
const STREAM_EVIDENCE = 'Scholar streaming · source-verified implementation · not runtime-verified · pacing illustrative, not measured';
const BADGE_QUALIFIER = 'supports source review · not an accuracy guarantee';
// Silent-exhibition caption for S04-SH03 (06_Storyboard/REVCLYRA_SILENT_STORYBOARD.md, S04 row).
const SILENT_CAPTION = 'Inspect retrieved documentation sources before acting.';
const EV = DEMO_EVIDENCE;

// ---------- Continuity geometry (T-03) ----------
// World = S02's coordinate space (same as S03). Camera as "scale s, world focus F at frame centre":
// screen = C + s (w - F), applied with S03's rig structure (translate + scale about S02's pivot O) so the
// DOM and matrix at f990 equal S03's at f989. F0 is solved from S03's final camera; F then eases to the
// reading-hold framing and on to the final framing, so blueprint pivot changes never cause a jump.
const O = { x: evaluateCamera(getBlueprintShot('S02-SH03').camera, S02.masterEnd).pivotX, y: evaluateCamera(getBlueprintShot('S02-SH03').camera, S02.masterEnd).pivotY };
const CTR = { x: VIDEO.width / 2, y: VIDEO.height / 2 };
const C3 = evaluateCamera(getBlueprintShot('S03-SH03').camera, S03.masterEnd);
const OFF = S03_COMPOSER_HANDOFF.worldOffset;
const T3 = { x: C3.scale * OFF.x + (C3.pivotX - O.x) * (1 - C3.scale) + C3.translateX, y: C3.scale * OFF.y + (C3.pivotY - O.y) * (1 - C3.scale) };
const S0 = C3.scale;
if (Math.abs(CAM[0].scale![0] - S0) > 1e-9) throw new Error('T-03: S04 must start at S03 final camera scale');
const F0 = { x: O.x - (T3.x - (CTR.x - O.x)) / S0, y: O.y - (T3.y - (CTR.y - O.y)) / S0 };

// ---------- World layout (S02-space px) ----------
const WIN0 = { x: 220, y: 300, w: 1480, h: 620 }; // mirrors Scene03Question WIN (verified by the f989/f990 diff)
const WIN1 = { x: 190, y: 130, w: 1540, h: 830 };
const WIN_HEADER = 64;
const WIN_RADIUS = 30;
const COL = { x: 250, right: 1670 };
const BUBBLE = { x: COL.right - 760, y: 214, w: 760, h: 84, r: 28, padX: 28 };
const PANEL = { x: COL.x, y: 360, w: COL.right - COL.x, h: 288, r: 24, padX: 36 };
const CARD = { y: 740, h: 190, w: 700, r: 20, xs: [COL.x, COL.right - 700] };
const LINK_X = CARD.xs.map((x) => x + CARD.w / 2);
const BADGE_Y = (PANEL.y + PANEL.h + CARD.y) / 2;
const COMP_BOX = S03_COMPOSER_HANDOFF.s02SpaceBox; // docked composer at f989
const COMP_W = S02_COMPOSER_HANDOFF.size[0];
const COMP_H = S02_COMPOSER_HANDOFF.size[1];
const UNDOCKED_TOP = S02_COMPOSER_HANDOFF.worldCenter[1] - COMP_H / 2;
const LIFT = COMP_BOX.y - UNDOCKED_TOP;
const QUERY_PX = 31; // = S03 typed size
const Q01_TAG_GAP = 22; // = S03
const L = COMPOSER_LAYOUT;
const SEND = Math.round(COMP_H * L.sendRatio);
const INNER = { x: COMP_BOX.x + L.border + L.pad.x, top: COMP_BOX.y + L.border + L.pad.y, bottom: COMP_BOX.y + COMP_H - L.border - L.pad.y };
// Composer-internal positions at f989 (flex layout of ConceptualComposer, resolved).
const CARET_H = 40;
const TEXT_LH = QUERY_PX * 1.2;
const TEXT0 = { x: INNER.x, y: INNER.bottom - SEND + (SEND - CARET_H) / 2 + (CARET_H - TEXT_LH) / 2 };
const CHIP0 = { x: INNER.x, y: INNER.top };
const CHIP1 = { x: PANEL.x + PANEL.padX, y: PANEL.y + 22 };
const TEXT1 = { x: BUBBLE.x + BUBBLE.padX, y: BUBBLE.y + (BUBBLE.h - TEXT_LH) / 2 };
// Q-01 disclosure tab: S03 centres it under the composer; S04 right-aligns it under the bubble.
const TAB_CHAR_PX = 17 * 0.6; // JetBrains Mono advance at the DisclosureTab's 17 px
const tabWidth = (assetId: string, note: string) => 26 + 28 + 3 + `INTERNAL PLACEHOLDER — NOT FINAL · ${assetId} · ${note}`.length * TAB_CHAR_PX;
const Q_TAB_W = tabWidth(DEMO_Q01.disclosureLabel, DEMO_Q01.disclosureNote);
const Q_TAB0_TOP = UNDOCKED_TOP + COMP_H + Q01_TAG_GAP; // + LIFT transform
const Q_TAB_DX = COL.right - (COMP_BOX.x + COMP_W / 2 + Q_TAB_W / 2);
const Q_TAB_DY = BUBBLE.y + BUBBLE.h + 10 - (Q_TAB0_TOP + LIFT);

// Reading-hold framing: question + answer centred; final framing: whole container in the safe area.
const S_HOLD = CAM[0].scale![1]; // 1.18
const S_END = CAM[3].scale![1]; // 1.00
const F_HOLD = { x: CTR.x, y: (BUBBLE.y + PANEL.y + PANEL.h) / 2 };
const SAFE = safeArea(VIDEO.width, VIDEO.height);
const SAFE_CENTRE_Y = (SAFE.top + SAFE.captionLaneTop) / 2;
const F_END = { x: CTR.x, y: WIN1.y + WIN1.h / 2 + (CTR.y - SAFE_CENTRE_Y) };

// Abstract A-01 line geometry: fixed, deterministic word-length pattern (NOT text, no content).
const SEG_PATTERN = [112, 72, 148, 96, 64, 128, 84, 156, 70, 104, 90, 136, 60, 118];
const LINE_FRACTIONS = [1, 0.94, 0.97, 0.58];
const BAR = { top: 96, pitch: 44, h: 18, gap: 14 };
const STREAM_W = PANEL.w - 2 * PANEL.padX;
const TOKENS: Array<{ line: number; x: number; w: number }> = (() => {
  const out: Array<{ line: number; x: number; w: number }> = [];
  let k = 0;
  LINE_FRACTIONS.forEach((f, line) => {
    const lineW = Math.round(STREAM_W * f);
    let x = 0;
    while (x < lineW) {
      let w = SEG_PATTERN[k % SEG_PATTERN.length];
      k += 1;
      if (x + w > lineW) w = lineW - x;
      if (w < 40) break;
      out.push({ line, x, w });
      x += w + BAR.gap;
    }
  });
  return out;
})();

// ---------- Helpers ----------
const win = (f: number, w: Win, e: EaseName = 'ease.entrance') => progress(f, w[0], w[1], e);
const lerpBox = (a: { x: number; y: number; w: number; h: number }, b: { x: number; y: number; w: number; h: number }, t: number) => ({ x: mix(a.x, b.x, t), y: mix(a.y, b.y, t), w: mix(a.w, b.w, t), h: mix(a.h, b.h, t) });
const Masked: React.FC<{ inT: number; outT?: number; children: React.ReactNode }> = ({ inT, outT = 0, children }) => (
  <div style={{ overflow: 'hidden', paddingTop: '0.08em', paddingBottom: '0.24em', marginTop: '-0.08em', marginBottom: '-0.24em' }}>
    <div style={{ transform: `translateY(${(1 - inT) * 100 - outT * 100}%)`, opacity: Math.min(inT, 1 - outT) }}>{children}</div>
  </div>
);

/** Camera: scale per blueprint shot (SH02 held static for the protected reading hold), focus eased continuously. */
const cameraAt = (m: number) => {
  if (m < SH2.masterStart) {
    const t = progress(m, CAM[0].f[0], CAM[0].f[1], CAM[0].ease);
    return { s: mix(S0, S_HOLD, t), F: { x: mix(F0.x, F_HOLD.x, t), y: mix(F0.y, F_HOLD.y, t) } };
  }
  if (m < SH3.masterStart) return { s: S_HOLD, F: F_HOLD };
  const s3end = CAM[2].scale![1];
  const s = m < SH4.masterStart
    ? mix(S_HOLD, s3end, progress(m, CAM[2].f[0], CAM[2].f[1], CAM[2].ease))
    : mix(s3end, S_END, progress(m, CAM[3].f[0], CAM[3].f[1], CAM[3].ease));
  // Focus: SH03 pans early (sources land in frame), SH04 then follows the pull to the final framing.
  const u3 = (S_HOLD - s3end) / (S_HOLD - S_END);
  const F3 = { x: mix(F_HOLD.x, F_END.x, u3), y: mix(F_HOLD.y, F_END.y, u3) };
  if (m < SH4.masterStart) {
    const k = progress(m, W.frameSources[0], W.frameSources[1], 'ease.transform');
    return { s, F: { x: mix(F_HOLD.x, F3.x, k), y: mix(F_HOLD.y, F3.y, k) } };
  }
  const k = ((S_HOLD - s) / (S_HOLD - S_END) - u3) / (1 - u3);
  return { s, F: { x: mix(F3.x, F_END.x, k), y: mix(F3.y, F_END.y, k) } };
};

const DocIcon: React.FC<{ stroke: string; size: number }> = ({ stroke, size }) => (
  <svg width={size} height={size * 1.2} viewBox="0 0 40 48" fill="none" stroke={stroke} strokeWidth={2.6} strokeLinejoin="round" strokeLinecap="round">
    <path d="M6 3 H26 L36 13 V45 H6 Z" />
    <path d="M26 3 V13 H36" />
    <path d="M12 23 H30 M12 30 H30 M12 37 H23" />
  </svg>
);

const SearchIcon: React.FC<{ stroke: string; size: number }> = ({ stroke, size }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" stroke={stroke} strokeWidth={3} strokeLinecap="round">
    <circle cx={13.5} cy={13.5} r={9} />
    <path d="M20.5 20.5 L28 28" />
  </svg>
);

const SourceSlot: React.FC<{ index: 0 | 1; rim: number }> = ({ index, rim }) => {
  const slot = index === 0 ? EV.cite01 : EV.cite02;
  const tint = index === 0 ? { bg: UI.referenceCardBg, fg: UI.referenceCardFg, accent: SCALES.lime['300'], ring: SCALES.lime['500'] } : { bg: UI.informationCardBg, fg: UI.informationCardFg, accent: SCALES.sky['300'], ring: SCALES.sky['500'] };
  if (slot.content !== null) throw new Error(`${slot.id}: approved citation rendering is not implemented in V1 placeholder mode`);
  return (
    <div style={{
      position: 'relative', width: CARD.w, height: CARD.h, boxSizing: 'border-box', background: NEUTRAL.white, border: `1.5px solid ${NEUTRAL.border}`, borderRadius: CARD.r, overflow: 'hidden',
      boxShadow: rim > 0 ? `0 0 0 ${3 * rim}px ${tint.ring}, 0 0 ${36 * rim}px ${tint.accent}, ${SHADOWS.lightCardElevated}` : SHADOWS.lightCardElevated,
    }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: CARD.w, height: 6, background: tint.accent }} />
      <div style={{ position: 'absolute', left: 24, top: 26, width: 84, height: 96, borderRadius: 14, background: tint.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <DocIcon stroke={tint.fg} size={42} />
      </div>
      <div style={{ position: 'absolute', left: 128, top: 30 }}>
        <Text role="uiCardHeading" env={ENV} surface={NEUTRAL.white} color={tint.fg} style={{ fontFamily: FONT_STACKS.mono, fontSize: 28, fontWeight: 700, lineHeight: 1.2 }}>{slot.id}</Text>
        <Text role="uiBodyExcerpt" env={ENV} surface={NEUTRAL.white} tone="secondary" style={{ fontSize: 26, lineHeight: 1.3, marginTop: 4 }}>Source slot — not yet captured</Text>
      </div>
      <DisclosureTab assetId={slot.id} note={slot.note} style={{ position: 'absolute', left: 24, bottom: 18 }} />
    </div>
  );
};

// ---------- Scene ----------
export const Scene04Intelligence: React.FC<{ scene: TimelineScene; mode?: AudioMode }> = ({ scene, mode = 'main' }) => {
  const m = useCurrentFrame() + scene.masterStart;
  const cam = cameraAt(m);
  const T = { x: CTR.x - O.x + cam.s * (O.x - cam.F.x), y: CTR.y - O.y + cam.s * (O.y - cam.F.y) };
  const atHandoff = m === SH1.masterStart; // render S03's exact end state (identical DOM) on the first frame

  const tM = win(m, W.morph, 'ease.transform');
  const tW = win(m, W.window, 'ease.transform');
  const tC = win(m, W.chip, 'ease.transform');
  const wnd = lerpBox(WIN0, WIN1, tW);
  const box = lerpBox({ x: COMP_BOX.x, y: COMP_BOX.y, w: COMP_W, h: COMP_H }, BUBBLE, tM);
  const panel = evaluateObject(PANEL_OBJ, m);
  const panelH = (panel.h / PANEL_H_SCREEN) * PANEL.h;
  const stream = textStream(m, { start: STREAM[0], end: STREAM[1] }, TOKENS.map((_, i) => String(i)));
  const streaming = m >= STREAM[0] && m < STREAM[1];
  const cite = CITE_OBJ.map((o) => evaluateObject(o, m));
  const links = W.link.map((w) => win(m, w, 'ease.transform'));
  const badge = evaluateObject(BADGE_OBJ, m);
  const rim = win(m, W.rim);
  const recede = win(m, W.recede, 'ease.exit');
  const dimmed = 1 - 0.55 * recede;
  const chipRing = recede;
  const headIn = win(m, W.headIn);
  const headOut = win(m, W.headOut, 'ease.exit');
  const tQ = win(m, W.qTab, 'ease.transform');
  const qTabOp = m < W.qTabIn[0] ? 1 - win(m, W.qTabOut, 'ease.exit') : win(m, W.qTabIn);
  const qTab = { dx: Q_TAB_DX * tQ, dy: Q_TAB_DY * tQ };
  const answerTab = win(m, W.answerTab);
  const captionOpacity = mode === 'silent' ? win(m, [W.caption[0], W.caption[0] + 8]) * (1 - win(m, [W.caption[1] - 8, W.caption[1]], 'ease.exit')) : 0;
  const panelInner = PANEL.w - 2 * PANEL.padX;

  // Screen position of the answer panel bottom (for the screen-space stream headline).
  const headTop = CTR.y + cam.s * (PANEL.y + PANEL.h - cam.F.y) + 48;

  return (
    <AbsoluteFill>
      {/* ===== World: conceptual conversation workspace under the S04 camera ===== */}
      <AbsoluteFill style={{ zIndex: layerZ('L03_EnvironmentalGraphics'), transform: `perspective(2400px) translateX(${T.x}px) translateY(${T.y}px) scale(${cam.s}) rotateX(0deg) rotateY(0deg)`, transformOrigin: `${O.x}px ${O.y}px` }} data-camera="s04.continuous">
        <Layer id="L05_ProductInterfaces">
          {/* Workspace window -> conversation container */}
          <div style={{
            position: 'absolute', left: wnd.x, top: wnd.y, width: wnd.w, height: wnd.h, transform: 'scale(1)', opacity: dimmed,
            background: NEUTRAL.white, border: `1.5px solid ${NEUTRAL.border}`, borderRadius: WIN_RADIUS, boxShadow: SHADOWS.lightCardHero, overflow: 'hidden',
          }}>
            <div style={{ position: 'absolute', left: 0, top: 0, width: wnd.w, height: 8, display: 'flex' }}>
              {DOMAINS.map((d) => <div key={d} style={{ flex: 1, background: BRIM_DOMAINS[d].fill }} />)}
            </div>
            <div style={{ position: 'absolute', left: 0, top: WIN_HEADER, width: wnd.w, height: 1.5, background: NEUTRAL.border }} />
            <DisclosureTab assetId="AST-MIS-UI-CHAT" note="conceptual workspace reconstruction, not a product capture" style={{ position: 'absolute', left: 24, top: 18 }} />
            <div style={{ position: 'absolute', left: wnd.w / 2 - 520, top: 40, width: 1040, height: 420, borderRadius: '50%', background: `radial-gradient(ellipse, ${SCALES.lavender['50']} 0%, transparent 70%)` }} />
          </div>

          {/* Answer panel (reserved A-01 area) */}
          {panel.op > 0 && panelH > 0 ? (
            <div style={{
              position: 'absolute', left: PANEL.x, top: PANEL.y, width: PANEL.w, height: panelH, boxSizing: 'border-box', overflow: 'hidden', opacity: panel.op * dimmed,
              background: UI.assistantResponseBg, border: `1.5px solid ${NEUTRAL.border}`, borderRadius: PANEL.r, boxShadow: SHADOWS.lightCardElevated,
            }} data-placeholder={EV.a01.id}>
              <div style={{ position: 'absolute', left: 0, top: 0, width: 6, height: PANEL.h, background: UI.aiAvatarAccent }} />
              <DisclosureTab assetId={`${EV.a01.id} · ${EV.a01.assetId}`} note={EV.a01.note} style={{ position: 'absolute', right: 24, top: 26, opacity: answerTab }} />
              {TOKENS.map((tok, i) => {
                if (i >= stream.count) return null;
                const front = streaming && i >= stream.count - 2;
                return (
                  <div key={i} style={{
                    position: 'absolute', left: PANEL.padX + tok.x, top: BAR.top + tok.line * BAR.pitch, width: tok.w, height: BAR.h, borderRadius: BAR.h / 2,
                    background: front ? SCALES.lavender['300'] : NEUTRAL.pearlGray,
                  }} />
                );
              })}
              {/* Bars are fixed abstract geometry; the reserved width is shown as a hairline guide. */}
              <div style={{ position: 'absolute', left: PANEL.padX, top: BAR.top + LINE_FRACTIONS.length * BAR.pitch - 4, width: panelInner, height: 0, borderTop: `1.5px dashed ${NEUTRAL.border}` }} />
            </div>
          ) : null}

          {/* Connectors: answer -> source slots */}
          {links.some((t) => t > 0) ? (
            <svg width={VIDEO.width} height={VIDEO.height} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: dimmed }}>
              {LINK_X.map((x, i) => {
                const len = CARD.y - (PANEL.y + PANEL.h);
                const pr = pathReveal(m, { start: W.link[i][0], end: W.link[i][1], ease: 'ease.transform' }, len);
                const col = i === 0 ? SCALES.lime['500'] : SCALES.sky['500'];
                return links[i] > 0 ? (
                  <g key={x}>
                    <path d={`M${x} ${PANEL.y + PANEL.h} V${CARD.y}`} stroke={col} strokeWidth={3} strokeLinecap="round" strokeDasharray={pr.strokeDasharray} strokeDashoffset={pr.strokeDashoffset} />
                    <circle cx={x} cy={PANEL.y + PANEL.h} r={7 * links[i]} fill={col} />
                  </g>
                ) : null;
              })}
            </svg>
          ) : null}

          {/* Source slots CITE-01 / CITE-02 (empty, disclosed) */}
          {cite.map((c, i) => (c.op > 0 ? (
            <div key={i} style={{ position: 'absolute', left: CARD.xs[i], top: CARD.y + c.dy, opacity: c.op * dimmed }} data-placeholder={i === 0 ? EV.cite01.id : EV.cite02.id}>
              <SourceSlot index={i as 0 | 1} rim={i === 0 ? rim : 0} />
            </div>
          ) : null))}

          {/* Grounding qualification (information styling, never a "verified" badge) */}
          {badge.op > 0 ? (
            <div style={{ position: 'absolute', left: 0, width: VIDEO.width, top: BADGE_Y, display: 'flex', justifyContent: 'center', transform: `translateY(-50%) translateY(${(1 - badge.op) * 12}px)`, opacity: badge.op * dimmed }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 14, padding: '10px 22px', borderRadius: 18, background: UI.informationCardBg, border: `1.5px solid ${SCALES.sky['300']}`, boxShadow: SHADOWS.lightCardElevated }}>
                <SearchIcon stroke={UI.informationCardFg} size={28} />
                <div>
                  <Text role="uiCardHeading" env={ENV} surface={UI.informationCardBg} color={UI.informationCardFg} style={{ fontSize: 26, lineHeight: 1.25 }}>{BADGE_COPY}</Text>
                  <Text role="technicalBadge" env={ENV} surface={UI.informationCardBg} color={UI.informationCardFg} size="min" style={{ marginTop: 2 }}>{BADGE_QUALIFIER}</Text>
                </div>
              </div>
            </div>
          ) : null}

          {/* Question: S03's exact composer on the hand-off frame, then the composer -> bubble morph */}
          {atHandoff ? (
            <div style={{ position: 'absolute', left: COMP_BOX.x, top: UNDOCKED_TOP, transform: `translateY(${LIFT}px) scale(1)`, opacity: 1 }}>
              <ConceptualComposer
                width={COMP_W} height={COMP_H} caretVisible={false} focus={0.4}
                interaction={{ text: DEMO_Q01.text, textPx: QUERY_PX, skeletonOpacity: 0, scholarGlow: 1, scholarPress: 1, sendScale: 1, sendRipple: { radius: 36 * 0.9, opacity: 0 } }}
              />
            </div>
          ) : (
            <>
              <div style={{
                position: 'absolute', left: box.x, top: box.y, width: box.w, height: box.h, boxSizing: 'border-box', opacity: dimmed,
                background: mixColor(UI.composerBg, UI.userMessageBg, tM), border: `${L.border}px solid ${mixColor(UI.composerBorder, UI.userMessageBg, tM)}`,
                borderRadius: mix(L.radius, BUBBLE.r, tM),
                boxShadow: `0 0 0 ${3 * 0.4 * (1 - tM)}px ${SCALES.lavender['500']}, 0 0 ${48 * 0.4 * (1 - tM)}px ${SCALES.lavender['300']}, ${SHADOWS.lightCardHero}`,
              }} />
              {(1 - win(m, W.sendOut, 'ease.exit')) > 0 ? (
                <div style={{ position: 'absolute', left: box.x + box.w - L.border - L.pad.x - SEND, top: box.y + box.h - L.border - L.pad.y - SEND, opacity: 1 - win(m, W.sendOut, 'ease.exit'), transform: `scale(${1 - 0.3 * win(m, W.sendOut)})` }}>
                  <SendButton size={SEND} relative />
                </div>
              ) : null}
              <div style={{ position: 'absolute', left: mix(TEXT0.x, TEXT1.x, tM), top: mix(TEXT0.y, TEXT1.y, tM), opacity: dimmed }}>
                <Text role="uiBodyExcerpt" env="offWhiteClarity" surface={tM < 0.5 ? UI.composerBg : UI.userMessageBg} color={UI.userMessageFg} style={{ fontSize: QUERY_PX, fontWeight: 500, lineHeight: 1.2, whiteSpace: 'nowrap' }}>
                  {EV.q01.content}
                </Text>
              </div>
            </>
          )}

          {/* Scholar chip: composer -> answer header (T-04 shared anchor obj.modeToggle) */}
          {!atHandoff ? (
            <div style={{ position: 'absolute', display: 'flex', left: mix(CHIP0.x, CHIP1.x, tC), top: mix(CHIP0.y, CHIP1.y, tC), borderRadius: 999, boxShadow: chipRing > 0 ? `0 0 0 ${6 * chipRing}px ${SCALES.lavender['100']}, 0 0 ${40 * chipRing}px ${SCALES.lavender['300']}` : undefined, transform: `scale(${1 + 0.06 * chipRing})`, transformOrigin: '0 50%' }}>
              <ScholarChip glow={1} />
            </div>
          ) : null}

          {/* Q-01 disclosure (moves with the question) */}
          <div style={{ position: 'absolute', left: COMP_BOX.x, top: Q_TAB0_TOP, width: COMP_W, display: 'flex', justifyContent: 'center', opacity: atHandoff ? 1 : qTabOp * dimmed, transform: atHandoff ? `translateY(${LIFT}px) scale(1)` : `translateY(${LIFT + qTab.dy}px) translateX(${qTab.dx}px)` }}>
            <DisclosureTab assetId={DEMO_Q01.disclosureLabel} note={DEMO_Q01.disclosureNote} />
          </div>
        </Layer>
      </AbsoluteFill>

      {/* ===== Screen-space editorial type (stationary while read) ===== */}
      <Layer id="L07_Headlines">
        {m >= W.headIn[0] - 2 && headOut < 1 ? (
          <div style={{ position: 'absolute', left: 0, top: headTop, width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
            <Masked inT={headIn} outT={headOut}>
              <Text role="heroHeadline" env={ENV} surface={NEUTRAL.white} weight={700} style={{ fontSize: 60, lineHeight: 1.02, letterSpacing: '-0.03em', whiteSpace: 'nowrap' }}>{STREAM_COPY}</Text>
            </Masked>
            <div style={{ opacity: Math.min(headIn, 1 - headOut) }}>
              <Text role="technicalBadge" env={ENV} surface={NEUTRAL.white} tone="secondary" style={{ letterSpacing: '0.04em' }}>{STREAM_EVIDENCE}</Text>
            </div>
          </div>
        ) : null}
      </Layer>

      {captionOpacity > 0 ? <ExhibitionCaption env={ENV} text={SILENT_CAPTION} opacity={captionOpacity} separated /> : null}
    </AbsoluteFill>
  );
};

/** T-04 hand-off for S05: the Scholar chip's world position and the S04 final camera (scale S_END, focus F_END). */
export const S04_MODE_TOGGLE_HANDOFF = { chipWorld: CHIP1, camera: { scale: S_END, focus: F_END, origin: O }, t03: T03.masterRange, t04: T04.masterRange } as const;
