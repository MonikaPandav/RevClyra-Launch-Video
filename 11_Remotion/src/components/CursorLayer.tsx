import React from 'react';
import { CORE, UI } from '../data/theme';
import { Layer } from './SceneContainer';

/**
 * 28x32 px high-contrast cursor (ink fill, white border) with an optional lavender click pulse.
 * `opacity` (Phase 14, RC-P1-04) fades the pointer itself; at the default 1 no style is emitted, so existing uses render identically.
 */
export const CursorLayer: React.FC<{ x: number; y: number; pressScale?: number; ringRadius?: number; ringOpacity?: number; opacity?: number }> = ({ x, y, pressScale = 1, ringRadius = 0, ringOpacity = 0, opacity = 1 }) => (
  <Layer id="L09_Cursor">
    {ringOpacity > 0 ? (
      <div style={{ position: 'absolute', left: x - ringRadius, top: y - ringRadius, width: ringRadius * 2, height: ringRadius * 2, borderRadius: '50%', border: `3px solid ${UI.cursorClickPulse}`, opacity: ringOpacity }} />
    ) : null}
    <svg width={28} height={32} viewBox="0 0 28 32" style={{ position: 'absolute', left: x, top: y, transform: `scale(${pressScale})`, transformOrigin: '0 0', overflow: 'visible', ...(opacity < 1 ? { opacity } : null) }}>
      <path d="M2 2 L2 26 L8.5 20 L13 30 L17.5 28 L13 18.5 L22 18.5 Z" fill={UI.cursor} stroke={CORE.pureWhite} strokeWidth={2.5} strokeLinejoin="round" />
    </svg>
  </Layer>
);
