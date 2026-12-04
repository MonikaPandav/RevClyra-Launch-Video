import React from 'react';
import { AbsoluteFill, Img } from 'remotion';
import { assetSrc, stageAssetId } from '../data/assets';
import { ENVIRONMENTS, GRADIENTS, gradientCss, gradientWash, type EnvironmentName } from '../data/theme';
import { Layer } from './SceneContainer';

const radialCss = (env: EnvironmentName): string => {
  const e = ENVIRONMENTS[env];
  const stops = e.gradient ? GRADIENTS[e.gradient].stops : [e.halo ?? e.canvas, e.canvas];
  // Soft centre bloom: first stop at the centre, settling to the canvas at the edges.
  return `radial-gradient(ellipse 70% 65% at 50% 45%, ${stops[0]} 0%, ${e.canvas} 100%)`;
};

/** Paints one named Signature Multicolor environment (L01 canvas + L02 gradient / stage SVG). */
export const EnvironmentPaint: React.FC<{ env: EnvironmentName }> = ({ env }) => {
  const e = ENVIRONMENTS[env];
  const wash = gradientWash(env);
  const stageId = stageAssetId(e.stageAsset);
  return (
    <AbsoluteFill style={{ backgroundColor: e.canvas }}>
      {stageId ? (
        <Img src={assetSrc(stageId)} style={{ width: '100%', height: '100%' }} />
      ) : wash.kind === 'radial' || !e.gradient ? (
        <AbsoluteFill style={{ background: radialCss(env), opacity: wash.opacity }} />
      ) : (
        <AbsoluteFill style={{ background: gradientCss(e.gradient), opacity: wash.opacity }} />
      )}
    </AbsoluteFill>
  );
};

/**
 * Environment background. With `to` + `mask`, the incoming environment is revealed through a
 * deterministic CSS clip-path (or cross-faded when no mask is given).
 */
export const BackgroundStage: React.FC<{ env: EnvironmentName; to?: EnvironmentName; t?: number; mask?: string }> = ({ env, to, t = 0, mask }) => (
  <Layer id="L01_Background">
    <EnvironmentPaint env={env} />
    {to && t > 0 ? (
      <AbsoluteFill style={mask ? { clipPath: mask } : { opacity: t }}>
        <EnvironmentPaint env={to} />
      </AbsoluteFill>
    ) : null}
  </Layer>
);
