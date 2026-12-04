// Asset loader driven by 08_Assets/REVCLYRA_ASSET_MANIFEST.json. Files are served from
// public/assets/ after `npm run stage` copies and SHA-256-verifies them.
import { staticFile } from 'remotion';
import { canonical } from './canonical';
import { DEFAULT_RENDER_MODE, type RenderMode } from './renderConfig';

export type SupportedAssetClass =
  | 'FONT'
  | 'GRAPHIC'
  | 'OFFICIAL_BRAND_ARTWORK'
  | 'PRODUCT_SCREENSHOT'
  | 'PRODUCT_SCREEN_RECORDING'
  | 'CONCEPTUAL_DESIGN_MOCKUP'
  | 'NARRATION'
  | 'MUSIC'
  | 'SOUND_EFFECT';

export interface ManifestAsset {
  assetId: string;
  filename: string;
  relativePath: string;
  category: string;
  assetClass?: SupportedAssetClass;
  format: string;
  dimensions: string;
  sha256: string;
  version: string;
  license?: string;
  usageRights?: string;
  approvalStatus: string;
  privacyReviewStatus?: string;
  classification?: string;
  evidenceStatus?: string;
  intendedScenes: string[];
  intendedShots: string[];
  notes: string;
}

export interface ManifestPlaceholder {
  assetId: string;
  name: string;
  status: string;
  intendedScenes: string[];
  blocker: string;
  optionalWhenFullLockupApproved?: boolean;
}

export interface ObsoleteDependency {
  assetId: string;
  name: string;
  status: string;
  classification: string;
  intendedScenes: string[];
  reason: string;
}

interface ManifestDoc {
  metadata: { version: string; completionStatus: string };
  availableAssets: ManifestAsset[];
  unresolvedPlaceholders: ManifestPlaceholder[];
  supersededAssets: Array<{ assetId: string; relativePath: string }>;
  obsoleteAssetDependencies?: ObsoleteDependency[];
}

const doc = canonical.assetManifest as ManifestDoc;

export const MANIFEST_VERSION = doc.metadata.version;
export const PHASE8_STATUS = doc.metadata.completionStatus;

/** Assets that may never be rendered as film artwork (internal reference / QA only). */
export const NEVER_RENDER = new Set(['AST-BRD-001', 'AST-PRV-001']);

const STAGE_PREFIX_MAP: Array<[string, SupportedAssetClass]> = [
  ['AST-FNT-', 'FONT'],
  ['AST-GFX-', 'GRAPHIC'],
  ['AST-LOGO-', 'OFFICIAL_BRAND_ARTWORK'],
  ['AST-BRD-LOGO-', 'OFFICIAL_BRAND_ARTWORK'],
  ['AST-UI-IMG-', 'PRODUCT_SCREENSHOT'],
  ['AST-UI-VID-', 'PRODUCT_SCREEN_RECORDING'],
  ['AST-CONCEPT-', 'CONCEPTUAL_DESIGN_MOCKUP'],
  ['AST-AUD-VO-', 'NARRATION'],
  ['AST-AUD-MUS-', 'MUSIC'],
  ['AST-AUD-SFX-', 'SOUND_EFFECT'],
];

const BLOCKED_APPROVALS = new Set([
  'REJECTED',
  'UNAPPROVED',
  'BLOCKED',
  'INTERNAL_REFERENCE_ONLY',
  'REFERENCE_APPROVED',
]);

const FINAL_APPROVED_STATUSES = new Set([
  'APPROVED',
  'OWNER_APPROVED',
  'CLEARED_FOR_RELEASE',
  'OFL_CLEARED',
  'OFL_CLEARED_PENDING_STYLE_APPROVAL',
  'APPROVED_BY_SIGNATURE_MULTICOLOR_OVERRIDE',
]);

export const GRAPHIC_ASSETS: readonly ManifestAsset[] = doc.availableAssets.filter((a) =>
  a.assetId.startsWith('AST-GFX-'),
);
export const FONT_ASSETS: readonly ManifestAsset[] = doc.availableAssets.filter((a) =>
  a.assetId.startsWith('AST-FNT-'),
);
export const MISSING_ASSETS: readonly ManifestPlaceholder[] = doc.unresolvedPlaceholders;
export const OBSOLETE_ASSETS: readonly ObsoleteDependency[] = doc.obsoleteAssetDependencies ?? [];

export const findManifestAsset = (assetId: string): ManifestAsset | undefined =>
  doc.availableAssets.find((x) => x.assetId === assetId);

export const getManifestAsset = (assetId: string): ManifestAsset => {
  const a = findManifestAsset(assetId);
  if (!a) throw new Error(`Asset ${assetId} is not an active manifest asset`);
  return a;
};

export const isMissingAsset = (assetId: string): boolean =>
  doc.unresolvedPlaceholders.some((p) => p.assetId === assetId);

export const isObsoleteAsset = (assetId: string): boolean =>
  OBSOLETE_ASSETS.some((o) => o.assetId === assetId);

export const inferAssetClass = (asset: ManifestAsset): SupportedAssetClass | undefined => {
  if (asset.assetClass) return asset.assetClass;
  return STAGE_PREFIX_MAP.find(([prefix]) => asset.assetId.startsWith(prefix))?.[1];
};

export interface AssetAvailabilityRecord {
  assetId: string;
  available: boolean;
  approved: boolean;
  assetType: SupportedAssetClass | 'UNRESOLVED' | 'OBSOLETE' | 'REFERENCE_ONLY';
  evidenceStatus: string;
  rightsStatus: string;
  isConceptualDesign: boolean;
  isObsolete: boolean;
  renderMode: RenderMode;
  blocker?: string;
}

export const isAssetApprovedForMode = (asset: ManifestAsset, mode: RenderMode): boolean => {
  if (NEVER_RENDER.has(asset.assetId)) return false;
  const status = asset.approvalStatus.toUpperCase();
  if (BLOCKED_APPROVALS.has(status)) return false;
  const cls = inferAssetClass(asset);
  const isConceptual =
    cls === 'CONCEPTUAL_DESIGN_MOCKUP' || asset.classification === 'CONCEPTUAL_DESIGN_MOCKUP';
  if (mode === 'FINAL_RELEASE') {
    if (isConceptual) return false;
    return FINAL_APPROVED_STATUSES.has(status);
  }
  return true;
};

export const getAssetAvailability = (
  assetId: string,
  mode: RenderMode = DEFAULT_RENDER_MODE,
): AssetAvailabilityRecord => {
  if (NEVER_RENDER.has(assetId)) {
    return {
      assetId,
      available: false,
      approved: false,
      assetType: 'REFERENCE_ONLY',
      evidenceStatus: 'INTERNAL_REFERENCE_ONLY',
      rightsStatus: 'PENDING_CLEARANCE',
      isConceptualDesign: false,
      isObsolete: false,
      renderMode: mode,
      blocker: `${assetId} is internal reference only`,
    };
  }
  if (isObsoleteAsset(assetId)) {
    const obs = OBSOLETE_ASSETS.find((o) => o.assetId === assetId);
    return {
      assetId,
      available: false,
      approved: false,
      assetType: 'OBSOLETE',
      evidenceStatus: 'OBSOLETE_NOT_REQUIRED',
      rightsStatus: 'NOT_REQUIRED',
      isConceptualDesign: false,
      isObsolete: true,
      renderMode: mode,
      blocker: obs?.reason,
    };
  }
  const missing = doc.unresolvedPlaceholders.find((p) => p.assetId === assetId);
  if (missing) {
    return {
      assetId,
      available: false,
      approved: false,
      assetType: 'UNRESOLVED',
      evidenceStatus: 'NOT_CAPTURED',
      rightsStatus: 'PENDING',
      isConceptualDesign: true,
      isObsolete: false,
      renderMode: mode,
      blocker: missing.blocker,
    };
  }
  const asset = findManifestAsset(assetId);
  if (!asset) {
    return {
      assetId,
      available: false,
      approved: false,
      assetType: 'UNRESOLVED',
      evidenceStatus: 'NOT_REGISTERED',
      rightsStatus: 'PENDING',
      isConceptualDesign: true,
      isObsolete: false,
      renderMode: mode,
      blocker: `Asset ${assetId} is not present in manifest`,
    };
  }
  const cls = inferAssetClass(asset) ?? 'GRAPHIC';
  const isConceptual =
    cls === 'CONCEPTUAL_DESIGN_MOCKUP' || asset.classification === 'CONCEPTUAL_DESIGN_MOCKUP';
  return {
    assetId,
    available: true,
    approved: isAssetApprovedForMode(asset, mode),
    assetType: cls,
    evidenceStatus:
      asset.evidenceStatus ??
      (cls === 'PRODUCT_SCREENSHOT' || cls === 'PRODUCT_SCREEN_RECORDING'
        ? 'RUNTIME_CAPTURED'
        : isConceptual
          ? 'CONCEPTUAL_ONLY'
          : 'APPROVED_ARTWORK'),
    rightsStatus: asset.usageRights ?? 'UNKNOWN',
    isConceptualDesign: isConceptual,
    isObsolete: false,
    renderMode: mode,
  };
};

const toPublicAssetSubpath = (relativePath: string): string => {
  if (relativePath.includes('..')) {
    throw new Error(`Unsafe asset path "${relativePath}"`);
  }
  if (relativePath.startsWith('08_Assets/')) {
    return `assets/${relativePath.slice('08_Assets/'.length)}`;
  }
  if (relativePath.startsWith('09_Audio/')) {
    return `assets/Audio/${relativePath.slice('09_Audio/'.length)}`;
  }
  throw new Error(`Unsupported asset root for "${relativePath}"`);
};

/** Public URL of an active, staged asset. Throws for reference-only, missing, or unapproved assets. */
export const assetSrc = (assetId: string, mode: RenderMode = DEFAULT_RENDER_MODE): string => {
  if (NEVER_RENDER.has(assetId)) {
    throw new Error(`${assetId} is internal reference only and must never be rendered`);
  }
  if (isMissingAsset(assetId)) {
    throw new Error(`${assetId} is MISSING - render a <PlaceholderFrame /> instead`);
  }
  const a = getManifestAsset(assetId);
  const cls = inferAssetClass(a);
  if (!cls) throw new Error(`${assetId} is not a staged asset class`);
  if (!isAssetApprovedForMode(a, mode)) {
    throw new Error(`${assetId} is not approved for render mode ${mode}`);
  }
  return staticFile(toPublicAssetSubpath(a.relativePath));
};

/** Parses "1920x1080" style manifest dimensions. */
export const assetDimensions = (assetId: string): { width: number; height: number } => {
  const [w, h] = getManifestAsset(assetId).dimensions.split('x').map(Number);
  return { width: w, height: h };
};

/** Leading asset ID of a token stageAsset string such as "AST-GFX-014 (light_offwhite_gradient_v2.svg)". */
export const stageAssetId = (stageAsset: string | undefined): string | undefined =>
  stageAsset?.match(/^AST-[A-Z]+-\d+/)?.[0];
