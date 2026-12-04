import React from 'react';
import { Img } from 'remotion';
import { assetDimensions, assetSrc, getAssetAvailability } from '../data/assets';
import { DEFAULT_RENDER_MODE, getRenderPolicy, type RenderMode } from '../data/renderConfig';
import { NEUTRAL, SHADOWS } from '../data/theme';
import { FONT_STACKS } from '../data/typography';

/** Region of the source image (image pixels). */
export interface ImgRect { x: number; y: number; w: number; h: number }

export interface UiScreenProps {
  /** AST-CONCEPT-UI-XX (Phase 14D conceptual design mockup). */
  assetId: string;
  /** Rendered width of the visible region in the parent's coordinate space. Height follows the crop aspect (never stretched). */
  width: number;
  /** Visible region of the image (defaults to the full image). Aspect ratio is always preserved. */
  crop?: ImgRect;
  radius?: number;
  frame?: boolean;
  opacity?: number;
  /** CSS filter on the bitmap only (e.g. blur for a defocused backdrop); overlays stay crisp. */
  filter?: string;
  renderMode?: RenderMode;
  style?: React.CSSProperties;
  /** Overlays positioned in IMAGE pixel coordinates (they scale and crop with the bitmap). */
  children?: React.ReactNode;
}

/**
 * Phase 14D: renders an owner-approved CONCEPTUAL desktop UI mockup with aspect-preserving scale/crop and
 * image-space overlays (editable text, highlights, hit targets). Refuses FINAL_RELEASE (conceptual mockups
 * are never release evidence) and never claims to be a live capture.
 */
export const UiScreen: React.FC<UiScreenProps> = ({ assetId, width, crop, radius = 18, frame = true, opacity = 1, filter, renderMode = DEFAULT_RENDER_MODE, style, children }) => {
  const policy = getRenderPolicy(renderMode);
  const avail = getAssetAvailability(assetId, renderMode);
  if (policy.requireAllReleaseGates || !avail.available || !avail.approved) {
    throw new Error(`[UiScreen] ${assetId} cannot render in ${renderMode} (available=${avail.available}, approved=${avail.approved})`);
  }
  const dim = assetDimensions(assetId);
  const c = crop ?? { x: 0, y: 0, w: dim.width, h: dim.height };
  const k = width / c.w;
  const height = c.h * k;
  return (
    <div
      style={{
        position: 'relative', width, height, overflow: 'hidden', borderRadius: radius, opacity,
        background: NEUTRAL.white,
        ...(frame ? { border: `1.5px solid ${NEUTRAL.border}`, boxShadow: SHADOWS.lightCardHero, boxSizing: 'border-box' as const } : {}),
        ...style,
      }}
      data-conceptual-ui={assetId}
      data-evidence-status="CONCEPTUAL_ONLY"
    >
      <div style={{ position: 'absolute', left: 0, top: 0, width: dim.width, height: dim.height, transform: `scale(${k}) translate(${-c.x}px, ${-c.y}px)`, transformOrigin: '0 0' }}>
        <Img src={assetSrc(assetId, renderMode)} style={{ position: 'absolute', left: 0, top: 0, width: dim.width, height: dim.height, display: 'block', ...(filter ? { filter } : {}) }} />
        {children}
      </div>
    </div>
  );
};

/** Image-space overlay box (absolute, in image pixels). */
export const ImgBox: React.FC<{ r: ImgRect; style?: React.CSSProperties; children?: React.ReactNode }> = ({ r, style, children }) => (
  <div style={{ position: 'absolute', left: r.x, top: r.y, width: r.w, height: r.h, ...style }}>{children}</div>
);

/**
 * Concise DESIGN_PREVIEW disclosure for conceptual mockups (replaces the long INTERNAL_PREVIEW dev label).
 * In INTERNAL_PREVIEW it also names the asset id. Never rendered in FINAL_RELEASE (mockups are blocked there).
 */
export const ConceptualNote: React.FC<{ assetIds: string[]; text?: string; renderMode?: RenderMode; style?: React.CSSProperties }> = ({ assetIds, text = 'Illustrative interface', renderMode = DEFAULT_RENDER_MODE, style }) => {
  const policy = getRenderPolicy(renderMode);
  if (policy.requireAllReleaseGates) throw new Error('[ConceptualNote] conceptual mockups are blocked in FINAL_RELEASE');
  return (
    <div
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 10, padding: '6px 14px', borderRadius: 999,
        background: NEUTRAL.white, border: `1.5px solid ${NEUTRAL.border}`, color: NEUTRAL.graphite,
        fontFamily: FONT_STACKS.mono, fontSize: 16, lineHeight: 1.3, whiteSpace: 'nowrap', ...style,
      }}
      data-conceptual-disclosure={assetIds.join(',')}
    >
      {policy.showInternalDevLabels ? `${text} · ${assetIds.join(', ')}` : text}
    </div>
  );
};
