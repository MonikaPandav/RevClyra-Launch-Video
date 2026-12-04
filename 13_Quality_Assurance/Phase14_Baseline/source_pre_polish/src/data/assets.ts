// Asset loader driven by 08_Assets/REVCLYRA_ASSET_MANIFEST.json. Files are served from
// public/assets/ after `npm run stage` copied and SHA-256-verified them.
import { staticFile } from 'remotion';
import { canonical } from './canonical';

interface ManifestAsset {
  assetId: string;
  filename: string;
  relativePath: string;
  category: string;
  format: string;
  dimensions: string;
  sha256: string;
  version: string;
  approvalStatus: string;
  intendedScenes: string[];
  intendedShots: string[];
  notes: string;
}
interface ManifestPlaceholder { assetId: string; name: string; status: string; intendedScenes: string[]; blocker: string }
interface ManifestDoc {
  metadata: { version: string; completionStatus: string };
  availableAssets: ManifestAsset[];
  unresolvedPlaceholders: ManifestPlaceholder[];
  supersededAssets: Array<{ assetId: string; relativePath: string }>;
}

const doc = canonical.assetManifest as ManifestDoc;

export const MANIFEST_VERSION = doc.metadata.version;
export const PHASE8_STATUS = doc.metadata.completionStatus;

/** Assets that may never be rendered as film artwork (internal reference / QA only). */
const NEVER_RENDER = new Set(['AST-BRD-001', 'AST-PRV-001']);
const STAGED_PREFIXES = ['AST-FNT-', 'AST-GFX-'];

export const GRAPHIC_ASSETS: readonly ManifestAsset[] = doc.availableAssets.filter((a) => a.assetId.startsWith('AST-GFX-'));
export const FONT_ASSETS: readonly ManifestAsset[] = doc.availableAssets.filter((a) => a.assetId.startsWith('AST-FNT-'));
export const MISSING_ASSETS: readonly ManifestPlaceholder[] = doc.unresolvedPlaceholders;

export const getManifestAsset = (assetId: string): ManifestAsset => {
  const a = doc.availableAssets.find((x) => x.assetId === assetId);
  if (!a) throw new Error(`Asset ${assetId} is not an active manifest asset`);
  return a;
};

export const isMissingAsset = (assetId: string): boolean => doc.unresolvedPlaceholders.some((p) => p.assetId === assetId);

/** Public URL of an active, staged asset. Throws for superseded, missing or reference-only assets. */
export const assetSrc = (assetId: string): string => {
  if (NEVER_RENDER.has(assetId)) throw new Error(`${assetId} is internal reference only and must never be rendered`);
  if (isMissingAsset(assetId)) throw new Error(`${assetId} is MISSING - render a <PlaceholderFrame /> instead`);
  const a = getManifestAsset(assetId);
  if (!STAGED_PREFIXES.some((p) => assetId.startsWith(p))) throw new Error(`${assetId} is not a staged asset class`);
  return staticFile(`assets/${a.relativePath.replace(/^08_Assets\//, '')}`);
};

/** Parses "1920x1080" style manifest dimensions. */
export const assetDimensions = (assetId: string): { width: number; height: number } => {
  const [w, h] = getManifestAsset(assetId).dimensions.split('x').map(Number);
  return { width: w, height: h };
};

/** Leading asset ID of a token stageAsset string such as "AST-GFX-014 (light_offwhite_gradient_v2.svg)". */
export const stageAssetId = (stageAsset: string | undefined): string | undefined => stageAsset?.match(/^AST-[A-Z]+-\d+/)?.[0];
