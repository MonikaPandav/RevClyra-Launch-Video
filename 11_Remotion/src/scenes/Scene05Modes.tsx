// S05 — Scholar and Sprint (Act III, master 1440–1709, local 0–269). Phase 12 internal implementation, V1.
//
// Concept — the mode chip becomes the scene.
//   SH01 (1440–1519) T-04: S04's final frame is held (re-evaluated at f1439) and recedes while its lit "High" toggle
//                    (the product's ONLY mode control, ModeToggle.tsx) flies to centre and grows (obj.modeToggle
//                    1.0 -> 1.35). Phase 14D terminology: Scholar = RAG Pipeline (High OFF, default); Sprint = Direct
//                    LLM (High ON). Both states are labelled; the Sprint label arrives with its neutral
//                    "Model-Only (Unverified)" badge (0 f lag, DEC-15). Oversized "Scholar | Sprint" type lands
//                    (editorial words only, no segmented control); the toggle switches ON.
//   SH02 (1520–1629) The two halves of the toggle expand into two light environments (soft lavender Scholar, soft lime
//                    Sprint) holding the approved conceptual mockups AST-CONCEPT-UI-05 (High off, RAG Pipeline copy)
//                    and AST-CONCEPT-UI-06 (High on, Direct LLM copy, Model-Only badge). Stable dual read f1556–1629.
//   SH03 (1630–1709) The halves contract into one ink anchor (obj.deepTealAnchor, rendered Signature Ink) holding the
//                    single "High" toggle: "Different approaches. One conversational experience." The Sprint badge
//                    travels with the halves and never leaves the screen.
//
// Pure function of the master frame. Deviations: 13_Quality_Assurance/REVCLYRA_S05_QUALITY_REPORT.md.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import type { AudioMode } from '../components/AudioTrackLayer';
import { HIGH_TOGGLE_H, HIGH_TOGGLE_W, HighToggle } from '../components/ConceptualComposer';
import { ConceptualNote, UiScreen } from '../components/UiScreen';
import { ExhibitionCaption } from '../components/ExhibitionCaption';
import { Layer } from '../components/SceneContainer';
import { QualificationBadge, Text } from '../components/Typography';
import { getBlueprintObject, getBlueprintShot, getTransition, layerZ, type EaseName } from '../data/blueprint';
import { DEFAULT_RENDER_MODE, type RenderMode } from '../data/renderConfig';
import { CORE, NEUTRAL, SCALES, SHADOWS, type EnvironmentName } from '../data/theme';
import { getScene, SHOTS, VIDEO, type TimelineScene } from '../data/timeline';
import { evaluateCamera } from '../motion/camera';
import { mix, progress } from '../motion/easing';
import { evaluateObject } from '../motion/evaluateObject';
import { S04_MODE_TOGGLE_HANDOFF, Scene04Intelligence } from './Scene04Intelligence';

const ENV: EnvironmentName = 'offWhiteClarity';

// ---------- Canonical anchors ----------
const shot = (id: string) => {
  const s = SHOTS.find((x) => x.shotId === id);
  if (!s) throw new Error(`Unknown shot ${id}`);
  return s;
};
const SH1 = shot('S05-SH01');
const SH2 = shot('S05-SH02');
const SH3 = shot('S05-SH03');
const S04 = getScene('S04');
const T04 = getTransition('T-04');
const T05 = getTransition('T-05');
const CAM1 = getBlueprintShot(SH1.shotId).camera; // axialPush 1.0 -> 1.08
const TOGGLE_OBJ = (() => { // S05's own obj.modeToggle (the ID also exists in S03): scale 1.0 -> 1.35 (1440 -> 1465)
  const o = getBlueprintShot('S05-SH01').objects.find((x) => x.id === 'obj.modeToggle');
  if (!o) throw new Error('S05-SH01 obj.modeToggle missing from blueprint');
  return o;
})();
const SCHOLAR_OBJ = getBlueprintObject('obj.s05.scholarCard'); // op 0 -> 1 (1524 -> 1548)
const SPRINT_OBJ = getBlueprintObject('obj.s05.sprintCard'); // op 0 -> 1 (1528 -> 1552)
const ANCHOR_OBJ = getBlueprintObject('obj.deepTealAnchor'); // op 0 -> 1, scale 1.2 -> 1.0 (1670 -> 1705)
for (const o of [ANCHOR_OBJ, getBlueprintObject('obj.s05.scholarCard'), getBlueprintObject('obj.s05.sprintCard')]) {
  if (o.kf[0][0] < SH1.masterStart || o.kf[o.kf.length - 1][0] > SH3.masterEnd) throw new Error(`${o.id}: resolved keyframes are not S05's`);
}
const TOGGLE_KF = TOGGLE_OBJ.kf.filter(([f]) => f >= SH1.masterStart);
if (TOGGLE_KF.length !== 2) throw new Error('obj.modeToggle S05 keyframes changed');
const TOG1 = TOGGLE_KF[1][0]; // 1465 (blueprint end of the toggle grow)
if (TOGGLE_KF[0][0] !== SH1.masterStart) throw new Error("obj.modeToggle S05 start moved");
const TOGGLE_SCALE_END = TOGGLE_KF[1][1].scale; // 1.35
const ANCHOR_DIM = ANCHOR_OBJ.dim.split('x').map(Number); // 420 x 240
const ANCHOR_POS = { x: ANCHOR_OBJ.pos[0], y: ANCHOR_OBJ.pos[1] };
const HOLD2_START = SPRINT_OBJ.kf[1][0] + 4; // dual read once both environments have landed (1556)

// ---------- Copy ----------
// Phase 14E canonical copy: "Scholar • Knowledge-Grounded AI | Sprint • Direct AI Exploration".
const [SH2_SCHOLAR, SH2_SPRINT] = SH2.onScreenCopy.split(' | ');
const SCHOLAR_HEAD = SH2_SCHOLAR.replace(/^Scholar\s*•\s*/, ''); // "Knowledge-Grounded AI"
const SPRINT_HEAD = SH2_SPRINT.replace(/^Sprint\s*•\s*/, ''); // "Direct AI Exploration"
if (SH1.onScreenCopy !== 'Scholar | Sprint' || SCHOLAR_HEAD !== 'Knowledge-Grounded AI' || SPRINT_HEAD !== 'Direct AI Exploration') throw new Error('S05 copy changed; re-check bindings');
const [SH3_L1, SH3_L2] = SH3.onScreenCopy.split('. ').map((s, i, a) => (i < a.length - 1 ? `${s}.` : s)); // "Different approaches." / "One conversational experience."
// Supporting labels (owner wording). The separate neutral Model-Only (Unverified) badge stays on screen whenever Sprint is shown.
const SCHOLAR_DESC = 'RAG Pipeline · High off';
const SCHOLAR_QUAL = 'retrieval-based · not an accuracy guarantee';
const SPRINT_DESC = 'High on · Direct LLM (no document retrieval)'; // Phase 14F.2 dedupe (RC-14E-05); the Model-Only badge stays
// Silent-exhibition caption for S05-SH02 (06_Storyboard/REVCLYRA_SILENT_STORYBOARD.md, S05 row).
const SILENT_CAPTION = 'Optional Sprint mode is fast, model-only, and unverified.';

// ---------- Choreography windows (master frames, derived from canonical anchors) ----------
type Win = readonly [number, number];
const W = {
  freezeOut: [SH1.masterStart, SH1.masterStart + 10], // S04's held final frame recedes under the waiting chip
  chipFly: [SH1.masterStart + 8, TOG1], // chip leaves once the held chip beneath it has faded; lands on the blueprint end frame
  ring: [SH1.masterStart + 8, TOG1],
  track: [SH1.masterStart + 10, SH1.masterStart + 32], // track grows; Sprint + badge revealed together
  head: [SH1.masterStart + 36, SH1.masterStart + 54], // oversized "Scholar | Sprint"
  select: [SH1.masterStart + 56, SH1.masterStart + 70], // selection passes Scholar -> Sprint
  cam2: [SH2.masterStart, SH2.masterStart + 32], // blueprint pull completed before the dual read
  words: [SH2.masterStart, SH2.masterStart + 28], // oversized words -> titles
  bar: [SH2.masterStart, SH2.masterStart + 10],
  toggleOut: [SH2.masterStart, SH2.masterStart + 8], // retires before the titles rise through it
  fieldBadgeIn: [SH2.masterStart, SH2.masterStart + 6], // rides under the flying Sprint word; overlaps the toggle badge
  copyIn: [SH2.masterStart + 18, SH2.masterStart + 34],
  docs: [SH2.masterStart + 10, SH2.masterStart + 24], // all draw-ins settle by f1554, before the dual read
  links: [SH2.masterStart + 14, SH2.masterStart + 26],
  node: [SH2.masterStart + 20, SH2.masterStart + 30],
  copyOut: [SH3.masterStart, SH3.masterStart + 8],
  contract: [SH3.masterStart, SH3.masterStart + 32], // halves -> two-tone card at the anchor rect
  badgeTravel: [SH3.masterStart, ANCHOR_OBJ.kf[0][0] + 6],
  toChips: [ANCHOR_OBJ.kf[0][0], ANCHOR_OBJ.kf[0][0] + 20], // halves shrink into the anchor's two mode chips
  halvesOut: [ANCHOR_OBJ.kf[0][0] + 16, ANCHOR_OBJ.kf[0][0] + 24],
  chipsIn: [ANCHOR_OBJ.kf[0][0] + 14, ANCHOR_OBJ.kf[0][0] + 22],
  l1: [SH3.masterStart + 6, SH3.masterStart + 20],
  l2: [SH3.masterStart + 12, SH3.masterStart + 26],
  headOut: [SH3.masterEnd - 8, SH3.masterEnd],
  caption: [HOLD2_START + 4, SH2.masterEnd - 9], // silent-only SH02 caption
} as const;
if (W.headOut[0] - W.l2[1] < 45) throw new Error('S05-SH03 reading hold shorter than 45 f');

// ---------- Geometry (screen px at camera 1.0; world = screen at f1440) ----------
const CTR = { x: VIDEO.width / 2, y: VIDEO.height / 2 };
const H4 = S04_MODE_TOGGLE_HANDOFF;
// Phase 14D: the morphing object is the single "High" toggle (HIGH_TOGGLE_W x HIGH_TOGGLE_H at scale 1).
const TW = HIGH_TOGGLE_W;
const TH = HIGH_TOGGLE_H;
const CHIP0 = { x: CTR.x + H4.camera.scale * (H4.chipWorld.x - H4.camera.focus.x), y: CTR.y + H4.camera.scale * (H4.chipWorld.y - H4.camera.focus.y) };
const G0 = { k: H4.camera.scale * H4.chipScale, x: CHIP0.x, y: CHIP0.y };
const TOGGLE_C = { x: TOGGLE_OBJ.pos[0], y: TOGGLE_OBJ.pos[1] };
const K1 = (Number(TOGGLE_OBJ.dim.split('x')[1]) * TOGGLE_SCALE_END) / TH; // 76 x 1.35 / 54
const G1 = { k: K1, x: TOGGLE_C.x - (K1 * TW) / 2, y: TOGGLE_C.y - (K1 * TH) / 2 };
/** Left (Scholar = OFF) / right (Sprint = ON) halves of the grown toggle: the seeds of the two environments. */
const segRect = (g: { k: number; x: number; y: number }, which: 'scholar' | 'sprint') => ({ x: g.x + (which === 'sprint' ? (g.k * TW) / 2 : 0), y: g.y, w: (g.k * TW) / 2, h: g.k * TH });
const LABEL_GAP = 40;
// SH02 mockup crops (image px, same crop for both so the two states read at one scale).
const MODE_CROP = { x: 530, y: 180, w: 880, h: 222 };
const MODE_SHOT = { w: 740, y: 610 };
const BLEED = 80;
const FIELD = {
  scholar: { x: -BLEED, y: -BLEED, w: CTR.x + BLEED, h: VIDEO.height + 2 * BLEED },
  sprint: { x: CTR.x, y: -BLEED, w: CTR.x + BLEED, h: VIDEO.height + 2 * BLEED },
};
const AN = { x: ANCHOR_POS.x - ANCHOR_DIM[0] / 2, y: ANCHOR_POS.y - ANCHOR_DIM[1] / 2, w: ANCHOR_DIM[0], h: ANCHOR_DIM[1] };
const HALF = { scholar: { x: AN.x, y: AN.y, w: AN.w / 2, h: AN.h }, sprint: { x: AN.x + AN.w / 2, y: AN.y, w: AN.w / 2, h: AN.h } };
// Anchor toggle: the single "High" pill, centred, scale 1.3, vertical centre at 36 % of the anchor. The halves contract
// into its left / right halves.
const CHIP_ROW = { sc: 1.3, cy: AN.y + AN.h * 0.36 };
const PILL_IN = { x: ANCHOR_POS.x - (CHIP_ROW.sc * TW) / 2, y: CHIP_ROW.cy - (CHIP_ROW.sc * TH) / 2, w: CHIP_ROW.sc * TW, h: CHIP_ROW.sc * TH };
const CHIP_IN = {
  scholar: { x: PILL_IN.x, y: PILL_IN.y, w: PILL_IN.w / 2, h: PILL_IN.h },
  sprint: { x: PILL_IN.x + PILL_IN.w / 2, y: PILL_IN.y, w: PILL_IN.w / 2, h: PILL_IN.h },
};
// Editorial type
const WORD_PX = 150;
const TITLE_SC = 128 / WORD_PX;
const HEAD_Y = 520;
const COL = { scholar: 140, sprint: CTR.x + 140 };
const TITLE_Y = 196;
const BADGE_FIELD = { x: COL.sprint, y: TITLE_Y + WORD_PX * TITLE_SC + 26, px: 34 };
// Phase 14E SH02 copy rows (both columns aligned): row 1 = Scholar label / Sprint badge, row 2 = headlines, row 3 = labels.
const ROW1_Y = BADGE_FIELD.y;
const ROW2_Y = ROW1_Y + 86;
const ROW3_Y = ROW2_Y + 76;
const BADGE_ANCHOR = { x: AN.x + AN.w / 2, y: AN.y + AN.h * 0.72, px: 24 };

// ---------- Helpers ----------
const win = (f: number, w: Win, e: EaseName = 'ease.entrance') => progress(f, w[0], w[1], e);
type Box = { x: number; y: number; w: number; h: number };
const lerpBox = (a: Box, b: Box, t: number): Box => ({ x: mix(a.x, b.x, t), y: mix(a.y, b.y, t), w: mix(a.w, b.w, t), h: mix(a.h, b.h, t) });
// Phase 14 RC-P1-01..03: px clip padding. em padding resolved against the wrapper's inherited 16 px and clipped
// descenders of 60-150 px display type; the negative margins keep layout identical.
const MASK_PAD_TOP = 12;
const MASK_PAD_BOTTOM = 40;
const Masked: React.FC<{ inT: number; outT?: number; children: React.ReactNode }> = ({ inT, outT = 0, children }) => (
  <div style={{ overflow: 'hidden', paddingTop: MASK_PAD_TOP, paddingBottom: MASK_PAD_BOTTOM, marginTop: -MASK_PAD_TOP, marginBottom: -MASK_PAD_BOTTOM }}>
    <div style={{ transform: `translateY(${(1 - inT) * 100 - outT * 100}%)`, opacity: Math.min(inT, 1 - outT) }}>{children}</div>
  </div>
);

/** Places an element at (x, y) with anchor fraction p (0 = top-left, 1 = right/bottom per axis) and scale. */
const Placed: React.FC<{ x: number; y: number; ax?: number; ay?: number; sc?: number; opacity?: number; children: React.ReactNode }> = ({ x, y, ax = 0, ay = 0, sc = 1, opacity = 1, children }) => (
  <div style={{ position: 'absolute', left: 0, top: 0, transformOrigin: '0 0', transform: `translate(${x}px, ${y}px) scale(${sc}) translate(${-ax * 100}%, ${-ay * 100}%)`, opacity, whiteSpace: 'nowrap' }}>{children}</div>
);

/** SH02: approved conceptual mockups of the two states (UI-05: High off / RAG Pipeline; UI-06: High on / Direct LLM). */
const ModeShots: React.FC<{ m: number; renderMode: RenderMode }> = ({ m, renderMode }) => {
  const t = [0, 1].map((i) => progress(m, W.docs[0] + i * 4, W.docs[1] + i * 4, 'ease.entrance'));
  return (
    <>
      {(['AST-CONCEPT-UI-05', 'AST-CONCEPT-UI-06'] as const).map((id, i) => (
        <div key={id} style={{ position: 'absolute', left: i === 0 ? COL.scholar : COL.sprint, top: MODE_SHOT.y + (1 - t[i]) * 28, opacity: t[i] }}>
          <UiScreen assetId={id} width={MODE_SHOT.w} crop={MODE_CROP} radius={20} renderMode={renderMode} />
        </div>
      ))}
    </>
  );
};

// ---------- Scene ----------
export const Scene05Modes: React.FC<{ scene: TimelineScene; mode?: AudioMode; renderMode?: RenderMode }> = ({ scene, mode = 'main', renderMode = DEFAULT_RENDER_MODE }) => {
  const local = useCurrentFrame();
  const m = local + scene.masterStart;
  // S04 held on its final master frame: Scene04Intelligence evaluates useCurrentFrame() + masterStart.
  const heldS04 = { ...S04, masterStart: S04.masterEnd - local };
  // Camera: blueprint SH01 push about its pivot; SH02 pull completed before the dual read; SH03 static.
  const s = m < SH2.masterStart ? evaluateCamera(CAM1, m).scale : m < SH3.masterStart ? mix(CAM1.scale![1], 1, win(m, W.cam2, 'ease.transform')) : 1;
  const pivot = { x: CAM1.pivot[0], y: CAM1.pivot[1] };

  const freeze = 1 - win(m, W.freezeOut, 'ease.exit');
  const tT = win(m, W.chipFly, TOGGLE_OBJ.ease);
  const g = { k: mix(G0.k, G1.k, tT), x: mix(G0.x, G1.x, tT), y: mix(G0.y, G1.y, tT) };
  const ring = 1 - win(m, W.ring, 'ease.transform');
  const track = win(m, W.track, 'ease.transform');
  const sel = win(m, W.select, 'ease.transform');
  const head = [0, 1, 2].map((i) => progress(m, W.head[0] + i * 4, W.head[1] + i * 4, 'ease.entrance'));
  const words = win(m, W.words, 'ease.transform');
  const barOut = win(m, W.bar, 'ease.exit');
  const toggleOut = win(m, W.toggleOut, 'ease.exit');
  const fieldS = evaluateObject(SCHOLAR_OBJ, m).op;
  const fieldP = evaluateObject(SPRINT_OBJ, m).op;
  const contract = win(m, W.contract, 'ease.transform');
  const toChips = win(m, W.toChips, 'ease.transform');
  const halvesOut = win(m, W.halvesOut, 'ease.exit');
  const copyIn = win(m, W.copyIn);
  const copyOut = win(m, W.copyOut, 'ease.exit');
  const anchor = evaluateObject(ANCHOR_OBJ, m);
  const chipsIn = win(m, W.chipsIn);
  const badgeFieldIn = win(m, W.fieldBadgeIn);
  const badgeTravel = win(m, W.badgeTravel, 'ease.transform');
  const l1 = win(m, W.l1);
  const l2 = win(m, W.l2);
  const headOut = win(m, W.headOut, 'ease.exit');
  const captionOpacity = mode === 'silent' ? win(m, [W.caption[0], W.caption[0] + 8]) * (1 - win(m, [W.caption[1] - 8, W.caption[1]], 'ease.exit')) : 0;

  const inSH3 = m >= SH3.masterStart;
  const fieldBox = (which: 'scholar' | 'sprint', t: number) => {
    const grown = lerpBox(segRect(G1, which), FIELD[which], t);
    return inSH3 ? lerpBox(lerpBox(FIELD[which], HALF[which], contract), CHIP_IN[which], toChips) : grown;
  };
  const fieldRadius = (t: number) => (inSH3 ? mix(mix(0, 28, contract), PILL_IN.h / 2, toChips) : mix((G1.k * TH) / 2, 0, t));
  const showFields = m >= SCHOLAR_OBJ.kf[0][0] && halvesOut < 1;
  const scholarBox = fieldBox('scholar', fieldS);
  const sprintBox = fieldBox('sprint', fieldP);
  const titleOp = 1 - copyOut;
  // Sprint badge: toggle badge (SH01) -> field badge (SH02) -> anchor badge (SH03), never off screen.
  const badgeToggleOp = Math.min(track > 0 ? 1 : 0, 1 - toggleOut);
  // SH02: attached under the flying Sprint word (equals BADGE_FIELD once the word lands); SH03: travels to the anchor.
  const wordSc = mix(1, TITLE_SC, words);
  const fieldX = mix(CTR.x + 60, COL.sprint, words);
  const fieldY = mix(HEAD_Y, TITLE_Y, words) + WORD_PX * wordSc + 26;
  const badgeX = inSH3 ? mix(BADGE_FIELD.x, BADGE_ANCHOR.x, badgeTravel) : fieldX;
  const badgeY = inSH3 ? mix(BADGE_FIELD.y, BADGE_ANCHOR.y, badgeTravel) : fieldY;
  const badgeSc = mix(1, BADGE_ANCHOR.px / BADGE_FIELD.px, badgeTravel);

  return (
    <AbsoluteFill>
      {/* T-04: S04's final frame, held and receding (its Scholar chip is taken over below). */}
      {freeze > 0 ? (
        <AbsoluteFill style={{ zIndex: layerZ('L03_EnvironmentalGraphics'), opacity: freeze }}>
          <Scene04Intelligence scene={heldS04} mode={mode} renderMode={renderMode} />
        </AbsoluteFill>
      ) : null}

      <AbsoluteFill style={{ zIndex: layerZ('L03_EnvironmentalGraphics'), transform: `scale(${s})`, transformOrigin: `${pivot.x}px ${pivot.y}px` }} data-camera={CAM1.id}>
        {/* ===== Mode environments ===== */}
        {showFields && !inSH3 ? (
          <Layer id="L04_BackObjects">
            {(['scholar', 'sprint'] as const).map((k) => {
              const b = k === 'scholar' ? scholarBox : sprintBox;
              const t = k === 'scholar' ? fieldS : fieldP;
              if (!inSH3 && t <= 0) return null;
              const r = fieldRadius(t);
              const radius = inSH3 && toChips === 0 ? (k === 'scholar' ? `${r}px 0 0 ${r}px` : `0 ${r}px ${r}px 0`) : `${r}px`;
              return (
                <div key={k} style={{ position: 'absolute', left: b.x, top: b.y, width: b.w, height: b.h, borderRadius: radius, opacity: 1 - halvesOut, background: k === 'scholar' ? SCALES.lavender['50'] : SCALES.lime['50'] }} />
              );
            })}
            {!inSH3 && fieldS > 0.98 && fieldP > 0.98 ? <div style={{ position: 'absolute', left: CTR.x - 1, top: 0, width: 2, height: VIDEO.height, background: NEUTRAL.white, opacity: 0.9 }} /> : null}
          </Layer>
        ) : null}

        {/* ===== Conceptual graphics (static during the dual read) ===== */}
        {m >= W.docs[0] && copyOut < 1 ? (
          <Layer id="L05_ProductInterfaces" style={{ opacity: 1 - copyOut }}>
            <ModeShots m={m} renderMode={renderMode} />
          </Layer>
        ) : null}

        {/* ===== Ink anchor (obj.deepTealAnchor) with one conversational toggle ===== */}
        {anchor.op > 0 ? (
          <Layer id="L06_ForegroundObjects">
            <div style={{ position: 'absolute', left: AN.x, top: AN.y, width: AN.w, height: AN.h, borderRadius: 28, background: CORE.signatureInk, opacity: anchor.op, transform: `scale(${anchor.scale})`, transformOrigin: '50% 50%', boxShadow: SHADOWS.lightCardHero }} />
          </Layer>
        ) : null}
        {showFields && inSH3 ? (
          <Layer id="L06_ForegroundObjects">
            {(['scholar', 'sprint'] as const).map((k) => {
              const b = k === 'scholar' ? scholarBox : sprintBox;
              const r = fieldRadius(1);
              const radius = toChips === 0 ? (k === 'scholar' ? `${r}px 0 0 ${r}px` : `0 ${r}px ${r}px 0`) : `${r}px`;
              return <div key={k} style={{ position: 'absolute', left: b.x, top: b.y, width: b.w, height: b.h, borderRadius: radius, opacity: 1 - halvesOut, background: k === 'scholar' ? SCALES.lavender['50'] : SCALES.lime['50'] }} />;
            })}
          </Layer>
        ) : null}
        {chipsIn > 0 ? (
          <Layer id="L06_ForegroundObjects">
            <div style={{ position: 'absolute', left: PILL_IN.x, top: PILL_IN.y, opacity: chipsIn, transformOrigin: '0 0', transform: `scale(${CHIP_ROW.sc})` }}>
              <HighToggle />
            </div>
          </Layer>
        ) : null}

        {/* ===== Editorial type: oversized words -> environment titles ===== */}
        <Layer id="L07_Headlines">
          {m >= W.head[0] - 2 && titleOp > 0 ? (
            <>
              <Placed x={mix(CTR.x - 60, COL.scholar, words)} y={mix(HEAD_Y, TITLE_Y, words)} ax={1 - words} sc={mix(1, TITLE_SC, words)} opacity={titleOp}>
                <Masked inT={head[0]}><Text role="heroHeadline" env={ENV} surface={words > 0.5 ? SCALES.lavender['50'] : undefined} color={SCALES.lavender['700']} weight={800} style={{ fontSize: WORD_PX, lineHeight: 1, letterSpacing: '-0.04em' }}>Scholar</Text></Masked>
              </Placed>
              {barOut < 1 ? <div style={{ position: 'absolute', left: CTR.x - 4, top: HEAD_Y + 12, width: 8, height: (WORD_PX - 20) * head[1], borderRadius: 4, background: CORE.signatureInk, opacity: 1 - barOut }} /> : null}
              <Placed x={mix(CTR.x + 60, COL.sprint, words)} y={mix(HEAD_Y, TITLE_Y, words)} sc={mix(1, TITLE_SC, words)} opacity={titleOp}>
                <Masked inT={head[2]}><Text role="heroHeadline" env={ENV} surface={words > 0.5 ? SCALES.lime['50'] : undefined} color={SCALES.lime['700']} weight={800} style={{ fontSize: WORD_PX, lineHeight: 1, letterSpacing: '-0.04em' }}>Sprint</Text></Masked>
              </Placed>
            </>
          ) : null}
          {/* Scholar environment copy */}
          {copyIn > 0 && copyOut < 1 ? (
            <div style={{ position: 'absolute', left: COL.scholar, top: 0, opacity: Math.min(copyIn, 1 - copyOut), transform: `translateY(${(1 - copyIn) * 16}px)` }}>
              <div style={{ position: 'absolute', left: 0, top: ROW1_Y + 10, whiteSpace: 'nowrap' }}>
                <Text role="subheadline" env={ENV} surface={SCALES.lavender['50']} weight={600} style={{ fontSize: 32, lineHeight: 1.2 }}>{SCHOLAR_DESC}</Text>
              </div>
              <div style={{ position: 'absolute', left: 0, top: ROW2_Y, whiteSpace: 'nowrap' }}>
                <Text role="heroHeadline" env={ENV} surface={SCALES.lavender['50']} color={SCALES.lavender['700']} weight={700} style={{ fontSize: 56, lineHeight: 1.1, letterSpacing: '-0.02em' }}>{SCHOLAR_HEAD}</Text>
              </div>
              <div style={{ position: 'absolute', left: 0, top: ROW3_Y + 6, whiteSpace: 'nowrap' }}>
                <Text role="technicalBadge" env={ENV} surface={SCALES.lavender['50']} tone="secondary" style={{ fontSize: 22, letterSpacing: '0.02em' }}>{SCHOLAR_QUAL}</Text>
              </div>
            </div>
          ) : null}
          {/* Sprint environment copy (badge drawn separately so it can travel) */}
          {copyIn > 0 && copyOut < 1 ? (
            <div style={{ position: 'absolute', left: COL.sprint, top: 0, opacity: Math.min(copyIn, 1 - copyOut), transform: `translateY(${(1 - copyIn) * 16}px)` }}>
              <div style={{ position: 'absolute', left: 0, top: ROW2_Y, whiteSpace: 'nowrap' }}>
                <Text role="heroHeadline" env={ENV} surface={SCALES.lime['50']} color={SCALES.lime['700']} weight={700} style={{ fontSize: 56, lineHeight: 1.1, letterSpacing: '-0.02em' }}>{SPRINT_HEAD}</Text>
              </div>
              <div style={{ position: 'absolute', left: 0, top: ROW3_Y, whiteSpace: 'nowrap' }}>
                <Text role="subheadline" env={ENV} surface={SCALES.lime['50']} weight={600} style={{ fontSize: 30, lineHeight: 1.2 }}>{SPRINT_DESC}</Text>
              </div>
            </div>
          ) : null}
          {/* Sprint qualification: environment / anchor badge */}
          {badgeFieldIn > 0 ? (
            <Placed x={badgeX} y={badgeY} ax={0.5 * badgeTravel} ay={0.5 * badgeTravel} sc={badgeSc} opacity={badgeFieldIn}>
              <QualificationBadge kind="modelOnlyUnverified" style={{ fontSize: BADGE_FIELD.px, padding: '10px 22px', whiteSpace: 'nowrap' }} />
            </Placed>
          ) : null}
          {/* SH03 statement */}
          {m >= W.l1[0] - 2 && headOut < 1 ? (
            <div style={{ position: 'absolute', left: 0, top: 176, width: VIDEO.width, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
              <Masked inT={l1} outT={headOut}><Text role="heroHeadline" env={ENV} weight={700} style={{ fontSize: 84, lineHeight: 1.04, letterSpacing: '-0.03em', whiteSpace: 'nowrap' }}>{SH3_L1}</Text></Masked>
              <Masked inT={l2} outT={headOut}><Text role="heroHeadline" env={ENV} weight={700} style={{ fontSize: 84, lineHeight: 1.04, letterSpacing: '-0.03em', whiteSpace: 'nowrap' }}>{SH3_L2}</Text></Masked>
            </div>
          ) : null}
        </Layer>

        {/* ===== Mode toggle (obj.modeToggle): S04's lit "High" toggle grows; both states are labelled; it switches ON ===== */}
        {m > SH1.masterStart && toggleOut < 1 ? (
          <Layer id="L08_SupportingText">
            <div style={{ position: 'absolute', left: 0, top: 0, transformOrigin: '0 0', transform: `translate(${g.x}px, ${g.y}px) scale(${g.k})`, opacity: 1 - toggleOut }} data-object="obj.modeToggle">
              <HighToggle on={sel} hover={ring} />
            </div>
            {track > 0 ? (
              <>
                <div style={{ position: 'absolute', right: VIDEO.width - (G1.x - LABEL_GAP), top: TOGGLE_C.y, transform: `translateY(-50%) translateX(${(1 - track) * 24}px)`, opacity: track * (1 - toggleOut) * mix(1, 0.55, sel), textAlign: 'right' }}>
                  <Text role="uiCardHeading" env={ENV} color={SCALES.lavender['700']} style={{ fontSize: 34, lineHeight: 1.1 }}>Scholar</Text>
                  <Text role="technicalBadge" env={ENV} tone="secondary" style={{ fontSize: 24, marginTop: 4, whiteSpace: 'nowrap' }}>{SCHOLAR_DESC}</Text>
                </div>
                <div style={{ position: 'absolute', left: G1.x + G1.k * TW + LABEL_GAP, top: TOGGLE_C.y, transform: `translateY(-50%) translateX(${(track - 1) * 24}px)`, opacity: track * (1 - toggleOut) * mix(0.75, 1, sel) }}>
                  <Text role="uiCardHeading" env={ENV} color={SCALES.lime['700']} style={{ fontSize: 34, lineHeight: 1.1 }}>Sprint</Text>
                  <Text role="technicalBadge" env={ENV} tone="secondary" style={{ fontSize: 24, marginTop: 4, whiteSpace: 'nowrap' }}>{SPRINT_DESC}</Text>
                  {/* Badge arrives with the Sprint label (0 f lag): fully opaque by 25 % of the reveal. */}
                  <div style={{ marginTop: 10, opacity: Math.min(1, track / 0.25) * badgeToggleOp }}>
                    <QualificationBadge kind="modelOnlyUnverified" style={{ fontSize: 18, padding: '6px 14px', whiteSpace: 'nowrap' }} />
                  </div>
                </div>
              </>
            ) : null}
          </Layer>
        ) : null}
      </AbsoluteFill>

      {/* Conceptual reconstruction disclosure (AST-MIS-UI-MODES) */}
      {m >= SH1.masterStart + 8 ? (
        <Layer id="L11_BrandOverlays">
          <ConceptualNote assetIds={['AST-CONCEPT-UI-05', 'AST-CONCEPT-UI-06']} text="Illustrative interface" renderMode={renderMode} style={{ position: 'absolute', left: 96, top: 72, opacity: win(m, [SH1.masterStart + 8, SH1.masterStart + 20]) * (1 - win(m, [SH3.masterStart, SH3.masterStart + 10], 'ease.exit')) }} />
        </Layer>
      ) : null}

      {captionOpacity > 0 ? <ExhibitionCaption env={ENV} text={SILENT_CAPTION} opacity={captionOpacity} separated /> : null}
    </AbsoluteFill>
  );
};

/** T-05 hand-off for S06: the ink anchor rect (obj.deepTealAnchor) at f1709, camera 1.0. */
export const S05_ANCHOR_HANDOFF = { rect: AN, t04: T04.masterRange, t05: T05.masterRange } as const;
