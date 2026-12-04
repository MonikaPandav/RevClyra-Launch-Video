import React from 'react';
import { BRIM_DOMAINS } from '../data/theme';
import { FONT_STACKS } from '../data/typography';
import { SvgAsset } from './SvgAsset';

export type BrimDomain = keyof typeof BRIM_DOMAINS;

/** v2 module-card asset for each SAP BRIM domain (AST-GFX-003..006). */
export const MODULE_CARD_ASSET: Record<BrimDomain, string> = {
  SOM: 'AST-GFX-003',
  CC: 'AST-GFX-004',
  CI: 'AST-GFX-005',
  'FI-CA': 'AST-GFX-006',
};

// Native geometry of the v2 module-card SVGs (400x320; label pill at x=28, y=28, h=36, w<=120).
const NATIVE = { width: 400, height: 320, pillX: 24, pillY: 22, pillH: 50, pillMinW: 128, fontSize: 30 } as const;

/**
 * SAP BRIM module card at native 400x320 geometry. The domain label is drawn as real text in the
 * staged Manrope face over the SVG's own label pill, because SVG loaded as an image cannot use page
 * webfonts (Phase 11 finding). Scale the card with a parent transform.
 */
export const ModuleCard: React.FC<{ domain: BrimDomain }> = ({ domain }) => {
  const d = BRIM_DOMAINS[domain];
  return (
    <div style={{ position: 'relative', width: NATIVE.width, height: NATIVE.height }}>
      <SvgAsset assetId={MODULE_CARD_ASSET[domain]} width={NATIVE.width} />
      <div
        style={{
          position: 'absolute', left: NATIVE.pillX, top: NATIVE.pillY, height: NATIVE.pillH, minWidth: NATIVE.pillMinW,
          padding: '0 20px', boxSizing: 'border-box', borderRadius: NATIVE.pillH / 2, background: d.fill, color: d.foreground,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT_STACKS.display,
          fontWeight: 700, fontSize: NATIVE.fontSize, letterSpacing: '0.01em',
        }}
      >
        {domain}
      </div>
    </div>
  );
};

export const MODULE_CARD_NATIVE = NATIVE;
