// S05 — Scholar and Sprint (Act III, master 1440–1709, local 0–269). Phase 12 internal implementation, V1.
//
// Concept — the mode chip becomes the scene.
//   SH01 (1440–1519) T-04: S04's final frame is held (re-evaluated at f1439) and recedes while its lit Scholar chip flies to
//                    centre and grows into the Scholar | Sprint toggle (obj.modeToggle 1.0 -> 1.35). The Sprint
//                    half is revealed together with its neutral "Model-Only (Unverified)" badge (0 f lag, DEC-15).
//                    Oversized "Scholar | Sprint" type lands; the selection passes from Scholar to Sprint.
//   SH02 (1520–1629) The two toggle segments expand into two full-bleed environments: lavender Scholar
//                    (retrieval & grounding checks, conceptual documents + lens) and lime Sprint (model-only,
//                    a lone model node + open exploration arc; no documents, citations, checks or ticks). The
//                    oversized words fly into place as their titles. Stable dual read, f1556–1629.
//   SH03 (1630–1709) The halves contract into one ink anchor (obj.deepTealAnchor, rendered Signature Ink)
//                    holding a single Scholar | Sprint toggle: "Different approaches. One conversational
//                    experience." The Sprint badge travels with the halves and never leaves the screen.
//
// Pure function of the master frame. Deviations: 13_Quality_Assurance/REVCLYRA_S05_QUALITY_REPORT.md.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import type { AudioMode } from '../components/AudioTrackLayer';
import { ScholarChip } from '../components/ConceptualComposer';
import { DisclosureTab } from '../components/DisclosureTab';
import { ExhibitionCaption } from '../components/ExhibitionCaption';
import { Layer } from '../components/SceneContainer';
import { QualificationBadge, Text } from '../components/Typography';
import { getBlueprintObject, getBlueprintShot, getTransition, layerZ, type EaseName } from '../data/blueprint';
import { CORE, mixColor, NEUTRAL, SCALES, SHADOWS, type EnvironmentName } from '../data/theme';
import { getScene, SHOTS, VIDEO, type TimelineScene } from '../data/timeline';
import { FONT_STACKS, RADII } from '../data/typography';
import { evaluateCamera } from '../motion/camera';
import { mix, progress } from '../motion/easing';
import { evaluateObject } from '../motion/evaluateObject';
import { pathReveal } from '../motion/primitives';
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
const [SH2_SCHOLAR, SH2_SPRINT] = SH2.onScreenCopy.split(' | '); // "Scholar: Retrieved & Grounded" | "Sprint: Model-Only (Unverified)"
const SCHOLAR_HEAD = SH2_SCHOLAR.replace(/^Scholar:\s*/, ''); // "Retrieved & Grounded"
if (SH1.onScreenCopy !== 'Scholar | Sprint' || SCHOLAR_HEAD !== 'Retrieved & Grounded' || SH2_SPRINT !== 'Sprint: Model-Only (Unverified)') throw new Error('S05 copy changed; re-check bindings');
const [SH3_L1, SH3_L2] = SH3.onScreenCopy.split('. ').map((s, i, a) => (i < a.length - 1 ? `${s}.` : s)); // "Different approaches." / "One conversational experience."
const SCHOLAR_DESC = 'Retrieval & grounding checks';
const SCHOLAR_QUAL = 'source-verified implementation · not runtime-verified';
const SPRINT_DESC = 'Model-only responses · no document retrieval';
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
const CHIP_H = 46; // ScholarChip: 2 x 8 padding + 24 px x 1.25 line height
const CHIP_W = { scholar: 142, sprint: 130 }; // label width estimates (centering only)
const TRACK_PAD = 8;
const TRACK = { w: TRACK_PAD * 3 + CHIP_W.scholar + CHIP_W.sprint, h: CHIP_H + 2 * TRACK_PAD };
const RING0 = 1.06; // S04 T-04 prep chip emphasis scale (Scene04Intelligence: 1 + 0.06 x recede)
const CHIP0 = { x: CTR.x + H4.camera.scale * (H4.chipWorld.x - H4.camera.focus.x), y: CTR.y + H4.camera.scale * (H4.chipWorld.y - H4.camera.focus.y) };
const G0 = { k: RING0, x: CHIP0.x - TRACK_PAD * RING0, y: CHIP0.y + (CHIP_H / 2) * (1 - RING0) - TRACK_PAD * RING0 };
const TOGGLE_C = { x: TOGGLE_OBJ.pos[0], y: TOGGLE_OBJ.pos[1] };
const K1 = (Number(TOGGLE_OBJ.dim.split('x')[1]) * TOGGLE_SCALE_END) / TRACK.h; // 76 x 1.35 / 62
const G1 = { k: K1, x: TOGGLE_C.x - (K1 * TRACK.w) / 2, y: TOGGLE_C.y - (K1 * TRACK.h) / 2 };
const segRect = (g: { k: number; x: number; y: number }, which: 'scholar' | 'sprint') => {
  const lx = which === 'scholar' ? TRACK_PAD : TRACK_PAD * 2 + CHIP_W.scholar;
  return { x: g.x + g.k * lx, y: g.y + g.k * TRACK_PAD, w: g.k * CHIP_W[which], h: g.k * CHIP_H };
};
const BLEED = 80;
const FIELD = {
  scholar: { x: -BLEED, y: -BLEED, w: CTR.x + BLEED, h: VIDEO.height + 2 * BLEED },
  sprint: { x: CTR.x, y: -BLEED, w: CTR.x + BLEED, h: VIDEO.height + 2 * BLEED },
};
const AN = { x: ANCHOR_POS.x - ANCHOR_DIM[0] / 2, y: ANCHOR_POS.y - ANCHOR_DIM[1] / 2, w: ANCHOR_DIM[0], h: ANCHOR_DIM[1] };
const HALF = { scholar: { x: AN.x, y: AN.y, w: AN.w / 2, h: AN.h }, sprint: { x: AN.x + AN.w / 2, y: AN.y, w: AN.w / 2, h: AN.h } };
// Anchor mode-chip row: centred, scale 1.2, gap 12, vertical centre at 36 % of the anchor.
const CHIP_ROW = { sc: 1.2, gap: 12, cy: AN.y + AN.h * 0.36 };
const rowLeft = ANCHOR_POS.x - (CHIP_ROW.sc * (CHIP_W.scholar + CHIP_ROW.gap + CHIP_W.sprint)) / 2;
const CHIP_IN = {
  scholar: { x: rowLeft, y: CHIP_ROW.cy - (CHIP_ROW.sc * CHIP_H) / 2, w: CHIP_ROW.sc * CHIP_W.scholar, h: CHIP_ROW.sc * CHIP_H },
  sprint: { x: rowLeft + CHIP_ROW.sc * (CHIP_W.scholar + CHIP_ROW.gap), y: CHIP_ROW.cy - (CHIP_ROW.sc * CHIP_H) / 2, w: CHIP_ROW.sc * CHIP_W.sprint, h: CHIP_ROW.sc * CHIP_H },
};
// Editorial type
const WORD_PX = 150;
const TITLE_SC = 128 / WORD_PX;
const HEAD_Y = 520;
const COL = { scholar: 140, sprint: CTR.x + 140 };
const TITLE_Y = 196;
const BADGE_FIELD = { x: COL.sprint, y: TITLE_Y + WORD_PX * TITLE_SC + 26, px: 34 };
const BADGE_ANCHOR = { x: AN.x + AN.w / 2, y: AN.y + AN.h * 0.72, px: 24 };

// ---------- Helpers ----------
const win = (f: number, w: Win, e: EaseName = 'ease.entrance') => progress(f, w[0], w[1], e);
type Box = { x: number; y: number; w: number; h: number };
const lerpBox = (a: Box, b: Box, t: number): Box => ({ x: mix(a.x, b.x, t), y: mix(a.y, b.y, t), w: mix(a.w, b.w, t), h: mix(a.h, b.h, t) });
const Masked: React.FC<{ inT: number; outT?: number; children: React.ReactNode }> = ({ inT, outT = 0, children }) => (
  <div style={{ overflow: 'hidden', paddingTop: '0.08em', paddingBottom: '0.24em', marginTop: '-0.08em', marginBottom: '-0.24em' }}>
    <div style={{ transform: `translateY(${(1 - inT) * 100 - outT * 100}%)`, opacity: Math.min(inT, 1 - outT) }}>{children}</div>
  </div>
);

/** Sprint counterpart of the composer's Scholar chip (lime; same geometry). */
const SprintChip: React.FC<{ glow?: number }> = ({ glow = 0 }) => {
  const bg = glow > 0 ? mixColor(SCALES.lime['100'], SCALES.lime['300'], glow) : SCALES.lime['100'];
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '8px 18px', borderRadius: RADII.badgePill, background: bg, ...(glow > 0 ? { boxShadow: `0 0 0 ${2.5 * glow}px ${SCALES.lime['500']}, 0 0 ${28 * glow}px ${SCALES.lime['300']}` } : {}) }}>
      <div style={{ width: 12, height: 12, borderRadius: 6, background: SCALES.lime['300'], boxShadow: `0 0 0 3px ${SCALES.lime['500']}` }} />
      <Text role="uiCardHeading" env="offWhiteClarity" surface={glow > 0 ? SCALES.lime['300'] : SCALES.lime['100']} style={{ fontFamily: FONT_STACKS.body, fontSize: 24, fontWeight: 600 }}>Sprint</Text>
    </div>
  );
};

/** Places an element at (x, y) with anchor fraction p (0 = top-left, 1 = right/bottom per axis) and scale. */
const Placed: React.FC<{ x: number; y: number; ax?: number; ay?: number; sc?: number; opacity?: number; children: React.ReactNode }> = ({ x, y, ax = 0, ay = 0, sc = 1, opacity = 1, children }) => (
  <div style={{ position: 'absolute', left: 0, top: 0, transformOrigin: '0 0', transform: `translate(${x}px, ${y}px) scale(${sc}) translate(${-ax * 100}%, ${-ay * 100}%)`, opacity, whiteSpace: 'nowrap' }}>{children}</div>
);

const ScholarGraphic: React.FC<{ m: number }> = ({ m }) => {
  const sheets = [0, 1, 2].map((i) => progress(m, W.docs[0] + i * 4, W.docs[1] + i * 4, 'ease.entrance'));
  const node = win(m, W.node, 'ease.transform');
  const ox = COL.scholar + 20;
  const oy = 600;
  const sheetPos = [{ x: 0, y: 30, r: -6 }, { x: 150, y: 0, r: 0 }, { x: 300, y: 30, r: 6 }];
  const nodeP = { x: ox + 600, y: oy + 150 };
  return (
    <>
      <svg width={VIDEO.width} height={VIDEO.height} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
        {sheetPos.map((s, i) => {
          const from = { x: ox + s.x + 140, y: oy + s.y + 40 };
          const d = `M${from.x} ${from.y} C ${from.x + 120} ${from.y}, ${nodeP.x - 120} ${nodeP.y}, ${nodeP.x} ${nodeP.y}`;
          const pr = pathReveal(m, { start: W.links[0] + i * 3, end: W.links[1] + i * 3, ease: 'ease.transform' }, 700);
          return <path key={i} d={d} stroke={SCALES.lavender['500']} strokeWidth={3} fill="none" strokeLinecap="round" strokeDasharray={pr.strokeDasharray} strokeDashoffset={pr.strokeDashoffset} />;
        })}
        <circle cx={nodeP.x} cy={nodeP.y} r={30 * node} fill={SCALES.lavender['700']} />
        <circle cx={nodeP.x} cy={nodeP.y} r={46 * node} fill="none" stroke={SCALES.lavender['500']} strokeWidth={3} />
      </svg>
      {sheetPos.map((s, i) => (
        <div key={i} style={{ position: 'absolute', left: ox + s.x, top: oy + s.y + (1 - sheets[i]) * 28, width: 150, height: 190, opacity: sheets[i], transform: `rotate(${s.r}deg)`, background: NEUTRAL.white, borderRadius: 16, boxShadow: SHADOWS.lightCardElevated, border: `1.5px solid ${SCALES.lavender['300']}` }}>
          {[0, 1, 2, 3, 4].map((l) => <div key={l} style={{ position: 'absolute', left: 20, top: 30 + l * 28, width: l === 4 ? 60 : 110 - (l % 2) * 18, height: 10, borderRadius: 5, background: l === 0 ? SCALES.lavender['300'] : NEUTRAL.pearlGray }} />)}
        </div>
      ))}
      {/* retrieval lens over the middle sheet */}
      <div style={{ position: 'absolute', left: ox + 150 + 75 - 62, top: oy + 95 - 62, width: 124, height: 124, borderRadius: '50%', border: `5px solid ${SCALES.lavender['700']}`, opacity: sheets[1], boxSizing: 'border-box' }} />
    </>
  );
};

const SprintGraphic: React.FC<{ m: number }> = ({ m }) => {
  const node = win(m, [W.docs[0], W.docs[0] + 10], 'ease.transform');
  const rings = [0, 1, 2].map((i) => progress(m, W.docs[0] + 2 + i * 4, W.docs[1] + i * 4, 'ease.transform'));
  const c = { x: COL.sprint + 160, y: 750 };
  const arc = `M${c.x + 40} ${c.y - 20} C ${c.x + 200} ${c.y - 170}, ${c.x + 380} ${c.y - 120}, ${c.x + 470} ${c.y - 40}`;
  const pr = pathReveal(m, { start: W.links[0], end: W.links[1] + 4, ease: 'ease.transform' }, 560);
  return (
    <svg width={VIDEO.width} height={VIDEO.height} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
      {rings.map((t, i) => <circle key={i} cx={c.x} cy={c.y} r={(64 + i * 44) * (0.85 + 0.15 * t)} fill="none" stroke={SCALES.lime['700']} strokeWidth={3} opacity={t * (0.85 - i * 0.25)} />)}
      <circle cx={c.x} cy={c.y} r={34 * node} fill={SCALES.lime['700']} />
      <path d={arc} stroke={SCALES.lime['700']} strokeWidth={3} fill="none" strokeLinecap="round" strokeDasharray="4 14" strokeDashoffset={0} opacity={pr.strokeDashoffset < 560 ? 1 : 0} style={{ clipPath: `inset(0 ${(pr.strokeDashoffset / 560) * 100}% 0 0)` }} />
      <circle cx={c.x + 470} cy={c.y - 40} r={14 * win(m, [W.links[1], W.links[1] + 8], 'ease.transform')} fill="none" stroke={SCALES.lime['700']} strokeWidth={3} />
    </svg>
  );
};

// ---------- Scene ----------
export const Scene05Modes: React.FC<{ scene: TimelineScene; mode?: AudioMode }> = ({ scene, mode = 'main' }) => {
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
  const fieldRadius = (t: number) => (inSH3 ? mix(mix(0, 28, contract), (CHIP_ROW.sc * CHIP_H) / 2, toChips) : mix((G1.k * CHIP_H) / 2, 0, t));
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
          <Scene04Intelligence scene={heldS04} mode={mode} />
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
                <div key={k} style={{ position: 'absolute', left: b.x, top: b.y, width: b.w, height: b.h, borderRadius: radius, opacity: 1 - halvesOut, background: k === 'scholar' ? SCALES.lavender['100'] : SCALES.lime['100'] }} />
              );
            })}
            {!inSH3 && fieldS > 0.98 && fieldP > 0.98 ? <div style={{ position: 'absolute', left: CTR.x - 1, top: 0, width: 2, height: VIDEO.height, background: NEUTRAL.white, opacity: 0.9 }} /> : null}
          </Layer>
        ) : null}

        {/* ===== Conceptual graphics (static during the dual read) ===== */}
        {m >= W.docs[0] && copyOut < 1 ? (
          <Layer id="L05_ProductInterfaces" style={{ opacity: 1 - copyOut }}>
            <ScholarGraphic m={m} />
            <SprintGraphic m={m} />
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
              return <div key={k} style={{ position: 'absolute', left: b.x, top: b.y, width: b.w, height: b.h, borderRadius: radius, opacity: 1 - halvesOut, background: k === 'scholar' ? SCALES.lavender['100'] : SCALES.lime['100'] }} />;
            })}
          </Layer>
        ) : null}
        {chipsIn > 0 ? (
          <Layer id="L06_ForegroundObjects">
            <div style={{ position: 'absolute', left: AN.x, width: AN.w, top: CHIP_ROW.cy, display: 'flex', justifyContent: 'center', gap: CHIP_ROW.gap, opacity: chipsIn, transform: `translateY(-50%) scale(${CHIP_ROW.sc})` }}>
              <ScholarChip glow={0.6} />
              <SprintChip glow={0.6} />
            </div>
          </Layer>
        ) : null}

        {/* ===== Editorial type: oversized words -> environment titles ===== */}
        <Layer id="L07_Headlines">
          {m >= W.head[0] - 2 && titleOp > 0 ? (
            <>
              <Placed x={mix(CTR.x - 60, COL.scholar, words)} y={mix(HEAD_Y, TITLE_Y, words)} ax={1 - words} sc={mix(1, TITLE_SC, words)} opacity={titleOp}>
                <Masked inT={head[0]}><Text role="heroHeadline" env={ENV} surface={words > 0.5 ? SCALES.lavender['100'] : undefined} color={SCALES.lavender['700']} weight={800} style={{ fontSize: WORD_PX, lineHeight: 1, letterSpacing: '-0.04em' }}>Scholar</Text></Masked>
              </Placed>
              {barOut < 1 ? <div style={{ position: 'absolute', left: CTR.x - 4, top: HEAD_Y + 12, width: 8, height: (WORD_PX - 20) * head[1], borderRadius: 4, background: CORE.signatureInk, opacity: 1 - barOut }} /> : null}
              <Placed x={mix(CTR.x + 60, COL.sprint, words)} y={mix(HEAD_Y, TITLE_Y, words)} sc={mix(1, TITLE_SC, words)} opacity={titleOp}>
                <Masked inT={head[2]}><Text role="heroHeadline" env={ENV} surface={words > 0.5 ? SCALES.lime['100'] : undefined} color={SCALES.lime['700']} weight={800} style={{ fontSize: WORD_PX, lineHeight: 1, letterSpacing: '-0.04em' }}>Sprint</Text></Masked>
              </Placed>
            </>
          ) : null}
          {/* Scholar environment copy */}
          {copyIn > 0 && copyOut < 1 ? (
            <div style={{ position: 'absolute', left: COL.scholar, top: TITLE_Y + 128 + 26, opacity: Math.min(copyIn, 1 - copyOut), transform: `translateY(${(1 - copyIn) * 16}px)` }}>
              <Text role="heroHeadline" env={ENV} surface={SCALES.lavender['100']} color={SCALES.lavender['700']} weight={700} style={{ fontSize: 56, lineHeight: 1.1, letterSpacing: '-0.02em' }}>{SCHOLAR_HEAD}</Text>
              <Text role="subheadline" env={ENV} surface={SCALES.lavender['100']} style={{ fontSize: 30, marginTop: 14 }}>{SCHOLAR_DESC}</Text>
              <Text role="technicalBadge" env={ENV} surface={SCALES.lavender['100']} tone="secondary" style={{ marginTop: 10, letterSpacing: '0.03em' }}>{SCHOLAR_QUAL}</Text>
            </div>
          ) : null}
          {/* Sprint environment copy (badge drawn separately so it can travel) */}
          {copyIn > 0 && copyOut < 1 ? (
            <div style={{ position: 'absolute', left: COL.sprint, top: BADGE_FIELD.y + 86, opacity: Math.min(copyIn, 1 - copyOut), transform: `translateY(${(1 - copyIn) * 16}px)` }}>
              <Text role="subheadline" env={ENV} surface={SCALES.lime['100']} style={{ fontSize: 30 }}>{SPRINT_DESC}</Text>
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

        {/* ===== Mode toggle (obj.modeToggle): S04's Scholar chip grows into Scholar | Sprint ===== */}
        {m > SH1.masterStart && toggleOut < 1 ? (
          <Layer id="L08_SupportingText">
            <div style={{ position: 'absolute', left: 0, top: 0, transformOrigin: '0 0', transform: `translate(${g.x}px, ${g.y}px) scale(${g.k})`, opacity: 1 - toggleOut }}>
              <div style={{ position: 'absolute', left: 0, top: 0, width: TRACK.w * track + (TRACK_PAD * 2 + CHIP_W.scholar) * (1 - track), height: TRACK.h, borderRadius: TRACK.h / 2, background: NEUTRAL.white, boxShadow: `0 0 0 1.5px ${NEUTRAL.border}, ${SHADOWS.lightCardElevated}`, opacity: track }} />
              <div style={{ position: 'absolute', left: TRACK_PAD * 2 + CHIP_W.scholar, top: TRACK_PAD, clipPath: `inset(-40px ${(1 - track) * 100}% -200px -40px)` }}>
                <SprintChip glow={sel} />
              </div>
              {/* Badge is NOT wiped with the chip: fully opaque by 25 % of the reveal, before "Sprint" is legible. */}
              <div style={{ position: 'absolute', left: TRACK_PAD * 2 + CHIP_W.scholar, top: TRACK.h + 10, opacity: Math.min(1, track / 0.25) * badgeToggleOp }}>
                <QualificationBadge kind="modelOnlyUnverified" style={{ fontSize: 16, padding: '6px 14px', whiteSpace: 'nowrap' }} />
              </div>
              <div style={{ position: 'absolute', left: TRACK_PAD, top: TRACK_PAD, display: 'flex', borderRadius: 999, boxShadow: ring > 0 ? `0 0 0 ${6 * ring}px ${SCALES.lavender['100']}, 0 0 ${40 * ring}px ${SCALES.lavender['300']}` : undefined }}>
                <ScholarChip glow={1 - 0.65 * sel} />
              </div>
            </div>
          </Layer>
        ) : null}
      </AbsoluteFill>

      {/* Conceptual reconstruction disclosure (AST-MIS-UI-MODES) */}
      {m >= SH1.masterStart + 8 ? (
        <Layer id="L11_BrandOverlays">
          <DisclosureTab assetId="AST-MIS-UI-MODES" note="conceptual mode reconstruction, not a product capture" style={{ position: 'absolute', left: 96, top: 72, opacity: win(m, [SH1.masterStart + 8, SH1.masterStart + 20]) }} />
        </Layer>
      ) : null}

      {captionOpacity > 0 ? <ExhibitionCaption env={ENV} text={SILENT_CAPTION} opacity={captionOpacity} separated /> : null}
    </AbsoluteFill>
  );
};

/** T-05 hand-off for S06: the ink anchor rect (obj.deepTealAnchor) at f1709, camera 1.0. */
export const S05_ANCHOR_HANDOFF = { rect: AN, t04: T04.masterRange, t05: T05.masterRange } as const;
