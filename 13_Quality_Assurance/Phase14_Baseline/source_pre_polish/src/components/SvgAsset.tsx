import React from 'react';
import { Img } from 'remotion';
import { assetDimensions, assetSrc } from '../data/assets';

/** Renders an active, staged, SHA-verified manifest graphic by asset ID (v2 Signature Multicolor). */
export const SvgAsset: React.FC<{ assetId: string; width?: number; height?: number; style?: React.CSSProperties }> = ({ assetId, width, height, style }) => {
  const d = assetDimensions(assetId);
  const w = width ?? (height ? (height * d.width) / d.height : d.width);
  const h = height ?? (width ? (width * d.height) / d.width : d.height);
  return <Img src={assetSrc(assetId)} style={{ width: w, height: h, display: 'block', ...style }} data-asset={assetId} />;
};
