// Internal technical test reel for Phase 11. NOT film content: it exercises every environment,
// the type system, primitives, camera math, cursor, placeholders and qualification badges.
// All copy is read from the canonical timeline by shot ID; nothing about the product is invented.
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { BackgroundStage } from '../components/BackgroundStage';
import { CursorLayer } from '../components/CursorLayer';
import { ExhibitionCaption } from '../components/ExhibitionCaption';
import { PlaceholderFrame } from '../components/PlaceholderFrame';
import { SafeAreaGuides } from '../components/SafeAreaGuides';
import { Layer, SafeArea } from '../components/SceneContainer';
import { SvgAsset } from '../components/SvgAsset';
import { QualificationBadge, Text } from '../components/Typography';
import { PLACEHOLDER_LABEL } from '../data/productionLock';
import { BRIM_DOMAINS, ENVIRONMENTS, NEUTRAL, SHADOWS, UI, type EnvironmentName } from '../data/theme';
import { SHOTS } from '../data/timeline';
import { FONT_STACKS, RADII, SPACING } from '../data/typography';
import { cursorClick, cursorMove, depthFlatten, fade, finalHold, horizonArc, modeToggle, slide, stagger, textType, tilt25D, citationReveal } from '../motion/primitives';

export const SEGMENT_FRAMES = 40;
const BLEND_FRAMES = 12;

const copy = (shotId: string): string => {
  const s = SHOTS.find((x) => x.shotId === shotId);
  if (!s) throw new Error(`Unknown shot ${shotId}`);
  return s.onScreenCopy;
};

interface Segment { env: EnvironmentName; label: string; Body: React.FC<{ f: number }> }

const Card: React.FC<{ bg: string; children: React.ReactNode; style?: React.CSSProperties }> = ({ bg, children, style }) => (
  <div style={{ background: bg, borderRadius: RADII.standardCard, padding: SPACING.cardPaddingPx.standard, boxShadow: SHADOWS.lightCardElevated, ...style }}>{children}</div>
);

const SEGMENTS: Segment[] = [
  {
    env: 'offWhiteClarity',
    label: 'Bright editorial · env.offWhiteClarity',
    Body: ({ f }) => {
      const items = stagger(f, 6, 4, 5, 16);
      const head = slide(f, { start: 2, end: 20 }, 0, 24);
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <Text role="heroHeadline" env="offWhiteClarity" style={{ opacity: head.opacity, transform: `translateY(${head.translateY}px)` }}>{copy('S01-SH01')}</Text>
          <div style={{ display: 'flex', gap: 28, alignItems: 'baseline' }}>
            {[600, 700, 800].map((w) => <Text key={w} role="uiCardHeading" env="offWhiteClarity" weight={w}>Manrope {w}</Text>)}
            {[400, 500, 600].map((w) => <Text key={w} role="uiBodyExcerpt" env="offWhiteClarity" weight={w} tone="secondary">DM Sans {w}</Text>)}
            {[400, 600].map((w) => <Text key={w} role="technicalBadge" env="offWhiteClarity" weight={w}>JetBrains Mono {w}</Text>)}
          </div>
          <div style={{ display: 'flex', gap: 24 }}>
            {(['AST-GFX-003', 'AST-GFX-004', 'AST-GFX-005', 'AST-GFX-006'] as const).map((id, i) => (
              <div key={id} style={{ opacity: items[i].opacity, transform: `translateY(${items[i].translateY}px)` }}>
                <SvgAsset assetId={id} width={300} />
              </div>
            ))}
          </div>
        </div>
      );
    },
  },
  {
    env: 'lavenderReveal',
    label: 'Lavender reveal · env.lavenderReveal',
    Body: ({ f }) => (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 36, paddingTop: 80, ...fade(f, { start: 4, end: 20 }) }}>
        <PlaceholderFrame slot="LOGO_VECTOR_MASTER" assetId="AST-MIS-LOGO-01" width={820} height={300} note="Official RevClyra logo pending (DEC-11). Never recreated or recolored." />
        <Text role="heroHeadline" env="lavenderReveal">{copy('S02-SH01')}</Text>
      </div>
    ),
  },
  {
    env: 'lavenderSoft',
    label: 'Soft lavender · env.lavenderSoft · composer reconstruction',
    Body: ({ f }) => {
      const typed = textType(f, { start: 6, end: 30 }, copy('S03-SH02'));
      const cur = cursorMove(f, { start: 4, end: 26 }, { x: 640, y: 760 }, { x: 1488, y: 566 }, -60);
      const click = cursorClick(f, { start: 28, end: 38 });
      return (
        <>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24, paddingTop: 150 }}>
            <Text role="technicalBadge" env="lavenderSoft" tone="secondary">{PLACEHOLDER_LABEL} · cinematic reconstruction (not a product capture)</Text>
            <div style={{ width: 1080, height: 120, background: UI.composerBg, border: `2px solid ${UI.composerBorder}`, borderRadius: 26, display: 'flex', alignItems: 'center', padding: '0 20px 0 36px', boxSizing: 'border-box', boxShadow: SHADOWS.lightCardHero }}>
              <Text role="uiBodyExcerpt" env="offWhiteClarity" surface={UI.composerBg} color={UI.assistantResponseFg} style={{ flex: 1 }}>
                {typed.visibleText}{typed.caretVisible ? '|' : ''}
              </Text>
              <div style={{ width: 84, height: 84, borderRadius: 20, background: UI.sendButtonBg, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${click.scale})` }}>
                <Text role="uiCardHeading" env="offWhiteClarity" surface={UI.sendButtonBg} color={UI.sendButtonFg}>↑</Text>
              </div>
            </div>
          </div>
          <CursorLayer x={cur.x} y={cur.y} pressScale={click.scale} ringRadius={click.ringRadius} ringOpacity={click.ringOpacity} />
        </>
      );
    },
  },
  {
    env: 'productNeutral',
    label: 'White product surface · env.productNeutral',
    Body: ({ f }) => {
      const c1 = citationReveal(f, { start: 10, end: 30 });
      const c2 = citationReveal(f, { start: 14, end: 34 });
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <Card bg={UI.assistantResponseBg} style={{ ...fade(f, { start: 2, end: 16 }) }}>
            <PlaceholderFrame slot="DEMO_A01_EXCERPT" assetId="AST-MIS-UI-SCHOLAR" width={1600} height={220} note="A-01 answer must come from a live isolated Scholar capture (DEC-08/12)." />
          </Card>
          <div style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
            {[c1, c2].map((c, i) => (
              <Card key={i} bg={UI.referenceCardBg} style={{ opacity: c.opacity, transform: `translateY(${c.translateY}px)`, padding: 14 }}>
                <PlaceholderFrame slot={`CITE-0${i + 1}`} assetId="AST-MIS-UI-SCHOLAR" width={500} height={150} />
              </Card>
            ))}
            <SvgAsset assetId="AST-GFX-009" width={460} style={fade(f, { start: 16, end: 30 })} />
          </div>
        </div>
      );
    },
  },
  {
    env: 'offWhiteClarity',
    label: 'Scholar / Sprint · DEC-15 neutral Model-Only badge',
    Body: ({ f }) => {
      const t = modeToggle(f, { start: 8, end: 24 }, 0, 280);
      const sc = BRIM_DOMAINS.SOM; const sp = BRIM_DOMAINS.CC;
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <div style={{ position: 'relative', width: 560, height: 72, borderRadius: 36, background: NEUTRAL.softGray, border: `2px solid ${NEUTRAL.border}` }}>
            <div style={{ position: 'absolute', top: 6, left: 6 + t.indicatorX, width: 268, height: 56, borderRadius: 28, background: NEUTRAL.white, boxShadow: SHADOWS.lightCardElevated }} />
          </div>
          <div style={{ display: 'flex', gap: 40 }}>
            <Card bg={sc.fill} style={{ width: 760, display: 'flex', flexDirection: 'column', gap: 18 }}>
              <Text role="sectionTitle" env="offWhiteClarity" surface={sc.fill}>Scholar</Text>
              <Text role="uiBodyExcerpt" env="offWhiteClarity" surface={sc.fill}>{copy('S05-SH02').split('|')[0].trim()}</Text>
            </Card>
            <Card bg={sp.fill} style={{ width: 760, display: 'flex', flexDirection: 'column', gap: 18 }}>
              <Text role="sectionTitle" env="offWhiteClarity" surface={sp.fill}>Sprint</Text>
              <QualificationBadge kind="modelOnlyUnverified" />
            </Card>
          </div>
        </div>
      );
    },
  },
  {
    env: 'graphiteCinematic',
    label: 'Cinematic graphite · env.graphiteCinematic (S07 only)',
    Body: ({ f }) => {
      const tilt = f < 24 ? tilt25D(f, { start: 0, end: 22 }, 8, -5) : depthFlatten(f, { start: 24, end: 38 }, 8, -5);
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
          <Text role="sectionTitle" env="graphiteCinematic">{copy('S07-SH02')}</Text>
          <div style={{ display: 'flex', gap: 40, transform: `perspective(2400px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)` }}>
            <SvgAsset assetId="AST-GFX-002" width={460} />
            <SvgAsset assetId="AST-GFX-007" width={460} />
            <SvgAsset assetId="AST-GFX-008" width={460} />
          </div>
          <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
            <Text role="uiBodyExcerpt" env="graphiteCinematic" tone="secondary">Structured BRIM Folders</Text>
            <QualificationBadge kind="preliminaryKeywordTopicEvidence" dark />
          </div>
        </div>
      );
    },
  },
  {
    env: 'apricotCollab',
    label: 'Soft apricot · env.apricotCollab',
    Body: ({ f }) => (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 30, ...fade(f, { start: 2, end: 18 }) }}>
        <Text role="sectionTitle" env="apricotCollab">{copy('S08-SH02')}</Text>
        <QualificationBadge kind="separateTeamAction" />
        <div style={{ display: 'flex', gap: 40, alignItems: 'center' }}>
          <SvgAsset assetId="AST-GFX-010" width={760} />
          <PlaceholderFrame slot="DEMO_HUB01_CAPTURE" assetId="AST-MIS-UI-HUB" width={760} height={300} />
        </div>
      </div>
    ),
  },
  {
    env: 'spectrumConvergence',
    label: 'Signature Spectrum · env.spectrumConvergence',
    Body: ({ f }) => {
      const arc = horizonArc(f, { start: 4, end: 30 }, 1);
      return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 40, paddingTop: 160 }}>
          <Text role="heroHeadline" env="spectrumConvergence" style={{ textAlign: 'center', maxWidth: 1400 }}>{copy('S09-SH02')}</Text>
          <div style={{ clipPath: `inset(0 ${arc.strokeDashoffset * 100}% 0 0)` }}>
            <SvgAsset assetId="AST-GFX-012" width={1100} />
          </div>
        </div>
      );
    },
  },
  {
    env: 'offWhiteClarity',
    label: 'Off-white finale · static hold demo (prim.finalHold)',
    Body: ({ f }) => {
      const hold = f >= 20 ? finalHold(f, { start: 20, end: SEGMENT_FRAMES - 1 }) : { opacity: fade(f, { start: 0, end: 18 }).opacity };
      return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 34, paddingTop: 140, opacity: hold.opacity }}>
          <PlaceholderFrame slot="LOGO_VECTOR_MASTER" assetId="AST-MIS-LOGO-01" width={760} height={260} />
          <Text role="sectionTitle" env="offWhiteClarity">{copy('S10-SH03').split('—')[1].trim()}</Text>
        </div>
      );
    },
  },
];

export const FOUNDATION_PREVIEW_FRAMES = SEGMENTS.length * SEGMENT_FRAMES;
/** Representative frame (settled) for each segment, used by the verification stills. */
export const representativeFrame = (index: number) => index * SEGMENT_FRAMES + 32;

export const RevClyraFoundationPreview: React.FC = () => {
  const frame = useCurrentFrame();
  const { width } = useVideoConfig();
  const i = Math.min(SEGMENTS.length - 1, Math.floor(frame / SEGMENT_FRAMES));
  const seg = SEGMENTS[i];
  const f = frame - i * SEGMENT_FRAMES;
  const prev = i > 0 ? SEGMENTS[i - 1].env : seg.env;
  const blend = f < BLEND_FRAMES && prev !== seg.env ? f / BLEND_FRAMES : 1;
  const e = ENVIRONMENTS[seg.env];
  return (
    <AbsoluteFill>
      <BackgroundStage env={blend < 1 ? prev : seg.env} to={blend < 1 ? seg.env : undefined} t={blend} />
      <Layer id="L08_SupportingText">
        <div style={{ position: 'absolute', left: SPACING.safeMarginsPx.horizontal, top: 24, width: width - 2 * SPACING.safeMarginsPx.horizontal, display: 'flex', justifyContent: 'space-between', fontFamily: FONT_STACKS.mono, fontSize: 18, color: e.textSecondary ?? e.textPrimary }}>
          <span>RevClyraFoundationPreview · {PLACEHOLDER_LABEL} · {i + 1}/{SEGMENTS.length} {seg.label}</span>
          <span>f{frame}</span>
        </div>
      </Layer>
      <Layer id="L07_Headlines">
        <SafeArea>
          <seg.Body f={f} />
        </SafeArea>
      </Layer>
      <ExhibitionCaption env={seg.env} text={`Exhibition caption lane · ${e.label}`} />
      <SafeAreaGuides />
    </AbsoluteFill>
  );
};
