import React from 'react';
import { MISSING_ASSETS } from '../data/assets';
import { PLACEHOLDER_LABEL } from '../data/productionLock';
import { DEFAULT_RENDER_MODE, getRenderPolicy, type RenderMode } from '../data/renderConfig';
import { NEUTRAL, UI } from '../data/theme';
import { FONT_STACKS } from '../data/typography';

/**
 * Mode-aware placeholder frame for any missing logo or unverified product-UI slot.
 * In INTERNAL_PREVIEW renders unmistakable hazard framing; in DESIGN_PREVIEW renders a clean
 * conceptual surface without dev IDs; fails closed in FINAL_RELEASE if unresolved.
 */
export const PlaceholderFrame: React.FC<{
  slot: string;
  assetId?: string;
  width: number;
  height: number;
  note?: string;
  conceptualLabel?: string;
  renderMode?: RenderMode;
  style?: React.CSSProperties;
}> = ({
  slot,
  assetId,
  width,
  height,
  note,
  conceptualLabel = 'Conceptual design slot — awaiting approved capture',
  renderMode = DEFAULT_RENDER_MODE,
  style,
}) => {
  const policy = getRenderPolicy(renderMode);
  if (policy.requireAllReleaseGates) {
    throw new Error(`[FINAL_RELEASE] Unresolved PlaceholderFrame rendered for slot ${slot} (${assetId ?? 'none'})`);
  }

  const p = UI.placeholderFrame;
  const missing = assetId ? MISSING_ASSETS.find((m) => m.assetId === assetId) : undefined;

  if (!policy.showInternalDevLabels) {
    return (
      <div
        style={{
          position: 'relative',
          width,
          height,
          background: NEUTRAL.offWhite,
          border: `1.5px solid ${NEUTRAL.border}`,
          padding: 20,
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 10,
          textAlign: 'center',
          color: NEUTRAL.graphite,
          fontFamily: FONT_STACKS.body,
          ...style,
        }}
        data-conceptual-slot={slot}
      >
        <div style={{ fontSize: Math.max(16, Math.min(26, width / 24)), fontWeight: 600 }}>
          {missing ? missing.name : slot}
        </div>
        <div style={{ fontSize: Math.max(13, Math.min(18, width / 38)), color: NEUTRAL.muted }}>
          {conceptualLabel}
        </div>
      </div>
    );
  }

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
