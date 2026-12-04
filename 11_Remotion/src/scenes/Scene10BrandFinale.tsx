// S10 — The Clarity Moment (Act VI, master 3150–3599, local 0–449). Phase 12 internal implementation, V1.
//
// Concept — the film resolves: a quiet statement, one line that becomes the horizon, and the name.
//   SH01 (3150–3299) T-09 completes: S10 opens on the same fully cleared off-white clarity state S09 ends on.
//                    "Complex knowledge." (quiet ink) then "A clearer perspective." (full ink) over a spectrum
//                    hairline. Paired read static f3231–3284; statement clears by f3298.
//   SH02 (3300–3449) The hairline descends and bends into the horizon arc (AST-GFX-012 geometry); the replaceable
//                    logo slot opens (LogoSlot: disclosed TEMPORARY display type — official AST-MIS-LOGO-01/03
//                    missing; no monogram is drawn); "RevClyra" reveals; the tagline and the lime inner arc settle
//                    by f3428 (prim.brandReveal order: slot -> wordmark -> tagline).
//   SH03 (3450–3599) prim.finalHold: the composition is a constant — 150 identical frames. No end card.
//
// Pure function of the master frame. Deviations: 13_Quality_Assurance/REVCLYRA_S10_QUALITY_REPORT.md.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import type { AudioMode } from '../components/AudioTrackLayer';
import { EnvironmentPaint } from '../components/BackgroundStage';
import { LogoSlot } from '../components/LogoSlot';
import { Layer } from '../components/SceneContainer';
import { Text } from '../components/Typography';
import { getBlueprintShot, getTransition, type EaseName } from '../data/blueprint';
import { DEFAULT_RENDER_MODE, type RenderMode } from '../data/renderConfig';
import { SCALES, type EnvironmentName } from '../data/theme';
import { SHOTS, VIDEO, type TimelineScene } from '../data/timeline';
import { mix, progress } from '../motion/easing';
import { evaluateObject } from '../motion/evaluateObject';
import { brandReveal, finalHold, pathReveal } from '../motion/primitives';
import { assetForSlot } from './placeholderSlots';
import { S09_T09_HANDOFF } from './Scene09Understanding';

const ENV: EnvironmentName = 'offWhiteClarity';
if (S09_T09_HANDOFF.clearedEnv !== ENV) throw new Error('S09 no longer clears into the S10 environment');

// ---------- Canonical anchors ----------
const shot = (id: string) => {
  const s = SHOTS.find((x) => x.shotId === id);
  if (!s) throw new Error(`Unknown shot ${id}`);
  return s;
};
const SH1 = shot('S10-SH01');
const SH2 = shot('S10-SH02');
const SH3 = shot('S10-SH03');
const T09 = getTransition('T-09');
const shotObject = (shotId: string, id: string) => {
  const o = getBlueprintShot(shotId).objects.find((x) => x.id === id);
  if (!o) throw new Error(`${shotId} has no ${id}`);
  return o;
};
const LINE1 = shotObject('S10-SH01', 'obj.s10.closeLine1'); // op/dy 3168 -> 3188, hold to 3284, out 3298
const LINE2 = shotObject('S10-SH01', 'obj.s10.closeLine2'); // op/dy 3210 -> 3230, hold to 3284, out 3298
const MONO = shotObject('S10-SH02', 'obj.s10.rcMonogram'); // 3310 -> 3348 (drives the logo SLOT, not a monogram)
const WORD = shotObject('S10-SH02', 'obj.s10.wordmarkPlaceholder'); // op/dx 3342 -> 3376
const TAG = shotObject('S10-SH02', 'obj.s10.taglineAndArc'); // op/arcDash 3380 -> 3428
const HOLD = { start: SH3.masterStart, end: SH3.masterEnd }; // 3450..3599
const LOGO_ASSET = assetForSlot(SH2.placeholders[0]) ?? 'AST-MIS-LOGO-01';
// Light finale (DEC-10): light lockup + isolated wordmark masters. AST-MIS-LOGO-02 is the dark-background variant.
const LOGO_DEPENDENCIES = [LOGO_ASSET, 'AST-MIS-LOGO-03'];

// ---------- Copy (canonical, verbatim) ----------
const [CLOSE1, CLOSE2] = [SH1.onScreenCopy.slice(0, SH1.onScreenCopy.indexOf('.') + 1), SH1.onScreenCopy.slice(SH1.onScreenCopy.indexOf('.') + 2)];
const [NAME, TAGLINE] = SH2.onScreenCopy.split(' — ');
if (CLOSE1 !== 'Complex knowledge.' || CLOSE2 !== 'A clearer perspective.') throw new Error('S10-SH01 copy changed; re-check bindings');
if (NAME !== 'RevClyra' || TAGLINE !== 'Revenue intelligence, made clear.' || SH3.onScreenCopy !== SH2.onScreenCopy) throw new Error('S10 brand copy changed; the product name and tagline must stay verbatim');

// ---------- Choreography windows (master frames) ----------
type Win = readonly [number, number];
const W = {
  // Phase 14 RC-P2-01: the spectrum hairline (the horizon arc's continuation) now draws outward from the centre from
  // f3152 over 30 f (prim.pathReveal spec 20-30 f; the previous 18 f was below it), settled before line 1 lands
  // (f3188), so the S09->S10 clearing keeps a quiet horizon instead of ~1.2 s of uniform off-white. Zero length at
  // f3150, so the T-09 seam stays pixel-identical. Was [3212, 3230].
  hair: [SH1.masterStart + 2, SH1.masterStart + 32],
  bend: [SH2.masterStart, MONO.kf[1][0] - 8], // hairline descends and bends into the horizon arc
  tracking: [WORD.kf[0][0], WORD.kf[1][0]],
  lockScale: [MONO.kf[0][0], TAG.kf[1][0]], // controlled 0.97 -> 1 settle of the whole lockup
} as const;
const SETTLED = TAG.kf[1][0]; // 3428: last keyframe of any S10 animation
if (SETTLED >= HOLD.start) throw new Error('S10 animation must settle before the final hold');
if (W.hair[1] > LINE2.kf[0][0]) throw new Error('S10 hairline must be static before line 2 reveals');
if (LINE1.kf[2][0] - LINE2.kf[1][0] < 54) throw new Error('S10-SH01 paired read shorter than 54 f');
const win = (f: number, w: Win, e: EaseName = 'ease.entrance') => progress(f, w[0], w[1], e);

// ---------- Geometry ----------
const CX = VIDEO.width / 2;
const SLOT = { w: 1240, h: 250, cy: 420 }; // replaceable logo slot; width matches its disclosure tab so the lockup stays centred
const NAME_PX = 188;
const TAG_Y = 660; // tagline centre
const TAG_PX = 54;
const LINE_PX = [120, 116];
const HAIR = { y: 688, half: 200 }; // SH01 hairline under "A clearer perspective." (below the "p" descender)
const ARC = { y: 800, half: 350, apexY: 740 }; // final outer arc: ends (610|1310, 800), apex 740
const INNER = { y: 812, half: 250, apexY: 772 }; // lime inner arc (drawn with the tagline)

/** Quadratic arc split at its apex into two halves (drawn outward from the centre). */
const halves = (cx: number, y: number, half: number, apexY: number) => {
  const c = 2 * apexY - y; // control y so that the curve's midpoint is the apex
  return [
    `M${cx} ${apexY} Q${cx - half / 2} ${(y + c) / 2} ${cx - half} ${y}`,
    `M${cx} ${apexY} Q${cx + half / 2} ${(y + c) / 2} ${cx + half} ${y}`,
  ];
};

const Masked: React.FC<{ inT: number; pad: number; children: React.ReactNode }> = ({ inT, pad, children }) => (
  // px padding: em padding would resolve against the inherited 16 px and clip descenders (S06/S07 finding).
  <div style={{ overflow: 'hidden', paddingTop: pad * 0.4, paddingBottom: pad, marginTop: -pad * 0.4, marginBottom: -pad }}>
    <div style={{ transform: inT < 1 ? `translateY(${(1 - inT) * 100}%)` : undefined }}>{children}</div>
  </div>
);

// ---------- Scene ----------
export const Scene10BrandFinale: React.FC<{ scene: TimelineScene; mode?: AudioMode; renderMode?: RenderMode }> = ({ scene, mode: _mode = 'main', renderMode = DEFAULT_RENDER_MODE }) => {
  const m = useCurrentFrame() + scene.masterStart;
  if (m >= HOLD.start) finalHold(m, HOLD); // guard: the hold window renders the constant settled state below
  const f = Math.min(m, SETTLED); // every animated value is evaluated at <= f3428, so f3429..3599 are identical

  // ----- SH01 statement -----
  const l1 = evaluateObject(LINE1, f);
  const l2 = evaluateObject(LINE2, f);
  const in1 = win(f, [LINE1.kf[0][0], LINE1.kf[1][0]]);
  const in2 = win(f, [LINE2.kf[0][0], LINE2.kf[1][0]]);
  const hairDraw = pathReveal(f, { start: W.hair[0], end: W.hair[1], ease: 'ease.entrance' }, 400);

  // ----- Hairline -> horizon arc (one object) -----
  const bend = win(f, W.bend, 'ease.transform');
  const y = mix(HAIR.y, ARC.y, bend);
  const half = mix(HAIR.half, ARC.half, bend);
  const apexY = mix(HAIR.y, ARC.apexY, bend);
  const outer = halves(CX, y, half, apexY);
  const inner = halves(CX, INNER.y, INNER.half, INNER.apexY);

  // ----- SH02 brand reveal (prim.brandReveal order, bound to the blueprint keyframes) -----
  const order = brandReveal(f, { start: MONO.kf[0][0], end: SETTLED });
  const slot = evaluateObject(MONO, f); // op, scale: the logo SLOT (boundary + disclosure) opens
  const word = evaluateObject(WORD, f); // op, dx
  const tag = evaluateObject(TAG, f); // op, arcDash
  const wordMask = win(f, [WORD.kf[0][0], WORD.kf[1][0]], 'ease.transform');
  const tracking = mix(0.02, -0.04, win(f, W.tracking, 'ease.transform'));
  const lockScale = mix(0.97, 1, win(f, W.lockScale, 'ease.transform'));
  const INNER_LEN = 300; // each half of the lime arc is < 300 px long
  const innerDraw = { strokeDasharray: INNER_LEN, strokeDashoffset: INNER_LEN * tag.arcDash }; // blueprint arcDash 1 -> 0
  const tagDy = (1 - tag.op) * 16;
  if (order.tagline > 0 && order.wordmark < order.tagline) throw new Error('brandReveal order violated');

  const paintBase = m <= T09.masterRange[1]; // complete T-09 visually: S09 already cleared to this environment
  const lockupVisible = slot.op > 0;

  return (
    <AbsoluteFill>
      {paintBase ? (
        <Layer id="L01_Background">
          <EnvironmentPaint env={ENV} />
        </Layer>
      ) : null}

      {/* ===== SH01 closing statement ===== */}
      {l1.op > 0 || l2.op > 0 ? (
        <Layer id="L07_Headlines">
          <div style={{ position: 'absolute', left: 0, width: VIDEO.width, top: LINE1.pos[1] - LINE_PX[0] / 2, textAlign: 'center', opacity: l1.op < 1 ? l1.op : undefined, transform: l1.dy !== 0 ? `translateY(${l1.dy}px)` : undefined }} data-object="obj.s10.closeLine1">
            <Masked inT={in1} pad={34}>
              <Text role="heroHeadline" env={ENV} tone="secondary" weight={700} style={{ fontSize: LINE_PX[0], lineHeight: 1, letterSpacing: '-0.035em', whiteSpace: 'nowrap' }}>{CLOSE1}</Text>
            </Masked>
          </div>
          <div style={{ position: 'absolute', left: 0, width: VIDEO.width, top: LINE2.pos[1] - LINE_PX[1] / 2, textAlign: 'center', opacity: l2.op < 1 ? l2.op : undefined, transform: l2.dy !== 0 ? `translateY(${l2.dy}px)` : undefined }} data-object="obj.s10.closeLine2">
            <Masked inT={in2} pad={34}>
              <Text role="heroHeadline" env={ENV} weight={800} style={{ fontSize: LINE_PX[1], lineHeight: 1, letterSpacing: '-0.04em', whiteSpace: 'nowrap' }}>{CLOSE2}</Text>
            </Masked>
          </div>
        </Layer>
      ) : null}

      {/* ===== Hairline -> horizon arc (+ lime inner arc with the tagline) ===== */}
      {f >= W.hair[0] ? (
        <Layer id="L03_EnvironmentalGraphics">
          <svg width={VIDEO.width} height={VIDEO.height} style={{ position: 'absolute', left: 0, top: 0 }} data-object="obj.s10.horizonArc">
            <defs>
              <linearGradient id="s10-spectrum" gradientUnits="userSpaceOnUse" x1={CX - ARC.half} y1="0" x2={CX + ARC.half} y2="0">
                <stop offset="0%" stopColor={SCALES.apricot['300']} />
                <stop offset="50%" stopColor={SCALES.apricot['500']} />
                <stop offset="100%" stopColor={SCALES.apricot['300']} />
              </linearGradient>
            </defs>
            {outer.map((d, i) => (
              <path key={i} d={d} fill="none" stroke="url(#s10-spectrum)" strokeWidth={mix(6, 9, bend)} strokeLinecap="round" strokeDasharray={hairDraw.strokeDasharray} strokeDashoffset={hairDraw.strokeDashoffset} />
            ))}
            {tag.op > 0 ? inner.map((d, i) => (
              <path key={`i${i}`} d={d} fill="none" stroke={SCALES.apricot['300']} strokeWidth={6} strokeLinecap="round" strokeDasharray={innerDraw.strokeDasharray} strokeDashoffset={innerDraw.strokeDashoffset} />
            )) : null}
          </svg>
        </Layer>
      ) : null}

      {/* ===== SH02–SH03 lockup: replaceable logo slot (temporary display type) + tagline ===== */}
      {lockupVisible ? (
        <Layer id="L11_BrandOverlays">
          <div style={{ position: 'absolute', left: 0, top: 0, width: VIDEO.width, height: VIDEO.height, transformOrigin: `${CX}px ${(SLOT.cy + TAG_Y) / 2}px`, transform: lockScale !== 1 ? `scale(${lockScale})` : undefined }}>
            <div style={{ position: 'absolute', left: CX - SLOT.w / 2, top: SLOT.cy - SLOT.h / 2, opacity: slot.op < 1 ? slot.op : undefined, transformOrigin: 'center', transform: slot.scale !== 1 ? `scale(${slot.scale})` : undefined }} data-object="obj.s10.logoSlot">
              <LogoSlot assetIds={LOGO_DEPENDENCIES} width={SLOT.w} height={SLOT.h} renderMode={renderMode}>
                {word.op > 0 ? (
                  <div style={{ opacity: word.op < 1 ? word.op : undefined, transform: word.dx !== 0 ? `translateX(${word.dx}px)` : undefined, clipPath: wordMask < 1 ? `inset(-20% ${(1 - wordMask) * 100}% -40% 0)` : undefined }} data-object="obj.s10.wordmarkPlaceholder">
                    <Text role="heroHeadline" env={ENV} weight={800} style={{ fontSize: NAME_PX, lineHeight: 1.02, letterSpacing: `${tracking}em`, whiteSpace: 'nowrap' }}>{NAME}</Text>
                  </div>
                ) : null}
              </LogoSlot>
            </div>
            {tag.op > 0 ? (
              <div style={{ position: 'absolute', left: 0, width: VIDEO.width, top: TAG_Y - TAG_PX * 0.6 + tagDy, textAlign: 'center', opacity: tag.op < 1 ? tag.op : undefined }} data-object="obj.s10.tagline">
                <Text role="heroHeadline" env={ENV} weight={700} style={{ fontSize: TAG_PX, lineHeight: 1.2, letterSpacing: '-0.02em', whiteSpace: 'nowrap' }}>{TAGLINE}</Text>
              </div>
            ) : null}
          </div>
        </Layer>
      ) : null}
    </AbsoluteFill>
  );
};