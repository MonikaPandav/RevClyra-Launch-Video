// Production-lock gate status. Gate B/C blocked => internal placeholder mode is mandatory.
import { canonical } from './canonical';

interface LockDoc {
  schemaVersion: string;
  readinessGates: Record<'GATE_A_FOUNDATION_IMPLEMENTATION' | 'GATE_B_FINAL_SCENE_IMPLEMENTATION' | 'GATE_C_PUBLIC_RELEASE', { status: string }>;
  missingAssets: string[];
}

const doc = canonical.productionLock as LockDoc;

export const LOCK_VERSION = doc.schemaVersion;
export const GATE_B_STATUS = doc.readinessGates.GATE_B_FINAL_SCENE_IMPLEMENTATION.status;
export const GATE_C_STATUS = doc.readinessGates.GATE_C_PUBLIC_RELEASE.status;
/** While Gate B is blocked every missing logo/UI slot must render as a labelled placeholder. */
export const PLACEHOLDER_MODE = GATE_B_STATUS !== 'CLEARED';
export const PLACEHOLDER_LABEL = 'INTERNAL PLACEHOLDER — NOT FINAL';
export const INTERNAL_PREVIEW_PREFIX = '_INTERNAL_PREVIEW';
