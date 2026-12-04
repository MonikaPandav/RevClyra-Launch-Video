import React from 'react';
import { assertReadable, ENVIRONMENTS, UI, type EnvironmentName, type QualificationKind } from '../data/theme';
import { FONT_STACKS, RADII, ROLE_FAMILY, TYPE_SCALE, type TypeRole } from '../data/typography';

const DISPLAY_ROLES: TypeRole[] = ['heroHeadline', 'sectionTitle', 'uiCardHeading', 'exhibitionCaption'];

export interface TextProps {
  role: TypeRole;
  /** Environment the text sits on; supplies the default color and the contrast check background. */
  env: EnvironmentName;
  tone?: 'primary' | 'secondary';
  /** Explicit surface behind the text when it is not the environment canvas (e.g. a white card). */
  surface?: string;
  color?: string;
  size?: 'min' | 'max';
  weight?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

/**
 * Canonical type: family, size, line-height, tracking and weight come from the design tokens;
 * color from the Signature Multicolor environment. Every render asserts readable contrast.
 */
export const Text: React.FC<TextProps> = ({ role, env, tone = 'primary', surface, color, size = 'max', weight, style, children }) => {
  const scale = TYPE_SCALE[role];
  const e = ENVIRONMENTS[env];
  const bg = surface ?? e.canvas;
  const fg = color ?? (tone === 'secondary' ? e.textSecondary ?? e.textPrimary : e.textPrimary);
  assertReadable(fg, bg, DISPLAY_ROLES.includes(role) ? 3 : 4.5, `<Text role=${role} env=${env}>`);
  return (
    <div
      style={{
        fontFamily: FONT_STACKS[ROLE_FAMILY[role]],
        fontSize: scale[size],
        lineHeight: scale.lineHeight,
        letterSpacing: `${scale.letterSpacingEm}em`,
        fontWeight: weight ?? scale.weight,
        color: fg,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/** Mandatory claim qualifications. Labels are fixed verbatim from the claims register. */
export const QUALIFICATION_LABELS: Record<QualificationKind, string> = {
  modelOnlyUnverified: 'Model-Only (Unverified)',
  preliminaryKeywordTopicEvidence: 'Preliminary Keyword Topic Evidence',
  separateTeamAction: 'Separate Team Action',
};

/**
 * Qualification badge. `modelOnlyUnverified` is deliberately neutral (DEC-15): it never takes lime,
 * evidence, or citation styling, regardless of the card it sits on.
 */
export const QualificationBadge: React.FC<{ kind: QualificationKind; dark?: boolean; style?: React.CSSProperties }> = ({ kind, dark = false, style }) => {
  const b = UI.qualificationBadges[kind];
  const bg = dark && b.darkBg ? b.darkBg : b.bg;
  const fg = dark && b.darkFg ? b.darkFg : b.fg;
  assertReadable(fg, bg, 4.5, `<QualificationBadge ${kind}>`);
  const s = TYPE_SCALE.qualificationLabel;
  return (
    <div
      style={{
        display: 'inline-flex', alignSelf: 'flex-start', width: 'fit-content', alignItems: 'center', gap: 10, padding: '8px 18px', borderRadius: RADII.badgePill,
        background: bg, color: fg, border: `1.5px solid ${b.border}`, fontFamily: FONT_STACKS.mono,
        fontSize: s.max, fontWeight: s.weight, letterSpacing: `${s.letterSpacingEm}em`, lineHeight: s.lineHeight, ...style,
      }}
    >
      {QUALIFICATION_LABELS[kind]}
    </div>
  );
};
