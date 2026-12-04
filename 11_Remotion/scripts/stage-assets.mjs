// Stages ONLY active, approved asset-manifest entries into public/assets/ and verifies SHA-256.
// Source of truth: 08_Assets/REVCLYRA_ASSET_MANIFEST.json.
// Supports fonts, graphics, official brand artwork, product screenshots, screen recordings,
// conceptual design mockups (preview modes only), narration, music, and sound effects.
// Never stages superseded, rejected, obsolete, missing, or internal-reference-only assets.
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, isAbsolute, join, normalize, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const RENDER_MODES = ['INTERNAL_PREVIEW', 'DESIGN_PREVIEW', 'FINAL_RELEASE'];
const modeFlagIdx = process.argv.indexOf('--mode');
const requestedMode =
  (modeFlagIdx >= 0 ? process.argv[modeFlagIdx + 1] : undefined) ||
  process.env.REVCLYRA_RENDER_MODE ||
  'INTERNAL_PREVIEW';

if (!RENDER_MODES.includes(requestedMode)) {
  console.error(`[stage-assets] Invalid render mode "${requestedMode}". Expected one of: ${RENDER_MODES.join(', ')}`);
  process.exit(1);
}

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const workspaceRoot = resolve(projectRoot, '..');
const manifestPath = join(workspaceRoot, '08_Assets', 'REVCLYRA_ASSET_MANIFEST.json');
const lockPath = join(workspaceRoot, '10_Claude_Handover', 'REVCLYRA_PRODUCTION_LOCK.json');
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
const productionLock = JSON.parse(readFileSync(lockPath, 'utf8'));

const NEVER_RENDER_IDS = new Set(['AST-BRD-001', 'AST-PRV-001']);
const STAGE_CLASS_BY_PREFIX = [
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
const LICENSE_FILES = ['dmsans-OFL.txt', 'jetbrainsmono-OFL.txt', 'manrope-OFL.txt'];
const BLOCKED_APPROVALS = new Set(['REJECTED', 'UNAPPROVED', 'BLOCKED', 'INTERNAL_REFERENCE_ONLY', 'REFERENCE_APPROVED']);
const FINAL_APPROVED_STATUSES = new Set([
  'APPROVED',
  'OWNER_APPROVED',
  'CLEARED_FOR_RELEASE',
  'OFL_CLEARED',
  'OFL_CLEARED_PENDING_STYLE_APPROVAL', // Font OFL license cleared; typography override confirmed in DEC-01/DEC-10
  'APPROVED_BY_SIGNATURE_MULTICOLOR_OVERRIDE',
]);

const sha256 = (p) => createHash('sha256').update(readFileSync(p)).digest('hex');

const inferAssetClass = (asset) => {
  if (asset.assetClass) return asset.assetClass;
  const hit = STAGE_CLASS_BY_PREFIX.find(([prefix]) => asset.assetId.startsWith(prefix));
  return hit ? hit[1] : null;
};

const safeSourceAndDest = (relPath) => {
  if (typeof relPath !== 'string' || relPath.trim() === '' || isAbsolute(relPath)) return null;
  const normalized = normalize(relPath).replace(/\\/g, '/');
  if (normalized.startsWith('..') || normalized.includes('/../')) return null;
  if (!normalized.startsWith('08_Assets/') && !normalized.startsWith('09_Audio/')) return null;
  const src = resolve(workspaceRoot, normalized);
  const relFromWorkspace = relative(workspaceRoot, src);
  if (relFromWorkspace.startsWith('..') || isAbsolute(relFromWorkspace)) return null;
  const subPath = normalized.startsWith('08_Assets/')
    ? normalized.slice('08_Assets/'.length)
    : `Audio/${normalized.slice('09_Audio/'.length)}`;
  const destRoot = join(projectRoot, 'public', 'assets');
  const dest = resolve(destRoot, subPath);
  const relFromDest = relative(destRoot, dest);
  if (relFromDest.startsWith('..') || isAbsolute(relFromDest)) return null;
  return { src, dest, normalized };
};

const isApprovedForMode = (asset, assetClass, mode) => {
  const status = String(asset.approvalStatus || '').toUpperCase();
  const classification = String(asset.classification || '').toUpperCase();
  const privacy = String(asset.privacyReviewStatus || '').toUpperCase();
  if (BLOCKED_APPROVALS.has(status)) return { ok: false, reason: `approvalStatus=${asset.approvalStatus}` };
  if (privacy && privacy !== 'CLEAR' && privacy !== 'APPROVED') return { ok: false, reason: `privacyReviewStatus=${asset.privacyReviewStatus}` };
  if (!asset.license || !asset.usageRights) return { ok: false, reason: 'missing license or usageRights metadata' };
  const isConceptual = assetClass === 'CONCEPTUAL_DESIGN_MOCKUP' || classification === 'CONCEPTUAL_DESIGN_MOCKUP';
  if (mode === 'FINAL_RELEASE') {
    if (isConceptual) return { ok: false, reason: 'conceptual mockups are prohibited in FINAL_RELEASE' };
    if (!FINAL_APPROVED_STATUSES.has(status)) return { ok: false, reason: `approvalStatus=${asset.approvalStatus} not cleared for FINAL_RELEASE` };
    if (/pending|internal qa only|prohibited/i.test(String(asset.usageRights))) {
      return { ok: false, reason: `usageRights "${asset.usageRights}" not cleared for FINAL_RELEASE` };
    }
  }
  return { ok: true, isConceptual };
};

const failures = [];
const staged = [];
const seenActiveIds = new Set();
const missingIds = new Set((manifest.unresolvedPlaceholders || []).map((p) => p.assetId));

for (const asset of manifest.availableAssets || []) {
  if (seenActiveIds.has(asset.assetId)) {
    failures.push(`Duplicate active assetId in manifest: ${asset.assetId}`);
    continue;
  }
  seenActiveIds.add(asset.assetId);
  if (missingIds.has(asset.assetId)) {
    failures.push(`Asset ${asset.assetId} appears in both availableAssets and unresolvedPlaceholders`);
    continue;
  }
  if (NEVER_RENDER_IDS.has(asset.assetId)) continue;

  const assetClass = inferAssetClass(asset);
  if (!assetClass) continue;

  const paths = safeSourceAndDest(asset.relativePath);
  if (!paths) {
    failures.push(`${asset.assetId}: unsafe or unsupported relativePath "${asset.relativePath}"`);
    continue;
  }

  const gate = isApprovedForMode(asset, assetClass, requestedMode);
  if (!gate.ok) {
    if (requestedMode === 'FINAL_RELEASE') {
      failures.push(`${asset.assetId}: blocked for FINAL_RELEASE (${gate.reason})`);
    }
    continue;
  }

  if (!existsSync(paths.src)) {
    failures.push(`${asset.assetId}: source missing ${paths.normalized}`);
    continue;
  }
  if (!asset.sha256 || sha256(paths.src) !== asset.sha256) {
    failures.push(`${asset.assetId}: source checksum mismatch`);
    continue;
  }

  mkdirSync(dirname(paths.dest), { recursive: true });
  if (!existsSync(paths.dest) || sha256(paths.dest) !== asset.sha256) {
    copyFileSync(paths.src, paths.dest);
  }
  if (sha256(paths.dest) !== asset.sha256) {
    failures.push(`${asset.assetId}: staged checksum mismatch`);
    continue;
  }

  staged.push({
    assetId: asset.assetId,
    assetClass,
    version: asset.version,
    relativePath: paths.normalized,
    sha256: asset.sha256,
    approvalStatus: asset.approvalStatus,
    license: asset.license,
    usageRights: asset.usageRights,
    source: asset.source,
    conceptualOnly: gate.isConceptual,
  });
}

// Ensure reference-only brand directory is never accidentally staged into public/assets.
const forbiddenBrandDir = join(projectRoot, 'public', 'assets', 'Brand');
if (existsSync(forbiddenBrandDir)) {
  rmSync(forbiddenBrandDir, { recursive: true, force: true });
}

for (const lic of LICENSE_FILES) {
  const src = join(workspaceRoot, '08_Assets', 'Fonts', 'Licenses', lic);
  const dest = join(projectRoot, 'public', 'assets', 'Fonts', 'Licenses', lic);
  if (!existsSync(src)) {
    failures.push(`license file missing: ${lic}`);
    continue;
  }
  mkdirSync(dirname(dest), { recursive: true });
  copyFileSync(src, dest);
  if (sha256(src) !== sha256(dest)) failures.push(`license copy mismatch: ${lic}`);
}

if (requestedMode === 'FINAL_RELEASE') {
  const gateB = productionLock.readinessGates?.GATE_B_FINAL_SCENE_IMPLEMENTATION?.status;
  const gateC = productionLock.readinessGates?.GATE_C_PUBLIC_RELEASE?.status;
  if (gateB !== 'CLEARED' || gateC !== 'CLEARED') {
    failures.push(`FINAL_RELEASE blocked: GATE_B=${gateB}, GATE_C=${gateC}`);
  }
  const hasFullLogo = staged.some((a) => a.assetId === 'AST-MIS-LOGO-01' || a.assetClass === 'OFFICIAL_BRAND_ARTWORK');
  const blockingMissing = (manifest.unresolvedPlaceholders || []).filter(
    (p) => !(p.optionalWhenFullLockupApproved && hasFullLogo),
  );
  if (blockingMissing.length > 0) {
    failures.push(`FINAL_RELEASE blocked by unresolved placeholders: ${blockingMissing.map((m) => m.assetId).join(', ')}`);
  }
}

const countByClass = staged.reduce((acc, a) => {
  acc[a.assetClass] = (acc[a.assetClass] || 0) + 1;
  return acc;
}, {});

if (!failures.length) {
  writeFileSync(
    join(projectRoot, 'public', 'assets', 'STAGED_ASSETS.json'),
    JSON.stringify(
      {
        generatedFrom: '08_Assets/REVCLYRA_ASSET_MANIFEST.json',
        manifestVersion: manifest.metadata.version,
        renderMode: requestedMode,
        note: 'Generated by scripts/stage-assets.mjs. Do not edit; re-run npm run stage.',
        licenses: LICENSE_FILES,
        countsByClass: countByClass,
        assets: staged,
      },
      null,
      2,
    ) + '\n',
  );
}

console.log(
  `[stage-assets] mode=${requestedMode} staged ${staged.length} assets (${JSON.stringify(countByClass)}), ${LICENSE_FILES.length} OFL notices (manifest ${manifest.metadata.version})`,
);
if (failures.length) {
  console.error('[stage-assets] FAILURES:\n  ' + failures.join('\n  '));
  process.exit(1);
}
