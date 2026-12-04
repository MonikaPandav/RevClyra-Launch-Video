// S01 — The Complexity (Act I, master 0–359). Phase 12 internal implementation, VERSION 2.
//
// V2 concept — one transformation per shot, three distinct compositions:
//   SH01 (0–119)   Brand-colour hook: f0 is full-frame Signature Lavender, collapsing into a bleeding
//                  editorial band behind oversized type; "Fragmented knowledge." assembles from
//                  scattered baselines; a 4-colour domain underline assembles from fragments.
//   SH02 (120–239) Immersive document field: foreground close-up + mid-ground pair + blurred domain
//                  cards in depth, each plane on its own parallax; headline moves to lower-left.
//   SH03 (240–359) Centred convergence: blurred domain cards come forward and morph into four large
//                  domain tiles; after the read they shear into 45 deg bands (parallel to the T-01
//                  seam) and flow into the incoming lavender wipe, which owns the hand-off.
//
// Pure function of the master frame. Canonical anchors: timeline shot bounds, blueprint keyframes and
// cameras, T-01 range. Deviations are documented in 13_Quality_Assurance/REVCLYRA_S01_QUALITY_REPORT.md.
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import type { AudioMode } from '../components/AudioTrackLayer';
import { CameraRig } from '../components/CameraRig';
import { ExhibitionCaption } from '../components/ExhibitionCaption';
import { ModuleCard, MODULE_CARD_NATIVE, type BrimDomain } from '../components/ModuleCard';
import { Layer } from '../components/SceneContainer';
import { SvgAsset } from '../components/SvgAsset';
import { Text } from '../components/Typography';
import { getBlueprintObject, getBlueprintShot, getTransition, layerZ, type EaseName } from '../data/blueprint';
import { assertReadable, BRIM_DOMAINS, CORE, SCALES, SHADOWS, type EnvironmentName } from '../data/theme';
import { SHOTS, type TimelineScene } from '../data/timeline';
import { FONT_STACKS, RADII, SPACING } from '../data/typography';
import { mix, progress } from '../motion/easing';
import { evaluateObject } from '../motion/evaluateObject';
import { diagonalWipe } from '../motion/primitives';

const ENV: EnvironmentName = 'offWhiteClarity';
const DOMAINS: BrimDomain[] = ['SOM', 'CC', 'CI', 'FI-CA'];
const INK = CORE.signatureInk;

// ---------- Canonical anchors ----------
const shot = (id: string) => {
  const s = SHOTS.find((x) => x.shotId === id);
  if (!s) throw new Error(`Unknown shot ${id}`);
  return s;
};
const SH1 = shot('S01-SH01');
const SH2 = shot('S01-SH02');
const SH3 = shot('S01-SH03');
const T01 = getTransition('T-01');
const HERO = getBlueprintObject('obj.s01.heroHeadline'); // 12 -> 32
const PROB = getBlueprintObject('obj.s01.probHeadline'); // 124 -> 142
const CLARITY = getBlueprintObject('obj.s01.clarityHeadline'); // 245 -> 262
const DOC_A = getBlueprintObject('obj.s01.docStackA'); // 130 -> 152
const DOC_B = getBlueprintObject('obj.s01.docStackB'); // 136 -> 158
const T01_START = T01.masterRange[0];
/** First keyframe at which an object is fully visible (e.g. hero settles at f32). */
const settledAt = (o: typeof HERO) => {
  const k = o.kf.find(([, p]) => p.op === 1);
  if (!k) throw new Error(`${o.id} never settles`);
  return k[0];
};
const HERO_SETTLED = settledAt(HERO); // 32
const CLARITY_SETTLED = settledAt(CLARITY); // 262
// Reading hold for the clarity statement per S01 spec ("45 f (1.5s) headline read [f262..307]").
const CLARITY_HOLD_END = CLARITY_SETTLED + 45;

// ---------- Choreography windows (relative to the anchors) ----------
type Win = readonly [number, number];
const W = {
  bandCollapse: [SH1.masterStart + 1, SH1.masterStart + 26],
  fragmentSettle: [HERO.kf[0][0], HERO_SETTLED + 4], // 12 -> 36
  underline: [HERO_SETTLED - 2, HERO_SETTLED + 18], // 30 -> 50 (iteration-1 fix: was anchored to f119)
  sh1Exit: [SH2.masterStart - 18, SH2.masterStart + 2],
  fgIn: [SH2.masterStart + 6, SH2.masterStart + 40],
  bgIn: [SH2.masterStart + 2, SH2.masterStart + 30],
  parallax: [SH2.masterStart, SH2.masterEnd],
  probExit: [CLARITY.kf[0][0] - 17, CLARITY.kf[0][0] - 3],
  fgExit: [SH3.masterStart - 4, SH3.masterStart + 18],
  docsAbsorb: [SH3.masterStart - 2, SH3.masterStart + 26],
  tileMorph: [SH3.masterStart + 2, SH3.masterStart + 34],
  // Exit only after the canonical read [262..307]; the shear starts once the statement is clearing.
  clarityExit: [CLARITY_HOLD_END + 1, CLARITY_HOLD_END + 13],
  labelsOut: [CLARITY_HOLD_END + 1, CLARITY_HOLD_END + 11],
  shear: [CLARITY_HOLD_END + 8, T01_START],
  flow: [T01_START, SH3.masterEnd - 2],
  ambientFade: [T01_START - 6, SH3.masterEnd - 3],
  caption: [DOC_A.kf[0][0], SH3.masterStart - 10],
} as const satisfies Record<string, Win>;

// ---------- Copy (canonical on-screen copy; editorial line splits verified) ----------
const lines = (shotId: string, breakAfterWords: number[]): string[] => {
  const copy = shot(shotId).onScreenCopy;
  const words = copy.split(' ');
  const out: string[] = [];
  let start = 0;
  for (const b of [...breakAfterWords, words.length]) { out.push(words.slice(start, b).join(' ')); start = b; }
  if (out.join(' ') !== copy) throw new Error(`Line split altered copy of ${shotId}`);
  return out;
};
const HERO_LINES = lines('S01-SH01', [2]); // Complex billing. / Fragmented knowledge.
const PROB_LINES = lines('S01-SH02', [1]); // Scattered / SAP BRIM docs.
const CLARITY_LINE = lines('S01-SH03', [])[0]; // Teams need specialist clarity.

// Conceptual knowledge categories from approved narration V2-VO-02 (no SAP titles or contents).
const DOC_LABELS = { A: 'Technical manuals', B: 'Configuration guides', FG: 'Team documentation' } as const;
// Silent-exhibition caption for S01-SH02 (06_Storyboard/REVCLYRA_SILENT_STORYBOARD.md).
const SILENT_CAPTION = 'Dense technical manuals and config guides obscure clear answers.';

// ---------- Layout ----------
const LEFT = SPACING.safeMarginsPx.horizontal;
// SH01 oversized editorial type (deliberately above the 84–96 px token scale; deviation D8).
const HERO_TYPE = { line1: 176, line2: 128 } as const;
const BAND = { left: 0, top: 276, right: 1640, bottom: 516 } as const; // bleeds off the left edge
const HERO_LINE1_TOP = 308;
const HERO_LINE2_TOP = 546;
const UNDERLINE = { top: 708, h: 16, gap: 14, width: 1290 } as const;
// SH02 headline lower-left.
const PROB_TYPE = 112;
const PROB_TOP = 600;
// SH03 centred statement + tile row.
const CLARITY_TYPE = 104;
const CLARITY_TOP = 300; // statement + tile row centred vertically in the safe area (iteration-1 fix)
const TILE = { w: 360, h: 224, gap: 28, top: 520, radius: 30, labelSize: 72 } as const;
const TILE_X0 = (1920 - (4 * TILE.w + 3 * TILE.gap)) / 2;
// SH03 45 deg bands (parallel to the T-01 seam, x + y = const).
const BANDS = { top: 250, bottom: 870, w: 300, step: 330, x0: 150 } as const;

// SH02 document field (screen centres at shot start; parallax applied per plane).
const FG = { x: 1720, y: 560, scale: 1.7, rot: -3, ry: -5, drift: -110 } as const;
const MID = [
  { key: 'A' as const, obj: DOC_A, x: 1010, y: 360, scale: 1.08, rot: -5, drift: -60 },
  { key: 'B' as const, obj: DOC_B, x: 1180, y: 700, scale: 1.0, rot: 4, drift: -60 },
];
// Ordered left -> right to match the SOM, CC, CI, FI-CA tile row, so morph paths never cross
// (iteration-1 fix).
const BG_MODULES = [
  { x: 690, y: 196, rot: -8 },
  { x: 720, y: 500, rot: 7 },
  { x: 1330, y: 112, rot: 6 },
  { x: 1862, y: 170, rot: -5 },
];
const BG = { scale: 0.42, opacity: 0.55, blur: 3.5, drift: -25 } as const;

// ---------- Helpers ----------
const win = (f: number, w: Win, ease: EaseName = 'ease.entrance') => progress(f, w[0], w[1], ease);
const docLabelBg = { A: SCALES.sky['100'], B: SCALES.lavender['100'], FG: SCALES.apricot['100'] } as const;

/** Text line that rises from behind its own mask and exits upward. */
const MaskedLine: React.FC<{ text: string; size: number; weight?: number; inT: number; outT?: number; align?: 'left' | 'center' }> = ({ text, size, weight = 700, inT, outT = 0, align = 'left' }) => {
  const y = (1 - inT) * 100 - outT * 100;
  return (
    <div style={{ overflow: 'hidden', paddingTop: '0.1em', paddingBottom: '0.26em', marginTop: '-0.1em', marginBottom: '-0.26em', textAlign: align }}>
      <div style={{ transform: `translateY(${y}%)`, opacity: Math.min(inT, 1 - outT) }}>
        <Text role="heroHeadline" env={ENV} weight={weight} style={{ fontSize: size, lineHeight: 1.02, letterSpacing: '-0.03em', whiteSpace: 'nowrap' }}>{text}</Text>
      </div>
    </div>
  );
};

/** Deterministic per-character baseline offsets: the "fragmented" state of the second line. */
const fragmentOffset = (i: number) => (((i * 37) % 9) - 4) * 16;

/** v2 document card (AST-GFX-001) with a real-font category label overlay. */
const DocCard: React.FC<{ label: string; labelBg: string }> = ({ label, labelBg }) => (
  <div style={{ position: 'relative', width: 340, height: 420, borderRadius: 20 }}>
    <SvgAsset assetId="AST-GFX-001" width={340} />
    <div style={{ position: 'absolute', left: 20, top: 22, padding: '7px 15px', borderRadius: RADII.badgePill, background: labelBg }}>
      <Text role="uiBodyExcerpt" env={ENV} surface={labelBg} weight={600} style={{ fontSize: 24, whiteSpace: 'nowrap' }}>{label}</Text>
    </div>
  </div>
);

const polygon = (pts: Array<[number, number]>) => `polygon(${pts.map(([x, y]) => `${x}px ${y}px`).join(', ')})`;

// ---------- Scene ----------
export const Scene01Complexity: React.FC<{ scene: TimelineScene; mode?: AudioMode }> = ({ scene, mode = 'main' }) => {
  const m = useCurrentFrame() + scene.masterStart;
  const { width, height } = useVideoConfig();
  const shotId = m <= SH1.masterEnd ? SH1.shotId : m <= SH2.masterEnd ? SH2.shotId : SH3.shotId;
  const camera = getBlueprintShot(shotId).camera;

  // T-01: S01 lives only in the not-yet-wiped region (same geometry as TransitionLayer).
  const wipe = diagonalWipe(m, { start: T01.masterRange[0], end: T01.masterRange[1] }, width, height, 45);
  const contentClip = m >= T01_START ? polygon([[wipe.seamTop, 0], [width, 0], [width, height], [wipe.seamBottom, height]]) : undefined;

  // ===== SH01 =====
  const collapse = win(m, W.bandCollapse, 'ease.transform');
  const sh1Out = win(m, W.sh1Exit, 'ease.exit');
  const bandRect = {
    top: mix(0, BAND.top, collapse),
    left: mix(0, BAND.left, collapse),
    right: mix(width, BAND.right, collapse) * (1 - sh1Out) + BAND.left * sh1Out, // exits by retracting leftwards
    bottom: mix(height, BAND.bottom, collapse),
  };
  const bandRadius = mix(0, 36, collapse);
  const heroLead = evaluateObject(HERO, m + 4);
  const line2Chars = [...HERO_LINES[1]];
  const fragT = (i: number) => progress(m, W.fragmentSettle[0] + i * 0.5, W.fragmentSettle[0] + i * 0.5 + 14, 'ease.entrance');
  const scatterOut = (i: number) => progress(m, W.sh1Exit[0] + (i % 5), W.sh1Exit[1] - 4 + (i % 5), 'ease.exit');
  const underlineT = DOMAINS.map((_, i) => progress(m, W.underline[0] + i * 3, W.underline[1] + i * 3, 'ease.transform'));
  const underlineSegW = (UNDERLINE.width - 3 * UNDERLINE.gap) / 4;

  // ===== SH02 document field =====
  const par = win(m, W.parallax, 'ease.linear');
  const fgIn = win(m, W.fgIn, 'ease.transform');
  const fgOut = win(m, W.fgExit, 'ease.exit');
  const bgIn = win(m, W.bgIn, 'ease.entrance');
  const absorb = win(m, W.docsAbsorb, 'ease.transform');

  // ===== SH03 tiles / bands =====
  const morph = DOMAINS.map((_, i) => progress(m, W.tileMorph[0] + i * 3, W.tileMorph[1] + i * 3, 'ease.transform'));
  // Each label waits for its own tile to land (tiles are staggered 3 f; V2 review finding at f268).
  const labelIn = DOMAINS.map((_, i) => progress(m, W.tileMorph[1] + i * 3 - 4, W.tileMorph[1] + i * 3 + 10, 'ease.entrance'));
  const labelsOut = win(m, W.labelsOut, 'ease.exit');
  const shear = win(m, W.shear, 'ease.transform');
  const flow = win(m, W.flow, 'ease.exit');
  const slant = BANDS.bottom - BANDS.top; // 45 deg: horizontal offset equals band height

  const prob = evaluateObject(PROB, m);
  const probLead = evaluateObject(PROB, m + 4);
  const probOut = [win(m, W.probExit, 'ease.exit'), win(m - 3, W.probExit, 'ease.exit')];
  const clarity = evaluateObject(CLARITY, m);
  const clarityOut = win(m, W.clarityExit, 'ease.exit');
  const ambient = 1 - win(m, W.ambientFade, 'ease.exit');
  const captionOpacity = mode === 'silent' ? win(m, [W.caption[0], W.caption[0] + 8]) * (1 - win(m, [W.caption[1] - 8, W.caption[1]], 'ease.exit')) : 0;

  // Readability guard for the band: ink on lavender 300 (never white on a signature fill).
  assertReadable(INK, SCALES.apricot['100'], 4.5, 'S01 hero band'); // Phase 14D: peach band (Minimal Premium Peach, DEC-16)

  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ zIndex: layerZ('L02_AmbientLighting'), clipPath: contentClip }}>
        {/* L02 ambient light: restrained lavender + sky */}
        <Layer id="L02_AmbientLighting" style={{ opacity: ambient * 0.9 }}>
          <div style={{ position: 'absolute', left: 1500 - 640, top: 320 - 640, width: 1280, height: 1280, borderRadius: '50%', background: `radial-gradient(circle, ${SCALES.apricot['100']} 0%, transparent 62%)` }} />
          <div style={{ position: 'absolute', left: 260 - 560, top: 940 - 560, width: 1120, height: 1120, borderRadius: '50%', background: `radial-gradient(circle, ${SCALES.sky['100']} 0%, transparent 60%)` }} />
        </Layer>

        {/* ===== SH01: lavender colour block (f0 = full frame) ===== */}
        {m <= W.sh1Exit[1] ? (
          <Layer id="L03_EnvironmentalGraphics">
            <AbsoluteFill
              style={{
                background: `linear-gradient(100deg, ${SCALES.apricot['100']} 0%, ${SCALES.apricot['100']} 62%, ${SCALES.apricot['50']} 100%)`,
                clipPath: `inset(${bandRect.top}px ${width - bandRect.right}px ${height - bandRect.bottom}px ${bandRect.left}px round 0px ${bandRadius}px ${bandRadius}px 0px)`,
              }}
            />
          </Layer>
        ) : null}

        {/* ===== World layers (camera): document field and domain fragments ===== */}
        {m >= SH2.masterStart - 2 ? (
          <CameraRig camera={camera} masterFrame={m}>
            <Layer id="L04_BackObjects">
              {DOMAINS.map((d, i) => {
                const b = BG_MODULES[i];
                const t = morph[i];
                if (t >= 1) return null; // fully became its tile (screen layer)
                const x = b.x + BG.drift * par;
                const op = BG.opacity * bgIn * (1 - progress(t, 0.35, 0.75, 'ease.linear'));
                return (
                  <div key={d} style={{
                    position: 'absolute', left: x - MODULE_CARD_NATIVE.width / 2, top: b.y - MODULE_CARD_NATIVE.height / 2,
                    transform: `rotate(${mix(b.rot, 0, t)}deg) scale(${BG.scale})`, opacity: op,
                    filter: `blur(${(BG.blur * (1 - t)) / BG.scale}px)`, borderRadius: 22, boxShadow: SHADOWS.lightCardElevated,
                  }}>
                    <ModuleCard domain={d} />
                  </div>
                );
              })}
            </Layer>
            <Layer id="L05_ProductInterfaces" style={{ perspective: 2000 }}>
              {MID.map((d) => {
                const e = evaluateObject(d.obj, m); // blueprint op 0->1, dy 60/70->0
                const depth = mix(0.82, 1, e.op);
                const x = d.x + d.drift * par;
                const tileCx = TILE_X0 + (d.key === 'A' ? 0 : 1) * (TILE.w + TILE.gap) + TILE.w / 2;
                const tileCy = TILE.top + TILE.h / 2;
                return (
                  <div key={d.key} style={{
                    position: 'absolute', left: mix(x, tileCx, absorb) - 170, top: mix(d.y + e.dy, tileCy, absorb) - 210,
                    transform: `rotate(${mix(d.rot, 0, absorb)}deg) rotateY(${mix(6, 0, e.op)}deg) scale(${d.scale * depth * mix(1, 0.25, absorb)})`,
                    opacity: e.op * (1 - absorb), boxShadow: SHADOWS.lightCardHero, borderRadius: 20,
                  }}>
                    <DocCard label={DOC_LABELS[d.key]} labelBg={docLabelBg[d.key]} />
                  </div>
                );
              })}
            </Layer>
            <Layer id="L06_ForegroundObjects" style={{ perspective: 2000 }}>
              {fgIn > 0 && fgOut < 1 ? (
                <div style={{
                  position: 'absolute', left: FG.x + mix(460, 0, fgIn) + FG.drift * par + mix(0, 760, fgOut) - 170, top: FG.y - 210,
                  transform: `rotate(${FG.rot}deg) rotateY(${FG.ry}deg) scale(${FG.scale})`, opacity: fgIn,
                  boxShadow: `${SHADOWS.lightCardHero}, ${SHADOWS.lightCardElevated}`, borderRadius: 20,
                }}>
                  <DocCard label={DOC_LABELS.FG} labelBg={docLabelBg.FG} />
                </div>
              ) : null}
            </Layer>
          </CameraRig>
        ) : null}

        {/* ===== SH03: domain tiles -> 45 deg bands (screen space; centred composition) ===== */}
        {m >= W.tileMorph[0] ? (
          <Layer id="L06_ForegroundObjects">
            {DOMAINS.map((d, i) => {
              const t = morph[i];
              const b = BG_MODULES[i];
              // Morph source = the blurred module card's on-screen rect (end of SH02 parallax).
              const srcW = MODULE_CARD_NATIVE.width * BG.scale;
              const srcH = MODULE_CARD_NATIVE.height * BG.scale;
              const srcX = b.x + BG.drift - srcW / 2;
              const srcY = b.y - srcH / 2;
              const tx = TILE_X0 + i * (TILE.w + TILE.gap);
              const rx = mix(srcX, tx, t); const ry = mix(srcY, TILE.top, t);
              const rw = mix(srcW, TILE.w, t); const rh = mix(srcH, TILE.h, t);
              // Tile rectangle -> 45 deg band parallelogram, then flow left into the T-01 seam.
              const bx = BANDS.x0 + i * BANDS.step - mix(0, 760, flow);
              const tile: Array<[number, number]> = [[rx, ry], [rx + rw, ry], [rx + rw, ry + rh], [rx, ry + rh]];
              const band: Array<[number, number]> = [[bx + slant, BANDS.top], [bx + slant + BANDS.w, BANDS.top], [bx + BANDS.w, BANDS.bottom], [bx, BANDS.bottom]];
              const pts = tile.map((p, k) => [mix(p[0], band[k][0], shear), mix(p[1], band[k][1], shear)] as [number, number]);
              const fill = BRIM_DOMAINS[d].fill;
              const op = progress(t, 0.15, 0.6, 'ease.linear') * (1 - progress(m, SH3.masterEnd - 6, SH3.masterEnd - 1, 'ease.linear'));
              return (
                <React.Fragment key={d}>
                  <AbsoluteFill style={{ clipPath: shear > 0 ? polygon(pts) : `inset(${ry}px ${width - rx - rw}px ${height - ry - rh}px ${rx}px round ${mix(18, TILE.radius, t)}px)`, background: fill, opacity: op }} />
                  {labelIn[i] > 0 && labelsOut < 1 ? (
                    <div style={{
                      position: 'absolute', left: tx + 30, top: TILE.top + TILE.h - 30 - TILE.labelSize, height: TILE.labelSize,
                      display: 'flex', alignItems: 'flex-end', fontFamily: FONT_STACKS.display, fontWeight: 800, fontSize: TILE.labelSize,
                      lineHeight: 1, letterSpacing: '-0.02em', color: BRIM_DOMAINS[d].foreground,
                      opacity: labelIn[i] * (1 - labelsOut), transform: `translateY(${mix(18, 0, labelIn[i])}px)`,
                    }}>
                      {d}
                    </div>
                  ) : null}
                </React.Fragment>
              );
            })}
          </Layer>
        ) : null}

        {/* ===== Screen-space typography ===== */}
        <Layer id="L07_Headlines">
          {m <= W.sh1Exit[1] ? (
            <>
              <div style={{ position: 'absolute', left: LEFT, top: HERO_LINE1_TOP }}>
                <MaskedLine text={HERO_LINES[0]} size={HERO_TYPE.line1} weight={800} inT={heroLead.op} outT={sh1Out} />
              </div>
              <div style={{ position: 'absolute', left: LEFT, top: HERO_LINE2_TOP, display: 'flex', whiteSpace: 'pre' }}>
                {line2Chars.map((ch, i) => {
                  const t = fragT(i);
                  const o = scatterOut(i);
                  const dy = fragmentOffset(i) * (1 - t) + fragmentOffset(i + 3) * 2.2 * o;
                  return (
                    <span key={i} style={{
                      display: 'inline-block', fontFamily: FONT_STACKS.display, fontWeight: 700, fontSize: HERO_TYPE.line2, lineHeight: 1.05,
                      letterSpacing: '-0.03em', color: INK, opacity: t * (1 - o), transform: `translate(${o * (i - 10) * 9}px, ${dy}px)`,
                    }}>
                      {ch}
                    </span>
                  );
                })}
              </div>
              {DOMAINS.map((d, i) => {
                const t = underlineT[i];
                return (
                  <div key={d} style={{
                    position: 'absolute', left: LEFT + i * (underlineSegW + UNDERLINE.gap), top: UNDERLINE.top + fragmentOffset(i + 1) * (1 - t),
                    width: underlineSegW * mix(0.3, 1, t) * (1 - sh1Out), height: UNDERLINE.h, borderRadius: UNDERLINE.h / 2,
                    background: BRIM_DOMAINS[d].fill, opacity: t,
                  }} />
                );
              })}
            </>
          ) : null}

          {m >= PROB.kf[0][0] - 4 && m <= W.probExit[1] + 3 ? (
            <div style={{ position: 'absolute', left: LEFT, top: PROB_TOP }}>
              <MaskedLine text={PROB_LINES[0]} size={PROB_TYPE} inT={probLead.op} outT={probOut[0]} />
              <MaskedLine text={PROB_LINES[1]} size={PROB_TYPE} inT={prob.op} outT={probOut[1]} />
            </div>
          ) : null}

          {m >= CLARITY.kf[0][0] - 4 && clarityOut < 1 ? (
            <div style={{ position: 'absolute', left: 0, top: CLARITY_TOP, width }}>
              <MaskedLine text={CLARITY_LINE} size={CLARITY_TYPE} inT={clarity.op} outT={clarityOut} align="center" />
            </div>
          ) : null}
        </Layer>
      </AbsoluteFill>

      {captionOpacity > 0 ? <ExhibitionCaption env={ENV} text={SILENT_CAPTION} opacity={captionOpacity} /> : null}
    </AbsoluteFill>
  );
};
