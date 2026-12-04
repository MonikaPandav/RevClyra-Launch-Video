// Read-only audio timeline loader (Phase 9 spec). Frame values are consumed exactly as authored.
// No audio media exists yet; AudioTrackLayer binds nothing until cleared WAVs are staged (Phase 15).
import { canonical } from './canonical';

export interface NarrationEntry { lineId: string; scene: string; text: string; wordCount: number; startFrame: number; endFrame: number; assetPlaceholder: string; licensingStatus: string }
export interface SoundCue { cueId: string; scene: string; frame: number; soundId: string; description: string; fadeInFrames: number; fadeOutFrames: number; relativeLevelDbfsTarget: number; assetPlaceholder: string; licensingStatus: string }
export interface MusicSection { act: string; scenes: string[]; startFrame: number; endFrame: number; assetPlaceholder: string; licensingStatus: string }
export interface ProtectedHold { holdId: string; scene: string; startFrame: number; endFrame: number; voAllowed: boolean }

interface AudioDoc {
  audioMediaStatus: string;
  narrationEntries: NarrationEntry[];
  soundEffectCues: SoundCue[];
  musicSections: MusicSection[];
  protectedHolds: ProtectedHold[];
}

const doc = canonical.audioTimeline as AudioDoc;

export const AUDIO_MEDIA_STATUS = doc.audioMediaStatus;
export const NARRATION: readonly NarrationEntry[] = doc.narrationEntries;
export const SOUND_CUES: readonly SoundCue[] = doc.soundEffectCues;
export const MUSIC_SECTIONS: readonly MusicSection[] = doc.musicSections;
export const PROTECTED_HOLDS: readonly ProtectedHold[] = doc.protectedHolds;

export const getHold = (holdId: string): ProtectedHold => {
  const h = doc.protectedHolds.find((x) => x.holdId === holdId);
  if (!h) throw new Error(`Unknown hold ${holdId}`);
  return h;
};

/**
 * Cue descriptions written before the Signature Multicolor override that still name superseded
 * colors (e.g. "#FF6238 Send click", "Warm Pearl stage"). These are NON-TIMING text discrepancies:
 * frames are unchanged and the rendered send button uses Signature Ink from the theme.
 */
// Superseded HEX values are read from the override's legacyMigration map (never hardcoded here).
const legacyMap = (canonical.colorTokens as { legacyMigration: { map: Record<string, string> } }).legacyMigration.map;
const legacyHexes = Object.keys(legacyMap).flatMap((k) => k.match(/#[0-9A-F]{6}/gi) ?? []);
const SUPERSEDED_COLOR_WORDS = ['warm pearl', 'teal', 'soft mint'];
const mentionsSupersededColor = (text: string): boolean => {
  const t = text.toLowerCase();
  return legacyHexes.some((h) => t.includes(h.toLowerCase())) || SUPERSEDED_COLOR_WORDS.some((w) => t.includes(w));
};
export const AUDIO_COLOR_TEXT_DISCREPANCIES: readonly SoundCue[] = doc.soundEffectCues.filter((c) => mentionsSupersededColor(c.description));
