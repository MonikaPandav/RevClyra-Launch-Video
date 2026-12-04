// S04 — Intelligence in Action (Act III, master 990–1439, local 0–449). Phase 12 internal implementation, V1.
//
// Concept — the question becomes a conversation, inside the same disclosed conceptual workspace.
//   SH01 (990–1089)  T-03 lands on S03's docked composer with zero jump. The composer morphs into the peach user
//                    question bubble (text stays readable) while the workspace grows into the conversation
//                    container. Phase 14D: the answer is the structure of the approved conceptual mockup
//                    AST-CONCEPT-UI-03 (header + four section rows of SKELETON lines): its header lands with
//                    obj.answerPanel, "Thinking..." shows, and rows reveal with the stream (f1016–1085). No answer
//                    text exists, none is generated; the cleared product composer returns at the bottom.
//   SH02 (1090–1209) Protected 4.0 s reading hold: camera, panel and every element are frame-identical.
//   SH03 (1210–1329) The camera pulls back; the citation modal of AST-CONCEPT-UI-04 rises over the softened
//                    conversation, labelled "Super Admin view" (citations are admin-only in the product) and
//                    "Synthetic sources — not retrieved evidence". CITE-01/02 runtime evidence remains unresolved.
//   SH04 (1330–1439) "Grounding check aids verification" information badge (non-guarantee wording); the first
//                    source card takes a lime rim. T-04 prep: the workspace recedes and the composer's single
//                    "High" toggle (obj.modeToggle, T-04 shared anchor; OFF = RAG Pipeline) lights for S05.
//
// Pure function of the master frame. Evidence slots: src/data/demoEvidence.ts.
// Deviations: 13_Quality_Assurance/REVCLYRA_S04_QUALITY_REPORT.md.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import type { AudioMode } from '../components/AudioTrackLayer';
import { COMPOSER_HERO, composerGeometry, ConceptualComposer, HIGH_TOGGLE_H, HighToggle } from '../components/ConceptualComposer';
import { ConceptualNote, ImgBox, UiScreen } from '../components/UiScreen';
import { DisclosureTab } from '../components/DisclosureTab';
import { ExhibitionCaption } from '../components/ExhibitionCaption';
import { Layer } from '../components/SceneContainer';
import { Text } from '../components/Typography';
import { DEFAULT_RENDER_MODE, getRenderPolicy, type RenderMode } from '../data/renderConfig';
import { getBlueprintObject, getBlueprintShot, getTransition, layerZ, type EaseName } from '../data/blueprint';
import { DEMO_EVIDENCE } from '../data/demoEvidence';
import { DEMO_Q01 } from '../data/demoQuery';
import { BRIM_DOMAINS, mixColor, NEUTRAL, SCALES, SHADOWS, UI, type EnvironmentName } from '../data/theme';
import { getScene, SHOTS, VIDEO, type TimelineScene } from '../data/timeline';
import { safeArea } from '../data/typography';
import { evaluateCamera } from '../motion/camera';
import { mix, progress } from '../motion/easing';
import { evaluateObject } from '../motion/evaluateObject';
import { S02_COMPOSER_HANDOFF } from './Scene02Introduction';
import { S03_COMPOSER_HANDOFF } from './Scene03Question';
import type { BrimDomain } from '../components/ModuleCard';
import { WorkspaceBackdrop, WorkspaceNote } from './workspaceStage';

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
const WIN0 = { x: 220, y: 300, w: 1480, h: 620 }; // = workspaceStage WORKSPACE_WIN (verified by the f989/f990 diff)
const WIN1 = { x: 190, y: 120, w: 1540, h: 860 };
const WIN_RADIUS = 30;
// Phase 14D: approved conceptual mockups (design illustrations, never runtime evidence).
//   UI-03 answer card (header, four section rows of skeleton lines, actions, disclaimer) + its cleared docked composer.
//   UI-04 citation modal (Super Admin-only view in the product), synthetic sources disclosed as such.
const ANS_K = 0.85;
const ANS_CROP = { x: 400, y: 168, w: 1200, h: 617 };
const ANS_COMP_CROP = { x: 400, y: 790, w: 1200, h: 135 };
const PANEL = { x: 450, y: 300, w: ANS_CROP.w * ANS_K, h: ANS_CROP.h * ANS_K };
const COL = { x: PANEL.x, right: PANEL.x + PANEL.w };
const ANS_COMP = { x: COL.x, y: PANEL.y + (ANS_COMP_CROP.y - ANS_CROP.y) * ANS_K, w: PANEL.w, h: ANS_COMP_CROP.h * ANS_K };
const BUBBLE = { x: COL.right - 760, y: 150, w: 760, h: 84, r: 24, padX: 28 };
const HEADER_REVEAL = (258 - ANS_CROP.y) * ANS_K; // answer-card header row (RevClyra · SAP Knowledge Base)
// UI-03 composer "High" pill (image px) -> world. T-04 shared anchor (obj.modeToggle) for S05.
const HIGH_IMG = { x: 497, y: 858, w: 133, h: 44 };
const HIGH_W = { x: COL.x + (HIGH_IMG.x - ANS_CROP.x) * ANS_K, y: PANEL.y + (HIGH_IMG.y - ANS_CROP.y) * ANS_K, h: HIGH_IMG.h * ANS_K };
const HIGH_SCALE = HIGH_W.h / HIGH_TOGGLE_H;
const MODAL_CROP = { x: 247, y: 115, w: 1178, h: 717 };
const MODAL_K = 0.85;
const MODAL = { w: MODAL_CROP.w * MODAL_K, h: MODAL_CROP.h * MODAL_K, x: VIDEO.width / 2 - (MODAL_CROP.w * MODAL_K) / 2, y: 262 };
const CITE1_IMG = { x: 287, y: 381, w: 1098, h: 143 }; // first synthetic source card inside the modal (image px)
const BADGE_Y = 172;
const LABEL_Y = MODAL.y - 46;
const COMP_BOX = S03_COMPOSER_HANDOFF.s02SpaceBox; // docked composer at f989
const COMP_W = S02_COMPOSER_HANDOFF.size[0];
const COMP_H = S02_COMPOSER_HANDOFF.size[1];
const UNDOCKED_TOP = S02_COMPOSER_HANDOFF.worldCenter[1] - COMP_H / 2;
const LIFT = COMP_BOX.y - UNDOCKED_TOP;
const QUERY_PX = 31; // = S03 typed size
const Q01_TAG_GAP = 22; // = S03
const GEO = composerGeometry(COMP_W, COMP_H);
const TEXT_LH = QUERY_PX * 1.2;
const TEXT0 = { x: COMP_BOX.x + GEO.inputRow.left, y: COMP_BOX.y + GEO.inputRow.cy - TEXT_LH / 2 };
const TEXT1 = { x: BUBBLE.x + BUBBLE.padX, y: BUBBLE.y + (BUBBLE.h - TEXT_LH) / 2 };
// Q-01 disclosure tab: S03 centres it under the composer; S04 right-aligns it under the bubble.
const TAB_CHAR_PX = 17 * 0.6; // JetBrains Mono advance at the DisclosureTab's 17 px (INTERNAL) / 16 px (DESIGN)
const Q_TAB_DESIGN_TEXT = 'Proposed demo question — awaiting runtime verification';
const qTabWidth = (internal: boolean) => (internal ? 26 + 28 + 3 + `INTERNAL PLACEHOLDER — NOT FINAL · ${DEMO_Q01.disclosureLabel} · ${DEMO_Q01.disclosureNote}`.length * TAB_CHAR_PX : 31 + Q_TAB_DESIGN_TEXT.length * 16 * 0.6);
const Q_TAB0_TOP = UNDOCKED_TOP + COMP_H + Q01_TAG_GAP; // + LIFT transform
const Q_TAB_DY = BUBBLE.y + BUBBLE.h + 10 - (Q_TAB0_TOP + LIFT);

// Reading-hold framing: question + answer card centred; final framing: whole container in the safe area.
const S_HOLD = CAM[0].scale![1]; // 1.18
const S_END = CAM[3].scale![1]; // 1.00
const F_HOLD = { x: CTR.x, y: (BUBBLE.y + PANEL.y + PANEL.h) / 2 };
const SAFE = safeArea(VIDEO.width, VIDEO.height);
const SAFE_CENTRE_Y = (SAFE.top + SAFE.captionLaneTop) / 2;
const F_END = { x: CTR.x, y: WIN1.y + WIN1.h / 2 + (CTR.y - SAFE_CENTRE_Y) };


// ---------- Helpers ----------
const win = (f: number, w: Win, e: EaseName = 'ease.entrance') => progress(f, w[0], w[1], e);
const lerpBox = (a: { x: number; y: number; w: number; h: number }, b: { x: number; y: number; w: number; h: number }, t: number) => ({ x: mix(a.x, b.x, t), y: mix(a.y, b.y, t), w: mix(a.w, b.w, t), h: mix(a.h, b.h, t) });
// Phase 14 RC-P1-01..03: px clip padding. em padding resolved against the wrapper's inherited 16 px and clipped
// descenders of 60-150 px display type; the negative margins keep layout identical.
const MASK_PAD_TOP = 12;
const MASK_PAD_BOTTOM = 40;
const Masked: React.FC<{ inT: number; outT?: number; children: React.ReactNode }> = ({ inT, outT = 0, children }) => (
  <div style={{ overflow: 'hidden', paddingTop: MASK_PAD_TOP, paddingBottom: MASK_PAD_BOTTOM, marginTop: -MASK_PAD_TOP, marginBottom: -MASK_PAD_BOTTOM }}>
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


const SearchIcon: React.FC<{ stroke: string; size: number }> = ({ stroke, size }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" stroke={stroke} strokeWidth={3} strokeLinecap="round">
    <circle cx={13.5} cy={13.5} r={9} />
    <path d="M20.5 20.5 L28 28" />
  </svg>
);

const ThinkingRow: React.FC<{ m: number }> = ({ m }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
    <div style={{ display: 'flex', gap: 7 }}>
      {[0, 1, 2].map((i) => {
        // deterministic bounce from the master frame
        const ph = ((m + i * 5) % 18) / 18;
        const lift = Math.sin(ph * Math.PI * 2) * 4;
        return <div key={i} style={{ width: 10, height: 10, borderRadius: 5, background: SCALES.apricot['500'], transform: `translateY(${lift.toFixed(2)}px)` }} />;
      })}
    </div>
    <Text role="uiBodyExcerpt" env={ENV} surface={NEUTRAL.white} tone="secondary" style={{ fontSize: 22, lineHeight: 1.2 }}>Thinking...</Text>
  </div>
);

// ---------- Scene ----------
export const Scene04Intelligence: React.FC<{ scene: TimelineScene; mode?: AudioMode; renderMode?: RenderMode }> = ({ scene, mode = 'main', renderMode = DEFAULT_RENDER_MODE }) => {
  const policy = getRenderPolicy(renderMode);
  const m = useCurrentFrame() + scene.masterStart;
  const cam = cameraAt(m);
  const T = { x: CTR.x - O.x + cam.s * (O.x - cam.F.x), y: CTR.y - O.y + cam.s * (O.y - cam.F.y) };
  const atHandoff = m === SH1.masterStart; // render S03's exact end state (identical DOM) on the first frame

  const tM = win(m, W.morph, 'ease.transform');
  const tW = win(m, W.window, 'ease.transform');
  const wnd = lerpBox(WIN0, WIN1, tW);
  const box = lerpBox({ x: COMP_BOX.x, y: COMP_BOX.y, w: COMP_W, h: COMP_H }, BUBBLE, tM);
  const panel = evaluateObject(PANEL_OBJ, m);
  const grow = Math.min(1, panel.h / PANEL_H_SCREEN);
  const streamT = progress(m, STREAM[0], STREAM[1], 'ease.linear');
  const streaming = m >= STREAM[0] && m < STREAM[1];
  const revealH = m < STREAM[0] ? HEADER_REVEAL * grow : mix(HEADER_REVEAL, PANEL.h, streamT);
  const thinking = win(m, [PANEL_OBJ.kf[1][0] - 8, PANEL_OBJ.kf[1][0] + 2]) * (1 - win(m, [STREAM[0] + 4, STREAM[0] + 14], 'ease.exit'));
  const compIn = win(m, [SH1.masterStart + 10, SH1.masterStart + 26]);
  const cite = CITE_OBJ.map((o) => evaluateObject(o, m));
  const modalOp = cite[0].op;
  const badge = evaluateObject(BADGE_OBJ, m);
  const rim = win(m, W.rim);
  const recede = win(m, W.recede, 'ease.exit');
  const dimmed = 1 - 0.55 * recede;
  const headIn = win(m, W.headIn);
  const headOut = win(m, W.headOut, 'ease.exit');
  const tQ = win(m, W.qTab, 'ease.transform');
  const qTabOp = m < W.qTabIn[0] ? 1 - win(m, W.qTabOut, 'ease.exit') : win(m, W.qTabIn);
  const qTabDx = COL.right - (COMP_BOX.x + COMP_W / 2 + qTabWidth(policy.showInternalDevLabels) / 2);
  const qTab = { dx: qTabDx * tQ, dy: Q_TAB_DY * tQ };
  const answerTab = win(m, W.answerTab);
  const sendOut = win(m, W.sendOut, 'ease.exit');
  const captionOpacity = mode === 'silent' ? win(m, [W.caption[0], W.caption[0] + 8]) * (1 - win(m, [W.caption[1] - 8, W.caption[1]], 'ease.exit')) : 0;
  const scrimBlur = modalOp > 0 ? `blur(${(2.4 * modalOp).toFixed(3)}px)` : undefined;

  // Screen position of the bubble top (the stream headline sits above the conversation).
  const headTop = CTR.y + cam.s * (BUBBLE.y - cam.F.y) - 132;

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
            {tW < 1 ? <WorkspaceBackdrop renderMode={renderMode} veil={1} opacity={1 - tW} /> : null}
            <WorkspaceNote renderMode={renderMode} assetIds={['AST-CONCEPT-UI-01', 'AST-CONCEPT-UI-03', 'AST-CONCEPT-UI-04']} opacity={1 - modalOp} />
          </div>

          {/* Answer card (UI-03 structure): header lands with obj.answerPanel, rows reveal with the stream. No answer text. */}
          {panel.op > 0 && revealH > 0 ? (
            <div style={{ position: 'absolute', left: PANEL.x, top: PANEL.y, width: PANEL.w, height: revealH, overflow: 'hidden', opacity: panel.op * dimmed, filter: scrimBlur }} data-placeholder={EV.a01.id}>
              <UiScreen assetId="AST-CONCEPT-UI-03" width={PANEL.w} crop={ANS_CROP} frame={false} radius={0} renderMode={renderMode} style={{ background: 'transparent' }} />
              {streaming ? <div style={{ position: 'absolute', left: 30, right: 30, bottom: 0, height: 4, borderRadius: 2, background: `linear-gradient(90deg, transparent 0%, ${SCALES.apricot['500']} 50%, transparent 100%)`, opacity: 0.85 }} /> : null}
            </div>
          ) : null}
          {thinking > 0 ? (
            <div style={{ position: 'absolute', left: PANEL.x + 96, top: PANEL.y + HEADER_REVEAL + 16, opacity: thinking * dimmed }}><ThinkingRow m={m} /></div>
          ) : null}
          {answerTab > 0 && panel.op > 0 ? (
            <div style={{ position: 'absolute', left: PANEL.x, width: PANEL.w - 26, top: PANEL.y + 22, display: 'flex', justifyContent: 'flex-end', opacity: answerTab * dimmed * (1 - modalOp) }}>
              <DisclosureTab assetId={`${EV.a01.id} · ${EV.a01.assetId}`} note={EV.a01.note} conceptualNote="Answer layout only — no generated answer shown" renderMode={renderMode} />
            </div>
          ) : null}

          {/* The product composer returns, cleared, at the bottom of the conversation (UI-03) */}
          {compIn > 0 ? (
            <div style={{ position: 'absolute', left: ANS_COMP.x, top: ANS_COMP.y, opacity: compIn * dimmed, filter: scrimBlur }}>
              <UiScreen assetId="AST-CONCEPT-UI-03" width={ANS_COMP.w} crop={ANS_COMP_CROP} frame={false} radius={0} renderMode={renderMode} style={{ background: 'transparent' }} />
            </div>
          ) : null}

          {/* Question: S03's exact composer on the hand-off frame, then the composer -> peach bubble morph */}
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
                position: 'absolute', left: box.x, top: box.y, width: box.w, height: box.h, boxSizing: 'border-box', opacity: dimmed, filter: scrimBlur,
                background: mixColor(UI.composerBg, UI.userMessageBg, tM), border: `${COMPOSER_HERO.border}px solid ${mixColor(UI.composerBorder, SCALES.apricot['100'], tM)}`,
                borderRadius: mix(COMPOSER_HERO.radius, BUBBLE.r, tM),
                boxShadow: `0 0 0 ${4 * 0.4 * (1 - tM)}px ${SCALES.apricot['50']}, ${SHADOWS.lightCardHero}`,
              }} />
              {sendOut < 1 ? (
                <div style={{ position: 'absolute', left: COMP_BOX.x, top: UNDOCKED_TOP, transform: `translateY(${LIFT}px) scale(1)`, opacity: 1 - sendOut }}>
                  <ConceptualComposer chromeless width={COMP_W} height={COMP_H} caretVisible={false} interaction={{ text: '', scholarGlow: 1 - sendOut }} />
                </div>
              ) : null}
              <div style={{ position: 'absolute', left: mix(TEXT0.x, TEXT1.x, tM), top: mix(TEXT0.y, TEXT1.y, tM), opacity: dimmed, filter: scrimBlur }}>
                <Text role="uiBodyExcerpt" env="offWhiteClarity" surface={tM < 0.5 ? UI.composerBg : UI.userMessageBg} color={UI.userMessageFg} style={{ fontSize: QUERY_PX, fontWeight: 500, lineHeight: 1.2, whiteSpace: 'nowrap' }}>
                  {EV.q01.content}
                </Text>
              </div>
            </>
          )}

          {/* Q-01 disclosure (moves with the question) */}
          <div style={{ position: 'absolute', left: COMP_BOX.x, top: Q_TAB0_TOP, width: COMP_W, display: 'flex', justifyContent: 'center', opacity: atHandoff ? 1 : qTabOp * dimmed * (1 - modalOp), transform: atHandoff ? `translateY(${LIFT}px) scale(1)` : `translateY(${LIFT + qTab.dy}px) translateX(${qTab.dx}px)` }}>
            <DisclosureTab assetId={DEMO_Q01.disclosureLabel} note={DEMO_Q01.disclosureNote} conceptualNote={Q_TAB_DESIGN_TEXT} renderMode={renderMode} />
          </div>

          {/* Citation modal (UI-04): Super Admin-only provenance view, synthetic sources, over a softened conversation */}
          {modalOp > 0 ? (
            <div style={{ position: 'absolute', left: WIN1.x, top: WIN1.y, width: WIN1.w, height: WIN1.h, borderRadius: WIN_RADIUS, background: NEUTRAL.white, opacity: 0.5 * modalOp * dimmed }} />
          ) : null}
          {modalOp > 0 ? (
            <div style={{ position: 'absolute', left: MODAL.x, top: MODAL.y + cite[0].dy, opacity: modalOp * dimmed }} data-evidence={`${EV.cite01.id},${EV.cite02.id}`} data-evidence-status="CONCEPTUAL_ONLY">
              <UiScreen assetId="AST-CONCEPT-UI-04" width={MODAL.w} crop={MODAL_CROP} radius={24} renderMode={renderMode}>
                {rim > 0 ? <ImgBox r={CITE1_IMG} style={{ borderRadius: 16, boxShadow: `0 0 0 ${5 * rim}px ${SCALES.lime['500']}, 0 0 ${34 * rim}px ${SCALES.lime['300']}` }} /> : null}
              </UiScreen>
            </div>
          ) : null}
          {cite[1].op > 0 ? (
            <div style={{ position: 'absolute', left: MODAL.x, width: MODAL.w, top: LABEL_Y + cite[1].dy, display: 'flex', justifyContent: 'space-between', alignItems: 'center', opacity: cite[1].op * dimmed }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', padding: '6px 16px', borderRadius: 999, background: NEUTRAL.white, border: `1.5px solid ${SCALES.apricot['300']}` }}>
                <Text role="technicalBadge" env={ENV} surface={NEUTRAL.white} color={SCALES.apricot['700']} style={{ fontSize: 18, letterSpacing: '0.02em', whiteSpace: 'nowrap' }}>Super Admin view · citations are admin-only</Text>
              </div>
              <ConceptualNote assetIds={['AST-CONCEPT-UI-04', EV.cite01.id, EV.cite02.id]} text="Synthetic sources — not retrieved evidence" renderMode={renderMode} />
            </div>
          ) : null}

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

          {/* T-04 prep: the composer's single "High" toggle (OFF = RAG Pipeline) lights for the S05 mode morph */}
          {recede > 0 ? (
            <div style={{ position: 'absolute', left: HIGH_W.x, top: HIGH_W.y, transformOrigin: '0 0', transform: `scale(${HIGH_SCALE * (1 + 0.06 * recede)})`, opacity: Math.min(1, recede * 4) }} data-object="obj.modeToggle">
              <HighToggle hover={recede} />
            </div>
          ) : null}
        </Layer>
      </AbsoluteFill>

      {/* ===== Screen-space editorial type (stationary while read) ===== */}
      <Layer id="L07_Headlines">
        {m >= W.headIn[0] - 2 && headOut < 1 ? (
          <div style={{ position: 'absolute', left: 0, top: headTop, width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
            <Masked inT={headIn} outT={headOut}>
              <Text role="heroHeadline" env={ENV} weight={700} style={{ fontSize: 58, lineHeight: 1.02, letterSpacing: '-0.03em', whiteSpace: 'nowrap' }}>{STREAM_COPY}</Text>
            </Masked>
            <div style={{ opacity: Math.min(headIn, 1 - headOut) }}>
              <Text role="technicalBadge" env={ENV} tone="secondary" style={{ letterSpacing: '0.04em' }}>{STREAM_EVIDENCE}</Text>
            </div>
          </div>
        ) : null}
      </Layer>

      {captionOpacity > 0 ? <ExhibitionCaption env={ENV} text={SILENT_CAPTION} opacity={captionOpacity} separated /> : null}
    </AbsoluteFill>
  );
};

/**
 * T-04 hand-off for S05 (Phase 14D): the composer's single "High" toggle (obj.modeToggle) in world space, drawn as
 * <HighToggle scale={chipScale}> at chipWorld; plus the S04 final camera (scale S_END, focus F_END).
 */
export const S04_MODE_TOGGLE_HANDOFF = { chipWorld: { x: HIGH_W.x, y: HIGH_W.y }, chipScale: HIGH_SCALE * 1.06, camera: { scale: S_END, focus: F_END, origin: O }, t03: T03.masterRange, t04: T04.masterRange } as const;
