// S06 — SAP BRIM Knowledge Domains (Act IV, master 1710–2009, local 0–299). Phase 12 internal implementation, V1.
//
// Concept — the anchor becomes the four domains, then their paths become one stream.
//   SH01 (1710–1799) T-05: S05 is held at f1709 and recedes, taking the mode chips, the Model-Only badge and the
//                    modes disclosure out together, while an identical ink anchor stays. "Built for SAP BRIM."
//                    lands (obj.s06.domainTitle). The anchor stretches into an ink rail under the headline that
//                    splits into four domain-coloured tabs (the prepared module slots).
//   SH02 (1800–1919) Each tab unfolds into a full-height colour banner on the canonical stagger (obj.s06.mod*):
//                    oversized acronym, full module name (Manrope / DM Sans, real text) and the staged module
//                    card (AST-GFX-003..006 + real-font label). Stable read f1840–1919.
//   SH03 (1920–2009) The banners compress; four orthogonal domain paths (obj.modulePaths) drop and bundle into
//                    one stream running right under cam.lateralGlide, into T-06 (graphite). "Focused
//                    conversational workspace." Conceptual domain visualisation only: no SAP transaction flow,
//                    no system connectivity, no coverage figures.
//
// Pure function of the master frame. Deviations: 13_Quality_Assurance/REVCLYRA_S06_QUALITY_REPORT.md.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import type { AudioMode } from '../components/AudioTrackLayer';
import { ExhibitionCaption } from '../components/ExhibitionCaption';
import { ModuleCard, MODULE_CARD_NATIVE, type BrimDomain } from '../components/ModuleCard';
import { Layer } from '../components/SceneContainer';
import { Text } from '../components/Typography';
import { getBlueprintObject, getBlueprintShot, getTransition, layerZ, type EaseName } from '../data/blueprint';
import { BRIM_DOMAINS, CORE, SHADOWS, type EnvironmentName } from '../data/theme';
import { getScene, SHOTS, VIDEO, type TimelineScene } from '../data/timeline';
import { FONT_STACKS, safeArea } from '../data/typography';
import { evaluateCamera } from '../motion/camera';
import { mix, progress } from '../motion/easing';
import { evaluateObject } from '../motion/evaluateObject';
import { pathReveal } from '../motion/primitives';
import { S05_ANCHOR_HANDOFF, Scene05Modes } from './Scene05Modes';
import { DEFAULT_RENDER_MODE, type RenderMode } from '../data/renderConfig';

const ENV: EnvironmentName = 'offWhiteClarity';
const DOMAINS: BrimDomain[] = ['SOM', 'CC', 'CI', 'FI-CA'];
// Full on-screen module names. Phase 14D: FI-CA uses the frontend folder name (brimFormat.ts) per owner brief;
// narration V2-VO-11 wording ("Contract Accounting") is preserved unchanged.
const FULL_NAME: Record<BrimDomain, string> = {
  SOM: 'Subscription Order Management',
  CC: 'Convergent Charging',
  CI: 'Convergent Invoicing',
  'FI-CA': 'Contract Accounts Receivable & Payable',
};

// ---------- Canonical anchors ----------
const shot = (id: string) => {
  const s = SHOTS.find((x) => x.shotId === id);
  if (!s) throw new Error(`Unknown shot ${id}`);
  return s;
};
const SH1 = shot('S06-SH01');
const SH2 = shot('S06-SH02');
const SH3 = shot('S06-SH03');
const S05 = getScene('S05');
const T05 = getTransition('T-05');
const T06 = getTransition('T-06');
const CAM3 = getBlueprintShot(SH3.shotId).camera; // cam.lateralGlide dx 0 -> -140
const TITLE_OBJ = getBlueprintObject('obj.s06.domainTitle'); // op/dy 1716 -> 1736
const MOD_OBJ: Record<BrimDomain, ReturnType<typeof getBlueprintObject>> = {
  SOM: getBlueprintObject('obj.s06.modSOM'),
  CC: getBlueprintObject('obj.s06.modCC'),
  CI: getBlueprintObject('obj.s06.modCI'),
  'FI-CA': getBlueprintObject('obj.s06.modFICA'),
};
const PATHS_OBJ = getBlueprintObject('obj.modulePaths'); // dash 1 -> 0 (1925 -> 1960)
const LAST_MOD_END = MOD_OBJ['FI-CA'].kf[1][0]; // 1837
const HOLD2 = [LAST_MOD_END + 3, SH2.masterEnd] as const; // stable module read 1840 -> 1919

// ---------- Copy ----------
const TITLE_COPY = SH1.onScreenCopy; // "Built for SAP BRIM."
const SH3_COPY = SH3.onScreenCopy; // "Focused conversational workspace."
if (TITLE_COPY !== 'Built for SAP BRIM.' || SH3_COPY !== 'Focused conversational workspace.') throw new Error('S06 copy changed; re-check bindings');
const SCOPE_LINE = 'Specialist SAP BRIM domain focus · answers depend on the indexed documentation';
// Silent-exhibition caption for S06-SH02 (06_Storyboard/REVCLYRA_SILENT_STORYBOARD.md, S06 row), verbatim.
const SILENT_CAPTION = 'Subscription Order Mgmt, Convergent Charging, Invoicing & FI-CA.';

// ---------- Choreography windows (master frames, derived from canonical anchors) ----------
type Win = readonly [number, number];
const W = {
  heldOut: [SH1.masterStart, SH1.masterStart + 12], // S05 mode content + qualification leave together
  toRail: [SH1.masterStart + 14, SH1.masterStart + 46], // anchor -> ink rail
  split: [SH1.masterStart + 48, SH1.masterStart + 70], // rail -> four domain tabs
  tabLabels: [SH1.masterStart + 58, SH1.masterStart + 74],
  scope: [TITLE_OBJ.kf[1][0] + 4, TITLE_OBJ.kf[1][0] + 18],
  compress: [SH3.masterStart, SH3.masterStart + 30],
  cardOut: [SH3.masterStart, SH3.masterStart + 12],
  headSwapOut: [SH3.masterStart, SH3.masterStart + 8],
  headSwapIn: [SH3.masterStart + 8, SH3.masterStart + 22], // only after the old headline has gone
  headOut: [T06.masterRange[0] - 4, T06.masterRange[0] + 8], // clears as T-06 darkens the stage
  caption: [HOLD2[0] + 6, SH2.masterEnd - 12], // silent-only SH02 caption
} as const;
if (W.headOut[0] - W.headSwapIn[1] < 36) throw new Error('S06-SH03 reading hold shorter than 36 f');

// ---------- Geometry ----------
const SAFE = safeArea(VIDEO.width, VIDEO.height);
const AN = S05_ANCHOR_HANDOFF.rect; // 420 x 240 at (960, 540)
const ANCHOR_RADIUS = 28;
const GAP = 16;
const BANNER_W = (SAFE.width - 3 * GAP) / 4; // 420
const COL_X = DOMAINS.map((_, i) => SAFE.left + i * (BANNER_W + GAP));
const TITLE_TOP = TITLE_OBJ.pos[1] - Number(TITLE_OBJ.dim.split('x')[1]) / 2; // 160
const RAIL = { y: 330, h: 12 };
const TAB_H = 44;
const BANNER_H = 600; // 330 -> 930: clear of the 110 px caption lane (970)
const COMPACT_H = 300;
const PAD = 32;
const CARD_SC = (BANNER_W - 2 * PAD) / MODULE_CARD_NATIVE.width; // module card fitted to the banner
const STREAM_Y = DOMAINS.map((_, i) => RAIL.y + COMPACT_H + 132 - i * 16); // SOM lowest: no lane crossings
const STREAM_END_X = VIDEO.width + 400;
const CORNER = 28;
// SH03 convergence: banners tighten into a cluster that the blueprint glide (dx -140) brings to the safe margin.
const GLIDE_END = (Array.isArray(CAM3.dx) ? CAM3.dx[1] : CAM3.dx ?? 0) as number;
const CLUSTER_W = 340;
const CLUSTER_X = DOMAINS.map((_, i) => SAFE.left - GLIDE_END + i * (CLUSTER_W + GAP));
const CLUSTER_SC = CLUSTER_W / BANNER_W;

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
const bannerX = (i: number, c: number) => mix(COL_X[i], CLUSTER_X[i], c);
const bannerW = (c: number) => mix(BANNER_W, CLUSTER_W, c);
const pathFor = (i: number, c: number) => {
  const x = bannerX(i, c) + bannerW(c) / 2;
  const top = RAIL.y + COMPACT_H;
  const y = STREAM_Y[i];
  return { d: `M${x} ${top} V${y - CORNER} Q${x} ${y} ${x + CORNER} ${y} H${STREAM_END_X}`, len: y - CORNER - top + (Math.PI / 2) * CORNER + (STREAM_END_X - (x + CORNER)) };
};

// ---------- Scene ----------
export const Scene06BrimDomains: React.FC<{ scene: TimelineScene; mode?: AudioMode; renderMode?: RenderMode }> = ({ scene, mode = 'main', renderMode = DEFAULT_RENDER_MODE }) => {
  const local = useCurrentFrame();
  const m = local + scene.masterStart;
  // S05 held on its final master frame (Scene05Modes evaluates useCurrentFrame() + masterStart).
  const heldS05 = { ...S05, masterStart: S05.masterEnd - local };
  const held = 1 - win(m, W.heldOut, 'ease.exit');
  const dx = m >= SH3.masterStart ? evaluateCamera(CAM3, m).translateX : 0;

  const tRail = win(m, W.toRail, 'ease.transform');
  const tSplit = win(m, W.split, 'ease.transform');
  const tabLabels = win(m, W.tabLabels);
  const title = evaluateObject(TITLE_OBJ, m);
  const scope = win(m, W.scope);
  const compress = win(m, W.compress, 'ease.transform');
  const cardOut = win(m, W.cardOut, 'ease.exit');
  const swapOut = win(m, W.headSwapOut, 'ease.exit');
  const swapIn = win(m, W.headSwapIn);
  const headOut = win(m, W.headOut, 'ease.exit');
  const paths = evaluateObject(PATHS_OBJ, m).dash; // 1 -> 0
  const captionOpacity = mode === 'silent' ? win(m, [W.caption[0], W.caption[0] + 8]) * (1 - win(m, [W.caption[1] - 8, W.caption[1]], 'ease.exit')) : 0;

  // Anchor -> rail (one ink shape), then the rail splits into four domain tabs.
  const rail = { x: mix(AN.x, SAFE.left, tRail), y: mix(AN.y, RAIL.y, tRail), w: mix(AN.w, SAFE.width, tRail), h: mix(AN.h, RAIL.h, tRail), r: mix(ANCHOR_RADIUS, RAIL.h / 2, tRail) };
  const split = tSplit > 0;

  return (
    <AbsoluteFill>
      {/* World (lateral glide in SH03) */}
      <AbsoluteFill style={{ zIndex: layerZ('L03_EnvironmentalGraphics'), transform: `translateX(${dx}px)` }} data-camera={CAM3.id}>
        {/* ===== T-05: the ink anchor persists; S05's mode content fades above it ===== */}
        {!split ? (
          <Layer id="L06_ForegroundObjects">
            <div style={{ position: 'absolute', left: rail.x, top: rail.y, width: rail.w, height: rail.h, borderRadius: rail.r, background: CORE.signatureInk }}>
              <div style={{ position: 'absolute', inset: 0, borderRadius: rail.r, boxShadow: SHADOWS.lightCardHero, opacity: (1 - held) * (1 - tRail) }} />
            </div>
          </Layer>
        ) : null}

        {/* ===== Domain tabs -> banners -> compact tiles ===== */}
        {split ? (
          <Layer id="L06_ForegroundObjects">
            {DOMAINS.map((d, i) => {
              const dom = BRIM_DOMAINS[d];
              const o = evaluateObject(MOD_OBJ[d], m); // op 0 -> 1, dy 28 -> 0 (canonical stagger)
              const unfold = o.op; // eased (ease.entrance) unfold progress
              const c = m >= SH3.masterStart ? compress : 0;
              const segX = c > 0 ? bannerX(i, c) : mix(SAFE.left + (i * SAFE.width) / 4, COL_X[i], tSplit);
              const segW = c > 0 ? bannerW(c) : mix(SAFE.width / 4, BANNER_W, tSplit);
              const cs = mix(1, CLUSTER_SC, c);
              const fullH = m >= SH3.masterStart ? mix(BANNER_H, COMPACT_H, compress) : BANNER_H;
              const h = mix(mix(RAIL.h, TAB_H, tSplit), fullH, unfold);
              return (
                <div key={d} style={{
                  position: 'absolute', left: segX, top: RAIL.y, width: segW, height: h, borderRadius: mix(RAIL.h / 2, 22, tSplit), background: CORE.signatureInk, overflow: 'hidden',
                  boxShadow: unfold > 0 ? SHADOWS.lightCardElevated : undefined,
                }} data-domain={d}>
                  {/* domain colour wipes in over the ink rail (no muddy ink-to-colour blend) */}
                  <div style={{ position: 'absolute', inset: 0, background: dom.fill, clipPath: `inset(0 ${(1 - tSplit) * 100}% 0 0)` }} />
                  {/* tab label (SH01), clears as the banner unfolds */}
                  {tabLabels > 0 && unfold < 1 ? (
                    <div style={{ position: 'absolute', left: PAD, top: 6, opacity: tabLabels * (1 - Math.min(1, unfold * 3)) }}>
                      <Text role="uiCardHeading" env={ENV} surface={dom.fill} color={dom.foreground} style={{ fontFamily: FONT_STACKS.display, fontSize: 26, fontWeight: 700, lineHeight: 1.2 }}>{d}</Text>
                    </div>
                  ) : null}
                  {unfold > 0 ? (
                    <div style={{ position: 'absolute', left: PAD * cs, top: 28 + o.dy, opacity: unfold, transformOrigin: '0 0', transform: `scale(${cs})` }}>
                      <Text role="heroHeadline" env={ENV} surface={dom.fill} color={dom.foreground} weight={800} style={{ fontSize: d === 'FI-CA' ? 132 : 150, lineHeight: '150px', height: 150, letterSpacing: '-0.04em', whiteSpace: 'nowrap' }}>{d}</Text>
                      <Text role="sectionTitle" env={ENV} surface={dom.fill} color={dom.foreground} weight={700} style={{ fontSize: 32, lineHeight: 1.12, letterSpacing: '-0.01em', marginTop: 14, width: BANNER_W - 2 * PAD }}>{FULL_NAME[d]}</Text>
                    </div>
                  ) : null}
                  {unfold > 0 && cardOut < 1 ? (
                    <div style={{ position: 'absolute', left: PAD, top: BANNER_H - PAD - MODULE_CARD_NATIVE.height * CARD_SC + o.dy, width: MODULE_CARD_NATIVE.width, transformOrigin: '0 0', transform: `scale(${CARD_SC})`, opacity: unfold * (1 - cardOut), filter: `drop-shadow(0 10px 24px rgba(35, 35, 35, 0.10))` }}>
                      <ModuleCard domain={d} />
                    </div>
                  ) : null}
                </div>
              );
            })}
          </Layer>
        ) : null}

        {/* ===== Conceptual knowledge paths -> one stream (not a transaction flow) ===== */}
        {paths < 1 ? (
          <Layer id="L04_BackObjects">
            <svg width={VIDEO.width} height={VIDEO.height} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
              {DOMAINS.map((d, i) => {
                const pf = pathFor(i, compress);
                const pr = pathReveal(m, { start: PATHS_OBJ.kf[0][0] + i * 3, end: PATHS_OBJ.kf[1][0] + i * 3, ease: PATHS_OBJ.ease }, pf.len);
                return <path key={d} d={pf.d} stroke={BRIM_DOMAINS[d].fill} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={pr.strokeDasharray} strokeDashoffset={pr.strokeDashoffset} />;
              })}
            </svg>
          </Layer>
        ) : null}
      </AbsoluteFill>

      {/* ===== T-05: S05's final frame, held and receding (chips + Model-Only badge + disclosure leave together) ===== */}
      {held > 0 ? (
        <AbsoluteFill style={{ zIndex: layerZ('L08_SupportingText'), opacity: held }}>
          <Scene05Modes scene={heldS05} mode={mode} renderMode={renderMode} />
        </AbsoluteFill>
      ) : null}

      {/* ===== Screen-space headline (stable while read) ===== */}
      <Layer id="L07_Headlines">
        {title.op > 0 && swapOut < 1 ? (
          <div style={{ position: 'absolute', left: SAFE.left, top: TITLE_TOP + title.dy, opacity: title.op * (1 - swapOut) }}>
            <Text role="heroHeadline" env={ENV} weight={800} style={{ fontSize: 120, lineHeight: 1, letterSpacing: '-0.04em', whiteSpace: 'nowrap' }}>{TITLE_COPY}</Text>
          </div>
        ) : null}
        {scope > 0 && swapOut < 1 ? (
          <div style={{ position: 'absolute', left: SAFE.left + 4, top: TITLE_TOP + 132, opacity: scope * (1 - swapOut) }}>
            <Text role="technicalBadge" env={ENV} tone="secondary" style={{ letterSpacing: '0.03em', whiteSpace: 'nowrap' }}>{SCOPE_LINE}</Text>
          </div>
        ) : null}
        {m >= W.headSwapIn[0] - 2 && headOut < 1 ? (
          <div style={{ position: 'absolute', left: SAFE.left, top: TITLE_TOP }}>
            <Masked inT={swapIn} outT={headOut}>
              <Text role="heroHeadline" env={ENV} weight={800} style={{ fontSize: 92, lineHeight: 1, letterSpacing: '-0.035em', whiteSpace: 'nowrap' }}>{SH3_COPY}</Text>
            </Masked>
          </div>
        ) : null}
      </Layer>

      {captionOpacity > 0 ? <ExhibitionCaption env={ENV} text={SILENT_CAPTION} opacity={captionOpacity} separated /> : null}
    </AbsoluteFill>
  );
};

/** T-06 hand-off for S07: four domain lanes (SOM lowest) bundled at STREAM_Y, running right; glide dx at f2009. */
export const S06_STREAM_HANDOFF = { laneY: STREAM_Y, domains: DOMAINS, glideDx: CAM3.dx, t05: T05.masterRange, t06: T06.masterRange } as const;
