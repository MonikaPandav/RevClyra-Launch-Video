import React from 'react';
import { AbsoluteFill } from 'remotion';
import { layerZ, type BlueprintCamera } from '../data/blueprint';
import { cameraTransform, evaluateCamera } from '../motion/camera';

/**
 * Applies a blueprint shot camera (scale / lateral dx / 2.5D tilt about its pivot) to its children.
 *
 * Layer contract: the camera transform creates its own CSS stacking context, so the rig is placed as
 * ONE "world" stack at L03 - above the environment track (L01/L02) and below the screen-space
 * layers (L09 cursor, L10 captions, L11 brand overlays), which must be rendered OUTSIDE the rig.
 * World layers L03..L08 inside the rig keep their relative order.
 */
export const CameraRig: React.FC<{ camera: BlueprintCamera; masterFrame: number; children?: React.ReactNode }> = ({ camera, masterFrame, children }) => {
  const c = evaluateCamera(camera, masterFrame);
  return (
    <AbsoluteFill
      style={{ zIndex: layerZ('L03_EnvironmentalGraphics'), transform: cameraTransform(c), transformOrigin: `${c.pivotX}px ${c.pivotY}px` }}
      data-camera={c.cameraId}
    >
      {children}
    </AbsoluteFill>
  );
};
