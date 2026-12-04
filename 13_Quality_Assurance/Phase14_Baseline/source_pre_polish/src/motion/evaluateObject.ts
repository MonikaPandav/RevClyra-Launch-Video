// Evaluates a blueprint object's keyframed numeric properties at a master frame.
// Keyframes are [masterFrame, props]; values hold before the first and after the last keyframe.
import type { BlueprintObject } from '../data/blueprint';
import { mix, progress } from './easing';

export type ObjectState = Record<string, number>;

export const evaluateObject = (obj: BlueprintObject, masterFrame: number): ObjectState => {
  const state: ObjectState = {};
  for (const [k, v] of Object.entries(obj.init)) if (typeof v === 'number') state[k] = v;
  const keys = new Set(obj.kf.flatMap(([, props]) => Object.keys(props)));
  for (const key of keys) {
    const track = obj.kf.filter(([, props]) => key in props).map(([f, props]) => [f, props[key]] as const);
    if (masterFrame <= track[0][0]) { state[key] = track[0][1]; continue; }
    const last = track[track.length - 1];
    if (masterFrame >= last[0]) { state[key] = last[1]; continue; }
    for (let i = 0; i < track.length - 1; i++) {
      const [f0, v0] = track[i];
      const [f1, v1] = track[i + 1];
      if (masterFrame >= f0 && masterFrame <= f1) { state[key] = mix(v0, v1, progress(masterFrame, f0, f1, obj.ease)); break; }
    }
  }
  return state;
};
