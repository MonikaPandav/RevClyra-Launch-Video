// Scene registry: one entry per canonical scene. Phase 12 tasks replace a scaffold with the real
// scene component (e.g. Scene01Complexity) one scene at a time - nothing else changes.
import type React from 'react';
import type { AudioMode } from '../components/AudioTrackLayer';
import type { RenderMode } from '../data/renderConfig';
import type { SceneId, TimelineScene } from '../data/timeline';
import { Scene01Complexity } from './Scene01Complexity';
import { Scene02Introduction } from './Scene02Introduction';
import { Scene03Question } from './Scene03Question';
import { Scene04Intelligence } from './Scene04Intelligence';
import { Scene05Modes } from './Scene05Modes';
import { Scene06BrimDomains } from './Scene06BrimDomains';
import { Scene07Architecture } from './Scene07Architecture';
import { Scene08KnowledgeHub } from './Scene08KnowledgeHub';
import { Scene09Understanding } from './Scene09Understanding';
import { Scene10BrandFinale } from './Scene10BrandFinale';

/** `mode` lets a scene show silent-exhibition-only captions; `renderMode` drives asset & disclosure policy. */
export type SceneComponent = React.FC<{ scene: TimelineScene; mode?: AudioMode; renderMode?: RenderMode }>;

export interface SceneRegistration { component: SceneComponent; status: 'FOUNDATION_SCAFFOLD' | 'IMPLEMENTED_INTERNAL' | 'FINAL' }

export const SCENE_REGISTRY: Record<SceneId, SceneRegistration> = {
  S01: { component: Scene01Complexity, status: 'IMPLEMENTED_INTERNAL' },
  S02: { component: Scene02Introduction, status: 'IMPLEMENTED_INTERNAL' },
  S03: { component: Scene03Question, status: 'IMPLEMENTED_INTERNAL' },
  S04: { component: Scene04Intelligence, status: 'IMPLEMENTED_INTERNAL' },
  S05: { component: Scene05Modes, status: 'IMPLEMENTED_INTERNAL' },
  S06: { component: Scene06BrimDomains, status: 'IMPLEMENTED_INTERNAL' },
  S07: { component: Scene07Architecture, status: 'IMPLEMENTED_INTERNAL' },
  S08: { component: Scene08KnowledgeHub, status: 'IMPLEMENTED_INTERNAL' },
  S09: { component: Scene09Understanding, status: 'IMPLEMENTED_INTERNAL' },
  S10: { component: Scene10BrandFinale, status: 'IMPLEMENTED_INTERNAL' },
};
