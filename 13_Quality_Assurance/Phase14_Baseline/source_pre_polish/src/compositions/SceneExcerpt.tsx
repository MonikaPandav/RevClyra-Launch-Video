import React from 'react';
import { AbsoluteFill } from 'remotion';
import type { AudioMode } from '../components/AudioTrackLayer';
import { TransitionLayer } from '../components/TransitionLayer';
import type { TimelineScene } from '../data/timeline';
import { SCENE_REGISTRY } from '../scenes/sceneRegistry';

/** One scene rendered exactly as it appears in the film (frame 0 = scene.masterStart). */
export const SceneExcerpt: React.FC<{ scene: TimelineScene; mode?: AudioMode }> = ({ scene, mode = 'main' }) => {
  const Scene = SCENE_REGISTRY[scene.sceneId].component;
  return (
    <AbsoluteFill>
      <TransitionLayer masterOffset={scene.masterStart} />
      <Scene scene={scene} mode={mode} />
    </AbsoluteFill>
  );
};
