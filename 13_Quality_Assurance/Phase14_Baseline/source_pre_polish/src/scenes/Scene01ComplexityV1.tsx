// S01 — The Complexity, VERSION 1 (superseded by V2; kept for internal side-by-side comparison only).
//
// Story: editorial statement of complexity -> SAP BRIM domains and knowledge documents scatter into a
// fragmented, dimensional field -> fragments converge into one ordered seam -> the seam hands off to
// the T-01 diagonal wipe into the lavender S02 environment.
//
// Every frame is a pure function of the master frame. Canonical frames come from the timeline
// (shot bounds), blueprint (object keyframes, cameras, T-01) and audio timeline (none consumed here);
// all additional choreography windows are expressed relative to those anchors.
// Documented deviations from the blueprint are listed in 13_Quality_Assurance/REVCLYRA_S01_QUALITY_REPORT.md.
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import type { AudioMode } from '../components/AudioTrackLayer';
import { CameraRig } from '../components/CameraRig';
import { ExhibitionCaption } from '../components/ExhibitionCaption';
import { ModuleCard, MODULE_CARD_NATIVE, type BrimDomain } from '../components/ModuleCard';
import { Layer } from '../components/SceneContainer';
import { SvgAsset } from '../components/SvgAsset';
import { Text } from '../components/Typography';
import { getBlueprintObject, getBlueprintShot, getTransition, layerZ } from '../data/blueprint';
import { BRIM_DOMAINS, SCALES, SHADOWS, type EnvironmentName } from '../data/theme';
import { SHOTS, type TimelineScene } from '../data/timeline';
import { FONT_STACKS, RADII, SPACING, TYPE_SCALE } from '../data/typography';
import { evaluateCamera } from '../motion/camera';
import { mix, progress } from '../motion/easing';
import { evaluateObject } from '../motion/evaluateObject';
import { depthFlatten, diagonalWipe, pathReveal } from '../motion/primitives';

const ENV: EnvironmentName = 'offWhiteClarity';
const DOMAINS: BrimDomain[] = ['SOM', 'CC', 'CI', 'FI-CA'];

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
const kfRange = (objectId: string): [number, number] => {
  const kf = getBlueprintObject(objectId).kf;
  return [kf[0][0], kf[kf.length - 1][0]];
};
const HERO = getBlueprintObject('obj.s01.heroHeadline');
const PROB = getBlueprintObject('obj.s01.probHeadline');
const CLARITY = getBlueprintObject('obj.s01.clarityHeadline');
const DOC_A = getBlueprintObject('obj.s01.docStackA');
const DOC_B = getBlueprintObject('obj.s01.docStackB');
const TAGS_IN = kfRange('obj.s01.moduleTagsCluster'); // [28, 56]
const DOC_A_IN = kfRange('obj.s01.docStackA'); // [130, 152]
const DOC_B_IN = kfRange('obj.s01.docStackB'); // [136, 158]
const CLARITY_IN = kfRange('obj.s01.clarityHeadline'); // [245, 262]

// ---------- Derived choreography windows (relative to the anchors above) ----------
const W = {
  rule: [SH1.masterStart, SH1.masterStart + 20],
  heroExit: [SH2.masterStart - 12, SH2.masterStart + 2],
  scatter: [SH2.masterStart - 12, SH2.masterStart + 26],
  // Third document card (deviation D2): continues the A->B stagger cadence.
  docCIn: [DOC_B_IN[0] + (DOC_B_IN[0] - DOC_A_IN[0]), DOC_B_IN[1] + (DOC_B_IN[0] - DOC_A_IN[0])],
  links: [DOC_B_IN[1] + 10, DOC_B_IN[1] + 38],
  drift: [SH2.masterStart, SH2.masterEnd],
  probExit: [CLARITY_IN[0] - 17, CLARITY_IN[0] - 3],
  // Links fade before the fragments start travelling (iteration-2 finding: moving endpoints swept
  // the connectors across the incoming headline).
  linksOut: [SH3.masterStart - 16, SH3.masterStart - 6],
  // Fragments travel to the pill row while the headlines swap, so nothing crosses the clarity
  // statement during its reading hold (iteration-1 finding).
  modConverge: [SH3.masterStart - 8, SH3.masterStart + 20],
  converge: [SH3.masterStart + 10, SH3.masterStart + 46],
  flatten: [SH3.masterStart + 10, SH3.masterStart + 32],
  pills: [SH3.masterStart + 12, SH3.masterStart + 32],
  seamDraw: [SH3.masterStart + 40, SH3.masterStart + 70],
  collapse: [T01.masterRange[0] - 12, T01.masterRange[0] + 6],
  seamFade: [T01.masterRange[0] + 4, SH3.masterEnd - 3],
  ambientFade: [T01.masterRange[0] - 6, SH3.masterEnd - 3],
  caption: [DOC_A_IN[0], SH3.masterStart - 10],
} as const satisfies Record<string, readonly [number, number]>;

// ---------- Copy (canonical on-screen copy split into editorial lines) ----------
const lines = (shotId: string, breakAfterWords: number[]): string[] => {
  const words = shot(shotId).onScreenCopy.split(' ');
  const out: string[] = [];
  let start = 0;
  for (const b of [...breakAfterWords, words.length]) { out.push(words.slice(start, b).join(' ')); start = b; }
  if (out.join(' ') !== shot(shotId).onScreenCopy) throw new Error(`Line split altered copy of ${shotId}`);
  return out;
};
const HERO_LINES = lines('S01-SH01', [2]); // Complex billing. / Fragmented knowledge.
const PROB_LINES = lines('S01-SH02', [1]); // Scattered / SAP BRIM docs.
const CLARITY_LINES = lines('S01-SH03', [2]); // Teams need / specialist clarity.

// Knowledge categories named in approved narration V2-VO-02 ("technical manuals, configuration guides
// and team documentation"). Conceptual category labels only - no SAP document titles or content.
const DOC_LABELS = ['Technical manuals', 'Configuration guides', 'Team documentation'] as const;
// Silent-exhibition caption for S01-SH02 (06_Storyboard/REVCLYRA_SILENT_STORYBOARD.md).
const SILENT_CAPTION = 'Dense technical manuals and config guides obscure clear answers.';

// ---------- Layout (screen px; blueprint positions where defined) ----------
const HEADLINE = TYPE_SCALE.heroHeadline;
const LINE_PX = HEADLINE.max * HEADLINE.lineHeight;
const headlineTop = (centerY: number, count: number) => centerY - (LINE_PX * count) / 2;
const HERO_TOP = headlineTop(HERO.pos[1], HERO_LINES.length);
const PROB_TOP = headlineTop(PROB.pos[1], PROB_LINES.length);
const CLARITY_TOP = headlineTop(CLARITY.pos[1], CLARITY_LINES.length);
const LEFT = SPACING.safeMarginsPx.horizontal;
const RULE_Y = HERO_TOP - 52;

const MOD_SCALE = { cluster: 0.6, scattered: 0.4, merge: 0.16 } as const;
// SH01 2x2 cluster around the blueprint cluster centre (1460, 480).
const CLUSTER = getBlueprintObject('obj.s01.moduleTagsCluster').pos;
const MOD_CLUSTER = [
  { x: CLUSTER[0] - 130, y: CLUSTER[1] - 112, rot: -3 },
  { x: CLUSTER[0] + 130, y: CLUSTER[1] - 96, rot: 2.5 },
  { x: CLUSTER[0] - 122, y: CLUSTER[1] + 100, rot: 1.5 },
  { x: CLUSTER[0] + 136, y: CLUSTER[1] + 116, rot: -2 },
];
// SH02 scattered "fragments" framing the document field (depth layer, 0.6x parallax).
const MOD_SCATTER = [
  { x: 1010, y: 196, rot: -8 },
  { x: 1724, y: 214, rot: 7 },
  { x: 1046, y: 798, rot: 6 },
  { x: 1732, y: 792, rot: -6 },
];

const DOC_SCALE = { field: 0.82, aligned: 0.78 } as const;
// Deviation D3: blueprint A (1260,480) / B (1460,530) overlapped by 140 px, which hid the category
// labels. Cards keep the blueprint's vertical rhythm but are spaced >= 270 px apart so the front card
// never covers the label of the card behind it.
const DOC_FIELD = [
  { x: DOC_A.pos[0] - 220, y: DOC_A.pos[1] - 10, rot: -4 },
  { x: DOC_B.pos[0] - 150, y: DOC_B.pos[1] + 30, rot: 3 },
  { x: 1580, y: 430, rot: -2.5 }, // docStackC (deviation D2)
];
// SH03: aligned cascade along a 45 deg line (x + y = 1940), parallel to the T-01 seam.
const DOC_ALIGNED = [
  { x: 1300, y: 640 },
  { x: 1450, y: 490 },
  { x: 1600, y: 340 },
];
const SEAM = { from: { x: 1110, y: 830 }, to: { x: 1790, y: 150 } };

// Pill row under the clarity statement (screen space).
const PILL = { h: 48, gap: 14, font: 20, padX: 18, top: CLARITY_TOP + LINE_PX * CLARITY_LINES.length + 36 } as const;
const PILL_W: Record<BrimDomain, number> = { SOM: 88, CC: 72, CI: 64, 'FI-CA': 106 };
const PILL_X = DOMAINS.reduce<number[]>((acc, _d, i) => [...acc, i === 0 ? LEFT : acc[i - 1] + PILL_W[DOMAINS[i - 1]] + PILL.gap], []);

// ---------- Helpers ----------
const range = (f: number, r: readonly [number, number], ease: Parameters<typeof progress>[3] = 'ease.entrance') => progress(f, r[0], r[1], ease);

/** Masked editorial line: rises from behind its own baseline mask and exits upward. */
const MaskedLine: React.FC<{ text: string; inT: number; outT?: number }> = ({ text, inT, outT = 0 }) => {
  const y = (1 - inT) * 100 - outT * 100;
  return (
    // Padding keeps descenders (g, y, p) and ascenders inside the mask on the settled frame.
    <div style={{ overflow: 'hidden', paddingTop: '0.08em', paddingBottom: '0.24em', marginTop: '-0.08em', marginBottom: '-0.24em' }}>
      <div style={{ transform: `translateY(${y}%)`, opacity: Math.min(inT, 1 - outT) }}>
        <Text role="heroHeadline" env={ENV} style={{ whiteSpace: 'nowrap' }}>{text}</Text>
      </div>
    </div>
  );
};

const Headline: React.FC<{ top: number; children: React.ReactNode }> = ({ top, children }) => (
  <div style={{ position: 'absolute', left: LEFT, top }}>{children}</div>
);

// ---------- Scene ----------
export const Scene01ComplexityV1: React.FC<{ scene: TimelineScene; mode?: AudioMode }> = ({ scene, mode = 'main' }) => {
  const m = useCurrentFrame() + scene.masterStart;
  const { width, height } = useVideoConfig();
  const shotId = m <= SH1.masterEnd ? SH1.shotId : m <= SH2.masterEnd ? SH2.shotId : SH3.shotId;
  const camera = getBlueprintShot(shotId).camera;
  const cam = evaluateCamera(camera, m);

  // T-01: S01 content lives only in the not-yet-wiped region (same geometry as TransitionLayer).
  const wipe = diagonalWipe(m, { start: T01.masterRange[0], end: T01.masterRange[1] }, width, height, 45);
  const contentClip = m >= T01.masterRange[0]
    ? `polygon(${wipe.seamTop}px 0px, ${width}px 0px, ${width}px ${height}px, ${wipe.seamBottom}px ${height}px)`
    : undefined;

  // ----- Headlines (screen space; stable during reading holds) -----
  const hero = evaluateObject(HERO, m);
  const heroLead = evaluateObject(HERO, m + 4); // line 1 leads line 2 by 4 f; both settled by f32
  const heroOut = [range(m, W.heroExit, 'ease.exit'), range(m - 3, W.heroExit, 'ease.exit')];
  const prob = evaluateObject(PROB, m);
  const probLead = evaluateObject(PROB, m + 4);
  const probOut = [range(m, W.probExit, 'ease.exit'), range(m - 3, W.probExit, 'ease.exit')];
  const clarity = evaluateObject(CLARITY, m);
  const clarityLead = evaluateObject(CLARITY, m + 4);

  // ----- Ambient light (L02) -----
  const ambient = 1 - range(m, W.ambientFade, 'ease.exit');
  const drift = mix(0, -40, progress(m, SH1.masterStart, SH3.masterEnd, 'ease.linear'));

  // ----- Accent rule -----
  const ruleT = range(m, W.rule, 'ease.transform');

  // ----- Module cards (world, L04 back layer) -----
  const enter = DOMAINS.map((_, i) => progress(m, TAGS_IN[0] + i * 4, TAGS_IN[0] + i * 4 + 16, 'ease.entrance'));
  const parallax = mix(0, -14, progress(m, W.drift[0], W.drift[1], 'ease.linear'));
  const modules = DOMAINS.map((domain, i) => {
    const s = progress(m, W.scatter[0] + i * 3, W.scatter[1] + i * 3, 'ease.transform');
    const c = progress(m, W.modConverge[0] + i * 3, W.modConverge[1] + i * 3, 'ease.transform');
    const float = 5 * Math.sin((m + i * 23) / 28) * (1 - c);
    const from = MOD_CLUSTER[i];
    const scat = MOD_SCATTER[i];
    // Converge target: the pill's screen position mapped back into camera world space.
    const pillCx = PILL_X[i] + PILL_W[domain] / 2 - cam.translateX;
    const pillCy = PILL.top + PILL.h / 2;
    const x0 = mix(from.x + mix(40, 0, enter[i]), scat.x + parallax, s);
    const y0 = mix(from.y, scat.y, s) + float;
    return {
      domain,
      x: mix(x0, pillCx, c),
      y: mix(y0, pillCy, c),
      rot: mix(mix(from.rot, scat.rot, s), 0, c),
      scale: mix(mix(MOD_SCALE.cluster, MOD_SCALE.scattered, s), MOD_SCALE.merge, c),
      opacity: mix(0.92 * enter[i], 0.42, s) * (1 - progress(m, W.pills[0] + i * 3 - 6, W.pills[1] + i * 3 - 6, 'ease.exit')),
      blur: mix(mix(0, 2.5, s), 0, c),
    };
  });

  // ----- Document cards (world, L05 front layer); z-order fixed A > B > C (no popping). With the
  // D3 spacing and the 45 deg cascade, no card ever covers another card's category label -----
  const docDrift = mix(0, -24, progress(m, W.drift[0], W.drift[1], 'ease.linear'));
  const docEnter = [evaluateObject(DOC_A, m), evaluateObject(DOC_B, m), (() => {
    const t = progress(m, W.docCIn[0], W.docCIn[1], 'ease.entrance');
    return { op: t, dy: mix(64, 0, t) };
  })()];
  const conv = progress(m, W.converge[0], W.converge[1], 'ease.transform');
  const docs = DOC_FIELD.map((f, i) => {
    const e = docEnter[i];
    const ry0 = mix(8, 6, e.op); // blueprint init ry 8 -> final ry 6
    const flat = depthFlatten(m, { start: W.flatten[0], end: W.flatten[1] }, 0, ry0);
    const k = 2 - i; // collapse back (C) to front (A)
    const col = progress(m, W.collapse[0] + k * 4, W.collapse[1] + k * 4, 'ease.exit');
    return {
      x: mix(f.x + docDrift, DOC_ALIGNED[i].x, conv),
      y: mix(f.y + e.dy, DOC_ALIGNED[i].y, conv),
      rot: mix(f.rot, 0, conv),
      ry: m < W.flatten[0] ? ry0 : flat.rotateY,
      scale: mix(DOC_SCALE.field, DOC_SCALE.aligned, conv) * mix(1, 0.35, col),
      opacity: e.op * (1 - col),
    };
  });

  // ----- Fragmented links (SH02): broken sky connectors between fragments and documents -----
  const linksOut = 1 - range(m, W.linksOut, 'ease.exit');
  const LINKS: Array<[number, number]> = [[0, 0], [1, 2], [2, 0], [3, 1]]; // module i -> doc j
  const linkPaths = LINKS.map(([mi, dj], i) => {
    const a = modules[mi];
    const b = docs[dj];
    const len = Math.hypot(b.x - a.x, b.y - a.y);
    const reveal = pathReveal(m, { start: W.links[0] + i * 4, end: W.links[1] + i * 4 }, 1);
    const t = 1 - reveal.strokeDashoffset; // 0..1 drawn
    const p = (u: number) => ({ x: mix(a.x, b.x, u), y: mix(a.y, b.y, u) });
    // Two segments with a deliberate break: knowledge that does not connect.
    const seg1 = [p(0.18), p(0.18 + 0.27 * Math.min(1, t / 0.5))];
    const seg2 = t > 0.55 ? [p(0.58), p(0.58 + 0.24 * Math.min(1, (t - 0.55) / 0.45))] : null;
    return { seg1, seg2, len };
  });

  // ----- Clarity seam (SH03) -----
  const seamT = 1 - pathReveal(m, { start: W.seamDraw[0], end: W.seamDraw[1] }, 1).strokeDashoffset;
  const seamOpacity = 1 - range(m, W.seamFade, 'ease.exit');
  const seamEnd = { x: mix(SEAM.from.x, SEAM.to.x, seamT), y: mix(SEAM.from.y, SEAM.to.y, seamT) };

  // ----- Pills -----
  const pills = DOMAINS.map((_, i) => progress(m, W.pills[0] + i * 3, W.pills[1] + i * 3, 'ease.entrance'));

  const captionOpacity = mode === 'silent' ? range(m, [W.caption[0], W.caption[0] + 8]) * (1 - range(m, [W.caption[1] - 8, W.caption[1]], 'ease.exit')) : 0;

  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ zIndex: layerZ('L02_AmbientLighting'), clipPath: contentClip }}>
        {/* L02 ambient light: lavender + sky dominant opening accents */}
        <Layer id="L02_AmbientLighting" style={{ opacity: ambient }}>
          <div style={{ position: 'absolute', left: 1480 + drift - 620, top: 320 - 620, width: 1240, height: 1240, borderRadius: '50%', background: `radial-gradient(circle, ${SCALES.lavender['100']} 0%, transparent 62%)` }} />
          <div style={{ position: 'absolute', left: 300 - drift - 560, top: 900 - 560, width: 1120, height: 1120, borderRadius: '50%', background: `radial-gradient(circle, ${SCALES.sky['100']} 0%, transparent 60%)` }} />
        </Layer>

        {/* World (camera): fragments, links, documents, seam */}
        <CameraRig camera={camera} masterFrame={m}>
          <Layer id="L03_EnvironmentalGraphics">
            <svg width={width} height={height} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
              <g opacity={0.75 * linksOut} stroke={SCALES.sky['500']} strokeWidth={2.5} strokeLinecap="round">
                {linkPaths.map((l, i) => (
                  <g key={i}>
                    <line x1={l.seg1[0].x} y1={l.seg1[0].y} x2={l.seg1[1].x} y2={l.seg1[1].y} />
                    {l.seg2 ? <line x1={l.seg2[0].x} y1={l.seg2[0].y} x2={l.seg2[1].x} y2={l.seg2[1].y} /> : null}
                    <circle cx={l.seg1[0].x} cy={l.seg1[0].y} r={4} fill={SCALES.sky['500']} stroke="none" opacity={seg1Visible(l) ? 1 : 0} />
                  </g>
                ))}
              </g>
              {seamT > 0 ? (
                <g opacity={seamOpacity}>
                  <line x1={SEAM.from.x} y1={SEAM.from.y} x2={seamEnd.x} y2={seamEnd.y} stroke={SCALES.lavender['300']} strokeWidth={14} strokeLinecap="round" opacity={0.45} />
                  <line x1={SEAM.from.x} y1={SEAM.from.y} x2={seamEnd.x} y2={seamEnd.y} stroke={SCALES.lavender['500']} strokeWidth={3} strokeLinecap="round" />
                </g>
              ) : null}
            </svg>
          </Layer>

          <Layer id="L04_BackObjects">
            {modules.map((md) => (
              <div
                key={md.domain}
                style={{
                  position: 'absolute', left: md.x - MODULE_CARD_NATIVE.width / 2, top: md.y - MODULE_CARD_NATIVE.height / 2,
                  transform: `rotate(${md.rot}deg) scale(${md.scale})`, opacity: md.opacity,
                  filter: md.blur > 0.05 ? `blur(${md.blur / md.scale}px)` : undefined,
                  borderRadius: 22, boxShadow: SHADOWS.lightCardElevated,
                }}
              >
                <ModuleCard domain={md.domain} />
              </div>
            ))}
          </Layer>

          <Layer id="L05_ProductInterfaces" style={{ perspective: 1800 }}>
            {[2, 1, 0].map((i) => {
              const d = docs[i];
              return (
                <div
                  key={i}
                  style={{
                    position: 'absolute', left: d.x - 170, top: d.y - 210, width: 340, height: 420, opacity: d.opacity,
                    transform: `rotate(${d.rot}deg) rotateY(${d.ry}deg) scale(${d.scale})`, borderRadius: 20, boxShadow: SHADOWS.lightCardHero,
                  }}
                >
                  <SvgAsset assetId="AST-GFX-001" width={340} />
                  <div style={{ position: 'absolute', left: 22, top: 24, padding: '8px 16px', borderRadius: RADII.badgePill, background: [SCALES.sky['100'], SCALES.lavender['100'], SCALES.apricot['100']][i] }}>
                    <Text role="uiBodyExcerpt" env={ENV} surface={[SCALES.sky['100'], SCALES.lavender['100'], SCALES.apricot['100']][i]} weight={600} style={{ fontSize: 24, whiteSpace: 'nowrap' }}>
                      {DOC_LABELS[i]}
                    </Text>
                  </div>
                </div>
              );
            })}
          </Layer>
        </CameraRig>

        {/* Screen-space typography (stable reading; outside camera so margins hold) */}
        <Layer id="L07_Headlines">
          <div style={{ position: 'absolute', left: LEFT, top: RULE_Y, height: 6, width: 148 * ruleT, borderRadius: 3, background: `linear-gradient(90deg, ${SCALES.lavender['500']}, ${SCALES.sky['300']})` }} />
          <div style={{ position: 'absolute', left: LEFT - 1, top: RULE_Y - 3, width: 12, height: 12, borderRadius: 6, background: SCALES.lavender['500'] }} />
          {m <= W.heroExit[1] ? (
            <Headline top={HERO_TOP}>
              <MaskedLine text={HERO_LINES[0]} inT={heroLead.op} outT={heroOut[0]} />
              <MaskedLine text={HERO_LINES[1]} inT={hero.op} outT={heroOut[1]} />
            </Headline>
          ) : null}
          {m >= PROB.kf[0][0] - 4 && m <= W.probExit[1] + 3 ? (
            <Headline top={PROB_TOP}>
              <MaskedLine text={PROB_LINES[0]} inT={probLead.op} outT={probOut[0]} />
              <MaskedLine text={PROB_LINES[1]} inT={prob.op} outT={probOut[1]} />
            </Headline>
          ) : null}
          {m >= CLARITY.kf[0][0] - 4 ? (
            <Headline top={CLARITY_TOP}>
              <MaskedLine text={CLARITY_LINES[0]} inT={clarityLead.op} />
              <MaskedLine text={CLARITY_LINES[1]} inT={clarity.op} />
            </Headline>
          ) : null}
          {DOMAINS.map((d, i) => (pills[i] > 0 ? (
            <div
              key={d}
              style={{
                position: 'absolute', left: PILL_X[i], top: PILL.top, width: PILL_W[d], height: PILL.h, borderRadius: PILL.h / 2,
                background: BRIM_DOMAINS[d].fill, color: BRIM_DOMAINS[d].foreground, opacity: pills[i], transform: `scale(${mix(0.88, 1, pills[i])})`,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_STACKS.mono, fontWeight: 600, fontSize: PILL.font,
              }}
            >
              {d}
            </div>
          ) : null))}
        </Layer>
      </AbsoluteFill>

      {captionOpacity > 0 ? <ExhibitionCaption env={ENV} text={SILENT_CAPTION} opacity={captionOpacity} /> : null}
    </AbsoluteFill>
  );
};

const seg1Visible = (l: { seg1: Array<{ x: number; y: number }> }) => Math.hypot(l.seg1[1].x - l.seg1[0].x, l.seg1[1].y - l.seg1[0].y) > 1;
