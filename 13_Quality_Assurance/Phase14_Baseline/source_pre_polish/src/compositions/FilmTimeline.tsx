import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { AudioTrackLayer, type AudioMode } from '../components/AudioTrackLayer';
import { TransitionLayer } from '../components/TransitionLayer';
import { SCENES } from '../data/timeline';
import { SCENE_REGISTRY } from '../scenes/sceneRegistry';

/**
 * The 3,600-frame master film: environment/transition track, ten scenes placed at their canonical
 * master ranges, and (main mode only) the audio layer. Both deliverables share this exact picture.
 */
export const FilmTimeline: React.FC<{ mode: AudioMode }> = ({ mode }) => (
  <AbsoluteFill>
    <TransitionLayer />
    {SCENES.map((scene) => {
      const Scene = SCENE_REGISTRY[scene.sceneId].component;
      return (
        <Sequence key={scene.sceneId} from={scene.masterStart} durationInFrames={scene.durationFrames} name={`${scene.sceneId} ${scene.title}`}>
          <Scene scene={scene} mode={mode} />
        </Sequence>
      );
    })}
    {mode === 'main' ? <AudioTrackLayer mode="main" /> : null}
  </AbsoluteFill>
);

export const RevClyraMainFilm: React.FC = () => <FilmTimeline mode="main" />;
export const RevClyraSilentExhibition: React.FC = () => <FilmTimeline mode="silent" />;
