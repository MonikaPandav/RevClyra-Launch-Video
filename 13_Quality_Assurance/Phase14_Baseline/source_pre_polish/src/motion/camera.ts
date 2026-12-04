// Evaluates a blueprint shot camera at a master frame. Covers all 9 behaviours in
// REVCLYRA_CAMERA_MOTION_SPEC.md via the blueprint's scale / dx / rx / ry fields.
import type { BlueprintCamera, NumOrRange } from '../data/blueprint';
import { mix, progress } from './easing';
import { MAX_TILT_DEG } from './primitives';

export interface CameraState { scale: number; translateX: number; rotateX: number; rotateY: number; pivotX: number; pivotY: number; cameraId: string }

const value = (v: NumOrRange | undefined, t: number, fallback: number): number => {
  if (v === undefined) return fallback;
  return Array.isArray(v) ? mix(v[0], v[1], t) : v;
};

export const evaluateCamera = (camera: BlueprintCamera, masterFrame: number): CameraState => {
  const t = progress(masterFrame, camera.f[0], camera.f[1], camera.ease);
  const state: CameraState = {
    scale: camera.scale ? mix(camera.scale[0], camera.scale[1], t) : 1,
    translateX: value(camera.dx, t, 0),
    rotateX: value(camera.rx, t, 0),
    rotateY: value(camera.ry, t, 0),
    pivotX: camera.pivot[0],
    pivotY: camera.pivot[1],
    cameraId: camera.id,
  };
  if (Math.abs(state.rotateX) >= MAX_TILT_DEG || Math.abs(state.rotateY) >= MAX_TILT_DEG) {
    throw new Error(`${camera.id}: tilt exceeds ${MAX_TILT_DEG} deg`);
  }
  if (camera.id === 'cam.lockedFinale' && (camera.scale && camera.scale[0] !== camera.scale[1])) {
    throw new Error('cam.lockedFinale must have zero motion');
  }
  return state;
};

export const cameraTransform = (c: CameraState): string =>
  `perspective(2400px) translateX(${c.translateX}px) scale(${c.scale}) rotateX(${c.rotateX}deg) rotateY(${c.rotateY}deg)`;
