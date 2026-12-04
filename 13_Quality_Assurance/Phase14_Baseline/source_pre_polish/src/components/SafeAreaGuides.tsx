import React from 'react';
import { useVideoConfig } from 'remotion';
import { UI } from '../data/theme';
import { safeArea } from '../data/typography';
import { Layer } from './SceneContainer';

/** Internal-preview overlay showing safe margins and the 110 px exhibition caption lane. */
export const SafeAreaGuides: React.FC = () => {
  const { width, height } = useVideoConfig();
  const s = safeArea(width, height);
  const line = UI.cursorClickPulse;
  return (
    <Layer id="L11_BrandOverlays">
      <div style={{ position: 'absolute', left: s.left, top: s.top, width: s.width, height: s.height, outline: `2px dashed ${line}` }} />
      <div style={{ position: 'absolute', left: 0, top: s.captionLaneTop, width, height: height - s.captionLaneTop, outline: `2px dashed ${line}` }} />
    </Layer>
  );
};
