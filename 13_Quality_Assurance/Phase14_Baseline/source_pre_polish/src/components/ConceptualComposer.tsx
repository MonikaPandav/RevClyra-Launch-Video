import React from 'react';
import { CORE, mixColor, NEUTRAL, SCALES, SHADOWS, UI } from '../data/theme';
import { FONT_STACKS, RADII, TYPE_SCALE } from '../data/typography';
import { Text } from './Typography';

// Layout constants shared by the renderer and `composerGeometry` (single source for hit targets).
const PAD = { x: 30, y: 26 } as const;
const SEND_RATIO = 0.42;
const CHIP = { padY: 8, padX: 18, dot: 12, gap: 10, labelPx: 24, labelWidthEst: 84 } as const;
const BORDER = 2;
const RADIUS = 32;
/** Layout constants (S04 rebuilds the composer's parts outside the box when it morphs into the conversation). */
export const COMPOSER_LAYOUT = { pad: PAD, border: BORDER, radius: RADIUS, sendRatio: SEND_RATIO, sendRadius: 22, chip: CHIP } as const;

/**
 * Composer-local geometry (px, relative to the composer's top-left) for cursor targets. Send-button
 * values are exact (they follow the flex layout below). The Scholar chip width uses an estimated
 * label width; its centre is accurate to a few px, which is well inside the chip bounds.
 */
export const composerGeometry = (width: number, height: number) => {
  const send = Math.round(height * SEND_RATIO);
  const chipH = CHIP.padY * 2 + CHIP.labelPx * TYPE_SCALE.uiCardHeading.lineHeight;
  const chipW = CHIP.padX * 2 + CHIP.dot + CHIP.gap + CHIP.labelWidthEst;
  return {
    send: { cx: width - PAD.x - send / 2, cy: height - PAD.y - send / 2, size: send },
    chip: { cx: PAD.x + chipW / 2, cy: PAD.y + chipH / 2, w: chipW, h: chipH },
    inputRow: { left: PAD.x, cy: height - PAD.y - send / 2 },
  };
};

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

/**
 * CONCEPTUAL chat-composer reconstruction (AST-MIS-UI-CHAT is MISSING). Neutral geometry derived from
 * the documented structure only (ChatInput + ModeToggle "Scholar" + send). By default it contains no
 * typed question, no answer and no app copy; the input is an empty skeleton line with a caret (S02).
 * S03 passes `interaction` to type the proposed, disclosed demo question Q-01 and to show the Scholar
 * confirmation and send press. It never renders an answer, citation or response state. Styled with
 * the owner-confirmed semantic UI tokens and always shown inside a disclosed placeholder context.
 * Shared so S03 can continue the same composer across T-02 (shared anchor obj.chatComposer).
 */
export const ConceptualComposer: React.FC<{ width: number; height: number; caretVisible: boolean; focus?: number; interaction?: ComposerInteraction }> = ({ width, height, caretVisible, focus = 0, interaction }) => {
  const send = Math.round(height * SEND_RATIO);
  const ix = interaction;
  const caret = <div style={{ width: 4, height: 40, borderRadius: 2, background: CORE.signatureInk, opacity: caretVisible ? 1 : 0 }} />;
  const skeleton = (opacity?: number) => <div style={{ width: '58%', height: 18, borderRadius: 9, background: NEUTRAL.mistGray, ...(opacity === undefined ? {} : { opacity }) }} />;
  const sendScale = ix?.sendScale ?? 1;
  const ripple = ix?.sendRipple;
  return (
    <div
      style={{
        width, height, boxSizing: 'border-box', background: UI.composerBg, border: `${BORDER}px solid ${UI.composerBorder}`, borderRadius: RADIUS,
        boxShadow: `0 0 0 ${3 * focus}px ${SCALES.lavender['500']}, 0 0 ${48 * focus}px ${SCALES.lavender['300']}, ${SHADOWS.lightCardHero}`,
        padding: `${PAD.y}px ${PAD.x}px`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <ScholarChip glow={ix?.scholarGlow ?? 0} press={ix?.scholarPress ?? 1} />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
        {ix?.text === undefined ? (
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 6 }}>
            {caret}
            {skeleton()}
          </div>
        ) : (
          <div style={{ flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', gap: 6 }}>
            {ix.text.length > 0 ? (
              <Text role="uiBodyExcerpt" env="offWhiteClarity" surface={UI.composerBg} color={UI.assistantResponseFg} style={{ fontSize: ix.textPx ?? TYPE_SCALE.uiBodyExcerpt.max, fontWeight: 500, lineHeight: 1.2, whiteSpace: 'nowrap' }}>
                {ix.text}
              </Text>
            ) : null}
            {caret}
            {(ix.skeletonOpacity ?? 0) > 0 ? skeleton(ix.skeletonOpacity) : null}
          </div>
        )}
        <SendButton size={send} scale={sendScale} ripple={ripple} relative={Boolean(ix)} />
      </div>
    </div>
  );
};
