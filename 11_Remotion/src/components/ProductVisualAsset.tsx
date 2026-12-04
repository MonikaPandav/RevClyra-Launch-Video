import React from 'react';
import { Img, OffthreadVideo } from 'remotion';
import { assetSrc, getAssetAvailability } from '../data/assets';
import { DEFAULT_RENDER_MODE, getRenderPolicy, type RenderMode } from '../data/renderConfig';
import { NEUTRAL, SHADOWS, type QualificationKind } from '../data/theme';
import { RADII } from '../data/typography';
import { DisclosureTab } from './DisclosureTab';
import { PlaceholderFrame } from './PlaceholderFrame';
import { QualificationBadge } from './Typography';

export interface ProductVisualAssetProps {
  slot: string;
  assetId?: string;
  width: number;
  height: number;
  renderMode?: RenderMode;
  aspectRatio?: string;
  objectFit?: 'contain' | 'cover';
  objectPosition?: string;
  scale?: number;
  translateX?: number;
  translateY?: number;
  opacity?: number;
  borderRadius?: number;
  darkSurface?: boolean;
  qualification?: QualificationKind;
  internalNote?: string;
  conceptualNote?: string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}

/**
 * Reusable frame for approved product screenshots, screen recordings, or conceptual UI mockups.
 * Preserves aspect ratio, safe cropping, camera framing, smooth scaling/opacity, consistent theme
 * borders/shadows, and evidence-aware disclosures. Mandatory product qualifications never hide.
 */
export const ProductVisualAsset: React.FC<ProductVisualAssetProps> = ({
  slot,
  assetId,
  width,
  height,
  renderMode = DEFAULT_RENDER_MODE,
  aspectRatio,
  objectFit = 'contain',
  objectPosition = 'center center',
  scale = 1,
  translateX = 0,
  translateY = 0,
  opacity = 1,
  borderRadius = RADII.standardCard,
  darkSurface = false,
  qualification,
  internalNote = 'product UI capture pending',
  conceptualNote = 'Conceptual design illustration — not a live product capture',
  children,
  style,
}) => {
  const policy = getRenderPolicy(renderMode);
  const avail = assetId ? getAssetAvailability(assetId, renderMode) : undefined;
  const canRenderMedia = Boolean(assetId && avail?.available && avail.approved);
  const isConceptual = avail ? avail.isConceptualDesign : true;

  if (policy.requireAllReleaseGates && (!canRenderMedia || isConceptual)) {
    throw new Error(
      `[FINAL_RELEASE] ProductVisualAsset slot "${slot}" requires an approved non-conceptual product asset`,
    );
  }

  const mediaStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    objectFit,
    objectPosition,
    display: 'block',
    transform:
      scale !== 1 || translateX !== 0 || translateY !== 0
        ? `translate(${translateX}px, ${translateY}px) scale(${scale})`
        : undefined,
  };

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        aspectRatio,
        opacity,
        borderRadius,
        overflow: 'hidden',
        background: NEUTRAL.white,
        border: `1.5px solid ${NEUTRAL.border}`,
        boxShadow: darkSurface ? SHADOWS.darkStudioRim : SHADOWS.lightCardHero,
        boxSizing: 'border-box',
        ...style,
      }}
      data-product-visual={assetId ?? slot}
      data-evidence-status={avail?.evidenceStatus ?? 'CONCEPTUAL_ONLY'}
    >
      {canRenderMedia && assetId ? (
        avail?.assetType === 'PRODUCT_SCREEN_RECORDING' ? (
          <OffthreadVideo src={assetSrc(assetId, renderMode)} style={mediaStyle} />
        ) : (
          <Img src={assetSrc(assetId, renderMode)} style={mediaStyle} />
        )
      ) : children ? (
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>{children}</div>
      ) : (
        <PlaceholderFrame
          slot={slot}
          assetId={assetId}
          width={width}
          height={height}
          note={internalNote}
          conceptualLabel={conceptualNote}
          renderMode={renderMode}
          style={{ borderRadius }}
        />
      )}

      {qualification ? (
        <div style={{ position: 'absolute', left: 20, bottom: 18 }}>
          <QualificationBadge kind={qualification} dark={darkSurface} />
        </div>
      ) : null}

      {isConceptual ? (
        <DisclosureTab
          assetId={assetId ?? slot}
          note={internalNote}
          conceptualNote={conceptualNote}
          renderMode={renderMode}
          isConceptualDesign
          isAvailableAndApproved={Boolean(canRenderMedia)}
          isRuntimeVerifiedEvidence={false}
          style={{ position: 'absolute', left: 20, top: 18 }}
        />
      ) : null}
    </div>
  );
};
