import React from 'react';
import { AbsoluteFill, useVideoConfig } from 'remotion';
import { layerZ, type LayerId } from '../data/blueprint';
import { safeArea } from '../data/typography';

/** One of the 11 canonical z-layers (L01..L11). */
export const Layer: React.FC<{ id: LayerId; children?: React.ReactNode; style?: React.CSSProperties }> = ({ id, children, style }) => (
  <AbsoluteFill style={{ zIndex: layerZ(id), pointerEvents: 'none', ...style }} data-layer={id}>
    {children}
  </AbsoluteFill>
);

/**
 * Root frame for every scene: fixed 1920x1080 stage, transparent (the environment track paints
 * L01/L02 underneath), and an optional safe-area box that keeps content out of the 96/72 px margins
 * and the 110 px bottom caption lane.
 */
export const SceneContainer: React.FC<{ children?: React.ReactNode; sceneId?: string }> = ({ children, sceneId }) => {
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill style={{ width, height, overflow: 'hidden' }} data-scene={sceneId}>
      {children}
    </AbsoluteFill>
  );
};

/** Positions children inside the canonical safe area (content never enters margins or caption lane). */
export const SafeArea: React.FC<{ children?: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => {
  const { width, height } = useVideoConfig();
  const s = safeArea(width, height);
  return (
    <div style={{ position: 'absolute', left: s.left, top: s.top, width: s.width, height: s.height, ...style }}>{children}</div>
  );
};
