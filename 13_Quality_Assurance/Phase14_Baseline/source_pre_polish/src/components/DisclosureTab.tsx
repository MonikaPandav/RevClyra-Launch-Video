import React from 'react';
import { PLACEHOLDER_LABEL } from '../data/productionLock';
import { UI } from '../data/theme';
import { FONT_STACKS } from '../data/typography';

/**
 * Compact, always-legible internal-placeholder disclosure. Used where a full hazard
 * <PlaceholderFrame /> would hide the composition being reviewed (temporary display type standing in
 * for a missing logo; a conceptual UI reconstruction). Ink/white hazard swatch + mono label, outside
 * the brand palette so it can never read as product UI.
 */
export const DisclosureTab: React.FC<{ assetId: string; note: string; style?: React.CSSProperties }> = ({ assetId, note, style }) => {
  const p = UI.placeholderFrame;
  return (
    <div style={{ display: 'inline-flex', alignItems: 'stretch', background: p.bg, border: `1.5px solid ${p.stripe}`, borderRadius: 8, overflow: 'hidden', ...style }} data-placeholder={assetId}>
      <div style={{ width: 26, background: `repeating-linear-gradient(45deg, ${p.stripe} 0px, ${p.stripe} 6px, ${p.bg} 6px, ${p.bg} 12px)` }} />
      <div style={{ padding: '6px 14px', fontFamily: FONT_STACKS.mono, fontSize: 17, lineHeight: 1.3, color: p.fg, whiteSpace: 'nowrap' }}>
        <span style={{ fontWeight: 700 }}>{PLACEHOLDER_LABEL}</span>
        {` · ${assetId} · ${note}`}
      </div>
    </div>
  );
};
