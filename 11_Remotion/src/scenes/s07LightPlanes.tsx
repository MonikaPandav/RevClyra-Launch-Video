// Phase 14D — S07 light architecture-studio planes.
// AST-GFX-002 / 007 / 008 (v2) are drawn with graphite fills for the retired dark S07 environment and are kept
// unmodified in the manifest. Under Minimal Premium Peach (DEC-16) S07 redraws the same 420 x 260 geometry with
// light token surfaces (white body, slate hairlines, functional lavender / lime / sky accents). No new content.
import React from 'react';
import { DARK, NEUTRAL, SCALES } from '../data/theme';

const W = 420;
const H = 260;

export const CorpusPlaneLight: React.FC = () => (
  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: 'absolute', left: 0, top: 0 }}>
    <rect x={2} y={2} width={416} height={256} rx={20} fill={DARK.secondarySurface} stroke={NEUTRAL.border} strokeWidth={2} />
    <rect x={28} y={28} width={160} height={30} rx={15} fill={SCALES.sky['50']} stroke={SCALES.sky['300']} strokeWidth={1.5} />
    <rect x={28} y={84} width={340} height={16} rx={8} fill={NEUTRAL.graphite} opacity={0.22} />
    <rect x={28} y={116} width={310} height={12} rx={6} fill={NEUTRAL.pearlGray} />
    <rect x={28} y={142} width={270} height={12} rx={6} fill={NEUTRAL.pearlGray} />
    <rect x={28} y={190} width={120} height={32} rx={16} fill={SCALES.apricot['100']} />
    <rect x={164} y={190} width={140} height={32} rx={16} fill={DARK.raisedSurface} stroke={SCALES.lime['500']} strokeWidth={1.5} />
  </svg>
);

export const RetrievalPlaneLight: React.FC = () => (
  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: 'absolute', left: 0, top: 0 }}>
    <rect x={3} y={3} width={414} height={254} rx={22} fill={DARK.secondarySurface} stroke={SCALES.lavender['300']} strokeWidth={2.5} />
    <rect x={28} y={28} width={180} height={28} rx={14} fill={SCALES.lavender['100']} />
    <line x1={28} y1={96} x2={392} y2={96} stroke={NEUTRAL.border} strokeWidth={2} />
    {[84, 210, 336].map((cx, i) => (
      <circle key={cx} cx={cx} cy={156} r={24} fill={DARK.raisedSurface} stroke={i < 2 ? SCALES.lavender['500'] : SCALES.sky['500']} strokeWidth={2} />
    ))}
    <line x1={108} y1={156} x2={186} y2={156} stroke={SCALES.lavender['500']} strokeWidth={2.5} />
    <line x1={234} y1={156} x2={312} y2={156} stroke={SCALES.sky['500']} strokeWidth={2.5} />
  </svg>
);

export const GroundingPlaneLight: React.FC = () => (
  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: 'absolute', left: 0, top: 0 }}>
    <rect x={3} y={3} width={414} height={254} rx={22} fill={DARK.secondarySurface} stroke={SCALES.lime['500']} strokeWidth={2.5} />
    <rect x={28} y={28} width={210} height={28} rx={14} fill={SCALES.lime['50']} stroke={SCALES.lime['500']} strokeWidth={1.5} />
    <rect x={28} y={88} width={364} height={58} rx={14} fill={DARK.raisedSurface} stroke={NEUTRAL.border} strokeWidth={1.5} />
    <rect x={28} y={164} width={364} height={58} rx={14} fill={DARK.raisedSurface} stroke={SCALES.sky['300']} strokeWidth={1.5} />
  </svg>
);
