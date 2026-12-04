// Master timeline loader: the single source of every frame range in the film.
import { canonical } from './canonical';

export type SceneId = 'S01' | 'S02' | 'S03' | 'S04' | 'S05' | 'S06' | 'S07' | 'S08' | 'S09' | 'S10';

export interface TimelineShot {
  shotId: string;
  beatRef: string;
  masterStart: number;
  masterEnd: number;
  localStart: number;
  localEnd: number;
  durationFrames: number;
  narrationRefs: string[];
  onScreenCopy: string;
  placeholders: string[];
}

export interface TimelineScene {
  sceneId: SceneId;
  title: string;
  actId: string;
  environment: string;
  masterStart: number;
  masterEnd: number;
  localStart: number;
  localEnd: number;
  durationFrames: number;
  durationSec: number;
  shots: TimelineShot[];
}

interface TimelineDoc {
  metadata: {
    version: string;
    resolution: { width: number; height: number };
    fps: number;
    totalFrames: number;
    masterFrameRange: { start: number; end: number };
  };
  scenes: TimelineScene[];
}

const doc = canonical.timeline as TimelineDoc;

export const VIDEO = {
  width: doc.metadata.resolution.width,
  height: doc.metadata.resolution.height,
  fps: doc.metadata.fps,
  durationInFrames: doc.metadata.totalFrames,
  firstFrame: doc.metadata.masterFrameRange.start,
  lastFrame: doc.metadata.masterFrameRange.end,
  timelineVersion: doc.metadata.version,
} as const;

export const SCENES: readonly TimelineScene[] = doc.scenes;
export const SHOTS: readonly TimelineShot[] = doc.scenes.flatMap((s) => s.shots);

export const getScene = (sceneId: SceneId): TimelineScene => {
  const scene = SCENES.find((s) => s.sceneId === sceneId);
  if (!scene) throw new Error(`Unknown scene ${sceneId}`);
  return scene;
};

export const sceneAtFrame = (masterFrame: number): TimelineScene => {
  const scene = SCENES.find((s) => masterFrame >= s.masterStart && masterFrame <= s.masterEnd);
  if (!scene) throw new Error(`Frame ${masterFrame} is outside the master timeline`);
  return scene;
};

export const shotAtFrame = (masterFrame: number): TimelineShot => {
  const shot = SHOTS.find((s) => masterFrame >= s.masterStart && masterFrame <= s.masterEnd);
  if (!shot) throw new Error(`Frame ${masterFrame} is outside every shot`);
  return shot;
};
