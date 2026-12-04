// Animation blueprint loader: easing tokens, layer stack, transitions and per-shot camera/objects.
import { canonical } from './canonical';
import type { SceneId } from './timeline';

export type EaseName = 'ease.entrance' | 'ease.transform' | 'ease.exit' | 'ease.linear';
export type LayerId =
  | 'L01_Background' | 'L02_AmbientLighting' | 'L03_EnvironmentalGraphics' | 'L04_BackObjects'
  | 'L05_ProductInterfaces' | 'L06_ForegroundObjects' | 'L07_Headlines' | 'L08_SupportingText'
  | 'L09_Cursor' | 'L10_ExhibitionCaptions' | 'L11_BrandOverlays';

export type NumOrRange = number | [number, number];

export interface BlueprintCamera {
  id: string;
  scale?: [number, number];
  dx?: NumOrRange;
  rx?: NumOrRange;
  ry?: NumOrRange;
  pivot: [number, number];
  f: [number, number];
  ease: EaseName;
}

export type KeyframeProps = Record<string, number>;

export interface BlueprintObject {
  id: string;
  layer: string;
  dim: string;
  pos: [number, number];
  anchor: string;
  init: Record<string, number | string>;
  final: Record<string, number | string>;
  kf: Array<[number, KeyframeProps]>;
  ease: EaseName;
}

export interface BlueprintShot {
  shotId: string;
  masterStart: number;
  masterEnd: number;
  background: string;
  objects: BlueprintObject[];
  camera: BlueprintCamera;
  placeholders: string[];
  readingHold: string | null;
}

export interface BlueprintScene {
  sceneId: SceneId;
  title: string;
  masterStart: number;
  masterEnd: number;
  shots: BlueprintShot[];
}

export type TransitionType =
  | 'diagonalWipe45' | 'axialPush' | 'cardExpand' | 'modeToggleMorph' | 'cardContractAnchor'
  | 'pathConvergence' | 'upwardCardReveal' | 'objectDockPull' | 'horizonArcWipe';

export interface BlueprintTransition {
  id: string;
  from: SceneId;
  to: SceneId;
  masterRange: [number, number];
  dur: number;
  type: TransitionType;
  sharedAnchor: string;
}

interface BlueprintDoc {
  metadata: { version: string };
  globalMotionTokens: {
    personality: string;
    easings: Record<EaseName, string>;
    optionalSpring: { damping: number; stiffness: number; mass: number; overshootClamping: boolean };
    layers: LayerId[];
  };
  transitions: BlueprintTransition[];
  scenes: BlueprintScene[];
}

const doc = canonical.blueprint as BlueprintDoc;

export const BLUEPRINT_VERSION = doc.metadata.version;
export const MOTION = doc.globalMotionTokens;
export const TRANSITIONS: readonly BlueprintTransition[] = doc.transitions;
export const BLUEPRINT_SCENES: readonly BlueprintScene[] = doc.scenes;

/** z-index for each of the 11 canonical layers (L01 = 1 ... L11 = 11). */
export const layerZ = (layer: LayerId): number => {
  const i = MOTION.layers.indexOf(layer);
  if (i < 0) throw new Error(`Unknown layer ${layer}`);
  return i + 1;
};

export const getBlueprintShot = (shotId: string): BlueprintShot => {
  for (const s of doc.scenes) {
    const shot = s.shots.find((x) => x.shotId === shotId);
    if (shot) return shot;
  }
  throw new Error(`Unknown blueprint shot ${shotId}`);
};

export const getBlueprintObject = (objectId: string): BlueprintObject => {
  for (const s of doc.scenes) for (const sh of s.shots) {
    const o = sh.objects.find((x) => x.id === objectId);
    if (o) return o;
  }
  throw new Error(`Unknown blueprint object ${objectId}`);
};

export const getTransition = (id: string): BlueprintTransition => {
  const t = doc.transitions.find((x) => x.id === id);
  if (!t) throw new Error(`Unknown transition ${id}`);
  return t;
};

export const transitionAtFrame =(masterFrame: number): BlueprintTransition | undefined =>
  doc.transitions.find((t) => masterFrame >= t.masterRange[0] && masterFrame <= t.masterRange[1]);
