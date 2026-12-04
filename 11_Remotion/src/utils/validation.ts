// Runtime integrity guard evaluated when the bundle loads (Studio, `remotion compositions`, renders).
// Mirrors the critical checks of scripts/validate-foundation.mjs so a broken canonical file or an
// uncleared FINAL_RELEASE configuration fails loudly before rendering a single frame.
import { MISSING_ASSETS } from '../data/assets';
import { getHold } from '../data/audioTimeline';
import { BLUEPRINT_SCENES, TRANSITIONS } from '../data/blueprint';
import { GATE_B_STATUS, GATE_C_STATUS } from '../data/productionLock';
import { DEFAULT_RENDER_MODE, type RenderMode } from '../data/renderConfig';
import { parseEnvironmentRef, sceneEnvironment } from '../data/theme';
import { SCENES, VIDEO } from '../data/timeline';
import { PRIMITIVE_SPECS } from '../motion/primitives';

export interface IntegrityReport {
  totalFrames: number;
  scenes: number;
  shots: number;
  transitions: number;
  primitives: number;
  renderMode: RenderMode;
}

export const assertRenderModeReadiness = (mode: RenderMode): void => {
  if (mode !== 'FINAL_RELEASE') return;
  const fail = (msg: string): never => {
    throw new Error(`[RevClyra FINAL_RELEASE blocked] ${msg}`);
  };
  if (GATE_B_STATUS !== 'CLEARED') {
    fail(`GATE_B_FINAL_SCENE_IMPLEMENTATION is ${GATE_B_STATUS}`);
  }
  if (GATE_C_STATUS !== 'CLEARED') {
    fail(`GATE_C_PUBLIC_RELEASE is ${GATE_C_STATUS}`);
  }
  if (MISSING_ASSETS.length > 0) {
    fail(`unresolved asset dependencies: ${MISSING_ASSETS.map((m) => m.assetId).join(', ')}`);
  }
};

export const assertFoundationIntegrity = (mode: RenderMode = DEFAULT_RENDER_MODE): IntegrityReport => {
  const fail = (msg: string): never => {
    throw new Error(`[RevClyra foundation integrity] ${msg}`);
  };
  let cursor = VIDEO.firstFrame;
  let shots = 0;
  for (const s of SCENES) {
    if (s.masterStart !== cursor) fail(`${s.sceneId} starts at ${s.masterStart}, expected ${cursor}`);
    if (s.masterEnd - s.masterStart + 1 !== s.durationFrames) fail(`${s.sceneId} duration mismatch`);
    let sc = s.masterStart;
    for (const sh of s.shots) {
      if (sh.masterStart !== sc) fail(`${sh.shotId} not contiguous`);
      sc = sh.masterEnd + 1;
      shots++;
    }
    if (sc !== s.masterEnd + 1) fail(`${s.sceneId} shots do not fill the scene`);
    const bp = BLUEPRINT_SCENES.find((b) => b.sceneId === s.sceneId);
    if (!bp || bp.masterStart !== s.masterStart || bp.masterEnd !== s.masterEnd) fail(`${s.sceneId} blueprint range differs from timeline`);
    bp?.shots.forEach((b) => parseEnvironmentRef(b.background));
    sceneEnvironment(s.sceneId);
    cursor = s.masterEnd + 1;
  }
  if (cursor - VIDEO.firstFrame !== VIDEO.durationInFrames || cursor - 1 !== VIDEO.lastFrame) fail(`scenes cover ${cursor} frames, expected ${VIDEO.durationInFrames}`);
  if (TRANSITIONS.length !== 9) fail(`expected 9 transitions, found ${TRANSITIONS.length}`);
  if (PRIMITIVE_SPECS.length !== 26) fail(`expected 26 primitives, found ${PRIMITIVE_SPECS.length}`);
  const finalHold = getHold('HOLD-03');
  if (finalHold.endFrame !== VIDEO.lastFrame) fail('final static hold must end on the last frame');
  assertRenderModeReadiness(mode);
  return {
    totalFrames: VIDEO.durationInFrames,
    scenes: SCENES.length,
    shots,
    transitions: TRANSITIONS.length,
    primitives: PRIMITIVE_SPECS.length,
    renderMode: mode,
  };
};
