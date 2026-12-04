// Easing curves parsed from the blueprint's globalMotionTokens (never redefined locally).
import { Easing, interpolate, spring } from 'remotion';
import { MOTION, type EaseName } from '../data/blueprint';

type EaseFn = (t: number) => number;

const parseEasing = (definition: string): EaseFn => {
  const bezier = definition.match(/^cubic-bezier\(([^)]+)\)$/);
  if (bezier) {
    const [x1, y1, x2, y2] = bezier[1].split(',').map((v) => Number(v.trim()));
    return Easing.bezier(x1, y1, x2, y2);
  }
  if (/^linear\(\s*0\s*,\s*1\s*\)$/.test(definition)) return Easing.linear;
  throw new Error(`Unsupported easing token "${definition}"`);
};

const EASINGS = Object.fromEntries(
  (Object.keys(MOTION.easings) as EaseName[]).map((name) => [name, parseEasing(MOTION.easings[name])]),
) as Record<EaseName, EaseFn>;

export const ease = (name: EaseName): EaseFn => {
  const fn = EASINGS[name];
  if (!fn) throw new Error(`Unknown easing ${name}`);
  return fn;
};

/** Clamped, eased 0..1 progress of `frame` across the inclusive range [start, end]. */
export const progress = (frame: number, start: number, end: number, easing: EaseName = 'ease.linear'): number => {
  if (end <= start) return frame >= end ? 1 : 0;
  return interpolate(frame, [start, end], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease(easing) });
};

export const mix = (a: number, b: number, t: number): number => a + (b - a) * t;

/** The blueprint's optional, non-bouncy spring (overshoot clamped). */
export const composedSpring = (frame: number, fps: number): number =>
  spring({ frame, fps, config: { damping: MOTION.optionalSpring.damping, stiffness: MOTION.optionalSpring.stiffness, mass: MOTION.optionalSpring.mass, overshootClamping: MOTION.optionalSpring.overshootClamping } });
