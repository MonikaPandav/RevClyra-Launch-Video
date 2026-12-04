// S08 — Knowledge, Connected (Act V, master 2460–2909, local 0–449). Phase 12 internal implementation, V1.
//
// Concept — one useful answer, deliberately shared, becomes organisation knowledge.
//   SH01 (2460–2589) T-07: the apricot environment keeps rising (shared track) and S07's warm edge light
//                    continues on the live edge. The conceptual answer card (obj.s08.shareCard; A-01 abstract,
//                    CITE slots empty) rises inside the revealed region. "Separate Team Action" badge. The
//                    cursor glides to Share and clicks on CUE-25 (f2514); a disclosed conceptual share dialog
//                    opens (category chosen by the user, explicit confirm). Nothing is submitted on screen.
//   SH02 (2590–2749) prim.objectDock: the card docks pixel-exact into the shared-answer slot of a disclosed
//                    conceptual Organisation Knowledge Hub (obj.hubSharedCard, obj.s08.hubShell) under
//                    cam.axialPull. "Answers appear here only when a member shares them."
//   SH03 (2750–2909) Search • Review • Collaborate: the shared card connects (AST-GFX-010 geometry) to three
//                    abstract organisation-member nodes. No teammate cursor, opening, comment or reaction is
//                    simulated (HUB-01 two-user flow not captured). T-08: everything clears except the shared
//                    card, which settles at S09's entry geometry.
//
// Conceptual reconstruction only (AST-MIS-UI-HUB missing). Pure function of the master frame.
// Deviations: 13_Quality_Assurance/REVCLYRA_S08_QUALITY_REPORT.md.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import type { AudioMode } from '../components/AudioTrackLayer';
import { ScholarChip } from '../components/ConceptualComposer';
import { CursorLayer } from '../components/CursorLayer';
import { DisclosureTab } from '../components/DisclosureTab';
import { ExhibitionCaption } from '../components/ExhibitionCaption';
import { Layer } from '../components/SceneContainer';
import { environmentAt } from '../components/TransitionLayer';
import { QUALIFICATION_LABELS, QualificationBadge, Text } from '../components/Typography';
import { getBlueprintShot, getTransition, layerZ, type EaseName } from '../data/blueprint';
import { DEMO_EVIDENCE } from '../data/demoEvidence';
import { CORE, NEUTRAL, SCALES, SHADOWS, UI, type EnvironmentName } from '../data/theme';
import { SHOTS, VIDEO, type TimelineScene } from '../data/timeline';
import { FONT_STACKS, safeArea } from '../data/typography';
import { mix, progress } from '../motion/easing';
import { evaluateObject } from '../motion/evaluateObject';
import { cursorClick, cursorMove, pathReveal } from '../motion/primitives';
import { missingAssetForSlot } from './placeholderSlots';

const ENV: EnvironmentName = 'apricotCollab';
const EV = DEMO_EVIDENCE;

// ---------- Canonical anchors ----------
const shot = (id: string) => {
  const s = SHOTS.find((x) => x.shotId === id);
  if (!s) throw new Error(`Unknown shot ${id}`);
  return s;
};
const SH1 = shot('S08-SH01');
const SH2 = shot('S08-SH02');
const SH3 = shot('S08-SH03');
const T07 = getTransition('T-07');
const T08 = getTransition('T-08');
const CAM1 = getBlueprintShot(SH1.shotId).camera; // cam.axialPush 1 -> 1.1, pivot (960, 560)
const CAM2 = getBlueprintShot(SH2.shotId).camera; // cam.axialPull 1.1 -> 1, pivot (960, 540)
const CAM3 = getBlueprintShot(SH3.shotId).camera; // cam.axialPush 1 -> 1.05, pivot (1100, 560)
/** Object lookup scoped to one blueprint shot (ids such as obj.cursor / obj.hubSharedCard recur across scenes). */
const shotObject = (shotId: string, id: string) => {
  const o = getBlueprintShot(shotId).objects.find((x) => x.id === id);
  if (!o) throw new Error(`${shotId} has no ${id}`);
  return o;
};
const S09_CAM = getBlueprintShot('S09-SH01').camera; // cam.axialPull 1.05 -> 1, pivot (960, 540): T-08 target
const SHARE_OBJ = shotObject('S08-SH01', 'obj.s08.shareCard'); // op/dy 2462 -> 2486, 1160x440 @ (960,540)
const SEP_OBJ = shotObject('S08-SH01', 'obj.s08.sepBadge'); // op 2470 -> 2486
const CURSOR_OBJ = shotObject('S08-SH01', 'obj.cursor'); // 2490 appear, 2510 at CTA, 2514 press, 2522 release
const DOCK_OBJ = shotObject('S08-SH02', 'obj.hubSharedCard'); // S08-SH02: 2590 -> 2624, 480x320 @ (620,560)
const SHELL_OBJ = shotObject('S08-SH02', 'obj.s08.hubShell'); // op 2612 -> 2638, 1520x560 @ (960,540)
const TEAM_OBJ = shotObject('S08-SH03', 'obj.s08.teammateBadge'); // op 2760 -> 2780, 360x48 @ (1320,320)
const SHARE_ASSET = missingAssetForSlot(SH1.placeholders[0]); // DEMO_SHARE_MODAL -> AST-MIS-UI-HUB
const HUB_ASSET = missingAssetForSlot(SH2.placeholders[0]); // DEMO_HUB01_CAPTURE -> AST-MIS-UI-HUB
const TWO_USER_ASSET = missingAssetForSlot(SH3.placeholders[0]); // DEMO_HUB_TWO_USER -> AST-MIS-UI-HUB
if (SHARE_ASSET !== 'AST-MIS-UI-HUB' || HUB_ASSET !== 'AST-MIS-UI-HUB' || TWO_USER_ASSET !== 'AST-MIS-UI-HUB') throw new Error('S08 placeholder slots no longer map to AST-MIS-UI-HUB; re-verify the evidence before rendering');
const S09_DOCK = shotObject('S09-SH01', 'obj.hubSharedCard'); // 420x260 starting at (620,560)

// ---------- Copy (canonical, verbatim) ----------
const [H1_BADGE, H1_COPY] = SH1.onScreenCopy.split(': '); // "Separate Team Action" : "Share to Organisation Hub"
const H2_COPY = SH2.onScreenCopy; // "Organisation Knowledge Hub"
const H3_COPY = SH3.onScreenCopy; // "Search • Review • Collaborate"
if (H1_COPY !== 'Share to Organisation Hub' || H2_COPY !== 'Organisation Knowledge Hub' || H3_COPY !== 'Search • Review • Collaborate') throw new Error('S08 copy changed; re-check bindings');
if (H1_BADGE !== QUALIFICATION_LABELS.separateTeamAction) throw new Error('S08-SH01 badge copy no longer matches the mandatory qualification');
const SUB1 = 'You choose what to share · nothing is published automatically';
const SUB2 = 'Answers appear here only when a member chooses to share them';
// C-06: role enforcement / cross-user visibility are source-verified only, so no access guarantee is stated.
const SUB3 = 'Within your organisation workspace · member access not yet runtime-verified';
// Silent-exhibition caption for S08-SH01..02 (06_Storyboard/REVCLYRA_SILENT_STORYBOARD.md, S08 row), verbatim.
const SILENT_CAPTION = 'Users intentionally publish helpful answers for workspace teammates.';

// ---------- Choreography windows (master frames) ----------
type Win = readonly [number, number];
const CLICK = CURSOR_OBJ.kf[2][0]; // 2514 (CUE-25)
const RELEASE = CURSOR_OBJ.kf[3][0]; // 2522
const DOCKED = DOCK_OBJ.kf[1][0]; // 2624 (CUE-26)
const W = {
  push1: [SHARE_OBJ.kf[0][0], CURSOR_OBJ.kf[1][0] - 2], // axialPush settles before the cursor arrives (static click)
  cursorIn: [CURSOR_OBJ.kf[0][0] - 4, CURSOR_OBJ.kf[0][0]],
  glide: [CURSOR_OBJ.kf[0][0], CURSOR_OBJ.kf[1][0]],
  click: [CLICK, RELEASE + 2],
  cursorOut: [RELEASE + 8, RELEASE + 14],
  modal: [RELEASE, RELEASE + 12], // conceptual share dialog opens after the click
  h1In: [SH1.masterStart + 6, SH1.masterStart + 24],
  h1Out: [SH1.masterEnd - 3, SH1.masterEnd + 5],
  sub1: [SEP_OBJ.kf[1][0], SEP_OBJ.kf[1][0] + 14],
  modalOut: [SH2.masterStart, SH2.masterStart + 10],
  sepOut: [SH2.masterStart, SH2.masterStart + 10],
  fullOut: [SH2.masterStart, SH2.masterStart + 14], // full answer content -> compact content
  compactIn: [DOCKED - 12, DOCKED + 2],
  pull2: [SH2.masterStart, SHELL_OBJ.kf[1][0] - 2], // axialPull ends before the Hub scan hold
  h2In: [SH2.masterStart + 8, SH2.masterStart + 24],
  h2Out: [SH2.masterEnd - 3, SH2.masterEnd + 5],
  sub2: [SHELL_OBJ.kf[1][0] - 6, SHELL_OBJ.kf[1][0] + 8],
  caption: [SHELL_OBJ.kf[1][0] + 2, SH2.masterEnd - 2], // silent only, during the Hub scan
  slotsOut: [SH3.masterStart, SH3.masterStart + 12],
  searchOut: [SH3.masterStart, SH3.masterStart + 10],
  links: [SH3.masterStart + 12, SH3.masterStart + 40],
  members: [SH3.masterStart + 20, SH3.masterStart + 44],
  push3: [SH3.masterStart, SH3.masterStart + 40],
  h3In: [SH3.masterStart + 8, SH3.masterStart + 24],
  sub3: [TEAM_OBJ.kf[1][0], TEAM_OBJ.kf[1][0] + 14],
  out8: [T08.masterRange[0], SH3.masterEnd - 4], // T-08: all but the shared card clear
  settle8: [T08.masterRange[0], SH3.masterEnd], // the shared card + camera settle to S09 entry geometry
} as const;
if (SH1.masterEnd - W.modal[1] < 54) throw new Error('S08-SH01 hold shorter than 54 f');
if (W.h2Out[0] - Math.max(W.pull2[1], SHELL_OBJ.kf[1][0], W.sub2[1]) < 75) throw new Error('S08-SH02 Hub scan shorter than 75 f');
if (W.out8[0] - Math.max(W.push3[1], W.members[1] + 2 * 4, W.sub3[1]) < 75) throw new Error('S08-SH03 hold shorter than 75 f');

// ---------- Geometry (world coordinates; camera = translate + scale about the origin) ----------
const SAFE = safeArea(VIDEO.width, VIDEO.height);
const dims = (d: string) => d.split('x').map(Number) as [number, number];
const [CARD_W, CARD_H] = dims(SHARE_OBJ.dim); // 1160 x 440
const CARD = { x: SHARE_OBJ.pos[0] - CARD_W / 2, y: SHARE_OBJ.pos[1] - CARD_H / 2, w: CARD_W, h: CARD_H }; // 380, 320
const [SLOT_W, SLOT_H] = dims(DOCK_OBJ.dim); // 480 x 320
const SLOT = { x: DOCK_OBJ.final.x as number - SLOT_W / 2, y: DOCK_OBJ.final.y as number - SLOT_H / 2, w: SLOT_W, h: SLOT_H }; // 380, 400
const [S9W, S9H] = dims(S09_DOCK.dim); // 420 x 260
const S9 = { x: (S09_DOCK.init.x as number) - S9W / 2, y: (S09_DOCK.init.y as number) - S9H / 2, w: S9W, h: S9H };
const [SHELL_W, SHELL_H] = dims(SHELL_OBJ.dim);
const SHELL = { x: SHELL_OBJ.pos[0] - SHELL_W / 2, y: SHELL_OBJ.pos[1] - SHELL_H / 2, w: SHELL_W, h: SHELL_H }; // 200, 260
const CARD_R = 28;
const DIALOG = { w: 720, h: 250 }; // conceptual share dialog (SHARE-01)
const CTA = { x: CARD.x + CARD.w - 36 - 210, y: CARD.y + CARD.h - 36 - 62, w: 210, h: 62 }; // world
const RIGHT_SLOTS = [
  { x: SLOT.x + SLOT.w + 40, y: SLOT.y, w: SHELL.x + SHELL.w - 32 - (SLOT.x + SLOT.w + 40), h: (SLOT.h - 20) / 2 },
  { x: SLOT.x + SLOT.w + 40, y: SLOT.y + (SLOT.h + 20) / 2, w: SHELL.x + SHELL.w - 32 - (SLOT.x + SLOT.w + 40), h: (SLOT.h - 20) / 2 },
];
const MEMBER_X = SLOT.x + SLOT.w + 240; // abstract member nodes
const MEMBER_Y = [SLOT.y + 50, SLOT.y + SLOT.h / 2, SLOT.y + SLOT.h - 50];
const MEMBER_R = 34;
const MEMBER_FILL = [SCALES.lavender['300'], SCALES.apricot['300'], SCALES.sky['300']];
const MEMBER_LINK = [SCALES.lavender['500'], SCALES.apricot['500'], SCALES.sky['500']]; // AST-GFX-010 path colours
const MEMBER_ROWS = [
  { title: 'Search', note: 'find answers members have shared' },
  { title: 'Review', note: 'open a shared answer and its sources' },
  { title: 'Collaborate', note: 'comments and reactions · not captured' },
];

// Camera framings: screen = s * world + t.
interface Framing { s: number; tx: number; ty: number }
const about = (s: number, px: number, py: number): Framing => ({ s, tx: px * (1 - s), ty: py * (1 - s) });
const F_ID = about(1, 0, 0);
const F1 = about(CAM1.scale![1], CAM1.pivot[0], CAM1.pivot[1]); // SH01 end: 1.1 about (960, 560)
const F2 = about(CAM2.scale![1], CAM2.pivot[0], CAM2.pivot[1]); // SH02 end: identity
const F3 = about(CAM3.scale![1], CAM3.pivot[0], CAM3.pivot[1]); // SH03 hold: 1.05 about (1100, 560)
const F9 = about(S09_CAM.scale![0], S09_CAM.pivot[0], S09_CAM.pivot[1]); // S09 entry: 1.05 about (960, 540)
const mixF = (a: Framing, b: Framing, t: number): Framing => ({ s: mix(a.s, b.s, t), tx: mix(a.tx, b.tx, t), ty: mix(a.ty, b.ty, t) });
const toScreen = (f: Framing, x: number, y: number) => ({ x: f.s * x + f.tx, y: f.s * y + f.ty });

// ---------- Helpers ----------
const win = (f: number, w: Win, e: EaseName = 'ease.entrance') => progress(f, w[0], w[1], e);
type Box = { x: number; y: number; w: number; h: number };
const lerpBox = (a: Box, b: Box, t: number): Box => ({ x: mix(a.x, b.x, t), y: mix(a.y, b.y, t), w: mix(a.w, b.w, t), h: mix(a.h, b.h, t) });
const Masked: React.FC<{ inT: number; outT?: number; children: React.ReactNode }> = ({ inT, outT = 0, children }) => (
  // px, not em: the wrapper inherits the 16 px body size, so em padding clipped the 88 px descenders.
  <div style={{ overflow: 'hidden', paddingTop: 8, paddingBottom: 28, marginTop: -8, marginBottom: -28 }}>
    <div style={{ transform: `translateY(${(1 - inT) * 100 - outT * 100}%)`, opacity: Math.min(inT, 1 - outT) }}>{children}</div>
  </div>
);
const Bar: React.FC<{ w: number | string; h?: number; tone?: string; style?: React.CSSProperties }> = ({ w, h = 18, tone = NEUTRAL.mistGray, style }) => (
  <div style={{ width: w, height: h, borderRadius: h / 2, background: tone, ...style }} />
);
/** Share glyph (AST-GFX-013 "share hub" geometry: one node linked to two). */
const ShareGlyph: React.FC<{ size: number; color: string }> = ({ size, color }) => (
  <svg width={size} height={size} viewBox="0 0 48 48">
    <line x1="17" y1="21" x2="31" y2="14" stroke={color} strokeWidth={3.5} />
    <line x1="17" y1="27" x2="31" y2="34" stroke={color} strokeWidth={3.5} />
    <circle cx="12" cy="24" r="6.5" fill={color} />
    <circle cx="36" cy="12" r="6.5" fill={color} />
    <circle cx="36" cy="36" r="6.5" fill={color} />
  </svg>
);
const SearchGlyph: React.FC<{ size: number; color: string }> = ({ size, color }) => (
  <svg width={size} height={size} viewBox="0 0 48 48">
    <circle cx="20" cy="20" r="13" fill="none" stroke={color} strokeWidth={3.5} />
    <line x1="30" y1="30" x2="42" y2="42" stroke={SCALES.lavender['500']} strokeWidth={4} strokeLinecap="round" />
  </svg>
);
/** Abstract organisation member (generic geometry: no portrait, initials or name). */
const MemberGlyph: React.FC<{ fill: string }> = ({ fill }) => (
  <svg width={MEMBER_R * 2} height={MEMBER_R * 2} viewBox="0 0 68 68">
    <circle cx="34" cy="34" r="33" fill={fill} />
    <circle cx="34" cy="27" r="9" fill={CORE.signatureInk} />
    <path d="M18 52 Q34 34 50 52" fill={CORE.signatureInk} />
  </svg>
);

// ---------- Scene ----------
export const Scene08KnowledgeHub: React.FC<{ scene: TimelineScene; mode?: AudioMode }> = ({ scene, mode = 'main' }) => {
  const m = useCurrentFrame() + scene.masterStart;

  // ----- Camera (blueprint scales/pivots; motion confined to windows so reads are static) -----
  let cam = mixF(F_ID, F1, win(m, W.push1, 'ease.transform'));
  if (m >= SH2.masterStart) cam = mixF(F1, F2, win(m, W.pull2, 'ease.transform'));
  if (m >= SH3.masterStart) cam = mixF(F2, F3, win(m, W.push3, 'ease.transform'));
  if (m >= T08.masterRange[0]) cam = mixF(F3, F9, win(m, W.settle8, 'ease.transform'));
  const identity = cam.s === 1 && cam.tx === 0 && cam.ty === 0;

  // ----- T-07: S07's warm light continues on the live environment edge (same formula as S07) -----
  const envState = environmentAt(m, VIDEO.width, VIDEO.height);
  const warmT = envState.activeTransition?.id === T07.id ? envState.t : 0;
  const edgeY = (1 - warmT) * VIDEO.height;

  // ----- Objects -----
  const share = evaluateObject(SHARE_OBJ, m); // op, dy
  const sep = evaluateObject(SEP_OBJ, m); // op
  const shell = evaluateObject(SHELL_OBJ, m); // op
  const team = evaluateObject(TEAM_OBJ, m); // op
  const dockT = progress(m, DOCK_OBJ.kf[0][0], DOCK_OBJ.kf[1][0], DOCK_OBJ.ease); // prim.objectDock timing
  const settle = win(m, W.settle8, 'ease.transform');
  const out8 = win(m, W.out8, 'ease.exit');
  const box = m < SH2.masterStart ? { ...CARD, y: CARD.y + share.dy } : m < T08.masterRange[0] ? lerpBox(CARD, SLOT, dockT) : lerpBox(SLOT, S9, settle);
  const fullOp = m < SH2.masterStart ? 1 : 1 - win(m, W.fullOut, 'ease.exit');
  const compactOp = win(m, W.compactIn);

  // Cursor (screen space, L09): blueprint start point, glides onto the Share control's screen position.
  const ctaTarget = toScreen(cam, CTA.x + 46, CTA.y + CTA.h / 2 - 4);
  const cursorStart = { x: CURSOR_OBJ.init.x as number, y: CURSOR_OBJ.init.y as number };
  const cur = cursorMove(m, { start: W.glide[0], end: W.glide[1], ease: CURSOR_OBJ.ease }, cursorStart, ctaTarget, 18);
  const clk = cursorClick(m, { start: W.click[0], end: W.click[1] });
  const cursorOp = win(m, W.cursorIn) * (1 - win(m, W.cursorOut, 'ease.exit'));
  const pressed = m >= CLICK; // the Share control stays selected after the user's click
  const ctaScale = m >= CLICK && m <= RELEASE + 2 ? clk.scale : 1;
  const modal = win(m, W.modal) * (1 - win(m, W.modalOut, 'ease.exit'));
  const sepOp = sep.op * (1 - win(m, W.sepOut, 'ease.exit'));

  const slotsOp = shell.op * (1 - win(m, W.slotsOut, 'ease.exit'));
  const searchOp = shell.op * (1 - win(m, W.searchOut, 'ease.exit'));
  const shellOp = shell.op * (1 - out8);
  const captionOpacity = mode === 'silent' ? win(m, [W.caption[0], W.caption[0] + 8]) * (1 - win(m, [W.caption[1] - 8, W.caption[1]], 'ease.exit')) : 0;

  return (
    <AbsoluteFill>
      {/* ===== T-07 continuation: warm edge light on the rising apricot environment ===== */}
      {warmT > 0 ? (
        <Layer id="L02_AmbientLighting">
          <div style={{ position: 'absolute', left: 0, top: edgeY - 180, width: VIDEO.width, height: 180, background: `linear-gradient(to bottom, transparent 0%, ${SCALES.apricot['300']} 100%)`, opacity: 0.16 * Math.min(1, warmT * 4) }} />
          <div style={{ position: 'absolute', left: 0, top: edgeY - 2, width: VIDEO.width, height: 4, background: SCALES.apricot['300'], opacity: 0.85 }} />
        </Layer>
      ) : null}

      {/* ===== World (camera) ===== */}
      <AbsoluteFill style={{ zIndex: layerZ('L05_ProductInterfaces'), transformOrigin: '0 0', transform: identity ? undefined : `translate(${cam.tx}px, ${cam.ty}px) scale(${cam.s})` }} data-camera={m < SH2.masterStart ? CAM1.id : m < SH3.masterStart ? CAM2.id : CAM3.id}>
        {/* ----- Conceptual Organisation Knowledge Hub shell (AST-MIS-UI-HUB missing) ----- */}
        {shellOp > 0 ? (
          <div style={{ position: 'absolute', left: SHELL.x, top: SHELL.y, width: SHELL.w, height: SHELL.h, opacity: shellOp, borderRadius: 30, background: NEUTRAL.offWhite, border: `1.5px solid ${SCALES.apricot['100']}`, boxShadow: SHADOWS.lightCardElevated }} data-placeholder-concept={HUB_ASSET}>
            <DisclosureTab assetId={HUB_ASSET} note={m >= SH3.masterStart ? 'HUB-01 · two-user flow not captured' : 'HUB-01 · conceptual view, not a capture'} style={{ position: 'absolute', left: 28, top: 26 }} />
            {/* search (documented capability; empty field) */}
            {searchOp > 0 ? (
              <div style={{ position: 'absolute', right: 32, top: 20, width: 400, height: 52, borderRadius: 26, background: NEUTRAL.white, border: `1.5px solid ${NEUTRAL.border}`, display: 'flex', alignItems: 'center', gap: 14, padding: '0 20px', boxSizing: 'border-box', opacity: searchOp / Math.max(shellOp, 1e-6) }}>
                <SearchGlyph size={30} color={CORE.signatureInk} />
                <Bar w={220} h={14} />
              </div>
            ) : null}
            <div style={{ position: 'absolute', left: 28, right: 28, top: 92, height: 1.5, background: SCALES.apricot['100'] }} />
            {/* categories rail (abstract: no invented category names) */}
            <div style={{ position: 'absolute', left: 28, top: 124, width: SLOT.x - SHELL.x - 56 }}>
              <Text role="technicalBadge" env={ENV} surface={NEUTRAL.offWhite} tone="secondary" style={{ fontSize: 18, letterSpacing: '0.06em', marginBottom: 18 }}>CATEGORIES</Text>
              {[0, 1, 2, 3].map((i) => <Bar key={i} w={[100, 84, 112, 72][i]} h={14} style={{ marginBottom: 22 }} />)}
            </div>
            {/* the shared-answer slot the card docks into (dashed, exact slot rect) */}
            <div style={{ position: 'absolute', left: SLOT.x - SHELL.x, top: SLOT.y - SHELL.y, width: SLOT.w, height: SLOT.h, borderRadius: 24, border: `2px dashed ${SCALES.apricot['300']}`, boxSizing: 'border-box' }} data-dock-slot="obj.hubSharedCard" />
            {/* other shared-answer slots: empty and labelled */}
            {slotsOp > 0 ? RIGHT_SLOTS.map((r, i) => (
              <div key={i} style={{ position: 'absolute', left: r.x - SHELL.x, top: r.y - SHELL.y, width: r.w, height: r.h, borderRadius: 22, border: `2px dashed ${NEUTRAL.border}`, background: NEUTRAL.white, boxSizing: 'border-box', padding: '22px 26px', opacity: slotsOp / Math.max(shellOp, 1e-6) }}>
                <Bar w="62%" h={16} tone={NEUTRAL.pearlGray} />
                <Bar w="44%" h={14} style={{ marginTop: 14 }} />
                <div style={{ position: 'absolute', left: 26, bottom: 18 }}>
                  <Text role="technicalBadge" env={ENV} surface={NEUTRAL.white} tone="secondary" style={{ fontSize: 18, letterSpacing: '0.02em' }}>Shared-answer slot · conceptual</Text>
                </div>
              </div>
            )) : null}
            {/* SH03: abstract organisation members (no identities) + AST-GFX-010 connection geometry */}
            {m >= W.links[0] ? (
              <>
                <svg width={SHELL.w} height={SHELL.h} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
                  {MEMBER_Y.map((y, i) => {
                    const x0 = SLOT.x + SLOT.w - SHELL.x;
                    const y0 = SLOT.y + SLOT.h / 2 - SHELL.y;
                    const x1 = MEMBER_X - MEMBER_R - SHELL.x;
                    const y1 = y - SHELL.y;
                    const d = `M${x0} ${y0} C${x0 + 90} ${y0} ${x1 - 110} ${y1} ${x1} ${y1}`;
                    const pr = pathReveal(m, { start: W.links[0] + i * 4, end: W.links[1] + i * 4, ease: 'ease.transform' }, 280);
                    return <path key={i} d={d} stroke={MEMBER_LINK[i]} strokeWidth={4} fill="none" strokeLinecap="round" strokeDasharray={pr.strokeDasharray} strokeDashoffset={pr.strokeDashoffset} />;
                  })}
                </svg>
                {MEMBER_Y.map((y, i) => {
                  const op = win(m, [W.members[0] + i * 4, W.members[1] + i * 4]);
                  return (
                    <div key={i} style={{ position: 'absolute', left: MEMBER_X - MEMBER_R - SHELL.x, top: y - MEMBER_R - SHELL.y, opacity: op, display: 'flex', alignItems: 'center', gap: 22, transform: `translateX(${(1 - op) * 16}px)` }} data-member="abstract">
                      <MemberGlyph fill={MEMBER_FILL[i]} />
                      <div>
                        <Text role="uiCardHeading" env={ENV} surface={NEUTRAL.offWhite} weight={700} style={{ fontSize: 34, lineHeight: 1.1 }}>{MEMBER_ROWS[i].title}</Text>
                        <Text role="technicalBadge" env={ENV} surface={NEUTRAL.offWhite} tone="secondary" style={{ fontSize: 19, letterSpacing: '0.01em', marginTop: 4, whiteSpace: 'nowrap' }}>{MEMBER_ROWS[i].note}</Text>
                      </div>
                    </div>
                  );
                })}
              </>
            ) : null}
            {/* team-access qualification (obj.s08.teammateBadge): information styling, no isolation guarantee */}
            {team.op > 0 ? (
              <div style={{ position: 'absolute', right: 32, top: 22, opacity: team.op, display: 'flex', alignItems: 'center', gap: 10, padding: '10px 20px', borderRadius: 26, background: UI.informationCardBg, border: `1.5px solid ${SCALES.sky['300']}` }} data-qualification="teamAccess">
                <Text role="technicalBadge" env={ENV} surface={UI.informationCardBg} color={UI.informationCardFg} style={{ fontSize: 19, letterSpacing: '0.02em', whiteSpace: 'nowrap', fontWeight: 600 }}>Members of your organisation</Text>
              </div>
            ) : null}
          </div>
        ) : null}

        {/* ----- The answer card: rises (T-07), is shared (SH01), docks (SH02), carries into S09 (T-08) ----- */}
        {share.op > 0 ? (
          <div style={{ position: 'absolute', left: box.x, top: box.y, width: box.w, height: box.h, opacity: share.op, borderRadius: mix(CARD_R, 24, Math.min(1, dockT)), background: NEUTRAL.white, border: `1.5px solid ${pressed ? SCALES.apricot['300'] : NEUTRAL.border}`, boxShadow: `${SHADOWS.lightCardHero}${pressed ? `, 0 0 0 ${3 * Math.min(1, (m - CLICK) / 6)}px ${SCALES.apricot['100']}` : ''}`, overflow: 'hidden' }} data-object="obj.hubSharedCard">
            {/* full answer content (SH01) */}
            {fullOp > 0 ? (
              <div style={{ position: 'absolute', left: 0, top: 0, width: CARD.w, height: CARD.h, opacity: fullOp, transformOrigin: '0 0', transform: box.w < CARD.w ? `scale(${box.w / CARD.w})` : undefined }}>
                <div style={{ position: 'absolute', left: 36, top: 30 }}><ScholarChip /></div>
                <DisclosureTab assetId={EV.a01.id} note="answer not captured · abstract lines" style={{ position: 'absolute', right: 36, top: 34 }} />
                <div style={{ position: 'absolute', left: 36, top: 118, width: CARD.w - 72 }}>
                  {['94%', '88%', '91%', '62%'].map((w, i) => <Bar key={i} w={w} style={{ marginBottom: 20 }} />)}
                </div>
                <div style={{ position: 'absolute', left: 36, top: 272, display: 'flex', gap: 14 }}>
                  {[EV.cite01, EV.cite02].map((c) => (
                    <div key={c.id} style={{ padding: '8px 16px', borderRadius: 14, border: `1.5px dashed ${NEUTRAL.border}`, background: NEUTRAL.offWhite }} data-evidence={c.id}>
                      <Text role="technicalBadge" env={ENV} surface={NEUTRAL.offWhite} tone="secondary" style={{ fontSize: 18, letterSpacing: '0.01em', whiteSpace: 'nowrap' }}>{`${c.id} · ${c.note}`}</Text>
                    </div>
                  ))}
                </div>
                <div style={{ position: 'absolute', left: 36, right: 36, top: CARD.h - 122, height: 1.5, background: NEUTRAL.pearlGray }} />
                <div style={{ position: 'absolute', left: 36, top: CARD.h - 36 - 50 }}>
                  <Text role="technicalBadge" env={ENV} surface={NEUTRAL.white} tone="secondary" style={{ fontSize: 20, letterSpacing: '0.02em' }}>Sharing is optional · it happens only when you choose Share</Text>
                </div>
                {/* Share control (documented ShareModal entry point) */}
                <div style={{ position: 'absolute', left: CTA.x - CARD.x, top: CTA.y - CARD.y, width: CTA.w, height: CTA.h, borderRadius: 31, background: pressed ? SCALES.apricot['500'] : SCALES.apricot['300'], display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, transform: `scale(${ctaScale})`, boxShadow: pressed ? `0 0 0 4px ${SCALES.apricot['100']}` : undefined }} data-control="share">
                  <ShareGlyph size={30} color={CORE.signatureInk} />
                  <Text role="uiCardHeading" env={ENV} surface={pressed ? SCALES.apricot['500'] : SCALES.apricot['300']} color={CORE.signatureInk} weight={700} style={{ fontSize: 28, lineHeight: 1 }}>Share</Text>
                </div>
              </div>
            ) : null}
            {/* compact shared-card content (SH02–T-08): fits both the 480x320 slot and S09's 420x260 */}
            {compactOp > 0 ? (
              <div style={{ position: 'absolute', left: 0, top: 0, width: box.w, height: box.h, opacity: compactOp, padding: 26, boxSizing: 'border-box' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <ShareGlyph size={30} color={SCALES.apricot['700']} />
                  <Text role="uiCardHeading" env={ENV} surface={NEUTRAL.white} weight={700} style={{ fontSize: 28, lineHeight: 1.1 }}>Shared answer</Text>
                </div>
                <div style={{ marginTop: 22 }}>
                  {['92%', '80%', '58%'].map((w, i) => <Bar key={i} w={w} h={14} style={{ marginBottom: 14 }} />)}
                </div>
                <QualificationBadge kind="separateTeamAction" style={{ position: 'absolute', left: 26, bottom: 24, fontSize: 18, padding: '6px 16px' }} />
              </div>
            ) : null}
          </div>
        ) : null}

        {/* ----- Conceptual share dialog (SHARE-01): opens after the click; never submitted on screen ----- */}
        {modal > 0 ? (
          <div style={{ position: 'absolute', left: CARD.x + CARD.w - 36 - DIALOG.w, top: CTA.y - 8 - DIALOG.h + (1 - modal) * 18, width: DIALOG.w, height: DIALOG.h, opacity: modal, borderRadius: 24, background: NEUTRAL.white, border: `1.5px solid ${SCALES.apricot['300']}`, boxShadow: SHADOWS.lightCardHero, padding: 28, boxSizing: 'border-box' }} data-placeholder-concept={SHARE_ASSET}>
            <Text role="uiCardHeading" env={ENV} surface={NEUTRAL.white} weight={700} style={{ fontSize: 30 }}>Share to Organisation Hub</Text>
            <Text role="technicalBadge" env={ENV} surface={NEUTRAL.white} tone="secondary" style={{ fontSize: 18, letterSpacing: '0.04em', marginTop: 20, marginBottom: 8 }}>CATEGORY · CHOSEN BY YOU</Text>
            <div style={{ width: 340, height: 50, borderRadius: 14, border: `1.5px dashed ${NEUTRAL.border}`, display: 'flex', alignItems: 'center', padding: '0 18px', boxSizing: 'border-box' }}>
              <Bar w={180} h={14} />
            </div>
            <div style={{ position: 'absolute', left: 28, bottom: 24 }}>
              <DisclosureTab assetId="SHARE-01" note="not captured" />
            </div>
            <div style={{ position: 'absolute', right: 28, top: 104, padding: '10px 22px', borderRadius: 24, border: `2px solid ${CORE.signatureInk}` }}>
              <Text role="uiCardHeading" env={ENV} surface={NEUTRAL.white} weight={700} style={{ fontSize: 24, lineHeight: 1 }}>Confirm share</Text>
            </div>
          </div>
        ) : null}
      </AbsoluteFill>

      {/* ===== Screen-space typography ===== */}
      <Layer id="L07_Headlines">
        <Headline inT={win(m, W.h1In)} outT={win(m, W.h1Out, 'ease.exit')} visible={m >= W.h1In[0] - 1 && m <= W.h1Out[1]} text={H1_COPY} />
        <Headline inT={win(m, W.h2In)} outT={win(m, W.h2Out, 'ease.exit')} visible={m >= W.h2In[0] - 1 && m <= W.h2Out[1]} text={H2_COPY} />
        <Headline inT={win(m, W.h3In)} outT={out8} visible={m >= W.h3In[0] - 1} text={H3_COPY} />
        <SubLine op={win(m, W.sub1) * (1 - win(m, W.h1Out, 'ease.exit'))} text={SUB1} />
        <SubLine op={win(m, W.sub2) * (1 - win(m, W.h2Out, 'ease.exit'))} text={SUB2} />
        <SubLine op={win(m, W.sub3) * (1 - out8)} text={SUB3} />
      </Layer>
      {sepOp > 0 ? (
        <Layer id="L08_SupportingText">
          <div style={{ position: 'absolute', left: SAFE.left, top: SEP_OBJ.pos[1] - 22, opacity: sepOp }} data-qualification="separateTeamAction">
            <QualificationBadge kind="separateTeamAction" style={{ fontSize: 22, padding: '9px 22px' }} />
          </div>
        </Layer>
      ) : null}

      {cursorOp > 0 ? <CursorLayer x={cur.x} y={cur.y} pressScale={clk.scale} ringRadius={clk.ringRadius} ringOpacity={clk.ringOpacity * cursorOp} /> : null}
      {captionOpacity > 0 ? <ExhibitionCaption env={ENV} text={SILENT_CAPTION} opacity={captionOpacity} separated /> : null}
    </AbsoluteFill>
  );
};

const Headline: React.FC<{ inT: number; outT: number; visible: boolean; text: string }> = ({ inT, outT, visible, text }) =>
  visible && outT < 1 ? (
    <div style={{ position: 'absolute', left: SAFE.left, top: SAFE.top + 24 }}>
      <Masked inT={inT} outT={outT}>
        <Text role="heroHeadline" env={ENV} weight={800} style={{ fontSize: 88, lineHeight: 1, letterSpacing: '-0.035em', whiteSpace: 'nowrap' }}>{text}</Text>
      </Masked>
    </div>
  ) : null;

const SubLine: React.FC<{ op: number; text: string }> = ({ op, text }) =>
  op > 0 ? (
    <div style={{ position: 'absolute', left: SAFE.left + 4, top: SAFE.top + 24 + 104, opacity: op }}>
      <Text role="technicalBadge" env={ENV} tone="secondary" style={{ fontSize: 22, letterSpacing: '0.02em', whiteSpace: 'nowrap', fontFamily: FONT_STACKS.mono }}>{text}</Text>
    </div>
  ) : null;

/** T-08 hand-off for S09: obj.hubSharedCard rests at S09's entry rect under S09's entry camera at f2909. */
export const S08_HUB_CARD_HANDOFF = { worldRect: S9, camera: F9, t07: T07.masterRange, t08: T08.masterRange } as const;
