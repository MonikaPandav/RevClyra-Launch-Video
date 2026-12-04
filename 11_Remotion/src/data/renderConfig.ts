// Centralized production render configuration for RevClyra launch film builds.
// Controls internal preview, design review, and fail-closed final release behavior.
// Mandatory product qualifications are NEVER suppressible in any render mode.

export type RenderMode = 'INTERNAL_PREVIEW' | 'DESIGN_PREVIEW' | 'FINAL_RELEASE';

export const RENDER_MODES: readonly RenderMode[] = [
  'INTERNAL_PREVIEW',
  'DESIGN_PREVIEW',
  'FINAL_RELEASE',
] as const;

export interface RenderModePolicy {
  readonly mode: RenderMode;
  readonly allowUnresolvedPlaceholders: boolean;
  readonly allowConceptualMockups: boolean;
  readonly showInternalDevLabels: boolean;
  readonly showDashedPlaceholderBorders: boolean;
  readonly useConciseConceptualDisclosure: boolean;
  readonly requireAllReleaseGates: boolean;
  /** Invariant: mandatory claim qualifications (e.g. Model-Only (Unverified)) never hide. */
  readonly alwaysPreserveProductQualifications: true;
}

const POLICIES: Record<RenderMode, RenderModePolicy> = {
  INTERNAL_PREVIEW: {
    mode: 'INTERNAL_PREVIEW',
    allowUnresolvedPlaceholders: true,
    allowConceptualMockups: true,
    showInternalDevLabels: true,
    showDashedPlaceholderBorders: true,
    useConciseConceptualDisclosure: false,
    requireAllReleaseGates: false,
    alwaysPreserveProductQualifications: true,
  },
  DESIGN_PREVIEW: {
    mode: 'DESIGN_PREVIEW',
    allowUnresolvedPlaceholders: true,
    allowConceptualMockups: true,
    showInternalDevLabels: false,
    showDashedPlaceholderBorders: false,
    useConciseConceptualDisclosure: true,
    requireAllReleaseGates: false,
    alwaysPreserveProductQualifications: true,
  },
  FINAL_RELEASE: {
    mode: 'FINAL_RELEASE',
    allowUnresolvedPlaceholders: false,
    allowConceptualMockups: false,
    showInternalDevLabels: false,
    showDashedPlaceholderBorders: false,
    useConciseConceptualDisclosure: false,
    requireAllReleaseGates: true,
    alwaysPreserveProductQualifications: true,
  },
};

export const isRenderMode = (value: unknown): value is RenderMode =>
  typeof value === 'string' && (RENDER_MODES as readonly string[]).includes(value);

declare const __REVCLYRA_RENDER_MODE__: string | undefined;

const readEnvRenderMode = (): string | undefined => {
  try {
    if (typeof __REVCLYRA_RENDER_MODE__ !== 'undefined' && __REVCLYRA_RENDER_MODE__ !== '') {
      return __REVCLYRA_RENDER_MODE__;
    }
  } catch {
    // Ignore in environments without global define.
  }
  try {
    if (process?.env?.REVCLYRA_RENDER_MODE) return process.env.REVCLYRA_RENDER_MODE;
    if (process?.env?.REMOTION_RENDER_MODE) return process.env.REMOTION_RENDER_MODE;
  } catch {
    // Browser bundle without Node process object when no DefinePlugin match occurred.
  }
  return undefined;
};

export const resolveRenderMode = (explicitMode?: RenderMode): RenderMode => {
  if (explicitMode !== undefined) {
    if (!isRenderMode(explicitMode)) {
      throw new Error(`[RevClyra renderConfig] Invalid RenderMode "${String(explicitMode)}"`);
    }
    return explicitMode;
  }
  const envMode = readEnvRenderMode();
  if (envMode !== undefined && envMode !== '') {
    if (!isRenderMode(envMode)) {
      throw new Error(`[RevClyra renderConfig] Invalid REVCLYRA_RENDER_MODE "${envMode}"`);
    }
    return envMode;
  }
  return 'INTERNAL_PREVIEW';
};

export const getRenderPolicy = (mode?: RenderMode): RenderModePolicy =>
  POLICIES[resolveRenderMode(mode)];

export const isInternalPreview = (mode: RenderMode): boolean => mode === 'INTERNAL_PREVIEW';
export const isDesignPreview = (mode: RenderMode): boolean => mode === 'DESIGN_PREVIEW';
export const isFinalRelease = (mode: RenderMode): boolean => mode === 'FINAL_RELEASE';

export const DEFAULT_RENDER_MODE: RenderMode = resolveRenderMode();

/**
 * Formats a truthful disclosure label according to render mode and asset/evidence class.
 * Never claims a conceptual design asset or unresolved slot is a live runtime capture.
 */
export const formatSlotDisclosure = (params: {
  mode: RenderMode;
  assetId: string;
  internalLabel: string;
  internalNote: string;
  conceptualLabel?: string;
  isConceptualDesign?: boolean;
  isAvailableAndApproved?: boolean;
  isRuntimeVerifiedEvidence?: boolean;
}): string | null => {
  const {
    mode,
    assetId,
    internalLabel,
    internalNote,
    conceptualLabel = 'Conceptual design illustration — not a live product capture',
    isConceptualDesign = true,
    isAvailableAndApproved = false,
    isRuntimeVerifiedEvidence = false,
  } = params;

  if (mode === 'INTERNAL_PREVIEW') {
    if (isAvailableAndApproved && isRuntimeVerifiedEvidence) {
      return null;
    }
    return `${internalLabel} · ${assetId} · ${internalNote}`;
  }

  if (mode === 'DESIGN_PREVIEW') {
    if (isAvailableAndApproved && isRuntimeVerifiedEvidence) {
      return null;
    }
    if (isConceptualDesign) {
      return conceptualLabel;
    }
    return null;
  }

  // FINAL_RELEASE: development-only placeholder labels and conceptual disclosures are omitted
  // only after release validation has already proved the required assets & evidence are cleared.
  if (isAvailableAndApproved && !isConceptualDesign) {
    return null;
  }
  return null;
};
