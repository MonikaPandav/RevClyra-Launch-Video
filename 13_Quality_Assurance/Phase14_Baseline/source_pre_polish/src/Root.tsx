import React from 'react';
import { Composition, Folder, Still } from 'remotion';
import { RevClyraMainFilm, RevClyraSilentExhibition } from './compositions/FilmTimeline';
import { GraphicsPreviewSheet, SHEET } from './compositions/GraphicsPreviewSheet';
import { FOUNDATION_PREVIEW_FRAMES, RevClyraFoundationPreview } from './compositions/RevClyraFoundationPreview';
import { SceneExcerpt } from './compositions/SceneExcerpt';
import { getScene, SCENES, VIDEO } from './data/timeline';
import { SceneS01V1Excerpt } from './compositions/SceneS01V1Excerpt';
import { ensureFontsLoaded } from './utils/fontLoader';
import { assertFoundationIntegrity } from './utils/validation';

// Fail fast (at bundle evaluation) if canonical data is inconsistent, then load the staged fonts.
assertFoundationIntegrity();
ensureFontsLoaded();

const base = { width: VIDEO.width, height: VIDEO.height, fps: VIDEO.fps } as const;

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="RevClyraMainFilm" component={RevClyraMainFilm} durationInFrames={VIDEO.durationInFrames} {...base} />
    <Composition id="RevClyraSilentExhibition" component={RevClyraSilentExhibition} durationInFrames={VIDEO.durationInFrames} {...base} />
    <Composition id="RevClyraFoundationPreview" component={RevClyraFoundationPreview} durationInFrames={FOUNDATION_PREVIEW_FRAMES} {...base} />
    <Folder name="Scene-Scaffolds">
      {SCENES.map((scene) => (
        <Composition key={scene.sceneId} id={`Scene-${scene.sceneId}`} component={SceneExcerpt} durationInFrames={scene.durationFrames} defaultProps={{ scene }} {...base} />
      ))}
    </Folder>
    <Folder name="Internal-QA">
      <Still id="RevClyraGraphicsPreviewSheet" component={GraphicsPreviewSheet} width={SHEET.width} height={SHEET.height} />
      <Composition id="Scene-S01-V1-Superseded" component={SceneS01V1Excerpt} durationInFrames={getScene('S01').durationFrames} {...base} />
    </Folder>
  </>
);
