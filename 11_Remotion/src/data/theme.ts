// Signature Multicolor theme loader (owner-confirmed override, 2026-11-25).
// ALL film color comes from 02_Brand_Identity/REVCLYRA_SIGNATURE_MULTICOLOR_TOKENS.json.
// This file intentionally contains no color literals.
import { canonical } from './canonical';
import type { SceneId } from './timeline';

type Scale = Record<'50' | '100' | '300' | '500' | '700', string>;
export type GradientName =
  | 'lavenderDream' | 'citrusBloom' | 'peachSunrise' | 'skyHorizon' | 'signatureSpectrum'
  | 'freshIntelligence' | 'cinematicDark' | 'offWhiteSweep';
export type EnvironmentName =
  | 'offWhiteClarity' | 'lavenderReveal' | 'lavenderSoft' | 'productNeutral'
  | 'graphiteCinematic' | 'apricotCollab' | 'spectrumConvergence';
export type QualificationKind = 'modelOnlyUnverified' | 'preliminaryKeywordTopicEvidence' | 'separateTeamAction';

export interface EnvironmentToken {
  label: string;
  canvas: string;
  gradient?: GradientName;
  surface: string;
  textPrimary: string;
  textSecondary?: string;
  textMuted?: string;
  border?: string;
  halo?: string;
  raised?: string;
  accents?: string[];
  pathways?: string[];
  stageAsset?: string;
}

interface ColorTokenDoc {
  metadata: { version: string; approvalStatus: string };
  core: { signatureLavender: string; citrusLime: string; sunsetApricot: string; clearSkyBlue: string; pureWhite: string; signatureInk: string };
  scales: { lavender: Scale; lime: Scale; apricot: Scale; sky: Scale };
  neutral: Record<'white' | 'offWhite' | 'softGray' | 'mistGray' | 'pearlGray' | 'border' | 'graphite' | 'muted' | 'primaryInk', string>;
  dark: Record<'mainCanvas' | 'secondarySurface' | 'raisedSurface' | 'hoverSurface' | 'border' | 'primaryText' | 'secondaryText' | 'lavenderSurface' | 'limeSurface' | 'apricotSurface' | 'skySurface', string>;
  gradients: Record<GradientName, { stops: string[]; defaultAngleDeg: number }>;
  environments: Record<EnvironmentName, EnvironmentToken>;
  sceneColorMapping: Record<SceneId, { title: string; environment: EnvironmentName; shotBackgrounds: Record<string, string> }>;
  brimDomains: Record<'SOM' | 'CC' | 'CI' | 'FI-CA', { fill: string; tint: string; foreground: string; deep: string }>;
  ui: {
    userMessageBg: string; userMessageFg: string; assistantResponseBg: string; assistantResponseFg: string;
    aiAvatarAccent: string; referenceCardBg: string; referenceCardFg: string; informationCardBg: string;
    informationCardFg: string; suggestedPromptBg: string; importantHighlightBg: string; composerBg: string;
    composerBorder: string; sendButtonBg: string; sendButtonFg: string; cursor: string; cursorClickPulse: string;
    qualificationBadges: Record<QualificationKind, { bg: string; fg: string; border: string; darkBg?: string; darkFg?: string }>;
    placeholderFrame: { bg: string; stripe: string; fg: string };
  };
  shadows: { lightCardElevated: string; lightCardHero: string; darkStudioRim: string };
}

const doc = canonical.colorTokens as ColorTokenDoc;

if (doc.metadata.approvalStatus !== 'OWNER_CONFIRMED_FILM_COLOR_OVERRIDE') {
  throw new Error(`Color tokens are not the owner-confirmed override (got ${doc.metadata.approvalStatus})`);
}

export const THEME_VERSION = doc.metadata.version;
export const CORE = doc.core;
export const SCALES = doc.scales;
export const NEUTRAL = doc.neutral;
export const DARK = doc.dark;
export const GRADIENTS = doc.gradients;
export const ENVIRONMENTS = doc.environments;
export const BRIM_DOMAINS = doc.brimDomains;
export const UI = doc.ui;
export const SHADOWS = doc.shadows;
export const ENVIRONMENT_NAMES = Object.keys(doc.environments) as EnvironmentName[];

/** Render treatment per environment (how strongly its gradient washes over the canvas). */
const GRADIENT_WASH: Record<EnvironmentName, { opacity: number; kind: 'linear' | 'radial' }> = {
  offWhiteClarity: { opacity: 1, kind: 'linear' },
  lavenderReveal: { opacity: 0.9, kind: 'linear' },
  lavenderSoft: { opacity: 1, kind: 'radial' },
  productNeutral: { opacity: 1, kind: 'linear' },
  graphiteCinematic: { opacity: 1, kind: 'radial' },
  // Owner rule: apricot gradient is a lighting wash; keep >= 60% of the frame at apricot.50 / white.
  apricotCollab: { opacity: 0.55, kind: 'linear' },
  spectrumConvergence: { opacity: 0.85, kind: 'linear' },
};
export const gradientWash = (env: EnvironmentName) => GRADIENT_WASH[env];

export const gradientCss = (name: GradientName, angleDeg?: number): string => {
  const g = GRADIENTS[name];
  const stops = g.stops.map((c, i) => `${c} ${Math.round((i / (g.stops.length - 1)) * 100)}%`).join(', ');
  return `linear-gradient(${angleDeg ?? g.defaultAngleDeg}deg, ${stops})`;
};

export const sceneEnvironment = (sceneId: SceneId): EnvironmentName => doc.sceneColorMapping[sceneId].environment;

const isEnv = (s: string): s is EnvironmentName => (ENVIRONMENT_NAMES as string[]).includes(s);

/** Parses blueprint refs: "env.x", "env.x.canvas", or "env.a -> env.b". */
export const parseEnvironmentRef = (ref: string): EnvironmentName[] =>
  ref.split('->').map((part) => {
    const m = part.trim().match(/^env\.([A-Za-z]+)(\.canvas)?$/);
    if (!m || !isEnv(m[1])) throw new Error(`Unresolvable color reference "${ref}"`);
    return m[1];
  });

/** Resolves a blueprint color reference to a concrete token color. */
export const resolveColorRef = (ref: string): string => ENVIRONMENTS[parseEnvironmentRef(ref)[0]].canvas;

const hexToRgb = (hex: string): [number, number, number] => {
  const m = hex.match(/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i);
  if (!m) throw new Error(`Expected #RRGGBB color, got ${hex}`);
  return [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)];
};

/** Deterministic sRGB mix used by polarity transitions. */
export const mixColor = (a: string, b: string, t: number): string => {
  const ca = hexToRgb(a);
  const cb = hexToRgb(b);
  const c = ca.map((v, i) => Math.round(v + (cb[i] - v) * t));
  return `rgb(${c[0]}, ${c[1]}, ${c[2]})`;
};

const channel = (v: number) => {
  const s = v / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
};
export const relativeLuminance = (hex: string): number => {
  const [r, g, b] = hexToRgb(hex);
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
};
export const contrastRatio = (a: string, b: string): number => {
  const la = relativeLuminance(a);
  const lb = relativeLuminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
};

const SIGNATURE_FILLS = (['lavender', 'lime', 'apricot', 'sky'] as const).flatMap((k) => [SCALES[k]['300'], SCALES[k]['500']]);

/**
 * Readability guard. Throws during render (failing the render loudly) when text would be illegible
 * or would break the owner rule "never white text on lavender/lime/apricot/sky fills".
 */
export const assertReadable = (fg: string, bg: string, minRatio: number, context: string): void => {
  if (fg.toUpperCase() === CORE.pureWhite.toUpperCase() && SIGNATURE_FILLS.includes(bg.toUpperCase())) {
    throw new Error(`${context}: white text on signature fill ${bg} is prohibited`);
  }
  const r = contrastRatio(fg, bg);
  if (r < minRatio) throw new Error(`${context}: contrast ${r.toFixed(2)}:1 below ${minRatio}:1 (${fg} on ${bg})`);
};
