// The 26 deterministic motion primitives from 07_Animation_Specifications/REVCLYRA_ANIMATION_PRIMITIVES.md.
// Every primitive is a pure function of (frame, range, params): identical inputs => identical output.
// Ranges are inclusive frame windows supplied by the caller from canonical timeline/blueprint data.
import type { EaseName } from '../data/blueprint';
import { mix, progress } from './easing';

export interface Range { start: number; end: number; ease?: EaseName }
export interface Point { x: number; y: number }
export interface Box { x: number; y: number; width: number; height: number }

export interface PrimitiveSpec { id: string; defaultEase: EaseName | 'static'; durationFrames: [number, number] }

/** Registry mirroring the primitives spec (ID, default easing, allowed duration window). */
export const PRIMITIVE_SPECS: readonly PrimitiveSpec[] = [
  { id: 'prim.fade', defaultEase: 'ease.entrance', durationFrames: [12, 18] },
  { id: 'prim.slide', defaultEase: 'ease.entrance', durationFrames: [16, 22] },
  { id: 'prim.scale', defaultEase: 'ease.transform', durationFrames: [18, 26] },
  { id: 'prim.maskReveal', defaultEase: 'ease.entrance', durationFrames: [16, 24] },
  { id: 'prim.diagonalWipe', defaultEase: 'ease.transform', durationFrames: [24, 30] },
  { id: 'prim.clipReveal', defaultEase: 'ease.entrance', durationFrames: [18, 24] },
  { id: 'prim.cardExpand', defaultEase: 'ease.transform', durationFrames: [20, 26] },
  { id: 'prim.cardContract', defaultEase: 'ease.transform', durationFrames: [18, 24] },
  { id: 'prim.stagger', defaultEase: 'ease.entrance', durationFrames: [16, 60] },
  { id: 'prim.docConverge', defaultEase: 'ease.transform', durationFrames: [28, 36] },
  { id: 'prim.objectDock', defaultEase: 'ease.transform', durationFrames: [26, 32] },
  { id: 'prim.pathReveal', defaultEase: 'ease.transform', durationFrames: [20, 30] },
  { id: 'prim.textType', defaultEase: 'ease.linear', durationFrames: [60, 100] },
  { id: 'prim.textStream', defaultEase: 'ease.linear', durationFrames: [70, 95] },
  { id: 'prim.cursorMove', defaultEase: 'ease.transform', durationFrames: [18, 28] },
  { id: 'prim.cursorClick', defaultEase: 'ease.transform', durationFrames: [10, 12] },
  { id: 'prim.modeToggle', defaultEase: 'ease.transform', durationFrames: [14, 18] },
  { id: 'prim.citationReveal', defaultEase: 'ease.entrance', durationFrames: [20, 24] },
  { id: 'prim.camPush', defaultEase: 'ease.transform', durationFrames: [36, 60] },
  { id: 'prim.camPull', defaultEase: 'ease.transform', durationFrames: [30, 50] },
  { id: 'prim.tilt25D', defaultEase: 'ease.transform', durationFrames: [20, 28] },
  { id: 'prim.depthFlatten', defaultEase: 'ease.entrance', durationFrames: [16, 22] },
  { id: 'prim.polarityFlip', defaultEase: 'ease.transform', durationFrames: [22, 30] },
  { id: 'prim.horizonArc', defaultEase: 'ease.entrance', durationFrames: [24, 32] },
  { id: 'prim.brandReveal', defaultEase: 'ease.entrance', durationFrames: [90, 120] },
  { id: 'prim.finalHold', defaultEase: 'static', durationFrames: [150, 150] },
];

const spec = (id: string): PrimitiveSpec => {
  const s = PRIMITIVE_SPECS.find((p) => p.id === id);
  if (!s) throw new Error(`Unknown primitive ${id}`);
  return s;
};
const p = (id: string, frame: number, r: Range): number => {
  const def = spec(id).defaultEase;
  return progress(frame, r.start, r.end, r.ease ?? (def === 'static' ? 'ease.linear' : def));
};

/** Max 2.5D angle allowed anywhere in the film (spec: strictly < 12 deg). */
export const MAX_TILT_DEG = 12;

export const fade = (frame: number, r: Range, fromOpacity = 0, toOpacity = 1) => ({ opacity: mix(fromOpacity, toOpacity, p('prim.fade', frame, r)) });

export const slide = (frame: number, r: Range, dx: number, dy: number) => {
  const t = p('prim.slide', frame, r);
  return { opacity: t, translateX: mix(dx, 0, t), translateY: mix(dy, 0, t) };
};

export const scale = (frame: number, r: Range, fromScale: number, toScale: number) => ({ scale: mix(fromScale, toScale, p('prim.scale', frame, r)) });

/** Inset clip from 100% to 0% along an axis; direction picks the revealing edge. */
export const maskReveal = (frame: number, r: Range, axis: 'x' | 'y' = 'y', dir: 1 | -1 = 1) => {
  const inset = mix(100, 0, p('prim.maskReveal', frame, r));
  const sides = axis === 'y' ? (dir === 1 ? [0, 0, inset, 0] : [inset, 0, 0, 0]) : dir === 1 ? [0, inset, 0, 0] : [0, 0, 0, inset];
  return { insetPct: inset, clipPath: `inset(${sides.map((v) => `${v}%`).join(' ')})` };
};

/** Angled wipe polygon (default 45 deg) sweeping left -> right across a width x height canvas. */
export const diagonalWipe = (frame: number, r: Range, width: number, height: number, angleDeg = 45) => {
  const t = p('prim.diagonalWipe', frame, r);
  const offset = height / Math.tan((angleDeg * Math.PI) / 180);
  const seamBottom = mix(-offset, width, t);
  const seamTop = seamBottom + offset;
  return { progress: t, seamTop, seamBottom, clipPath: `polygon(0px 0px, ${seamTop}px 0px, ${seamBottom}px ${height}px, 0px ${height}px)` };
};

export const clipReveal = (frame: number, r: Range, fromHeight: number, toHeight: number) => ({ height: mix(fromHeight, toHeight, p('prim.clipReveal', frame, r)) });

export const cardExpand = (frame: number, r: Range, from: { width: number; height: number }, to: { width: number; height: number }) => {
  const t = p('prim.cardExpand', frame, r);
  return { width: mix(from.width, to.width, t), height: mix(from.height, to.height, t) };
};

/** Cards collapse into one anchor; outgoing text fades during the first 60% so it never overlaps. */
export const cardContract = (frame: number, r: Range, cards: Box[], anchor: Box) => {
  const t = p('prim.cardContract', frame, r);
  const textOpacity = 1 - progress(frame, r.start, r.start + Math.round((r.end - r.start) * 0.6), 'ease.exit');
  return { progress: t, textOpacity, cards: cards.map((c) => ({ x: mix(c.x, anchor.x, t), y: mix(c.y, anchor.y, t), width: mix(c.width, anchor.width, t), height: mix(c.height, anchor.height, t) })) };
};

/** Sequential entry: item i starts offsetFrames*i after `start`; total = itemFrames + (n-1)*offset. */
export const stagger = (frame: number, start: number, count: number, offsetFrames = 5, itemFrames = 16, easing: EaseName = 'ease.entrance', dy = 24) =>
  Array.from({ length: count }, (_, i) => {
    const t = progress(frame, start + i * offsetFrames, start + i * offsetFrames + itemFrames, easing);
    return { opacity: t, translateY: mix(dy, 0, t) };
  });

export const docConverge = (frame: number, r: Range, items: Array<Point & { rotation: number }>, targets: Point[]) => {
  const t = p('prim.docConverge', frame, r);
  return items.map((it, i) => ({ x: mix(it.x, targets[i].x, t), y: mix(it.y, targets[i].y, t), rotation: mix(it.rotation, 0, t) }));
};

export const objectDock = (frame: number, r: Range, src: Box, dest: Box) => {
  const t = p('prim.objectDock', frame, r);
  return { x: mix(src.x, dest.x, t), y: mix(src.y, dest.y, t), scale: mix(1, dest.width / src.width, t) };
};

export const pathReveal = (frame: number, r: Range, pathLength: number) => ({ strokeDasharray: pathLength, strokeDashoffset: mix(pathLength, 0, p('prim.pathReveal', frame, r)) });

/** Integer character count per frame (Math.floor) with a 15-on / 15-off caret. */
export const textType = (frame: number, r: Range, text: string) => {
  const t = p('prim.textType', frame, r);
  const chars = Math.floor(t * text.length);
  return { visibleText: text.slice(0, chars), chars, caretVisible: Math.floor(Math.max(0, frame - r.start) / 15) % 2 === 0 };
};

export const textStream = (frame: number, r: Range, tokens: string[]) => {
  const n = Math.floor(p('prim.textStream', frame, r) * tokens.length);
  return { visibleTokens: tokens.slice(0, n), count: n };
};

/** Quadratic path with a perpendicular `arc` offset (px) at the midpoint. */
export const cursorMove = (frame: number, r: Range, from: Point, to: Point, arc = 0) => {
  const t = p('prim.cursorMove', frame, r);
  const mx = (from.x + to.x) / 2; const my = (from.y + to.y) / 2;
  const len = Math.hypot(to.x - from.x, to.y - from.y) || 1;
  const cx = mx + (-(to.y - from.y) / len) * arc; const cy = my + ((to.x - from.x) / len) * arc;
  const u = 1 - t;
  return { x: u * u * from.x + 2 * u * t * cx + t * t * to.x, y: u * u * from.y + 2 * u * t * cy + t * t * to.y };
};

/** Press dip 1 -> 0.96 -> 1 with an expanding pulse ring that fully fades before the window ends. */
export const cursorClick = (frame: number, r: Range, maxRingRadius = 36) => {
  const t = p('prim.cursorClick', frame, r);
  const dip = t < 0.3 ? mix(1, 0.96, t / 0.3) : mix(0.96, 1, (t - 0.3) / 0.7);
  return { scale: frame < r.start ? 1 : dip, ringRadius: mix(0, maxRingRadius, t), ringOpacity: frame < r.start || frame > r.end ? 0 : 1 - t };
};

export const modeToggle = (frame: number, r: Range, fromX: number, toX: number) => {
  const t = p('prim.modeToggle', frame, r);
  return { progress: t, indicatorX: mix(fromX, toX, t) };
};

export const citationReveal = (frame: number, r: Range) => {
  const t = p('prim.citationReveal', frame, r);
  return { opacity: t, translateY: mix(28, 0, t) };
};

export const camPush = (frame: number, r: Range, fromScale = 1, toScale = 1.25) => ({ scale: mix(fromScale, toScale, p('prim.camPush', frame, r)) });
export const camPull = (frame: number, r: Range, fromScale = 1.25, toScale = 1) => ({ scale: mix(fromScale, toScale, p('prim.camPull', frame, r)) });

const assertTilt = (deg: number) => {
  if (Math.abs(deg) >= MAX_TILT_DEG) throw new Error(`2.5D tilt ${deg} deg violates the < ${MAX_TILT_DEG} deg rule`);
};
export const tilt25D = (frame: number, r: Range, rx: number, ry: number) => {
  assertTilt(rx); assertTilt(ry);
  const t = p('prim.tilt25D', frame, r);
  return { rotateX: mix(0, rx, t), rotateY: mix(0, ry, t) };
};
export const depthFlatten = (frame: number, r: Range, rx0: number, ry0: number) => {
  assertTilt(rx0); assertTilt(ry0);
  const t = p('prim.depthFlatten', frame, r);
  return { rotateX: mix(rx0, 0, t), rotateY: mix(ry0, 0, t) };
};

/** 0..1 blend between two environments; consumers mix colors with theme.mixColor. */
export const polarityFlip = (frame: number, r: Range) => ({ t: p('prim.polarityFlip', frame, r) });

export const horizonArc = (frame: number, r: Range, arcLength: number) => ({ strokeDasharray: arcLength, strokeDashoffset: mix(arcLength, 0, p('prim.horizonArc', frame, r)) });

/** Sequential monogram -> wordmark -> tagline opacities (requires official logo masters for final). */
export const brandReveal = (frame: number, r: Range) => {
  const span = r.end - r.start;
  const seg = (a: number, b: number) => progress(frame, r.start + Math.round(span * a), r.start + Math.round(span * b), r.ease ?? 'ease.entrance');
  return { monogram: seg(0, 0.4), wordmark: seg(0.3, 0.7), tagline: seg(0.6, 1) };
};

/** Zero-delta hold: the returned state is a constant, so every frame in the window is identical. */
export const finalHold = (frame: number, r: Range) => {
  if (frame < r.start || frame > r.end) throw new Error(`finalHold used outside its window f${r.start}-${r.end}`);
  return { opacity: 1, scale: 1, translateX: 0, translateY: 0, rotate: 0 } as const;
};

export const PRIMITIVES = {
  'prim.fade': fade, 'prim.slide': slide, 'prim.scale': scale, 'prim.maskReveal': maskReveal,
  'prim.diagonalWipe': diagonalWipe, 'prim.clipReveal': clipReveal, 'prim.cardExpand': cardExpand,
  'prim.cardContract': cardContract, 'prim.stagger': stagger, 'prim.docConverge': docConverge,
  'prim.objectDock': objectDock, 'prim.pathReveal': pathReveal, 'prim.textType': textType,
  'prim.textStream': textStream, 'prim.cursorMove': cursorMove, 'prim.cursorClick': cursorClick,
  'prim.modeToggle': modeToggle, 'prim.citationReveal': citationReveal, 'prim.camPush': camPush,
  'prim.camPull': camPull, 'prim.tilt25D': tilt25D, 'prim.depthFlatten': depthFlatten,
  'prim.polarityFlip': polarityFlip, 'prim.horizonArc': horizonArc, 'prim.brandReveal': brandReveal,
  'prim.finalHold': finalHold,
} as const;
