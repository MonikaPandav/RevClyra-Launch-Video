import React from 'react';
import { CORE, mixColor, NEUTRAL, SCALES, SHADOWS, UI } from '../data/theme';
import { FONT_STACKS, RADII } from '../data/typography';
import { Text } from './Typography';

// Layout constants shared by the renderer and `composerGeometry` (single source for hit targets).
const PAD = { x: 30, y: 26 } as const;
const SEND_RATIO = 0.42;
const CHIP = { padY: 8, padX: 18, dot: 12, gap: 10, labelPx: 24, labelWidthEst: 84 } as const;
const BORDER = 2;
const RADIUS = 32;
/** Layout constants (S04 rebuilds the composer's parts outside the box when it morphs into the conversation). */
export const COMPOSER_LAYOUT = { pad: PAD, border: BORDER, radius: RADIUS, sendRatio: SEND_RATIO, sendRadius: 22, chip: CHIP } as const;

export interface ComposerInteraction {
  /** Typed input. When provided, the input row shows the text followed by the caret. */
  text?: string;
  /** Opacity of the empty skeleton line while `text` is provided (fades out as typing begins). */
  skeletonOpacity?: number;
  /** World-space font size of the typed text. */
  textPx?: number;
  /** 0..1 Scholar chip emphasis (rim + Signature Lavender fill) after it is confirmed. */
  scholarGlow?: number;
  /** Press scale for the Scholar chip (click dip). */
  scholarPress?: number;
  /** Press scale for the send button (click dip). */
  sendScale?: number;
  /** Expanding ripple around the send button (px radius beyond the button edge, 0..1 opacity). */
  sendRipple?: { radius: number; opacity: number };
}

/** The composer's "Scholar" mode chip. `glow` 0..1 = confirmed emphasis; `press` = click dip scale. */
export const ScholarChip: React.FC<{ glow?: number; press?: number }> = ({ glow = 0, press = 1 }) => {
  const chipBg = glow > 0 ? mixColor(SCALES.lavender['100'], SCALES.lavender['300'], glow) : SCALES.lavender['100'];
  const chipExtra: React.CSSProperties = glow > 0 || press !== 1
    ? { boxShadow: `0 0 0 ${2.5 * glow}px ${SCALES.lavender['500']}, 0 0 ${28 * glow}px ${SCALES.lavender['300']}`, transform: `scale(${press})` }
    : {};
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: CHIP.gap, padding: `${CHIP.padY}px ${CHIP.padX}px`, borderRadius: RADII.badgePill, background: chipBg, ...chipExtra }}>
      <div style={{ width: CHIP.dot, height: CHIP.dot, borderRadius: CHIP.dot / 2, background: UI.aiAvatarAccent, boxShadow: `0 0 0 3px ${SCALES.lavender['500']}` }} />
      <Text role="uiCardHeading" env="offWhiteClarity" surface={glow > 0 ? SCALES.lavender['300'] : chipBg} style={{ fontFamily: FONT_STACKS.body, fontSize: CHIP.labelPx, fontWeight: 600 }}>Scholar</Text>
    </div>
  );
};

/** The composer's ink send button (optional press scale and expanding ripple). */
export const SendButton: React.FC<{ size: number; scale?: number; ripple?: { radius: number; opacity: number }; relative?: boolean; style?: React.CSSProperties }> = ({ size, scale = 1, ripple, relative = false, style }) => (
  <div style={{ width: size, height: size, borderRadius: 22, background: UI.sendButtonBg, display: 'flex', alignItems: 'center', justifyContent: 'center', ...(relative ? { position: 'relative' as const } : {}), ...(scale !== 1 ? { transform: `scale(${scale})` } : {}), ...style }}>
    {ripple && ripple.opacity > 0 ? (
      <div style={{ position: 'absolute', left: -ripple.radius, top: -ripple.radius, width: size + 2 * ripple.radius, height: size + 2 * ripple.radius, borderRadius: 22 + ripple.radius, border: `3px solid ${UI.cursorClickPulse}`, boxSizing: 'border-box', opacity: ripple.opacity }} />
    ) : null}
    <Text role="uiCardHeading" env="offWhiteClarity" surface={UI.sendButtonBg} color={UI.sendButtonFg} style={{ fontSize: size * 0.5, lineHeight: 1 }}>↑</Text>
  </div>
);


// ---------------------------------------------------------------------------------------------
// Phase 14D — frontend-faithful composer (ChatInput.tsx + ModeToggle.tsx, BRIM_Deployment- @ 6a6c48b).
// Layout: textarea row on top; toolbar row below: [+] [zap High] ........ [mic] [send].
// "High" is ONE toggle: OFF = RAG Pipeline (Scholar, default) / ON = Direct LLM (Sprint).
// No invented Scholar/Sprint segmented control. Hero scale for exhibition readability.
// ---------------------------------------------------------------------------------------------
export const PLACEHOLDER_TEXT = 'Ask about SAP BRIM: billing, invoicing, FI-CA or subscriptions...';
const HERO = { radius: 28, border: 2, padX: 28, padY: 24, tool: 58, gap: 14, togglePadX: 20, toggleLabelPx: 25, toggleH: 54, iconPx: 24, textPx: 31 } as const;
/** Estimated High-toggle width (icon + label "High"); used for cursor targets and hand-offs. */
export const HIGH_TOGGLE_W = HERO.togglePadX * 2 + HERO.iconPx + 10 + 56;
export const HIGH_TOGGLE_H = HERO.toggleH;
/** Hero-scale geometry constants for S04's composer -> bubble morph. */
export const COMPOSER_HERO = HERO;

/** Lucide-style zap glyph (stroke). */
export const ZapIcon: React.FC<{ size: number; color: string }> = ({ size, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.2} strokeLinejoin="round" strokeLinecap="round">
    <path d="M13 2 L3 14 H12 L11 22 L21 10 H12 Z" />
  </svg>
);
const PlusIcon: React.FC<{ size: number; color: string }> = ({ size, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.2} strokeLinecap="round"><path d="M12 5 V19 M5 12 H19" /></svg>
);
const MicIcon: React.FC<{ size: number; color: string }> = ({ size, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="2.5" width="6" height="12" rx="3" />
    <path d="M5 11 a7 7 0 0 0 14 0 M12 18 V21.5" />
  </svg>
);
/** Send glyph (ink on orange: white on #FF6600 fails contrast). */
export const SendGlyph: React.FC<{ size: number; color: string }> = ({ size, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.2} strokeLinejoin="round" strokeLinecap="round">
    <path d="M22 2 L11 13 M22 2 L15 22 L11 13 L2 9 Z" />
  </svg>
);

/**
 * The real ModeToggle: one pill reading "High" with a zap icon. `on` 0..1 blends OFF (white, slate border:
 * RAG Pipeline default) to ON (orange border, soft-peach fill: Direct LLM). `hover` 0..1 = hover rim only.
 */
export const HighToggle: React.FC<{ on?: number; hover?: number; press?: number; scale?: number }> = ({ on = 0, hover = 0, press = 1, scale = 1 }) => {
  const bg = on > 0 ? mixColor(NEUTRAL.white, SCALES.apricot['50'], on) : NEUTRAL.white;
  const border = on > 0 ? mixColor(NEUTRAL.pearlGray, SCALES.apricot['500'], on) : NEUTRAL.pearlGray;
  const fg = on > 0.5 ? SCALES.apricot['700'] : NEUTRAL.graphite;
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: 10 * scale, height: HERO.toggleH * scale, padding: `0 ${HERO.togglePadX * scale}px`, boxSizing: 'border-box', borderRadius: 999, whiteSpace: 'nowrap',
      background: bg, border: `${2 * scale}px solid ${border}`, ...(press !== 1 ? { transform: `scale(${press})` } : {}),
      ...(hover > 0 ? { boxShadow: `0 0 0 ${4 * hover * scale}px ${SCALES.apricot['100']}, 0 0 ${24 * hover * scale}px ${SCALES.apricot['300']}` } : {}),
    }}>
      <ZapIcon size={HERO.iconPx * scale} color={SCALES.lime['700']} />
      <Text role="uiCardHeading" env="offWhiteClarity" surface={on > 0.5 ? SCALES.apricot['50'] : NEUTRAL.white} color={fg} style={{ fontFamily: FONT_STACKS.body, fontSize: HERO.toggleLabelPx * scale, fontWeight: 600, lineHeight: 1 }}>High</Text>
    </div>
  );
};

/**
 * Composer-local geometry (px, relative to the composer's top-left): toolbar targets and the text row.
 * `chip` is the High toggle (historical key kept so cursor code stays readable).
 */
export const composerGeometry = (width: number, height: number) => {
  const inL = HERO.border + HERO.padX;
  const inR = width - HERO.border - HERO.padX;
  const toolCy = height - HERO.border - HERO.padY - HERO.tool / 2;
  const toggleX = inL + HERO.tool + HERO.gap;
  const rowCy = HERO.border + HERO.padY + 30;
  return {
    send: { cx: inR - HERO.tool / 2, cy: toolCy, size: HERO.tool },
    chip: { cx: toggleX + HIGH_TOGGLE_W / 2, cy: toolCy, w: HIGH_TOGGLE_W, h: HERO.toggleH, x: toggleX, y: toolCy - HERO.toggleH / 2 },
    inputRow: { left: inL + 4, cy: rowCy, top: rowCy - (HERO.textPx * 1.2) / 2 },
  };
};

/**
 * CONCEPTUAL chat-composer reconstruction styled to the audited frontend ChatInput (AST-MIS-UI-CHAT runtime capture
 * still MISSING). Empty state shows the real placeholder copy with a caret; S03 passes `interaction` to type the
 * proposed demo question Q-01, show High-toggle hover feedback (no mode change) and the send press. It never renders
 * an answer, citation or response state. Shared so S03 continues the same composer across T-02.
 */
export const ConceptualComposer: React.FC<{ width: number; height: number; caretVisible: boolean; focus?: number; interaction?: ComposerInteraction; chromeless?: boolean }> = ({ width, height, caretVisible, focus = 0, interaction, chromeless = false }) => {
  const ix = interaction;
  const geo = composerGeometry(width, height);
  const typed = ix?.text ?? '';
  const placeholderOp = ix?.text === undefined ? 1 : (ix.skeletonOpacity ?? 0);
  const sendActive = typed.length > 0 ? 1 : 0;
  const ripple = ix?.sendRipple;
  const sendScale = ix?.sendScale ?? 1;
  const toolBtn: React.CSSProperties = { position: 'absolute', width: HERO.tool, height: HERO.tool, borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box' };
  const borderCol = focus > 0 ? mixColor(UI.composerBorder, SCALES.apricot['300'], Math.min(1, focus)) : UI.composerBorder;
  return (
    <div
      style={{
        position: 'relative', width, height, boxSizing: 'border-box', borderRadius: HERO.radius,
        ...(chromeless ? { border: `${HERO.border}px solid transparent` } : { background: UI.composerBg, border: `${HERO.border}px solid ${borderCol}`, boxShadow: `0 0 0 ${4 * focus}px ${SCALES.apricot['50']}, ${SHADOWS.lightCardHero}` }),
      }}
    >
      {/* textarea row: typed text + caret, or the real placeholder (omitted when chromeless: S04 morph toolbar) */}
      {chromeless ? null : <div style={{ position: 'absolute', left: geo.inputRow.left - HERO.border, right: HERO.padX, top: geo.inputRow.cy - 24 - HERO.border, height: 48, display: 'flex', alignItems: 'center', gap: 4 }}>
        {typed.length > 0 ? (
          <Text role="uiBodyExcerpt" env="offWhiteClarity" surface={UI.composerBg} color={UI.assistantResponseFg} style={{ fontSize: ix?.textPx ?? HERO.textPx, fontWeight: 500, lineHeight: 1.2, whiteSpace: 'nowrap' }}>{typed}</Text>
        ) : null}
        <div style={{ width: 3, height: 38, borderRadius: 2, background: CORE.signatureInk, opacity: caretVisible ? 1 : 0, flexShrink: 0 }} />
        {placeholderOp > 0 && typed.length === 0 ? (
          <div style={{ opacity: placeholderOp }}>
            <Text role="uiBodyExcerpt" env="offWhiteClarity" surface={UI.composerBg} color={NEUTRAL.muted} style={{ fontSize: 27, fontWeight: 400, lineHeight: 1.2, whiteSpace: 'nowrap' }}>{PLACEHOLDER_TEXT}</Text>
          </div>
        ) : null}
      </div>}
      {/* toolbar row */}
      <div style={{ ...toolBtn, left: HERO.padX, top: geo.send.cy - HERO.tool / 2 - HERO.border, border: `1.5px solid ${NEUTRAL.pearlGray}`, background: NEUTRAL.white }}>
        <PlusIcon size={26} color={NEUTRAL.graphite} />
      </div>
      <div style={{ position: 'absolute', left: geo.chip.x - HERO.border, top: geo.chip.y - HERO.border }}>
        <HighToggle on={0} hover={ix?.scholarGlow ?? 0} press={ix?.scholarPress ?? 1} />
      </div>
      <div style={{ ...toolBtn, left: geo.send.cx - HERO.tool * 1.5 - HERO.gap - HERO.border, top: geo.send.cy - HERO.tool / 2 - HERO.border, background: NEUTRAL.mistGray }}>
        <MicIcon size={26} color={NEUTRAL.graphite} />
      </div>
      <div style={{ ...toolBtn, left: geo.send.cx - HERO.tool / 2 - HERO.border, top: geo.send.cy - HERO.tool / 2 - HERO.border, background: sendActive ? UI.sendButtonBg : SCALES.apricot['300'], ...(sendScale !== 1 ? { transform: `scale(${sendScale})` } : {}) }}>
        {ripple && ripple.opacity > 0 ? (
          <div style={{ position: 'absolute', left: -ripple.radius, top: -ripple.radius, width: HERO.tool + 2 * ripple.radius, height: HERO.tool + 2 * ripple.radius, borderRadius: 16 + ripple.radius, border: `3px solid ${UI.cursorClickPulse}`, boxSizing: 'border-box', opacity: ripple.opacity }} />
        ) : null}
        <SendGlyph size={28} color={UI.sendButtonFg} />
      </div>
    </div>
  );
};
