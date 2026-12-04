import React from 'react';
import { AbsoluteFill } from 'remotion';
import { TransitionLayer } from '../components/TransitionLayer';
import { getScene } from '../data/timeline';
import { Scene01ComplexityV1 } from '../scenes/Scene01ComplexityV1';

/** Internal QA only: the superseded S01 V1, kept for V1-vs-V2 comparison. Not used by either master. */
export const SceneS01V1Excerpt: React.FC = () => {
  const scene = getScene('S01');
  return (
    <AbsoluteFill>
      <TransitionLayer masterOffset={scene.masterStart} />
      <Scene01ComplexityV1 scene={scene} />
    </AbsoluteFill>
  );
};
