import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { transitionAtFrame, type BlueprintTransition } from '../data/blueprint';
import { sceneEnvironment, type EnvironmentName } from '../data/theme';
import { sceneAtFrame } from '../data/timeline';
import { progress } from '../motion/easing';
import { diagonalWipe, polarityFlip } from '../motion/primitives';
import { BackgroundStage } from './BackgroundStage';

export interface EnvironmentState { from: EnvironmentName; to?: EnvironmentName; t: number; mask?: string; activeTransition?: BlueprintTransition }

/**
 * Environment at a master frame. Outside T-01..T-09 it is the scene's canonical environment; inside a
 * transition window it blends from the outgoing scene's environment to the incoming one using a
 * mask chosen by the blueprint transition type. Object-level choreography belongs to scenes.
 */
export const environmentAt = (masterFrame: number, width: number, height: number): EnvironmentState => {
  const tr = transitionAtFrame(masterFrame);
  if (!tr) return { from: sceneEnvironment(sceneAtFrame(masterFrame).sceneId), t: 0 };
  const from = sceneEnvironment(tr.from);
  const to = sceneEnvironment(tr.to);
  const r = { start: tr.masterRange[0], end: tr.masterRange[1] };
  if (from === to) return { from, t: 0, activeTransition: tr };
  switch (tr.type) {
    case 'diagonalWipe45': {
      const w = diagonalWipe(masterFrame, r, width, height, 45);
      return { from, to, t: w.progress, mask: w.clipPath, activeTransition: tr };
    }
    case 'horizonArcWipe': {
      const t = progress(masterFrame, r.start, r.end, 'ease.entrance');
      const radius = Math.hypot(width, height) * t;
      return { from, to, t, mask: `ellipse(${radius}px ${radius * 0.62}px at 50% 100%)`, activeTransition: tr };
    }
    case 'upwardCardReveal': {
      const t = progress(masterFrame, r.start, r.end, 'ease.transform');
      return { from, to, t, mask: `inset(${(1 - t) * 100}% 0% 0% 0%)`, activeTransition: tr };
    }
    default:
      return { from, to, t: polarityFlip(masterFrame, r).t, activeTransition: tr };
  }
};

/**
 * Global environment track (L01/L02) for the film or any excerpt. `masterOffset` maps the local
 * composition frame back onto the master timeline so excerpts render exactly what the film renders.
 */
export const TransitionLayer: React.FC<{ masterOffset?: number }> = ({ masterOffset = 0 }) => {
  const frame = useCurrentFrame() + masterOffset;
  const { width, height } = useVideoConfig();
  const s = environmentAt(frame, width, height);
  return <BackgroundStage env={s.from} to={s.to} t={s.t} mask={s.mask} />;
};
