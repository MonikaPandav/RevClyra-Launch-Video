import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { AudioTrackLayer, type AudioMode } from '../components/AudioTrackLayer';
import { TransitionLayer } from '../components/TransitionLayer';
import { DEFAULT_RENDER_MODE, type RenderMode } from '../data/renderConfig';
import { SCENES } from '../data/timeline';
import { SCENE_REGISTRY } from '../scenes/sceneRegistry';

/**
 * The 3,600-frame master film: environment/transition track, ten scenes placed at their canonical
 * master ranges, and (main mode only) the audio layer. Both deliverables share this exact picture.
 */
export const FilmTimeline: React.FC<{ mode: AudioMode; renderMode?: RenderMode }> = ({
  mode,
  renderMode = DEFAULT_RENDER_MODE,
}) => (
  <AbsoluteFill>
    <TransitionLayer />
    {SCENES.map((scene) => {
      const Scene = SCENE_REGISTRY[scene.sceneId].component;
      return (
        <Sequence key={scene.sceneId} from={scene.masterStart} durationInFrames={scene.durationFrames} name={`${scene.sceneId} ${scene.title}`}>
          <Scene scene={scene} mode={mode} renderMode={renderMode} />
        </Sequence>
      );
    })}
    {mode === 'main' ? <AudioTrackLayer mode="main" /> : null}
  </AbsoluteFill>
);

export const RevClyraMainFilm: React.FC<{ renderMode?: RenderMode }> = ({ renderMode = DEFAULT_RENDER_MODE }) => (
  <FilmTimeline mode="main" renderMode={renderMode} />
);
export const RevClyraSilentExhibition: React.FC<{ renderMode?: RenderMode }> = ({ renderMode = DEFAULT_RENDER_MODE }) => (
  <FilmTimeline mode="silent" renderMode={renderMode} />
);
