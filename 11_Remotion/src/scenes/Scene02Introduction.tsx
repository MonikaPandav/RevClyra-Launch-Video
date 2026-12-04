// S02 — Introducing RevClyra (Act II, master 360–749, local 0–389). Phase 12 internal implementation, V1.
//
// Concept — the S01 V2 language continues: one transformation per shot, three compositions.
//   SH01 (360–479) Brand moment inside the arriving T-01 lavender wipe. S02 content exists only in the
//                  region the wipe has revealed (fixes the f360 pop). Translucent 45 deg planes continue
//                  S01's bands. "RevClyra" lands as DISCLOSED TEMPORARY DISPLAY TYPE in a replaceable logo
//                  slot (official logo AST-MIS-LOGO-* missing); "Meet" settles above it; the S01 four-colour
//                  domain underline returns beneath it.
//   SH02 (480–599) Category statement: the name docks to an eyebrow; the underline GROWS into a full-bleed
//                  SOM/CC/CI/FI-CA band carrying "SAP BRIM"; "AI Knowledge Assistant" below.
//   SH03 (600–749) The band collapses into the accent strip of a DISCLOSED CONCEPTUAL workspace: Phase 14D frames
//                  the approved mockup AST-CONCEPT-UI-01 (AST-MIS-UI-CHAT runtime capture still missing) behind the
//                  frontend-styled hero composer; cam.axialPush moves onto the composer, which takes focus for T-02.
//
// Pure function of the master frame. Deviations: 13_Quality_Assurance/REVCLYRA_S02_QUALITY_REPORT.md.
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import type { AudioMode } from '../components/AudioTrackLayer';
import { CameraRig } from '../components/CameraRig';
import { ConceptualComposer } from '../components/ConceptualComposer';
import { ExhibitionCaption } from '../components/ExhibitionCaption';
import { LogoSlot } from '../components/LogoSlot';
import { Layer } from '../components/SceneContainer';
import { Text } from '../components/Typography';
import { getBlueprintObject, getBlueprintShot, getTransition, layerZ, type EaseName } from '../data/blueprint';
import { DEFAULT_RENDER_MODE, type RenderMode } from '../data/renderConfig';
import { BRIM_DOMAINS, NEUTRAL, SCALES, SHADOWS, type EnvironmentName } from '../data/theme';
import { SHOTS, type TimelineScene } from '../data/timeline';
import { evaluateCamera } from '../motion/camera';
import { mix, progress } from '../motion/easing';
import { evaluateObject } from '../motion/evaluateObject';
import { diagonalWipe } from '../motion/primitives';
import type { BrimDomain } from '../components/ModuleCard';
import { WorkspaceBackdrop, WorkspaceNote } from './workspaceStage';

const ENV: EnvironmentName = 'lavenderReveal';
const DOMAINS: BrimDomain[] = ['SOM', 'CC', 'CI', 'FI-CA'];

// ---------- Canonical anchors ----------
const shot = (id: string) => {
  const s = SHOTS.find((x) => x.shotId === id);
  if (!s) throw new Error(`Unknown shot ${id}`);
  return s;
};
const SH1 = shot('S02-SH01');
const SH2 = shot('S02-SH02');
const SH3 = shot('S02-SH03');
const T01 = getTransition('T-01');
const T02 = getTransition('T-02');
const GLOW = getBlueprintObject('obj.s02.radialGlow'); // 360 -> 395
const LOGO = getBlueprintObject('obj.s02.logoPlaceholder'); // 384 -> 410 (name as temporary display type)
const MEET = getBlueprintObject('obj.s02.meetHeadline'); // 392 -> 414
const CATEGORY = getBlueprintObject('obj.s02.categorySubhead'); // 486 -> 506
const SHELL = getBlueprintObject('obj.s02.workspaceShell'); // 495 -> 525 (re-timed into SH03, deviation S2-D2)
const COMPOSER_HEAD = getBlueprintObject('obj.s02.composerHeadline'); // 615 -> 635
const COMPOSER = getBlueprintObject('obj.chatComposer'); // 600 -> 645
const SHELL_SHIFT = SH3.masterStart - 4 - SHELL.kf[0][0]; // shell entrance starts 4 f before SH03
const BRAND_HOLD_END = 468; // S02 spec: "54 f (1.8s) brand settle [f414..468]"
const COMPOSER_HOLD_END = 720; // S02 spec: "60 f (2.0s) composer framing [f660..720]"

type Win = readonly [number, number];
const W = {
  planesIn: [SH1.masterStart, SH1.masterStart + 32],
  underlineIn: [MEET.kf[1][0] - 2, MEET.kf[1][0] + 16], // 412 -> 430
  disclosureOut: [BRAND_HOLD_END - 6, BRAND_HOLD_END + 6],
  meetOut: [BRAND_HOLD_END - 2, BRAND_HOLD_END + 12],
  dock: [BRAND_HOLD_END + 2, SH2.masterStart + 16],
  bandGrow: [SH2.masterStart, SH2.masterStart + 28],
  planesOut: [SH2.masterStart + 6, SH2.masterStart + 30],
  words: [CATEGORY.kf[0][0] + 10, CATEGORY.kf[1][0] + 14],
  sh2Out: [SH3.masterStart - 16, SH3.masterStart - 2],
  bandCollapse: [SH3.masterStart - 12, SH3.masterStart + 12],
  glowOut: [SH3.masterStart - 10, SH3.masterStart + 10],
  focus: [COMPOSER_HOLD_END - 32, COMPOSER_HOLD_END - 4],
  headlineOut: [COMPOSER_HOLD_END + 2, COMPOSER_HOLD_END + 18],
  caption: [COMPOSER_HEAD.kf[1][0] - 3, COMPOSER_HOLD_END - 4],
} as const satisfies Record<string, Win>;

// ---------- Copy ----------
const copy = (id: string) => shot(id).onScreenCopy;
const MEET_WORDS = copy('S02-SH01').split(' '); // ["Meet", "RevClyra"]
if (MEET_WORDS.length !== 2) throw new Error('S02-SH01 copy changed; re-check the brand lockup split');
const CATEGORY_WORDS = copy('S02-SH02').split(' '); // SAP BRIM AI Knowledge Assistant
const CATEGORY_LINE1 = CATEGORY_WORDS.slice(0, 2).join(' '); // SAP BRIM
const CATEGORY_LINE2 = CATEGORY_WORDS.slice(2); // AI / Knowledge / Assistant
if ([CATEGORY_LINE1, ...CATEGORY_LINE2].join(' ') !== copy('S02-SH02')) throw new Error('Category split altered copy');
const COMPOSER_LINE = copy('S02-SH03');
// Silent-exhibition caption for S02-SH03 (06_Storyboard/REVCLYRA_SILENT_STORYBOARD.md).
const SILENT_CAPTION = 'Ask SAP BRIM questions in plain language.';
const LOGO_DEPENDENCIES = ['AST-MIS-LOGO-01', 'AST-MIS-LOGO-03'];

// ---------- Layout ----------
const NAME_PX = 240;
const SLOT = { w: 1120, h: 320, left: 400, top: 370 } as const; // h 320: clears the "y" descender (iteration-1 fix)
const SLOT_CY = SLOT.top + SLOT.h / 2;
const MEET_TOP = 290;
const MEET_PX = 72;
const EYEBROW = { cy: 196, scale: 0.3 } as const;
const UNDERLINE = { top: 772, h: 14, width: 1000, gap: 16 } as const;
const UL_SEG = (UNDERLINE.width - 3 * UNDERLINE.gap) / 4;
const UL_X0 = (1920 - UNDERLINE.width) / 2;
const BAND = { top: 380, h: 260 } as const;
const CAT1_PX = 220;
const CAT2_PX = 96;
const CAT2_TOP = 690;
// Conceptual workspace (world coordinates; cam.axialPush scales about the blueprint pivot).
const WIN = { x: 220, y: 300, w: 1480, h: 620, header: 64, radius: 30 } as const;
const COMP = { w: 1120, h: 230, cx: 960, cy: 560 } as const;
const HEAD_TOP = 84;
const HEAD_PX = 96;

const win = (f: number, w: Win, ease: EaseName = 'ease.entrance') => progress(f, w[0], w[1], ease);
const polygon = (pts: Array<[number, number]>) => `polygon(${pts.map(([x, y]) => `${x}px ${y}px`).join(', ')})`;

// Phase 14 RC-P1-01..03: px clip padding. em padding resolved against the wrapper's inherited 16 px and clipped
// descenders of 60-150 px display type; the negative margins keep layout identical.
const MASK_PAD_TOP = 12;
const MASK_PAD_BOTTOM = 40;
/** Masked line/word: rises from behind its own baseline and exits upward. */
const Masked: React.FC<{ inT: number; outT?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ inT, outT = 0, children, style }) => (
  <div style={{ overflow: 'hidden', paddingTop: MASK_PAD_TOP, paddingBottom: MASK_PAD_BOTTOM, marginTop: -MASK_PAD_TOP, marginBottom: -MASK_PAD_BOTTOM, ...style }}>
    <div style={{ transform: `translateY(${(1 - inT) * 100 - outT * 100}%)`, opacity: Math.min(inT, 1 - outT) }}>{children}</div>
  </div>
);
const Display: React.FC<{ px: number; weight?: number; tracking?: number; children: React.ReactNode }> = ({ px, weight = 800, tracking = -0.035, children }) => (
  <Text role="heroHeadline" env={ENV} weight={weight} style={{ fontSize: px, lineHeight: 1.02, letterSpacing: `${tracking}em`, whiteSpace: 'nowrap' }}>{children}</Text>
);

// ---------- Scene ----------
export const Scene02Introduction: React.FC<{ scene: TimelineScene; mode?: AudioMode; renderMode?: RenderMode }> = ({ scene, mode = 'main', renderMode = DEFAULT_RENDER_MODE }) => {
  const m = useCurrentFrame() + scene.masterStart;
  const { width, height } = useVideoConfig();
  const shotId = m <= SH1.masterEnd ? SH1.shotId : m <= SH2.masterEnd ? SH2.shotId : SH3.shotId;
  const camera = getBlueprintShot(shotId).camera;

  // T-01 incoming: S02 exists only inside the region the lavender wipe has revealed.
  const wipe = diagonalWipe(m, { start: T01.masterRange[0], end: T01.masterRange[1] }, width, height, 45);
  const revealClip = m <= T01.masterRange[1] ? wipe.clipPath : undefined;

  // ===== SH01 =====
  const planes = win(m, W.planesIn) * (1 - win(m, W.planesOut, 'ease.exit'));
  const planeDrift = mix(0, 60, progress(m, SH1.masterStart, SH2.masterStart + 30, 'ease.linear'));
  const glow = evaluateObject(GLOW, m).op * (1 - win(m, W.glowOut, 'ease.exit'));
  const logo = evaluateObject(LOGO, m);
  const meet = evaluateObject(MEET, m);
  const meetOut = win(m, W.meetOut, 'ease.exit');
  const disclosure = 1 - win(m, W.disclosureOut, 'ease.exit');
  const dock = win(m, W.dock, 'ease.transform');
  const eyebrowOut = win(m, W.sh2Out, 'ease.exit');

  // ===== SH02: underline -> band -> (SH03) workspace accent strip =====
  const ulIn = DOMAINS.map((_, i) => progress(m, W.underlineIn[0] + i * 3, W.underlineIn[1] + i * 3, 'ease.transform'));
  const grow = DOMAINS.map((_, i) => progress(m, W.bandGrow[0] + i * 3, W.bandGrow[1] + i * 3, 'ease.transform'));
  const collapse = DOMAINS.map((_, i) => progress(m, W.bandCollapse[0] + i * 2, W.bandCollapse[1] + i * 2, 'ease.transform'));
  const cat1 = evaluateObject(CATEGORY, m);
  const sh2Out = win(m, W.sh2Out, 'ease.exit');
  const wordIn = CATEGORY_LINE2.map((_, i) => progress(m, W.words[0] + i * 5, W.words[0] + i * 5 + 16, 'ease.entrance'));

  // ===== SH03: workspace + composer (world space under cam.axialPush) =====
  const cam = evaluateCamera(camera, m);
  const toScreen = (x: number, y: number) => ({ x: cam.pivotX + (x - cam.pivotX) * cam.scale + cam.translateX, y: cam.pivotY + (y - cam.pivotY) * cam.scale });
  const shell = evaluateObject(SHELL, m - SHELL_SHIFT);
  const comp = evaluateObject(COMPOSER, m);
  const focus = win(m, W.focus, 'ease.transform');
  const caret = Math.floor(Math.max(0, m - SH3.masterStart) / 15) % 2 === 0;
  const head = evaluateObject(COMPOSER_HEAD, m);
  const headOut = win(m, W.headlineOut, 'ease.exit');
  const stripSeg = WIN.w / 4;
  const stripDone = collapse.every((c) => c >= 1);

  const captionOpacity = mode === 'silent' ? win(m, [W.caption[0], W.caption[0] + 8]) * (1 - win(m, [W.caption[1] - 8, W.caption[1]], 'ease.exit')) : 0;

  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ zIndex: layerZ('L02_AmbientLighting'), clipPath: revealClip }}>
        {/* L02 light: white bloom behind the brand moment */}
        <Layer id="L02_AmbientLighting" style={{ opacity: glow }}>
          <div style={{ position: 'absolute', left: 960 - 760, top: 520 - 600, width: 1520, height: 1200, borderRadius: '50%', background: `radial-gradient(ellipse, ${NEUTRAL.white} 0%, transparent 64%)` }} />
        </Layer>

        {/* L03 translucent 45 deg planes (continuity with S01's bands and the T-01 seam) */}
        {planes > 0 ? (
          <Layer id="L03_EnvironmentalGraphics" style={{ opacity: planes }}>
            {[
              { x: -260, w: 560, c: NEUTRAL.white, o: 0.34 },
              { x: 820, w: 240, c: SCALES.apricot['300'], o: 0.22 },
              { x: 1420, w: 440, c: NEUTRAL.white, o: 0.26 },
            ].map((p, i) => (
              <AbsoluteFill key={i} style={{ background: p.c, opacity: p.o, clipPath: polygon([[p.x + planeDrift + height, 0], [p.x + planeDrift + height + p.w, 0], [p.x + planeDrift + p.w, height], [p.x + planeDrift, height]]) }} />
            ))}
          </Layer>
        ) : null}

        {/* ===== SH03 world: conceptual workspace + composer ===== */}
        {m >= SH3.masterStart - 4 ? (
          <CameraRig camera={camera} masterFrame={m}>
            <Layer id="L05_ProductInterfaces">
              <div style={{
                position: 'absolute', left: WIN.x, top: WIN.y + shell.dy, width: WIN.w, height: WIN.h, transform: `scale(${shell.scale})`, opacity: shell.op,
                background: NEUTRAL.white, border: `1.5px solid ${NEUTRAL.border}`, borderRadius: WIN.radius, boxShadow: SHADOWS.lightCardHero, overflow: 'hidden',
              }}>
                {/* header: domain accent strip (lands from the SH02 band) + disclosure */}
                <div style={{ position: 'absolute', left: 0, top: 0, width: WIN.w, height: 8, display: 'flex', opacity: stripDone ? 1 : 0 }}>
                  {DOMAINS.map((d) => <div key={d} style={{ flex: 1, background: BRIM_DOMAINS[d].fill }} />)}
                </div>
                {/* Phase 14D: approved conceptual mockup AST-CONCEPT-UI-01 (welcome screen, no messages) behind the hero composer */}
                <WorkspaceBackdrop renderMode={renderMode} veil={focus} />
                <WorkspaceNote renderMode={renderMode} />
              </div>
              <div style={{
                position: 'absolute', left: COMP.cx - COMP.w / 2, top: COMP.cy - COMP.h / 2 + shell.dy, transform: `scale(${comp.scale})`, opacity: Math.min(comp.op, shell.op),
              }}>
                <ConceptualComposer width={COMP.w} height={COMP.h} caretVisible={caret} focus={focus} />
              </div>
            </Layer>
          </CameraRig>
        ) : null}

        {/* ===== Screen-space typography & colour (stable reading; margins hold) ===== */}
        <Layer id="L07_Headlines">
          {/* Four-colour domain underline (SH01) -> full-bleed band (SH02) -> workspace accent strip (SH03) */}
          {m >= W.underlineIn[0] && !stripDone ? DOMAINS.map((d, i) => {
            const ul = { x: UL_X0 + i * (UL_SEG + UNDERLINE.gap), y: UNDERLINE.top, w: UL_SEG * mix(0.25, 1, ulIn[i]), h: UNDERLINE.h };
            const band = { x: (i * width) / 4, y: BAND.top, w: width / 4 + 1, h: BAND.h };
            const s0 = toScreen(WIN.x + i * stripSeg, WIN.y + shell.dy);
            const strip = { x: s0.x, y: s0.y, w: stripSeg * cam.scale, h: 8 * cam.scale };
            const g = grow[i]; const c = collapse[i];
            const r = {
              x: mix(mix(ul.x, band.x, g), strip.x, c), y: mix(mix(ul.y, band.y, g), strip.y, c),
              w: mix(mix(ul.w, band.w, g), strip.w, c), h: mix(mix(ul.h, band.h, g), strip.h, c),
            };
            const radius = mix(mix(UNDERLINE.h / 2, 0, g), 0, c);
            // Band lift: soft shadow while it is a band, so the SOM (lavender) segment separates from the lavender
            // environment (iteration-1 fix); fades as the band collapses into the workspace strip.
            const lift = g * (1 - c);
            return <div key={d} style={{ position: 'absolute', left: r.x, top: r.y, width: r.w, height: r.h, borderRadius: radius, background: BRIM_DOMAINS[d].fill, opacity: ulIn[i], boxShadow: lift > 0.01 ? SHADOWS.lightCardHero : undefined, zIndex: lift > 0.01 ? 0 : undefined }} />;
          }) : null}

          {/* "Meet" (SH01) */}
          {m < W.meetOut[1] ? (
            <div style={{ position: 'absolute', left: 0, top: MEET_TOP, width, display: 'flex', justifyContent: 'center' }}>
              <Masked inT={meet.op} outT={meetOut}><Display px={MEET_PX} weight={600} tracking={-0.02}>{MEET_WORDS[0]}</Display></Masked>
            </div>
          ) : null}

          {/* Product name as disclosed temporary display type, docking to an eyebrow (SH01 -> SH02) */}
          {logo.op > 0 && eyebrowOut < 1 ? (
            <div style={{
              position: 'absolute', left: SLOT.left, top: SLOT.top, opacity: logo.op * (1 - eyebrowOut),
              transform: `translateY(${mix(0, EYEBROW.cy - SLOT_CY, dock) - eyebrowOut * 30}px) scale(${logo.scale * mix(1, EYEBROW.scale, dock)})`,
            }}>
              <LogoSlot assetIds={LOGO_DEPENDENCIES} width={SLOT.w} height={SLOT.h} disclosureOpacity={disclosure} renderMode={renderMode}>
                <Display px={NAME_PX} tracking={mix(0.02, -0.04, logo.op)}>{MEET_WORDS[1]}</Display>
              </LogoSlot>
            </div>
          ) : null}

          {/* Category statement (SH02) */}
          {m >= CATEGORY.kf[0][0] - 2 && sh2Out < 1 ? (
            <>
              <div style={{ position: 'absolute', left: 0, top: BAND.top + (BAND.h - CAT1_PX * 1.02) / 2, width, display: 'flex', justifyContent: 'center' }}>
                <Masked inT={cat1.op} outT={sh2Out}><Display px={CAT1_PX}>{CATEGORY_LINE1}</Display></Masked>
              </div>
              <div style={{ position: 'absolute', left: 0, top: CAT2_TOP, width, display: 'flex', justifyContent: 'center', gap: CAT2_PX * 0.28 }}>
                {CATEGORY_LINE2.map((w, i) => (
                  <Masked key={w} inT={wordIn[i]} outT={progress(m, W.sh2Out[0] + i * 2, W.sh2Out[1] + i * 2, 'ease.exit')}>
                    <Display px={CAT2_PX} weight={700} tracking={-0.025}>{w}</Display>
                  </Masked>
                ))}
              </div>
            </>
          ) : null}

          {/* "One focused conversation." (SH03) */}
          {m >= COMPOSER_HEAD.kf[0][0] - 2 && headOut < 1 ? (
            <div style={{ position: 'absolute', left: 0, top: HEAD_TOP, width, display: 'flex', justifyContent: 'center' }}>
              <Masked inT={head.op} outT={headOut}><Display px={HEAD_PX} weight={700} tracking={-0.03}>{COMPOSER_LINE}</Display></Masked>
            </div>
          ) : null}
        </Layer>
      </AbsoluteFill>

      {captionOpacity > 0 ? <ExhibitionCaption env={ENV} text={SILENT_CAPTION} opacity={captionOpacity} /> : null}
    </AbsoluteFill>
  );
};

/** Composer rect on screen at the last S02 frame (T-02 shared anchor hand-off for S03). */
export const S02_COMPOSER_HANDOFF = { worldCenter: [COMP.cx, COMP.cy], size: [COMP.w, COMP.h], t02: T02.masterRange } as const;
