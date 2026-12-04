import React from 'react';
import { useVideoConfig } from 'remotion';
import { NEUTRAL, SHADOWS, type EnvironmentName, ENVIRONMENTS } from '../data/theme';
import { safeArea, SPACING } from '../data/typography';
import { Layer } from './SceneContainer';
import { Text } from './Typography';

/**
 * Silent-exhibition caption lane: the reserved bottom 110 px. Captions sit on a white plate with ink
 * text (>= 7:1 on every environment), or on the graphite surface in the dark environment.
 * `separated` (opt-in, S04 onward): a hairline border + soft elevation so the white plate stays
 * distinct when it sits over a white product surface (S03 review note). Off by default, so earlier
 * scenes render unchanged.
 */
export const ExhibitionCaption: React.FC<{ text: string; env: EnvironmentName; opacity?: number; separated?: boolean }> = ({ text, env, opacity = 1, separated = false }) => {
  const { width, height } = useVideoConfig();
  const s = safeArea(width, height);
  const dark = env === 'graphiteCinematic';
  const plate = dark ? ENVIRONMENTS.graphiteCinematic.surface : NEUTRAL.white;
  const plateEnv: EnvironmentName = dark ? 'graphiteCinematic' : 'offWhiteClarity';
  return (
    <Layer id="L10_ExhibitionCaptions">
      <div style={{ position: 'absolute', left: 0, top: s.captionLaneTop, width, height: height - s.captionLaneTop, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity }}>
        <div style={{ background: plate, borderRadius: 16, padding: `8px ${SPACING.cardPaddingPx.standard}px`, maxWidth: s.width, ...(separated && !dark ? { border: `1.5px solid ${NEUTRAL.border}`, boxShadow: SHADOWS.lightCardElevated } : {}) }}>
          <Text role="exhibitionCaption" env={plateEnv} surface={plate} size="min">{text}</Text>
        </div>
      </div>
    </Layer>
  );
};
