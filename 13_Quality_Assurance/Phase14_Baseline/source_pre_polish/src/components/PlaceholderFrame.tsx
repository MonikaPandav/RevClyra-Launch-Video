import React from 'react';
import { MISSING_ASSETS } from '../data/assets';
import { PLACEHOLDER_LABEL } from '../data/productionLock';
import { UI } from '../data/theme';
import { FONT_STACKS } from '../data/typography';

/**
 * Unmistakable internal placeholder for any missing logo or unverified product-UI slot.
 * Ink/white hazard framing is deliberately outside the brand palette so a frame grab can never be
 * mistaken for a real capture or an official logo. It never contains invented product content.
 */
export const PlaceholderFrame: React.FC<{
  slot: string;
  assetId?: string;
  width: number;
  height: number;
  note?: string;
  style?: React.CSSProperties;
}> = ({ slot, assetId, width, height, note, style }) => {
  const p = UI.placeholderFrame;
  const missing = assetId ? MISSING_ASSETS.find((m) => m.assetId === assetId) : undefined;
  const stripes = `repeating-linear-gradient(45deg, ${p.stripe} 0px, ${p.stripe} 14px, ${p.bg} 14px, ${p.bg} 28px)`;
  return (
    <div style={{ position: 'relative', width, height, background: stripes, padding: 10, boxSizing: 'border-box', ...style }} data-placeholder={slot}>
      <div style={{ width: '100%', height: '100%', background: p.bg, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, textAlign: 'center', padding: 16, boxSizing: 'border-box', color: p.fg, fontFamily: FONT_STACKS.mono }}>
        <div style={{ fontSize: Math.max(16, Math.min(30, width / 22)), fontWeight: 700, letterSpacing: '0.04em' }}>{PLACEHOLDER_LABEL}</div>
        <div style={{ fontSize: Math.max(14, Math.min(22, width / 32)), fontWeight: 600 }}>{slot}{assetId ? ` · ${assetId}` : ''}</div>
        {missing ? <div style={{ fontSize: Math.max(12, Math.min(18, width / 40)) }}>{missing.name}</div> : null}
        {note ? <div style={{ fontSize: Math.max(12, Math.min(18, width / 40)) }}>{note}</div> : null}
      </div>
    </div>
  );
};
