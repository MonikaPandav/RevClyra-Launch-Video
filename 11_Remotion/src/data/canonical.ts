// The ONLY place canonical pre-production files are imported. Every loader in src/data reads from
// here, so timing, color, motion, asset and audio data each have exactly one source of truth.
// Paths are relative to the launch-video workspace; nothing is copied into 11_Remotion.
import timelineJson from '../../../06_Storyboard/REVCLYRA_MASTER_TIMELINE.json';
import blueprintJson from '../../../07_Animation_Specifications/REVCLYRA_ANIMATION_BLUEPRINT.json';
import colorTokensJson from '../../../02_Brand_Identity/REVCLYRA_MINIMAL_PEACH_FILM_TOKENS.json';
import designTokensJson from '../../../02_Brand_Identity/REVCLYRA_DESIGN_TOKENS.json';
import assetManifestJson from '../../../08_Assets/REVCLYRA_ASSET_MANIFEST.json';
import audioTimelineJson from '../../../09_Audio/REVCLYRA_MASTER_AUDIO_TIMELINE.json';
import productionLockJson from '../../../10_Claude_Handover/REVCLYRA_PRODUCTION_LOCK.json';

export const CANONICAL_SOURCES = {
  timeline: '06_Storyboard/REVCLYRA_MASTER_TIMELINE.json',
  blueprint: '07_Animation_Specifications/REVCLYRA_ANIMATION_BLUEPRINT.json',
  colorTokens: '02_Brand_Identity/REVCLYRA_MINIMAL_PEACH_FILM_TOKENS.json (Phase 14D DEC-16; Signature Multicolor preserved as history)',
  designTokens: '02_Brand_Identity/REVCLYRA_DESIGN_TOKENS.json (typography/spacing/radii only)',
  assetManifest: '08_Assets/REVCLYRA_ASSET_MANIFEST.json',
  audioTimeline: '09_Audio/REVCLYRA_MASTER_AUDIO_TIMELINE.json',
  productionLock: '10_Claude_Handover/REVCLYRA_PRODUCTION_LOCK.json',
} as const;

// `unknown` casts: each loader narrows to its own interface so TypeScript does not carry the
// (very large) inferred literal types of the JSON documents through the codebase.
export const canonical = {
  timeline: timelineJson as unknown,
  blueprint: blueprintJson as unknown,
  colorTokens: colorTokensJson as unknown,
  designTokens: designTokensJson as unknown,
  assetManifest: assetManifestJson as unknown,
  audioTimeline: audioTimelineJson as unknown,
  productionLock: productionLockJson as unknown,
};
