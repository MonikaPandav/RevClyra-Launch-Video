import React from 'react';
import { Html5Audio, Sequence } from 'remotion';
import { AUDIO_MEDIA_STATUS } from '../data/audioTimeline';

/**
 * Future Phase 15 binding between the audio timeline and cleared media staged in public/audio/.
 * `from` / `durationInFrames` must come from REVCLYRA_MASTER_AUDIO_TIMELINE.json entries (or measured
 * WAV lengths validated against them) - never typed in by hand.
 */
export interface AudioStemBinding {
  id: string; // e.g. V2-VO-01, MUSIC-MASTER, SFX-01@CUE-01
  stem: 'VO' | 'MUSIC' | 'SFX';
  src: string; // staticFile('audio/...') of a cleared, licensed file
  from: number;
  durationInFrames: number;
  volume?: number | ((frame: number) => number);
}

/**
 * Cleared audio bindings. Empty until Phase 15: no VO, music or SFX has been recorded or licensed
 * (audio timeline status: NO_FINAL_AUDIO_RECORDED_PURCHASED_OR_GENERATED).
 */
export const CLEARED_AUDIO_BINDINGS: readonly AudioStemBinding[] = [];

export type AudioMode = 'main' | 'silent';

/**
 * Main film mounts this layer; the Silent Exhibition master never does (and is additionally
 * rendered with --muted), so it carries no audio stream at all rather than a zero-gain track.
 */
export const AudioTrackLayer: React.FC<{ mode: AudioMode }> = ({ mode }) => {
  if (mode === 'silent') return null;
  if (CLEARED_AUDIO_BINDINGS.length === 0) return null;
  return (
    <>
      {CLEARED_AUDIO_BINDINGS.map((b) => (
        <Sequence key={b.id} from={b.from} durationInFrames={b.durationInFrames} name={`audio ${b.id}`} layout="none">
          <Html5Audio src={b.src} volume={b.volume} />
        </Sequence>
      ))}
    </>
  );
};

export const AUDIO_LAYER_STATUS = `${CLEARED_AUDIO_BINDINGS.length} cleared bindings; source status ${AUDIO_MEDIA_STATUS}`;
