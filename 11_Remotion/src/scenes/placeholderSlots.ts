// Asset-aware slot resolution mapping timeline placeholder slot names to manifest assets
// and centralized render-mode policies. Never silently promotes unverified evidence.
import {
  getAssetAvailability,
  isMissingAsset,
  isObsoleteAsset,
  type SupportedAssetClass,
} from '../data/assets';
import {
  DEFAULT_RENDER_MODE,
  formatSlotDisclosure,
  getRenderPolicy,
  type RenderMode,
} from '../data/renderConfig';

const SLOT_ASSET: Array<[RegExp, string]> = [
  [/^LOGO_/, 'AST-MIS-LOGO-01'],
  [/^(UI_WORKSPACE|UI_COMPOSER|UI_SUBMIT|DEMO_Q01)/, 'AST-MIS-UI-CHAT'],
  [/^(DEMO_A01|DEMO_CITE)/, 'AST-MIS-UI-SCHOLAR'],
  [/^(UI_MODE_TOGGLE|SPRINT_)/, 'AST-MIS-UI-MODES'],
  [/^DEMO_ADMIN/, 'AST-MIS-UI-ADMIN'],
  [/^(DEMO_SHARE|DEMO_HUB)/, 'AST-MIS-UI-HUB'],
];

/** Returns the manifest asset ID associated with a timeline placeholder slot, if any. */
export const assetForSlot = (slot: string): string | undefined =>
  SLOT_ASSET.find(([re]) => re.test(slot))?.[1];

/**
 * Legacy helper retained for foundation callers: returns the mapped asset ID when that asset is
 * still listed as missing in the manifest, or undefined once resolved.
 */
export const missingAssetForSlot = (slot: string): string | undefined => {
  const hit = assetForSlot(slot);
  if (!hit) return undefined;
  return isMissingAsset(hit) ? hit : undefined;
};

export interface ResolvedAssetSlot {
  slot: string;
  assetId?: string;
  available: boolean;
  approved: boolean;
  assetType: SupportedAssetClass | 'UNRESOLVED' | 'OBSOLETE' | 'REFERENCE_ONLY';
  evidenceStatus: string;
  rightsStatus: string;
  isConceptualDesign: boolean;
  renderMode: RenderMode;
  showPlaceholder: boolean;
  showDevAnnotation: boolean;
  showDashedBorder: boolean;
  disclosureText: string | null;
}

export const resolveAssetSlot = (params: {
  slot: string;
  assetId?: string;
  mode?: RenderMode;
  internalLabel: string;
  internalNote: string;
  conceptualLabel?: string;
  isRuntimeVerifiedEvidence?: boolean;
}): ResolvedAssetSlot => {
  const mode = params.mode ?? DEFAULT_RENDER_MODE;
  const policy = getRenderPolicy(mode);
  const resolvedId = params.assetId ?? assetForSlot(params.slot);

  if (!resolvedId) {
    if (policy.requireAllReleaseGates) {
      throw new Error(`[FINAL_RELEASE] Slot ${params.slot} cannot resolve without an explicit asset`);
    }
    return {
      slot: params.slot,
      assetId: undefined,
      available: false,
      approved: false,
      assetType: 'UNRESOLVED',
      evidenceStatus: 'CONCEPTUAL_ONLY',
      rightsStatus: 'PENDING',
      isConceptualDesign: true,
      renderMode: mode,
      showPlaceholder: policy.allowUnresolvedPlaceholders,
      showDevAnnotation: policy.showInternalDevLabels,
      showDashedBorder: policy.showDashedPlaceholderBorders,
      disclosureText: formatSlotDisclosure({
        mode,
        assetId: params.slot,
        internalLabel: params.internalLabel,
        internalNote: params.internalNote,
        conceptualLabel: params.conceptualLabel,
        isConceptualDesign: true,
        isAvailableAndApproved: false,
        isRuntimeVerifiedEvidence: false,
      }),
    };
  }

  if (isObsoleteAsset(resolvedId)) {
    return {
      slot: params.slot,
      assetId: resolvedId,
      available: false,
      approved: false,
      assetType: 'OBSOLETE',
      evidenceStatus: 'OBSOLETE_NOT_REQUIRED',
      rightsStatus: 'NOT_REQUIRED',
      isConceptualDesign: false,
      renderMode: mode,
      showPlaceholder: false,
      showDevAnnotation: false,
      showDashedBorder: false,
      disclosureText: null,
    };
  }

  const record = getAssetAvailability(resolvedId, mode);
  const availableAndApproved = record.available && record.approved;
  const runtimeVerified =
    params.isRuntimeVerifiedEvidence ??
    (availableAndApproved &&
      !record.isConceptualDesign &&
      (record.evidenceStatus === 'RUNTIME_CAPTURED' || record.evidenceStatus === 'APPROVED_ARTWORK'));

  if (policy.requireAllReleaseGates && (!availableAndApproved || record.isConceptualDesign)) {
    throw new Error(
      `[FINAL_RELEASE] Slot ${params.slot} (${resolvedId}) is blocked: available=${record.available}, approved=${record.approved}, conceptual=${record.isConceptualDesign}`,
    );
  }

  const showPlaceholder = !availableAndApproved || record.isConceptualDesign;
  return {
    slot: params.slot,
    assetId: resolvedId,
    available: record.available,
    approved: record.approved,
    assetType: record.assetType,
    evidenceStatus: record.evidenceStatus,
    rightsStatus: record.rightsStatus,
    isConceptualDesign: record.isConceptualDesign,
    renderMode: mode,
    showPlaceholder,
    showDevAnnotation: policy.showInternalDevLabels && showPlaceholder,
    showDashedBorder: policy.showDashedPlaceholderBorders && showPlaceholder,
    disclosureText: formatSlotDisclosure({
      mode,
      assetId: resolvedId,
      internalLabel: params.internalLabel,
      internalNote: params.internalNote,
      conceptualLabel: params.conceptualLabel,
      isConceptualDesign: record.isConceptualDesign,
      isAvailableAndApproved: availableAndApproved,
      isRuntimeVerifiedEvidence: runtimeVerified,
    }),
  };
};
