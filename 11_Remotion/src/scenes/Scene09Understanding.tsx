// S09 — Collective Understanding (Act V, master 2910–3149, local 0–239). Phase 12 internal implementation, V1.
//
// Concept — the three ideas of the film meet, and the frame clears toward the brand moment.
//   SH01 (2910–2989) T-08: S08's shared card continues unchanged (same rect, camera, corner, ring, badge) and
//                    travels to the Team Hub slot while the Question (peach, canonical Q-01) and Evidence (lime) cards arrive.
//                    Narration-free: the triad settles by f2950 and is byte-static to f2989.
//   SH02 (2990–3079) The cards converge into a fan; three signature strands meet beneath them and open into
//                    the horizon-arc geometry (AST-GFX-012). Headline: "From individual questions to collective
//                    understanding." Static read f3017–3079.
//   SH03 (3080–3149) prim.horizonArc: the arc rises from below (obj.horizonArc 1120 -> -140) revealing the
//                    off-white clarity environment while the triad lifts away. f3149 is fully off-white (T-09).
//
// Symbolic convergence only: no arrows, no workflow, no automatic sharing, no two-user flow implied.
// Phase 14D: Minimal Premium Peach restyle (restrained peach strands/arcs; lime + sky kept as functional accents);
// the Question card shows the canonical demo question Q-01 in the frontend's soft-peach user bubble style
// (no invented "Scholar" chip). Timings, holds and the Phase 14 RC-P1-05 caption correction are unchanged.
// Pure function of the master frame.
// Deviations: 13_Quality_Assurance/REVCLYRA_S09_QUALITY_REPORT.md.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import type { AudioMode } from '../components/AudioTrackLayer';
import { EnvironmentPaint } from '../components/BackgroundStage';
import { ExhibitionCaption } from '../components/ExhibitionCaption';
import { Layer } from '../components/SceneContainer';
import { QualificationBadge, Text } from '../components/Typography';
import { getBlueprintShot, getTransition, layerZ, type EaseName } from '../data/blueprint';
import { DEMO_Q01 } from '../data/demoQuery';
import { DEFAULT_RENDER_MODE, type RenderMode } from '../data/renderConfig';
import { NEUTRAL, SCALES, SHADOWS, UI, type EnvironmentName } from '../data/theme';
import { SHOTS, VIDEO, type TimelineScene } from '../data/timeline';
import { mix, progress } from '../motion/easing';
import { evaluateObject } from '../motion/evaluateObject';
import { horizonArc, pathReveal } from '../motion/primitives';
import { S08_HUB_CARD_HANDOFF } from './Scene08KnowledgeHub';

const ENV: EnvironmentName = 'spectrumConvergence';
const CLEAR_ENV: EnvironmentName = 'offWhiteClarity'; // S10 environment (T-09 target)

/** Phase 9 silent-exhibition recommendation (S09-SH01..02 strip). Toggle off to drop it from the Silent master. */
const SILENT_SH01_STRIP = true;

// ---------- Canonical anchors ----------
const shot = (id: string) => {
  const s = SHOTS.find((x) => x.shotId === id);
  if (!s) throw new Error(`Unknown shot ${id}`);
  return s;
};
const SH1 = shot('S09-SH01');
const SH2 = shot('S09-SH02');
const SH3 = shot('S09-SH03');
const T08 = getTransition('T-08');
const T09 = getTransition('T-09');
const shotObject = (shotId: string, id: string) => {
  const o = getBlueprintShot(shotId).objects.find((x) => x.id === id);
  if (!o) throw new Error(`${shotId} has no ${id}`);
  return o;
};
const CAM1 = getBlueprintShot(SH1.shotId).camera; // cam.axialPull 1.05 -> 1, pivot (960, 540)
const CAM2 = getBlueprintShot(SH2.shotId).camera; // cam.wideEstablish 1 -> 0.985
const CAM3 = getBlueprintShot(SH3.shotId).camera; // cam.wideEstablish 0.985 -> 1
const Q_OBJ = shotObject('S09-SH01', 'obj.s09.triadQ'); // op/dx 2920 -> 2945, 420x260 @ (440,560)
const EV_OBJ = shotObject('S09-SH01', 'obj.s09.triadEv'); // op/dy 2925 -> 2950, 420x260 @ (960,560)
const HUB_OBJ = shotObject('S09-SH01', 'obj.hubSharedCard'); // x 620 -> 1480, 2910 -> 2945
const TITLE_OBJ = shotObject('S09-SH02', 'obj.s09.collectiveTitle'); // op/dy 2996 -> 3016, 1240x160 @ (960,280)
const ARC_OBJ = shotObject('S09-SH03', 'obj.horizonArc'); // y 1120 -> -140, 3085 -> 3149, 1920x420

// ---------- Copy (canonical, verbatim) ----------
const TRIAD_LABELS = SH1.onScreenCopy.split('->').map((s) => s.trim()); // Question / Evidence / Team Hub
const H2_COPY = SH2.onScreenCopy;
const H2_LINES = [H2_COPY.slice(0, H2_COPY.indexOf(' to ')), H2_COPY.slice(H2_COPY.indexOf(' to ') + 1)];
if (TRIAD_LABELS.join('|') !== 'Question|Evidence|Team Hub' || H2_COPY !== 'From individual questions to collective understanding.' || SH3.onScreenCopy !== '') throw new Error('S09 copy changed; re-check bindings');

// ---------- Geometry (world) ----------
const dims = (d: string) => d.split('x').map(Number) as [number, number];
const [CW, CH] = dims(HUB_OBJ.dim); // 420 x 260
const HAND = S08_HUB_CARD_HANDOFF.worldRect; // S08 f2909 rect
if (HAND.w !== CW || HAND.h !== CH || HAND.x + CW / 2 !== HUB_OBJ.init.x || HAND.y + CH / 2 !== HUB_OBJ.init.y) throw new Error('S08 hand-off rect no longer matches obj.hubSharedCard entry');
const CARD_Y = HUB_OBJ.init.y as number; // 560
const SLOT_X = [Q_OBJ.pos[0], EV_OBJ.pos[0], HUB_OBJ.final.x as number]; // 440 / 960 / 1480
const CONV = [ // SH02 fan
  { x: 568, y: 640, r: -5 }, // spacing 392 > 0.88 * 420: no card hides another card's qualification badge
  { x: 960, y: 615, r: 0 },
  { x: 1352, y: 640, r: 5 },
];
const CONV_S = 0.88;
const ACCENT = [
  { border: SCALES.apricot['100'], ring: SCALES.apricot['50'], deep: SCALES.apricot['300'] }, // question: soft peach
  { border: SCALES.lime['500'], ring: SCALES.lime['100'], deep: SCALES.lime['500'] }, // evidence: functional lime
  { border: SCALES.apricot['300'], ring: SCALES.apricot['100'], deep: SCALES.apricot['500'] }, // = S08 shared card
];
// Convergence pathways: strands from each card meet at the apex of the AST-GFX-012 arc geometry (x1.2 scale).
const APEX = { x: 960, y: 830 };
const OUTER = { l: [440, 910], c: [960, 750], r: [1480, 910] }; // quadratic; apex = midpoint (960, 830)
const INNER = { l: [580, 930], c: [960, 800], r: [1340, 930] }; // apex (960, 865)
const halfPaths = (a: typeof OUTER) => {
  const m = [(a.l[0] + 2 * a.c[0] + a.r[0]) / 4, (a.l[1] + 2 * a.c[1] + a.r[1]) / 4];
  return [
    `M${m[0]} ${m[1]} Q${(a.l[0] + a.c[0]) / 2} ${(a.l[1] + a.c[1]) / 2} ${a.l[0]} ${a.l[1]}`,
    `M${m[0]} ${m[1]} Q${(a.r[0] + a.c[0]) / 2} ${(a.r[1] + a.c[1]) / 2} ${a.r[0]} ${a.r[1]}`,
  ];
};
/** Strands start under each card's live bottom centre and meet at the arc apex (no arrowheads). */
const strandPaths = (p: Array<{ x: number; y: number; s: number }>) => p.map((c, i) => {
  const y0 = c.y + (CH * c.s) / 2 + (i === 1 ? 6 : 14);
  return i === 1 ? `M${c.x} ${y0} L${APEX.x} ${APEX.y}` : `M${c.x} ${y0} C${c.x} ${y0 + 50} ${APEX.x + (i === 0 ? -200 : 200)} ${APEX.y} ${APEX.x} ${APEX.y}`;
});

// Camera framings: screen = s * world + t.
interface Framing { s: number; tx: number; ty: number }
const about = (s: number, px: number, py: number): Framing => ({ s, tx: px * (1 - s), ty: py * (1 - s) });
const F_IN = S08_HUB_CARD_HANDOFF.camera; // S08 f2909 camera
const F1 = about(CAM1.scale![1], CAM1.pivot[0], CAM1.pivot[1]);
const F2 = about(CAM2.scale![1], CAM2.pivot[0], CAM2.pivot[1]);
const F3 = about(CAM3.scale![1], CAM3.pivot[0], CAM3.pivot[1]);
if (Math.abs(F_IN.s - CAM1.scale![0]) > 1e-9) throw new Error('S08 exit camera != S09-SH01 entry camera');
const mixF = (a: Framing, b: Framing, t: number): Framing => ({ s: mix(a.s, b.s, t), tx: mix(a.tx, b.tx, t), ty: mix(a.ty, b.ty, t) });

// ---------- Choreography windows (master frames) ----------
type Win = readonly [number, number];
const W = {
  cam1: [SH1.masterStart, EV_OBJ.kf[1][0]], // T-08 settle + triad arrival, done by f2950
  labels: [[Q_OBJ.kf[0][0] + 4, Q_OBJ.kf[1][0] - 1], [EV_OBJ.kf[0][0] + 4, EV_OBJ.kf[1][0] - 1], [HUB_OBJ.kf[1][0] - 13, EV_OBJ.kf[1][0]]] as const,
  disc: [SH1.masterStart + 8, SH1.masterStart + 22],
  labelsOut: [SH2.masterStart, SH2.masterStart + 12],
  conv: [SH2.masterStart, TITLE_OBJ.kf[1][0]], // docConverge 26 f
  cam2: [SH2.masterStart, TITLE_OBJ.kf[1][0] - 2],
  strands: [SH2.masterStart + 10, TITLE_OBJ.kf[1][0] - 2], // after the fan has mostly formed
  arc2: [SH2.masterStart + 2, TITLE_OBJ.kf[1][0]],
  silentIn: [SH1.masterStart + 50, SH1.masterStart + 58], // local 50 (Phase 9 recommendation)
  // Phase 14 RC-P1-05: the strip is fully gone on the frame the headline starts to reveal (f2996), so the identical
  // sentence is never on screen twice (was 3008 -> 3016, overlapping the reveal by ~10 f). Silent master only.
  silentOut: [TITLE_OBJ.kf[0][0] - 8, TITLE_OBJ.kf[0][0]],
  arcDraw: [ARC_OBJ.kf[0][0], ARC_OBJ.kf[0][0] + 28], // prim.horizonArc
  lift: [SH3.masterStart + 16, T09.masterRange[0] + 2], // triad + headline lift away as the arc passes
  cam3: [SH3.masterStart + 15, SH3.masterEnd],
} as const;
if (SH1.masterEnd - W.cam1[1] < 36) throw new Error('S09-SH01 static hold shorter than 36 f');
if (SH2.masterEnd - W.conv[1] < 60) throw new Error('S09-SH02 headline read shorter than 60 f');
if (W.silentOut[1] > TITLE_OBJ.kf[0][0]) throw new Error('S09 silent caption overlaps the headline reveal');
if (W.lift[0] - SH3.masterStart < 15) throw new Error('S09-SH03 hold shorter than 15 f');

const win = (f: number, w: Win, e: EaseName = 'ease.entrance') => progress(f, w[0], w[1], e);

// ---------- Small parts ----------
const Bar: React.FC<{ w: number | string; h?: number; tone?: string; style?: React.CSSProperties }> = ({ w, h = 18, tone = NEUTRAL.mistGray, style }) => (
  <div style={{ width: w, height: h, borderRadius: h / 2, background: tone, ...style }} />
);
/** Share glyph — identical to S08 (AST-GFX-013 geometry) so the continuing card matches f2909. */
const ShareGlyph: React.FC<{ size: number; color: string }> = ({ size, color }) => (
  <svg width={size} height={size} viewBox="0 0 48 48">
    <line x1="17" y1="21" x2="31" y2="14" stroke={color} strokeWidth={3.5} />
    <line x1="17" y1="27" x2="31" y2="34" stroke={color} strokeWidth={3.5} />
    <circle cx="12" cy="24" r="6.5" fill={color} />
    <circle cx="36" cy="12" r="6.5" fill={color} />
    <circle cx="36" cy="36" r="6.5" fill={color} />
  </svg>
);
const SourcesGlyph: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 48 48">
    <rect x="6" y="10" width="26" height="32" rx="5" fill={SCALES.sky['300']} />
    <rect x="16" y="5" width="26" height="32" rx="5" fill={SCALES.lime['500']} />
  </svg>
);

/** Card shell (S08 shared-card language: white, 1.5 px accent border, 3 px tint ring, radius 24, hero shadow). */
const Shell: React.FC<{ i: number; x: number; y: number; r?: number; s?: number; op?: number; z: number; children: React.ReactNode }> = ({ i, x, y, r = 0, s = 1, op = 1, z, children }) => (
  <div
    style={{
      position: 'absolute', left: x - CW / 2, top: y - CH / 2, width: CW, height: CH, opacity: op, zIndex: z,
      borderRadius: 24, background: NEUTRAL.white, border: `1.5px solid ${ACCENT[i].border}`,
      boxShadow: `${SHADOWS.lightCardHero}, 0 0 0 3px ${ACCENT[i].ring}`, overflow: 'hidden',
      transform: r !== 0 || s !== 1 ? `rotate(${r}deg) scale(${s})` : undefined,
    }}
    data-triad={TRIAD_LABELS[i]}
  >
    {children}
  </div>
);

/** Canonical demo question Q-01 in the frontend's soft-peach user bubble (proposed demo question, not runtime-verified). */
const QuestionContent: React.FC = () => (
  <div style={{ position: 'absolute', inset: 0, padding: 26, boxSizing: 'border-box' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <div style={{ width: 34, height: 34, borderRadius: 17, background: SCALES.apricot['100'], display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg width={20} height={20} viewBox="0 0 24 24"><circle cx="12" cy="8" r="4.5" fill={UI.userMessageFg} /><path d="M3.5 21 Q12 11 20.5 21 Z" fill={UI.userMessageFg} /></svg>
      </div>
      <Text role="uiCardHeading" env={ENV} surface={NEUTRAL.white} weight={700} style={{ fontSize: 28, lineHeight: 1.1 }}>Your question</Text>
    </div>
    <div style={{ marginTop: 20, borderRadius: 20, borderTopRightRadius: 6, background: UI.userMessageBg, border: `1.5px solid ${SCALES.apricot['100']}`, padding: '14px 20px', boxSizing: 'border-box' }} data-demo-question={DEMO_Q01.id}>
      <Text role="uiBodyExcerpt" env={ENV} surface={UI.userMessageBg} color={UI.userMessageFg} weight={600} style={{ fontSize: 25, lineHeight: 1.25 }}>{DEMO_Q01.text}</Text>
    </div>
  </div>
);
const SOURCE_KINDS = ['Internal KB', 'SAP Web'] as const; // real CitationModal source categories (no document names)
const EvidenceContent: React.FC = () => {
  return (
    <div style={{ position: 'absolute', inset: 0, padding: 26, boxSizing: 'border-box' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <SourcesGlyph size={32} />
        <Text role="uiCardHeading" env={ENV} surface={NEUTRAL.white} weight={700} style={{ fontSize: 28, lineHeight: 1.1 }}>Sources</Text>
      </div>
      {SOURCE_KINDS.map((label) => (
        <div key={label} style={{ marginTop: 16, padding: '10px 16px', borderRadius: 14, border: `1.5px solid ${NEUTRAL.border}`, background: NEUTRAL.offWhite }} data-source-kind={label}>
          <Text role="uiBodyExcerpt" env={ENV} surface={NEUTRAL.offWhite} weight={600} style={{ fontSize: 20, lineHeight: 1.2, whiteSpace: 'nowrap' }}>{label}</Text>
        </div>
      ))}
    </div>
  );
};
/** The continuing S08 shared card (compact content, verbatim layout). */
const HubContent: React.FC = () => (
  <div style={{ position: 'absolute', left: 0, top: 0, width: CW, height: CH, padding: 26, boxSizing: 'border-box' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <ShareGlyph size={30} color={SCALES.apricot['700']} />
      <Text role="uiCardHeading" env={ENV} surface={NEUTRAL.white} weight={700} style={{ fontSize: 28, lineHeight: 1.1 }}>Shared answer</Text>
    </div>
    <div style={{ marginTop: 22 }}>
      {['92%', '80%', '58%'].map((w, i) => <Bar key={i} w={w} h={14} style={{ marginBottom: 14 }} />)}
    </div>
    <QualificationBadge kind="separateTeamAction" style={{ position: 'absolute', left: 26, bottom: 24, fontSize: 18, padding: '6px 16px' }} />
  </div>
);

/** Text mask with px padding (em padding would resolve against the inherited 16 px and clip descenders). */
const Masked: React.FC<{ inT: number; pad: number; children: React.ReactNode }> = ({ inT, pad, children }) => (
  <div style={{ overflow: 'hidden', paddingTop: pad * 0.4, paddingBottom: pad, marginTop: -pad * 0.4, marginBottom: -pad }}>
    <div style={{ transform: inT < 1 ? `translateY(${(1 - inT) * 100}%)` : undefined, opacity: inT }}>{children}</div>
  </div>
);

// ---------- Scene ----------
export const Scene09Understanding: React.FC<{ scene: TimelineScene; mode?: AudioMode; renderMode?: RenderMode }> = ({ scene, mode = 'main', renderMode = DEFAULT_RENDER_MODE }) => {
  void renderMode; // S09 renders no render-mode-dependent disclosure since Phase 14F.2 (symbolic scene)
  const m = useCurrentFrame() + scene.masterStart;

  // ----- Camera (blueprint scales/pivots; confined to motion windows so reads are static) -----
  let cam = mixF(F_IN, F1, win(m, W.cam1, 'ease.transform'));
  if (m >= SH2.masterStart) cam = mixF(F1, F2, win(m, W.cam2, 'ease.transform'));
  if (m >= SH3.masterStart) cam = mixF(F2, F3, win(m, W.cam3, 'ease.transform'));
  const lift = win(m, W.lift, 'ease.exit');
  const liftY = -170 * lift;
  const liftOp = 1 - lift;
  const camTy = cam.ty + liftY;
  const identity = cam.s === 1 && cam.tx === 0 && camTy === 0;

  // ----- Triad -----
  const q = evaluateObject(Q_OBJ, m); // op, dx
  const ev = evaluateObject(EV_OBJ, m); // op, dy
  const hub = evaluateObject(HUB_OBJ, m); // x
  const cT = win(m, W.conv, 'ease.transform');
  const pos = [
    { x: SLOT_X[0] + q.dx, y: CARD_Y },
    { x: SLOT_X[1], y: CARD_Y + ev.dy },
    { x: hub.x, y: CARD_Y },
  ].map((p, i) => ({ x: mix(p.x, CONV[i].x, cT), y: mix(p.y, CONV[i].y, cT), r: CONV[i].r * cT, s: mix(1, CONV_S, cT) }));
  const labelOut = win(m, W.labelsOut, 'ease.exit');
  const labelOp = W.labels.map((w) => win(m, w) * (1 - labelOut));

  // ----- SH02 convergence pathways -----
  const strandsVisible = m >= W.strands[0];
  const arcHalfs = [...halfPaths(OUTER), ...halfPaths(INNER)];

  // ----- Headline -----
  const title = evaluateObject(TITLE_OBJ, m); // op, dy
  const lineIn = [win(m, [TITLE_OBJ.kf[0][0], TITLE_OBJ.kf[1][0] - 4]), win(m, [TITLE_OBJ.kf[0][0] + 4, TITLE_OBJ.kf[1][0]])];

  // ----- SH03 horizon arc (screen space) -----
  const arcY = evaluateObject(ARC_OBJ, m).y; // box centre
  const arcOn = m >= ARC_OBJ.kf[0][0];
  // Endpoints sit <= y + 100 so at the final keyframe (y -140) both arcs, strokes included, are fully off-frame.
  const ARC_P = (y: number) => ({ l: [-80, y + 100], c: [VIDEO.width / 2, y - 400], r: [VIDEO.width + 80, y + 100] });
  const ARC_IN = (y: number) => ({ l: [240, y + 100], c: [VIDEO.width / 2, y - 340], r: [VIDEO.width - 240, y + 100] });
  const a = ARC_P(arcY);
  const ai = ARC_IN(arcY);
  const arcD = `M${a.l[0]} ${a.l[1]} Q${a.c[0]} ${a.c[1]} ${a.r[0]} ${a.r[1]}`;
  const arcInD = `M${ai.l[0]} ${ai.l[1]} Q${ai.c[0]} ${ai.c[1]} ${ai.r[0]} ${ai.r[1]}`;
  const clearPath = `path('${arcD} L${a.r[0]} ${VIDEO.height + 200} L${a.l[0]} ${VIDEO.height + 200} Z')`;
  const draw = horizonArc(m, { start: W.arcDraw[0], end: W.arcDraw[1] }, 2400);
  const drawIn = horizonArc(m, { start: W.arcDraw[0] + 4, end: W.arcDraw[1] + 4 }, 1800);

  const captionOpacity = mode === 'silent' && SILENT_SH01_STRIP ? win(m, W.silentIn) * (1 - win(m, W.silentOut, 'ease.exit')) : 0;
  const zHub = m < SH2.masterStart ? 3 : 1;

  return (
    <AbsoluteFill>
      {/* ===== SH03: horizon arc + off-white clearing (L03, behind the lifting triad) ===== */}
      {arcOn ? (
        <Layer id="L03_EnvironmentalGraphics">
          <AbsoluteFill style={{ clipPath: clearPath }} data-clearing={CLEAR_ENV}>
            <EnvironmentPaint env={CLEAR_ENV} />
          </AbsoluteFill>
          <svg width={VIDEO.width} height={VIDEO.height} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }} data-object="obj.horizonArc">
            <defs>
              <linearGradient id="s09-spectrum" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={VIDEO.width} y2="0">
                <stop offset="0%" stopColor={SCALES.apricot['300']} />
                <stop offset="50%" stopColor={SCALES.apricot['500']} />
                <stop offset="100%" stopColor={SCALES.apricot['300']} />
              </linearGradient>
            </defs>
            <path d={arcD} fill="none" stroke={NEUTRAL.white} strokeWidth={30} strokeLinecap="round" opacity={0.7} strokeDasharray={draw.strokeDasharray} strokeDashoffset={draw.strokeDashoffset} />
            <path d={arcD} fill="none" stroke="url(#s09-spectrum)" strokeWidth={12} strokeLinecap="round" strokeDasharray={draw.strokeDasharray} strokeDashoffset={draw.strokeDashoffset} />
            <path d={arcInD} fill="none" stroke={SCALES.sky['300']} strokeWidth={7} strokeLinecap="round" strokeDasharray={drawIn.strokeDasharray} strokeDashoffset={drawIn.strokeDashoffset} />
          </svg>
        </Layer>
      ) : null}

      {/* ===== World (camera) ===== */}
      {liftOp > 0 ? (
        <AbsoluteFill style={{ zIndex: layerZ('L05_ProductInterfaces'), opacity: liftOp < 1 ? liftOp : undefined, transformOrigin: '0 0', transform: identity ? undefined : `translate(${cam.tx}px, ${camTy}px) scale(${cam.s})` }} data-camera={m < SH2.masterStart ? CAM1.id : m < SH3.masterStart ? CAM2.id : CAM3.id}>
          {/* convergence pathways (behind the cards): strands meet, the AST-GFX-012 arc opens from the apex */}
          {strandsVisible ? (
            <svg width={VIDEO.width} height={VIDEO.height} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }} data-object="s09.convergence">
              <defs>
                <linearGradient id="s09-conv" gradientUnits="userSpaceOnUse" x1={OUTER.l[0]} y1="0" x2={OUTER.r[0]} y2="0">
                  <stop offset="0%" stopColor={SCALES.apricot['300']} />
                  <stop offset="50%" stopColor={SCALES.apricot['500']} />
                  <stop offset="100%" stopColor={SCALES.apricot['300']} />
                </linearGradient>
              </defs>
              {strandPaths(pos).map((d, i) => {
                const pr = pathReveal(m, { start: W.strands[0] + i * 2, end: W.strands[1] - (2 - i) * 2 + 2 }, 520);
                return <path key={i} d={d} stroke={ACCENT[i].deep} strokeWidth={7} fill="none" strokeLinecap="round" strokeDasharray={pr.strokeDasharray} strokeDashoffset={pr.strokeDashoffset} />;
              })}
              {arcHalfs.map((d, i) => {
                const outer = i < 2;
                const pr = horizonArc(m, { start: W.arc2[0] + (outer ? 6 : 10), end: W.arc2[1] }, 700);
                return <path key={i} d={d} stroke={outer ? 'url(#s09-conv)' : SCALES.sky['300']} strokeWidth={outer ? 10 : 6} fill="none" strokeLinecap="round" strokeDasharray={pr.strokeDasharray} strokeDashoffset={pr.strokeDashoffset} />;
              })}
            </svg>
          ) : null}

          {/* triad cards */}
          {q.op > 0 ? <Shell i={0} x={pos[0].x} y={pos[0].y} r={pos[0].r} s={pos[0].s} op={q.op} z={1}><QuestionContent /></Shell> : null}
          {ev.op > 0 ? <Shell i={1} x={pos[1].x} y={pos[1].y} r={pos[1].r} s={pos[1].s} op={ev.op} z={2}><EvidenceContent /></Shell> : null}
          <Shell i={2} x={pos[2].x} y={pos[2].y} r={pos[2].r} s={pos[2].s} z={zHub}><HubContent /></Shell>

          {/* triad labels (canonical copy, no arrows) */}
          {TRIAD_LABELS.map((label, i) => labelOp[i] > 0 ? (
            <div key={label} style={{ position: 'absolute', left: SLOT_X[i] - CW / 2, width: CW, top: CARD_Y - CH / 2 - 92, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 16, opacity: labelOp[i], transform: labelOp[i] < 1 && labelOut === 0 ? `translateY(${(1 - labelOp[i]) * 14}px)` : undefined }} data-triad-label={label}>
              <div style={{ width: 18, height: 18, borderRadius: 9, background: ACCENT[i].deep }} />
              <Text role="heroHeadline" env={ENV} weight={800} style={{ fontSize: 54, lineHeight: 1.15, letterSpacing: '-0.03em', whiteSpace: 'nowrap' }}>{label}</Text>
            </div>
          ) : null)}
        </AbsoluteFill>
      ) : null}

      {/* ===== Screen-space typography ===== */}
      {title.op > 0 && liftOp > 0 ? (
        <Layer id="L07_Headlines">
          <div style={{ position: 'absolute', left: 0, width: VIDEO.width, top: TITLE_OBJ.pos[1] - 80 + title.dy + liftY, opacity: liftOp < 1 ? liftOp : undefined, textAlign: 'center' }} data-object="obj.s09.collectiveTitle">
            {H2_LINES.map((line, i) => (
              <Masked key={i} inT={lineIn[i]} pad={30}>
                <Text role="heroHeadline" env={ENV} weight={800} style={{ fontSize: 80, lineHeight: 1, letterSpacing: '-0.035em', whiteSpace: 'nowrap' }}>{line}</Text>
              </Masked>
            ))}
          </div>
        </Layer>
      ) : null}

      {captionOpacity > 0 ? <ExhibitionCaption env={ENV} text={H2_COPY} opacity={captionOpacity} separated /> : null}
    </AbsoluteFill>
  );
};

/** T-09 hand-off for S10: from f3149 the frame is fully the off-white clarity environment (S09 clearing layer). */
export const S09_T09_HANDOFF = { clearedEnv: CLEAR_ENV, t08: T08.masterRange, t09: T09.masterRange, arcFinalY: ARC_OBJ.kf[ARC_OBJ.kf.length - 1][1].y } as const;
