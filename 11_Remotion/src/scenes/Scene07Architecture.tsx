// S07 — Behind the Intelligence (Act IV, master 2010–2459, local 0–449). Phase 12 internal implementation, V1.
//
// Concept — the four domain lanes from S06 become the spine of a conceptual architecture, seen in 2.5D in a light
// architecture studio (Phase 14D, DEC-16 Minimal Premium Peach: the former graphite stage is now paper / white / peach).
//   SH01 (2010–2119) T-06: S06 is held at f2009. The banner cluster flies back into the Indexed Documents plane
//                    (obj.s07.corpusPlane, AST-GFX-002) and lands as four domain chips; the four lanes keep
//                    their positions, colours and rightward direction, then rise into one spine that leaves the
//                    plane to the right. The camera eases into the canonical 2.5D tilt (rx 8, ry -5).
//   SH02 (2120–2239) Hybrid Retrieval (AST-GFX-007) then Answer Generation & Grounding Checks (AST-GFX-008) lock
//                    onto the spine in source order; a "retrieved context" arc links them. Stable read f2179+.
//   SH03 (2240–2349) The camera tracks along the spine to the output. The spine stops at the grounding plane; the
//                    AST-GFX-009 path geometry branches into the Supporting Citations plane, whose source slots
//                    stay empty and disclosed. Nothing connects onward (no Knowledge Hub link).
//   SH04 (2350–2459) cam.depthFlatten to 0°. Phase 14D: owner-approved CONCEPTUAL mockups (not runtime captures) —
//                    AST-CONCEPT-UI-10 upload card, then AST-CONCEPT-UI-09 BRIM knowledge (all eight folders,
//                    neutralised coverage) — with the Preliminary Keyword Topic Evidence badge. AST-MIS-UI-ADMIN stays open.
//                    T-07: the view lowers out as the apricot environment rises from below.
//
// Conceptual architecture visualisation only: no retrieval trace, scores, counts, document names, answers,
// citations, verification results or upload outcomes. Pure function of the master frame.
// Deviations: 13_Quality_Assurance/REVCLYRA_S07_QUALITY_REPORT.md.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import type { AudioMode } from '../components/AudioTrackLayer';
import { ConceptualNote, ImgBox, UiScreen } from '../components/UiScreen';
import { environmentAt } from '../components/TransitionLayer';
import { ExhibitionCaption } from '../components/ExhibitionCaption';
import type { BrimDomain } from '../components/ModuleCard';
import { Layer } from '../components/SceneContainer';
import { QUALIFICATION_LABELS, QualificationBadge, Text } from '../components/Typography';
import { getBlueprintObject, getBlueprintShot, getTransition, layerZ, type EaseName, type NumOrRange } from '../data/blueprint';
import { DEFAULT_RENDER_MODE, type RenderMode } from '../data/renderConfig';
import { BRIM_DOMAINS, CORE, DARK, NEUTRAL, SCALES, SHADOWS, type EnvironmentName } from '../data/theme';

const NEUTRAL_WHITE = NEUTRAL.white;
const CORE_INK = CORE.signatureInk;
import { CorpusPlaneLight, GroundingPlaneLight, RetrievalPlaneLight } from './s07LightPlanes';
import { getScene, SHOTS, VIDEO, type TimelineScene } from '../data/timeline';
import { FONT_STACKS, safeArea } from '../data/typography';
import type { CameraState } from '../motion/camera';
import { mix, progress } from '../motion/easing';
import { evaluateObject } from '../motion/evaluateObject';
import { depthFlatten, pathReveal, tilt25D } from '../motion/primitives';
import { assetForSlot } from './placeholderSlots';
import { S06_STREAM_HANDOFF, Scene06BrimDomains } from './Scene06BrimDomains';

const ENV: EnvironmentName = 'graphiteCinematic';
const DOMAINS = S06_STREAM_HANDOFF.domains as readonly BrimDomain[];

// ---------- Canonical anchors ----------
const shot = (id: string) => {
  const s = SHOTS.find((x) => x.shotId === id);
  if (!s) throw new Error(`Unknown shot ${id}`);
  return s;
};
const SH1 = shot('S07-SH01');
const SH2 = shot('S07-SH02');
const SH3 = shot('S07-SH03');
const SH4 = shot('S07-SH04');
const S06 = getScene('S06');
const T06 = getTransition('T-06');
const T07 = getTransition('T-07');
const num = (v: NumOrRange | undefined, i: 0 | 1 = 0): number => (v === undefined ? 0 : Array.isArray(v) ? v[i] : v);
const CAM1 = getBlueprintShot(SH1.shotId).camera; // cam.tilt25D rx 8 ry -5
const CAM2 = getBlueprintShot(SH2.shotId).camera; // cam.tilt25D rx 8 ry -3
const CAM3 = getBlueprintShot(SH3.shotId).camera; // cam.tilt25D rx 6 ry 0
const CAM4 = getBlueprintShot(SH4.shotId).camera; // cam.depthFlatten rx 6 -> 0
const CORPUS_OBJ = getBlueprintObject('obj.s07.corpusPlane'); // op/dx 2016 -> 2040
const RETRIEVAL_OBJ = getBlueprintObject('obj.s07.retrievalPlane'); // op/dy 2125 -> 2148
const GROUNDING_OBJ = getBlueprintObject('obj.s07.groundingPlane'); // op/dy 2155 -> 2178
const CITE_OBJ = getBlueprintObject('obj.s07.citeOutPlane'); // op/scale 2248 -> 2272
const ADMIN_OBJ = getBlueprintObject('obj.s07.adminFolderUI'); // op/dy 2360 -> 2382
const BADGE_OBJ = getBlueprintObject('obj.s07.prelimBadge'); // op 2360 -> 2382
const ADMIN_ASSET = assetForSlot(SH4.placeholders[0]) ?? 'AST-MIS-UI-ADMIN';

// ---------- Copy (canonical, verbatim) ----------
const H1_COPY = SH1.onScreenCopy; // "Indexed Knowledge Documents"
const [H2_LEFT, H2_RIGHT] = SH2.onScreenCopy.split(' -> '); // "Hybrid Retrieval" -> "Answer Grounding Checks"
const H3_COPY = SH3.onScreenCopy; // "Supporting Citation Evidence"
const [H4_COPY, H4_BADGE] = SH4.onScreenCopy.split(' • '); // "Structured BRIM Folders" • "Preliminary Keyword Topic Evidence"
if (H1_COPY !== 'Indexed Knowledge Documents' || H2_LEFT !== 'Hybrid Retrieval' || H2_RIGHT !== 'Answer Grounding Checks' || H3_COPY !== 'Supporting Citation Evidence' || H4_COPY !== 'Structured BRIM Folders') {
  throw new Error('S07 copy changed; re-check bindings');
}
if (H4_BADGE !== QUALIFICATION_LABELS.preliminaryKeywordTopicEvidence) throw new Error('S07-SH04 badge copy no longer matches the mandatory qualification');
// Supporting lines: guarded wording (claims C-03, C-07, C-08). No metrics, no guarantees.
const SUB1 = 'Answers draw on the documents that have been indexed';
const SUB2 = 'Pipeline sequence: retrieve context · generate answer · check grounding';
const SUB3 = 'Admin citations where available · grounding supports source review, not an accuracy guarantee';
const SUB4 = 'Admins can review and reclassify documents across folders';
const CONCEPT_NOTE = 'Illustrative system architecture · not a live query trace';
// Silent-exhibition caption for S07-SH04 (06_Storyboard/REVCLYRA_SILENT_STORYBOARD.md, S07 row), verbatim.
const SILENT_CAPTION = 'Admins upload docs and view preliminary keyword topic folders.';

// ---------- Choreography windows (master frames, derived from canonical anchors) ----------
type Win = readonly [number, number];
const CORPUS_DONE = CORPUS_OBJ.kf[1][0]; // 2040
const GROUND_DONE = GROUNDING_OBJ.kf[1][0]; // 2178
const CITE_DONE = CITE_OBJ.kf[1][0]; // 2272
const ADMIN_IN = ADMIN_OBJ.kf[0][0]; // 2360
const BADGE_DONE = BADGE_OBJ.kf[1][0]; // 2382
const W = {
  heldLanesOut: [SH1.masterStart, SH1.masterStart + 10], // S06 drops detach; S07 lanes are already identical underneath
  tilt: [SH1.masterStart + 4, CORPUS_DONE], // camera eases from S06's flat frame into the 2.5D tilt
  bannersFly: [SH1.masterStart + 4, CORPUS_DONE + 6], // banner cluster flies into the corpus plane
  bannersFade: [CORPUS_DONE - 6, CORPUS_DONE + 2], // gone before the chips appear (no double image)
  chips: [CORPUS_DONE + 1, CORPUS_DONE + 10],
  laneRise: [SH1.masterStart + 12, SH1.masterStart + 44], // lanes rise into the spine
  push1: [SH1.masterStart + 10, SH1.masterStart + 50], // camera pushes into the index
  h1In: [SH1.masterStart + 16, SH1.masterStart + 34],
  h1Out: [SH1.masterEnd - 7, SH1.masterEnd + 1],
  sub1: [SH1.masterStart + 30, SH1.masterStart + 44],
  note: [SH1.masterStart + 36, SH1.masterStart + 50],
  noteOut: [SH4.masterStart, SH4.masterStart + 10],
  cam2: [SH2.masterStart, SH2.masterStart + 30],
  h2In: [SH2.masterStart + 2, SH2.masterStart + 18],
  h2Out: [SH2.masterEnd - 3, SH2.masterEnd + 5],
  sub2: [SH2.masterStart + 14, SH2.masterStart + 28],
  corpusDim: [RETRIEVAL_OBJ.kf[0][0], RETRIEVAL_OBJ.kf[1][0]],
  light2a: [RETRIEVAL_OBJ.kf[0][0], RETRIEVAL_OBJ.kf[1][0]],
  light2b: [GROUNDING_OBJ.kf[0][0], GROUND_DONE],
  context: [GROUNDING_OBJ.kf[0][0] + 3, GROUND_DONE], // retrieved-context arc
  cam3: [SH3.masterStart, CITE_DONE],
  laneTrim: [SH3.masterStart, SH3.masterStart + 22], // the spine stops at the grounding plane
  citePaths: [CITE_OBJ.kf[0][0] + 4, CITE_DONE],
  dim3: [SH3.masterStart, SH3.masterStart + 22],
  h3In: [SH3.masterStart + 6, SH3.masterStart + 22],
  h3Out: [SH3.masterEnd - 3, SH3.masterEnd + 5],
  sub3: [SH3.masterStart + 18, SH3.masterStart + 32],
  flatten: [SH4.masterStart, SH4.masterStart + 22], // prim.depthFlatten 6 -> 0 (flat before any SH04 text read)
  worldOut: [SH4.masterStart, ADMIN_IN + 2], // the pipeline clears before the admin view settles (no ghosting)
  h4In: [SH4.masterStart + 6, SH4.masterStart + 22],
  sub4: [ADMIN_IN + 8, BADGE_DONE + 2],
  exit: [T07.masterRange[0] + 1, SH4.masterEnd], // T-07: the admin view lowers into the rising warm light
  caption: [ADMIN_IN + 4, SH4.masterEnd - 5],
} as const;
// Reading-hold guards (blueprint readingHold values).
if (SH1.masterEnd - Math.max(W.laneRise[1], W.push1[1], W.chips[1]) < 45) throw new Error('S07-SH01 hold shorter than 45 f');
if (SH2.masterEnd - W.context[1] < 60) throw new Error('S07-SH02 sequence read shorter than 60 f');
if (SH3.masterEnd - W.cam3[1] < 45) throw new Error('S07-SH03 hold shorter than 45 f');
if (W.exit[0] - BADGE_DONE < 54) throw new Error('S07-SH04 badge read shorter than 54 f');
if (W.flatten[1] > SH4.masterStart + 25 || W.flatten[1] > BADGE_DONE) throw new Error('depthFlatten must finish before the SH04 text read');

// ---------- Geometry (world coordinates; the camera rig transforms them) ----------
const SAFE = safeArea(VIDEO.width, VIDEO.height);
const [PW, PH] = CORPUS_OBJ.dim.split('x').map(Number); // 420 x 260
const PLANE_CY = CORPUS_OBJ.pos[1]; // 540
const PLANE_TOP = PLANE_CY - PH / 2; // 410
const CORPUS_CX = CORPUS_OBJ.pos[0]; // 340
const RETRIEVAL_CX = RETRIEVAL_OBJ.pos[0]; // 820
const GROUNDING_CX = GROUNDING_OBJ.pos[0]; // 1300
const [CW0, CH0] = CITE_OBJ.dim.split('x').map(Number); // blueprint 340 x 240
const CW = CW0 + 40; // 380: the disclosed slot labels need the width (deviation S7-D5)
const CH = CH0 + 10;
const CITE_CX = 1900; // world, beyond the grounding plane (blueprint 1660 overlaps it); the SH03 track brings it in
// Camera framing: world focus point (fx, fy) placed at screen (sx, sy) with scale s (pivot = blueprint pivot).
interface Framing { s: number; fx: number; fy: number; sx: number; sy: number }
const F0: Framing = { s: 1, fx: 960, fy: 540, sx: 960, sy: 540 }; // S06 hand-off framing (identity)
const F1: Framing = { s: 1.4, fx: 340, fy: 540, sx: 610, sy: 590 }; // SH01: close on the index
const F2: Framing = { s: 1.1, fx: 820, fy: 560, sx: 960, sy: 600 }; // SH02: the pipeline in order
const F3: Framing = { s: 1.22, fx: 1580, fy: 560, sx: 960, sy: 600 }; // SH03: along the spine to the output
const mixFraming = (a: Framing, b: Framing, t: number): Framing => ({ s: mix(a.s, b.s, t), fx: mix(a.fx, b.fx, t), fy: mix(a.fy, b.fy, t), sx: mix(a.sx, b.sx, t), sy: mix(a.sy, b.sy, t) });
const PLANE_R = 22;
// S06 hand-off (Scene06BrimDomains, f2009): four lanes, SOM lowest, 8 px, leaving the banner cluster to the right.
// Cluster geometry duplicated from S06 (CLUSTER_W 340, GAP 16, CORNER 28) and verified by the f2009 -> f2010 render delta.
const S06_CLUSTER_W = 340;
const S06_GAP = 16;
const S06_CORNER = 28;
const LANE_W = 8;
const LANE_X0 = DOMAINS.map((_, i) => SAFE.left + i * (S06_CLUSTER_W + S06_GAP) + S06_CLUSTER_W / 2 + S06_CORNER); // 294, 650, 1006, 1362
const LANE_Y0 = S06_STREAM_HANDOFF.laneY; // 762, 746, 730, 714
const SPINE_Y = DOMAINS.map((_, i) => PLANE_CY + 24 - i * 16); // 564, 548, 532, 516 (order kept: no crossings)
const LANE_END_X = VIDEO.width + 400;
const SPINE_X0 = CORPUS_CX + PW / 2 - 14; // tucked under the corpus plane's right edge
const SPINE_STOP_X = GROUNDING_CX + PW / 2 - 14; // SH03: the spine ends inside the grounding plane
const CLUSTER = { x0: SAFE.left, x1: SAFE.left + 4 * S06_CLUSTER_W + 3 * S06_GAP, y0: 330, y1: 630 }; // S06 banners at f2009
const CHIP = { left: 28, top: 184, h: 44, gap: 8 }; // inside the corpus plane, over AST-GFX-002's lower pill row
const CHIP_W = (PW - 2 * CHIP.left - 3 * CHIP.gap) / 4;
// Citation paths: AST-GFX-009 geometry (one origin, two branches), redrawn as animatable vectors.
const CITE_LEFT = CITE_CX - CW / 2;
const CITE_SLOT_Y = [PLANE_CY - 46, PLANE_CY + 34];
// Real CitationModal source categories (Internal KB / SAP Web tabs) — categories only, never document names.
const SOURCE_KINDS = [
  { label: 'Internal KB', note: 'indexed docs', glyph: 'book' },
  { label: 'SAP Web', note: 'help portal', glyph: 'globe' },
] as const;
const SourceGlyph: React.FC<{ kind: 'book' | 'globe' }> = ({ kind }) => (
  <svg width={30} height={30} viewBox="0 0 30 30" style={{ flexShrink: 0 }}>
    <rect x={0} y={0} width={30} height={30} rx={8} fill={SCALES.sky['50']} />
    {kind === 'book' ? (
      <path d="M8 9 C11 8 13 8 15 10 C17 8 19 8 22 9 V21 C19 20 17 20 15 22 C13 20 11 20 8 21 Z M15 10 V22" stroke={SCALES.sky['700']} strokeWidth={1.8} fill="none" strokeLinejoin="round" />
    ) : (
      <g stroke={SCALES.sky['700']} strokeWidth={1.8} fill="none"><circle cx={15} cy={15} r={7} /><path d="M8 15 H22 M15 8 C12 11 12 19 15 22 M15 8 C18 11 18 19 15 22" /></g>
    )}
  </svg>
);

// ---------- Helpers ----------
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
const Arrow: React.FC<{ size: number; color: string }> = ({ size, color }) => (
  <svg width={size * 1.1} height={size * 0.6} viewBox="0 0 66 36" style={{ display: 'block', margin: `0 ${size * 0.28}px`, transform: `translateY(${size * 0.04}px)` }}>
    <path d="M4 18 H58 M44 5 L60 18 L44 31" stroke={color} strokeWidth={5.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** World-space architecture plane: label block above, plane body (staged SVG or composed surface), focus dim. */
const Plane: React.FC<{
  cx: number; w: number; h: number; kicker: string; title: string; accent: string; titleOpacity?: number; dim?: number;
  opacity?: number; transform?: string; children: React.ReactNode; id: string;
}> = ({ cx, w, h, kicker, title, accent, titleOpacity = 1, dim = 0, opacity = 1, transform, children, id }) => (
  <div style={{ position: 'absolute', left: cx - w / 2, top: PLANE_CY - h / 2, width: w, height: h, opacity, transform }} data-plane={id}>
    <div style={{ position: 'absolute', left: 4, bottom: h + 18, width: w, opacity: titleOpacity }}>
      <Text role="technicalBadge" env={ENV} color={accent} style={{ fontSize: 20, fontWeight: 700, letterSpacing: '0.12em', marginBottom: 6 }}>{kicker}</Text>
      <Text role="uiCardHeading" env={ENV} weight={700} style={{ fontSize: 32, lineHeight: 1.15, letterSpacing: '-0.01em' }}>{title}</Text>
    </div>
    {dim < 0.3 ? <div style={{ position: 'absolute', inset: 0, borderRadius: PLANE_R, boxShadow: SHADOWS.darkStudioRim, opacity: 1 - dim / 0.3 }} /> : null}
    {children}
    {dim > 0 ? <div style={{ position: 'absolute', inset: 0, borderRadius: PLANE_R, background: DARK.mainCanvas, opacity: dim }} /> : null}
  </div>
);

// ---------- Scene ----------
export const Scene07Architecture: React.FC<{ scene: TimelineScene; mode?: AudioMode; renderMode?: RenderMode }> = ({ scene, mode = 'main', renderMode = DEFAULT_RENDER_MODE }) => {
  const local = useCurrentFrame();
  const m = local + scene.masterStart;
  // S06 held on its final master frame (Scene06BrimDomains evaluates useCurrentFrame() + masterStart).
  const heldS06 = { ...S06, masterStart: S06.masterEnd - local };

  // ----- Camera (blueprint values; motion confined to transition windows so reading holds are static) -----
  const t1 = tilt25D(m, { start: W.tilt[0], end: W.tilt[1], ease: CAM1.ease }, num(CAM1.rx), num(CAM1.ry));
  let rx = t1.rotateX;
  let ry = t1.rotateY;
  let fr = mixFraming(F0, F1, win(m, W.push1, 'ease.transform'));
  if (m >= SH2.masterStart) {
    const t = win(m, W.cam2, 'ease.transform');
    ry = mix(num(CAM1.ry), num(CAM2.ry), t);
    fr = mixFraming(F1, F2, t);
  }
  if (m >= SH3.masterStart) {
    const t = win(m, W.cam3, 'ease.transform');
    rx = mix(num(CAM2.rx), num(CAM3.rx), t);
    ry = mix(num(CAM2.ry), num(CAM3.ry), t);
    fr = mixFraming(F2, F3, t);
  }
  if (m >= SH4.masterStart) {
    const f = depthFlatten(m, { start: W.flatten[0], end: W.flatten[1], ease: CAM4.ease }, num(CAM4.rx, 0), num(CAM3.ry));
    rx = f.rotateX;
    ry = f.rotateY;
    fr = F3;
  }
  const pivot = CAM1.pivot;
  const tx = fr.sx - pivot[0] - (fr.fx - pivot[0]) * fr.s;
  const ty = fr.sy - pivot[1] - (fr.fy - pivot[1]) * fr.s;
  const camState: CameraState = { scale: fr.s, translateX: tx, rotateX: rx, rotateY: ry, pivotX: pivot[0], pivotY: pivot[1], cameraId: m >= SH4.masterStart ? CAM4.id : CAM1.id };
  const identity = rx === 0 && ry === 0 && tx === 0 && ty === 0 && fr.s === 1;
  const rigTransform = `perspective(2400px) translate(${tx}px, ${ty}px) scale(${fr.s}) rotateX(${rx}deg) rotateY(${ry}deg)`;

  // ----- Objects -----
  const corpus = evaluateObject(CORPUS_OBJ, m); // op, dx
  const retrieval = evaluateObject(RETRIEVAL_OBJ, m); // op, dy
  const grounding = evaluateObject(GROUNDING_OBJ, m); // op, dy
  const cite = evaluateObject(CITE_OBJ, m); // op, scale
  const admin = evaluateObject(ADMIN_OBJ, m); // op, dy
  const badge = evaluateObject(BADGE_OBJ, m); // op

  const heldLanes = 1 - win(m, W.heldLanesOut, 'ease.exit');
  const fly = win(m, W.bannersFly, 'ease.transform');
  const bannersOp = 1 - win(m, W.bannersFade, 'ease.exit');
  const chips = win(m, W.chips);
  const rise = win(m, W.laneRise, 'ease.transform');
  const trim = win(m, W.laneTrim, 'ease.transform');
  const context = win(m, W.context, 'ease.transform');
  const dim3 = win(m, W.dim3, 'ease.transform');
  const corpusDim = mix(0, 0.35, win(m, W.corpusDim, 'ease.transform')) + mix(0, 0.3, dim3);
  const retrievalDim = mix(0, 0.4, dim3);
  const worldOut = win(m, W.worldOut, 'ease.exit');
  const exit = win(m, W.exit, 'ease.exit');
  const note = win(m, W.note) * (1 - win(m, W.noteOut, 'ease.exit'));
  const captionOpacity = mode === 'silent' ? win(m, [W.caption[0], W.caption[0] + 8]) * (1 - win(m, [W.caption[1] - 8, W.caption[1]], 'ease.exit')) : 0;

  // T-07: environment edge (global upwardCardReveal) for the warm light.
  const envState = environmentAt(m, VIDEO.width, VIDEO.height);
  const warmT = envState.activeTransition?.id === T07.id ? envState.t : 0;
  const edgeY = (1 - warmT) * VIDEO.height;

  // Banner cluster -> corpus chip row (uniform scale toward the chips, then dissolves into them).
  const chipCx = CORPUS_CX + corpus.dx;
  const chipCy = PLANE_TOP + CHIP.top + CHIP.h / 2;
  const clCx = (CLUSTER.x0 + CLUSTER.x1) / 2;
  const clCy = (CLUSTER.y0 + CLUSTER.y1) / 2;
  const flyScale = mix(1, (PW - 2 * CHIP.left) / (CLUSTER.x1 - CLUSTER.x0), fly);
  const flyTx = mix(0, chipCx - clCx, fly);
  const flyTy = mix(0, chipCy - clCy, fly);

  // Warm peach key light (DARK.lavenderSurface now resolves to soft peach) follows the focal plane (moves only inside transition windows).
  const lightX = m < SH2.masterStart ? CORPUS_CX : m < SH3.masterStart
    ? mix(mix(CORPUS_CX, RETRIEVAL_CX, win(m, W.light2a, 'ease.transform')), (RETRIEVAL_CX + GROUNDING_CX) / 2, win(m, W.light2b, 'ease.transform'))
    : mix((RETRIEVAL_CX + GROUNDING_CX) / 2, (GROUNDING_CX + CITE_CX) / 2, win(m, W.cam3, 'ease.transform'));
  const lightOp = Math.min(1, corpus.op) * (1 - worldOut);

  // Lanes: S06 positions at f2010 -> spine rising out of the corpus plane -> trimmed at the grounding plane.
  const laneRight = mix(LANE_END_X, SPINE_STOP_X, trim);
  const lanes = DOMAINS.map((d, i) => ({
    d,
    x0: mix(LANE_X0[i], SPINE_X0 + corpus.dx, rise),
    y: mix(LANE_Y0[i], SPINE_Y[i], rise),
  }));

  // Retrieved-context arc (retrieval -> generation/grounding), below the planes.
  const arcY0 = PLANE_CY + PH / 2 + 6;
  const arcD = `M${RETRIEVAL_CX + 60} ${arcY0} C${RETRIEVAL_CX + 120} ${arcY0 + 92} ${GROUNDING_CX - 120} ${arcY0 + 92} ${GROUNDING_CX - 60} ${arcY0}`;
  const arcLen = 560;
  const arc = pathReveal(m, { start: W.context[0], end: W.context[1], ease: 'ease.transform' }, arcLen);

  // Citation branches (AST-GFX-009 geometry: trunk, then a curve split into two branches ending at the slots).
  const citeX0 = GROUNDING_CX + PW / 2 - 8;
  const splitX = citeX0 + 70;
  const branchD = CITE_SLOT_Y.map((y) => `M${citeX0} ${PLANE_CY} H${splitX} Q${splitX + 40} ${PLANE_CY} ${splitX + 60} ${(PLANE_CY + y) / 2} T${CITE_LEFT + 8} ${y}`);
  const branchLen = 260;
  const branchColors = [SCALES.sky['500'], SCALES.lime['500']];

  return (
    <AbsoluteFill>
      {/* ===== World: conceptual architecture under the 2.5D camera ===== */}
      <AbsoluteFill
        style={{ zIndex: layerZ('L03_EnvironmentalGraphics'), transformOrigin: `${camState.pivotX}px ${camState.pivotY}px`, transform: identity ? undefined : rigTransform }}
        data-camera={camState.cameraId}
      >
        <AbsoluteFill style={{ opacity: 1 - worldOut, transform: worldOut > 0 ? `translateY(${-40 * worldOut}px)` : undefined }}>
          {/* Lavender key light (controlled, behind the planes) */}
          {lightOp > 0 ? (
            <div style={{ position: 'absolute', left: lightX - 560, top: PLANE_CY - 380, width: 1120, height: 760, background: `radial-gradient(closest-side, ${DARK.lavenderSurface} 0%, ${DARK.lavenderSurface} 30%, transparent 100%)`, opacity: 0.85 * lightOp }} />
          ) : null}

          {/* ----- Spine: the four domain lanes (conceptual knowledge organisation, not a transaction flow) ----- */}
          <Layer id="L04_BackObjects">
            <svg width={VIDEO.width} height={VIDEO.height} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
              {lanes.map((l) => (
                <path key={l.d} d={`M${l.x0} ${l.y} H${laneRight}`} stroke={BRIM_DOMAINS[l.d].fill} strokeWidth={LANE_W} fill="none" strokeLinecap="round" />
              ))}
              {/* retrieved-context arc */}
              {context > 0 ? (
                <path d={arcD} stroke={SCALES.lavender['500']} strokeWidth={5} fill="none" strokeLinecap="round" strokeDasharray={arc.strokeDasharray} strokeDashoffset={arc.strokeDashoffset} />
              ) : null}
              {/* citation branches */}
              {m >= W.citePaths[0] ? (
                <>
                  {branchD.map((d, i) => {
                    const pr = pathReveal(m, { start: W.citePaths[0] + i * 3, end: W.citePaths[1], ease: 'ease.transform' }, branchLen);
                    return <path key={d} d={d} stroke={branchColors[i]} strokeWidth={6} fill="none" strokeLinecap="round" strokeDasharray={pr.strokeDasharray} strokeDashoffset={pr.strokeDashoffset} />;
                  })}
                  <circle cx={citeX0 + 4} cy={PLANE_CY} r={9} fill={SCALES.lavender['500']} opacity={win(m, [W.citePaths[0], W.citePaths[0] + 6])} />
                </>
              ) : null}
            </svg>
            {context > 0.6 ? (
              <div style={{ position: 'absolute', left: (RETRIEVAL_CX + GROUNDING_CX) / 2 - 200, top: arcY0 + 82, width: 400, textAlign: 'center', opacity: win(m, [W.context[1] - 8, W.context[1]]) }}>
                <Text role="technicalBadge" env={ENV} color={SCALES.lavender['700']} style={{ fontSize: 22, fontWeight: 600, letterSpacing: '0.04em' }}>retrieved context</Text>
              </div>
            ) : null}
          </Layer>

          {/* ----- Planes ----- */}
          <Layer id="L05_ProductInterfaces">
            {corpus.op > 0 ? (
              <Plane id="corpus" cx={CORPUS_CX} w={PW} h={PH} kicker="01" title="Indexed documents" accent={SCALES.sky['700']} opacity={corpus.op} transform={`translateX(${corpus.dx}px)`} dim={corpusDim} titleOpacity={1 - dim3}>
                <CorpusPlaneLight />
                {/* domain chips cover the asset's lower pill row */}
                <div style={{ position: 'absolute', left: CHIP.left - 6, top: CHIP.top - 6, width: PW - 2 * CHIP.left + 12, height: CHIP.h + 12, background: DARK.secondarySurface, opacity: Math.max(chips, 1 - bannersOp) }} />
                {DOMAINS.map((d, i) => (
                  <div key={d} style={{ position: 'absolute', left: CHIP.left + i * (CHIP_W + CHIP.gap), top: CHIP.top, width: CHIP_W, height: CHIP.h, borderRadius: 12, background: BRIM_DOMAINS[d].fill, opacity: chips, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Text role="uiCardHeading" env={ENV} surface={BRIM_DOMAINS[d].fill} color={BRIM_DOMAINS[d].foreground} weight={800} style={{ fontSize: 22, lineHeight: 1, letterSpacing: '-0.01em' }}>{d}</Text>
                  </div>
                ))}
              </Plane>
            ) : null}
            {retrieval.op > 0 ? (
              <Plane id="retrieval" cx={RETRIEVAL_CX} w={PW} h={PH} kicker="02" title="Hybrid retrieval" accent={SCALES.lavender['700']} opacity={retrieval.op} transform={`translateY(${retrieval.dy}px)`} dim={retrievalDim} titleOpacity={1 - dim3}>
                <RetrievalPlaneLight />
              </Plane>
            ) : null}
            {grounding.op > 0 ? (
              <Plane id="grounding" cx={GROUNDING_CX} w={PW} h={PH} kicker="03" title="Generation & grounding" accent={SCALES.lime['700']} opacity={grounding.op} transform={`translateY(${grounding.dy}px)`}>
                <GroundingPlaneLight />
                {/* real-font labels inside the asset's two rows (28,88) and (28,164), 364 x 58 */}
                {['Answer generation', 'Answer-grounding check'].map((label, i) => (
                  <div key={label} style={{ position: 'absolute', left: 50, top: 88 + i * 76, height: 58, display: 'flex', alignItems: 'center' }}>
                    <Text role="uiBodyExcerpt" env={ENV} surface={DARK.raisedSurface} weight={600} style={{ fontSize: 24, lineHeight: 1 }}>{label}</Text>
                  </div>
                ))}
              </Plane>
            ) : null}
            {cite.op > 0 ? (
              <Plane id="citations" cx={CITE_CX} w={CW} h={CH} kicker="04" title="Supporting citations" accent={SCALES.sky['700']} opacity={cite.op} transform={`scale(${cite.scale})`}>
                <div style={{ position: 'absolute', inset: 0, borderRadius: PLANE_R, background: DARK.raisedSurface, border: `2.5px solid ${SCALES.sky['300']}` }} />
                {/* Phase 14F.2: the two real CitationModal source categories (no document names, no empty slots).
                    Q-01-linked citations CITE-01/02 remain unverified, so no specific source is shown. */}
                {SOURCE_KINDS.map((kind, i) => (
                  <div key={kind.label} style={{ position: 'absolute', left: 22, top: CITE_SLOT_Y[i] - (PLANE_CY - CH / 2) - 30, width: CW - 44, height: 60, borderRadius: 14, border: `1.5px solid ${DARK.border}`, background: DARK.secondarySurface, display: 'flex', alignItems: 'center', gap: 14, padding: '0 16px', boxSizing: 'border-box' }} data-source-kind={kind.label}>
                    <SourceGlyph kind={kind.glyph} />
                    <Text role="uiBodyExcerpt" env={ENV} surface={DARK.secondarySurface} weight={600} style={{ fontSize: 22, lineHeight: 1, whiteSpace: 'nowrap' }}>{kind.label}</Text>
                    <Text role="technicalBadge" env={ENV} surface={DARK.secondarySurface} tone="secondary" style={{ fontSize: 15, lineHeight: 1, whiteSpace: 'nowrap', marginLeft: 'auto' }}>{kind.note}</Text>
                  </div>
                ))}
                <div style={{ position: 'absolute', left: 22, bottom: 16 }}>
                  <Text role="technicalBadge" env={ENV} surface={DARK.raisedSurface} color={SCALES.sky['700']} style={{ fontSize: 15, letterSpacing: '0', whiteSpace: 'nowrap' }}>Admin citations shown where available</Text>
                </div>
              </Plane>
            ) : null}
          </Layer>

          {/* ----- T-06: S06 held at f2009; drops detach, banner cluster flies into the corpus plane ----- */}
          {heldLanes > 0 ? (
            <AbsoluteFill style={{ zIndex: layerZ('L04_BackObjects'), clipPath: `inset(${CLUSTER.y1}px 0px 0px 0px)`, opacity: heldLanes }}>
              <Scene06BrimDomains scene={heldS06} mode={mode} renderMode={renderMode} />
            </AbsoluteFill>
          ) : null}
          {bannersOp > 0 ? (
            <AbsoluteFill style={{ zIndex: layerZ('L06_ForegroundObjects'), clipPath: `inset(0px 0px ${VIDEO.height - CLUSTER.y1}px 0px)`, opacity: bannersOp, transformOrigin: `${clCx}px ${clCy}px`, transform: fly > 0 ? `translate(${flyTx}px, ${flyTy}px) scale(${flyScale})` : undefined }}>
              <Scene06BrimDomains scene={heldS06} mode={mode} renderMode={renderMode} />
            </AbsoluteFill>
          ) : null}
        </AbsoluteFill>
      </AbsoluteFill>

      {/* ===== SH04: approved conceptual admin mockups (flat, 0°) — runtime capture AST-MIS-UI-ADMIN still open ===== */}
      {admin.op > 0 || m >= ADMIN_IN - 4 ? (
        <Layer id="L05_ProductInterfaces">
          <div data-runtime-slot={ADMIN_ASSET} style={{ position: 'absolute', inset: 0 }}>
            <AdminMockups m={m} exit={exit} renderMode={renderMode} />
          </div>
        </Layer>
      ) : null}
      {badge.op > 0 ? (
        <Layer id="L08_SupportingText">
          <div style={{ position: 'absolute', left: BADGE_OBJ.pos[0], top: BADGE_OBJ.pos[1] + 70 * exit, transform: 'translate(-50%, -50%)', opacity: badge.op * (1 - exit) }} data-qualification="preliminaryKeywordTopicEvidence">
            <QualificationBadge kind="preliminaryKeywordTopicEvidence" dark style={{ whiteSpace: 'nowrap', fontSize: 26, padding: '12px 28px' }} />
          </div>
        </Layer>
      ) : null}

      {/* ===== Screen-space headlines (stable while read) ===== */}
      <Layer id="L07_Headlines">
        <Headline top={SAFE.top + 24} inT={win(m, W.h1In)} outT={win(m, W.h1Out, 'ease.exit')} visible={m >= W.h1In[0] - 1 && m <= W.h1Out[1]}>
          <Text role="heroHeadline" env={ENV} weight={800} style={{ fontSize: 96, lineHeight: 1, letterSpacing: '-0.035em', whiteSpace: 'nowrap' }}>{H1_COPY}</Text>
        </Headline>
        <Headline top={SAFE.top + 24} inT={win(m, W.h2In)} outT={win(m, W.h2Out, 'ease.exit')} visible={m >= W.h2In[0] - 1 && m <= W.h2Out[1]}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <Text role="heroHeadline" env={ENV} weight={800} style={{ fontSize: 76, lineHeight: 1, letterSpacing: '-0.035em', whiteSpace: 'nowrap' }}>{H2_LEFT}</Text>
            <Arrow size={76} color={SCALES.apricot['500']} />
            <Text role="heroHeadline" env={ENV} weight={800} style={{ fontSize: 76, lineHeight: 1, letterSpacing: '-0.035em', whiteSpace: 'nowrap' }}>{H2_RIGHT}</Text>
          </div>
        </Headline>
        <Headline top={SAFE.top + 24} inT={win(m, W.h3In)} outT={win(m, W.h3Out, 'ease.exit')} visible={m >= W.h3In[0] - 1 && m <= W.h3Out[1]}>
          <Text role="heroHeadline" env={ENV} weight={800} style={{ fontSize: 96, lineHeight: 1, letterSpacing: '-0.035em', whiteSpace: 'nowrap' }}>{H3_COPY}</Text>
        </Headline>
        <Headline top={SAFE.top + 24} inT={win(m, W.h4In)} outT={exit} visible={m >= W.h4In[0] - 1}>
          <Text role="heroHeadline" env={ENV} weight={800} style={{ fontSize: 96, lineHeight: 1, letterSpacing: '-0.035em', whiteSpace: 'nowrap' }}>{H4_COPY}</Text>
        </Headline>
        <SubLine m={m} inW={W.sub1} outW={W.h1Out} text={SUB1} />
        <SubLine m={m} inW={W.sub2} outW={W.h2Out} text={SUB2} />
        <SubLine m={m} inW={W.sub3} outW={W.h3Out} text={SUB3} />
        <SubLine m={m} inW={W.sub4} outW={W.exit} text={SUB4} />
      </Layer>

      {/* ===== Conceptual-architecture disclosure (SH01–SH03) ===== */}
      {note > 0 ? (
        <Layer id="L08_SupportingText">
          <div style={{ position: 'absolute', left: SAFE.left, top: SAFE.captionLaneTop - 64, opacity: note }}>
            <Text role="technicalBadge" env={ENV} tone="secondary" style={{ fontSize: 18, letterSpacing: '0.02em', whiteSpace: 'nowrap' }}>{CONCEPT_NOTE}</Text>
          </div>
        </Layer>
      ) : null}

      {/* ===== T-07 preparation: a warm apricot light rides the rising environment edge ===== */}
      {warmT > 0 ? (
        <Layer id="L02_AmbientLighting">
          <div style={{ position: 'absolute', left: 0, top: edgeY - 180, width: VIDEO.width, height: 180, background: `linear-gradient(to bottom, transparent 0%, ${SCALES.apricot['300']} 100%)`, opacity: 0.16 * Math.min(1, warmT * 4) }} />
          <div style={{ position: 'absolute', left: 0, top: edgeY - 2, width: VIDEO.width, height: 4, background: SCALES.apricot['300'], opacity: 0.85 }} />
        </Layer>
      ) : null}

      {captionOpacity > 0 ? <ExhibitionCaption env={ENV} text={SILENT_CAPTION} opacity={captionOpacity} /> : null}
    </AbsoluteFill>
  );
};

const Headline: React.FC<{ top: number; inT: number; outT: number; visible: boolean; children: React.ReactNode }> = ({ top, inT, outT, visible, children }) =>
  visible && outT < 1 ? (
    <div style={{ position: 'absolute', left: SAFE.left, top }}>
      <Masked inT={inT} outT={outT}>{children}</Masked>
    </div>
  ) : null;

const SubLine: React.FC<{ m: number; inW: Win; outW: Win; text: string }> = ({ m, inW, outW, text }) => {
  const op = win(m, inW) * (1 - win(m, outW, 'ease.exit'));
  if (op <= 0) return null;
  return (
    <div style={{ position: 'absolute', left: SAFE.left + 4, top: SAFE.top + 24 + 118, opacity: op }}>
      <Text role="technicalBadge" env={ENV} tone="secondary" style={{ fontSize: 22, letterSpacing: '0.02em', whiteSpace: 'nowrap' }}>{text}</Text>
    </div>
  );
};

// ---------- SH04 admin views (Phase 14F.2) ----------
// Left: the Documents & ingestion upload card is still an owner-approved CONCEPTUAL mockup (AST-CONCEPT-UI-10; no
// genuine ingestion capture was supplied), framed on the upload card only so no ingestion outcome is implied, with a
// discreet "Illustrative interface" note. Right: the GENUINE /admin/brim capture (AST-UI-IMG-BRIM-01; legacy branding
// replaced and email removed in post-production) showing all eight folders with the product's own keyword-evidence
// coverage and its "Preliminary Topic Coverage ... not a measure of verified or complete knowledge" disclaimer.
const UPLOAD_CROP = { x: 338, y: 292, w: 688, h: 272 } as const; // UI-10 "Upload New Documents to Knowledge Base" card
const UPLOAD_TITLE = { x: 418, y: 300, w: 600, h: 32 } as const; // UI-10 card title row (image px)
const UPLOAD_TITLE_PX = 32;
if (UPLOAD_CROP.y > UPLOAD_TITLE.y) throw new Error('upload title must sit inside the upload crop');
const BRIM_ASSET = 'AST-UI-IMG-BRIM-01';
// Genuine capture geometry (1920x1482 px, measured): FOLDERS label y~510, disclaimer 545-590, list card x 450-1858,
// rows separated at 616/709/811/904/1007/1109/1211/1304/1397, folder names start x 538.
const FOLDERS_CROP = { x: 426, y: 498, w: 1438, h: 904 } as const; // FOLDERS label, disclaimer, all eight rows
const FOCUS_CROP = { x: 426, y: 530, w: 1438, h: 482 } as const; // disclaimer + SOM, CC, CI, FI-CA rows (list continues)
const COVERAGE_NOTE = { y: 538, h: 58 } as const; // two-line Preliminary Topic Coverage disclaimer
const BADGE_CLEAR_Y = 712; // the Preliminary Keyword Topic Evidence badge occupies ~716-776
const PANEL_TOP = 262;
const UPLOAD_TOP = 300;
const UPLOAD_W = 860; // x1.25 of the mockup card (Phase 14E hero size)
const FOLDERS_W1 = Math.floor(((BADGE_CLEAR_Y - PANEL_TOP) * FOLDERS_CROP.w) / FOLDERS_CROP.h); // whole list, right of the upload card
const FOLDERS_X1 = SAFE.right - FOLDERS_W1;
const FOCUS_W = Math.floor(((BADGE_CLEAR_Y - 4 - PANEL_TOP) * FOCUS_CROP.w) / FOCUS_CROP.h);
const FOCUS_X = (VIDEO.width - FOCUS_W) / 2;
if (PANEL_TOP + (FOCUS_W * FOCUS_CROP.h) / FOCUS_CROP.w > BADGE_CLEAR_Y) throw new Error('S07 folder focus must clear the Preliminary badge');
if (PANEL_TOP + (FOLDERS_W1 * FOLDERS_CROP.h) / FOLDERS_CROP.w > BADGE_CLEAR_Y) throw new Error('S07 folder list must clear the Preliminary badge');
if (FOLDERS_X1 < SAFE.left + UPLOAD_W + 24) throw new Error('S07 folder list overlaps the upload card');
const FOCUS_K = FOCUS_W / FOCUS_CROP.w;
const ZOOM: Win = [BADGE_DONE + 10, BADGE_DONE + 26]; // 2392 -> 2408, finished before the static read
const NAME_PX = 28; // on-screen folder-name size during the focused read (capture renders ~17 px at this scale)
const FOLDER_ROWS = [
  { y: 648, name: 'SOM: Subscription Order Management' },
  { y: 746, name: 'CC: Convergent Charging' },
  { y: 844, name: 'CI: Convergent Invoicing' },
  { y: 940, name: 'FI-CA: Contract Accounts Receivable & Payable' },
] as const; // exact folder names as shown in the genuine capture
const NAME_BOX = { x: 532, w: 790, h: 34 } as const; // covers the capture's name line only (genuine meta line below stays)

const AdminMockups: React.FC<{ m: number; exit: number; renderMode: RenderMode }> = ({ m, exit, renderMode }) => {
  // Stagger on the canonical obj.s07.adminFolderUI entrance (2360 -> 2382): upload card first, folders layered over it.
  const up = evaluateObject(ADMIN_OBJ, m + 4);
  const fo = evaluateObject(ADMIN_OBJ, m - 4);
  const reveal = progress(m, ADMIN_IN - 4, BADGE_DONE + 4, 'ease.transform'); // masked reveal of the folder list
  const z = progress(m, ZOOM[0], ZOOM[1], 'ease.transform');
  const ring = progress(m, ZOOM[1], ZOOM[1] + 10, 'ease.entrance');
  const names = progress(m, ZOOM[1] - 4, ZOOM[1] + 4, 'ease.entrance');
  const lower = 70 * exit;
  const fade = 1 - exit;
  // Reframe: crop and on-screen rect interpolate together (height always follows the crop aspect; never stretched).
  const crop = { x: mix(FOLDERS_CROP.x, FOCUS_CROP.x, z), y: mix(FOLDERS_CROP.y, FOCUS_CROP.y, z), w: mix(FOLDERS_CROP.w, FOCUS_CROP.w, z), h: mix(FOLDERS_CROP.h, FOCUS_CROP.h, z) };
  const fw = mix(FOLDERS_W1, FOCUS_W, z);
  const fx = mix(FOLDERS_X1, FOCUS_X, z);
  const k = fw / crop.w;
  const upK = UPLOAD_W / UPLOAD_CROP.w;
  const upOut = z; // the upload card yields the frame to the folder focus
  const upOp = up.op * fade * (1 - upOut);
  return (
    <>
      {upOut < 1 ? (
        <div style={{ position: 'absolute', left: SAFE.left, top: UPLOAD_TOP + up.dy + lower, opacity: upOp, transform: `translateX(${(1 - up.op) * -36 - upOut * 80}px)` }}>
          <UiScreen assetId="AST-CONCEPT-UI-10" width={UPLOAD_W} crop={UPLOAD_CROP} radius={20} renderMode={renderMode}>
            {/* crisp DOM title over the mockup title row (exact frontend wording) */}
            <ImgBox r={UPLOAD_TITLE} style={{ background: NEUTRAL_WHITE, display: 'flex', alignItems: 'center' }}>
              <div style={{ fontFamily: FONT_STACKS.body, fontWeight: 700, fontSize: UPLOAD_TITLE_PX / upK, lineHeight: 1, color: CORE_INK, whiteSpace: 'nowrap', letterSpacing: '-0.01em' }}>Upload New Documents to Knowledge Base</div>
            </ImgBox>
          </UiScreen>
          {/* discreet disclosure attached to the illustrative upload card only */}
          <div style={{ marginTop: 14 }}>
            <ConceptualNote assetIds={['AST-CONCEPT-UI-10']} renderMode={renderMode} />
          </div>
        </div>
      ) : null}
      <div style={{ position: 'absolute', left: fx, top: PANEL_TOP + fo.dy + lower, opacity: fo.op * fade, clipPath: `inset(0px 0px ${(1 - reveal) * 100}% 0px round 20px)` }} data-genuine-capture={BRIM_ASSET}>
        <UiScreen assetId={BRIM_ASSET} width={fw} crop={crop} radius={20} renderMode={renderMode}>
          {ring > 0 ? (
            <ImgBox r={{ x: crop.x + 6, y: COVERAGE_NOTE.y - 4, w: crop.w - 12, h: COVERAGE_NOTE.h + 8 }} style={{ borderRadius: 10, border: `${2.5 / k}px solid ${SCALES.apricot['500']}`, boxShadow: `0 0 0 ${(6 * ring) / k}px ${SCALES.apricot['100']}`, opacity: ring, boxSizing: 'border-box' }} />
          ) : null}
          {names > 0
            ? FOLDER_ROWS.map((r) => (
                <ImgBox key={r.name} r={{ x: NAME_BOX.x, y: r.y - NAME_BOX.h / 2, w: NAME_BOX.w, h: NAME_BOX.h }} style={{ background: NEUTRAL_WHITE, display: 'flex', alignItems: 'center', paddingLeft: 538 - NAME_BOX.x, boxSizing: 'border-box', opacity: names }}>
                  <div style={{ fontFamily: FONT_STACKS.body, fontWeight: 700, fontSize: NAME_PX / FOCUS_K, lineHeight: 1, color: CORE_INK, whiteSpace: 'nowrap', letterSpacing: '-0.01em' }}>{r.name}</div>
                </ImgBox>
              ))
            : null}
          {/* soft lower edge: the list continues (CM, RAR, Cross-Module, Unclassified) */}
          {z > 0 ? <ImgBox r={{ x: crop.x, y: crop.y + crop.h - 44, w: crop.w, h: 44 }} style={{ background: `linear-gradient(to bottom, rgba(255, 255, 255, 0) 0%, ${NEUTRAL_WHITE} 100%)`, opacity: z }} /> : null}
        </UiScreen>
      </div>
    </>
  );
};

/** T-06 / T-07 ownership record: S07 consumes S06_STREAM_HANDOFF and hands a lowered, cleared stage to S08. */
export const S07_TRANSITIONS = { t06: T06.masterRange, t07: T07.masterRange, spineY: SPINE_Y, exitWindow: W.exit } as const;
