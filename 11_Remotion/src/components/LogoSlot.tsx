import React from 'react';
import { Img } from 'remotion';
import {
  assetSrc,
  getAssetAvailability,
  isMissingAsset,
  isObsoleteAsset,
} from '../data/assets';
import { DEFAULT_RENDER_MODE, getRenderPolicy, type RenderMode } from '../data/renderConfig';
import { NEUTRAL, SCALES } from '../data/theme';
import { DisclosureTab } from './DisclosureTab';

const resolveApprovedLogoAssetId = (
  assetIds: string[],
  mode: RenderMode,
): string | undefined => {
  // Phase 14F.2: the owner-supplied official monogram (AST-LOGO-01) resolves AST-MIS-LOGO-01/03 for every slot.
  for (const id of ['AST-LOGO-01', ...assetIds]) {
    if (isObsoleteAsset(id)) continue;
    const availability = getAssetAvailability(id, mode);
    if (
      availability.available &&
      availability.approved &&
      availability.assetType === 'OFFICIAL_BRAND_ARTWORK'
    ) {
      return id;
    }
  }
  return undefined;
};

/**
 * Logo slot: renders approved official RevClyra logo artwork (SVG/PNG) once cleared in the
 * manifest. A single approved full lockup (AST-MIS-LOGO-01) satisfies the slot when separate
 * monogram/wordmark split animation (AST-MIS-LOGO-03) is unnecessary, and obsolete dark-BG
 * logo dependencies are ignored on light scenes. Never renders AST-BRD-001 composite reference.
 */
export const LogoSlot: React.FC<{
  assetIds: string[]; // e.g. ['AST-MIS-LOGO-01', 'AST-MIS-LOGO-03']
  width: number;
  height: number;
  disclosureOpacity?: number;
  renderMode?: RenderMode;
  fit?: 'contain' | 'cover';
  /** Monogram height as a fraction of the slot height (lockup mode). */
  monogramScale?: number;
  children: React.ReactNode;
}> = ({
  assetIds,
  width,
  height,
  disclosureOpacity = 1,
  renderMode = DEFAULT_RENDER_MODE,
  fit = 'contain',
  monogramScale = 0.72,
  children,
}) => {
  const policy = getRenderPolicy(renderMode);
  const activeIds = assetIds.filter((id) => !isObsoleteAsset(id));
  const approvedLogoId = resolveApprovedLogoAssetId(activeIds, renderMode);

  if (approvedLogoId) {
    // The supplied artwork is the RC monogram only. It is paired with the approved RevClyra wordmark
    // typography (children) in the reference lockup arrangement: monogram | hairline divider | wordmark.
    // Logo colours are untouched; no new mark is drawn.
    const mh = Math.round(height * monogramScale);
    return (
      <div style={{ position: 'relative', width, height }} data-official-logo={approvedLogoId}>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: Math.round(mh * 0.2) }}>
          <Img src={assetSrc(approvedLogoId, renderMode)} style={{ height: mh, width: 'auto', objectFit: fit, display: 'block', flexShrink: 0 }} />
          <div style={{ width: Math.max(2, Math.round(mh / 70)), height: Math.round(mh * 0.86), background: NEUTRAL.muted, opacity: 0.45, flexShrink: 0 }} />
          <div style={{ flexShrink: 0 }}>{children}</div>
        </div>
      </div>
    );
  }

  if (policy.requireAllReleaseGates) {
    throw new Error(
      `[FINAL_RELEASE] LogoSlot requires an approved official logo (${activeIds.join(', ')})`,
    );
  }

  const stillMissing = activeIds.filter(isMissingAsset);
  const labelIds = stillMissing.length > 0 ? stillMissing : activeIds;
  return (
    <div style={{ position: 'relative', width, height }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {children}
      </div>
      {labelIds.length > 0 ? (
        <>
          {policy.showDashedPlaceholderBorders ? (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                border: `2px dashed ${SCALES.apricot['700']}`,
                borderRadius: 24,
                opacity: 0.55 * disclosureOpacity,
              }}
            />
          ) : null}
          <DisclosureTab
            assetId={labelIds.join(' / ')}
            note="temporary display type, not the official logo"
            conceptualNote="Conceptual typography — official RevClyra logo pending"
            renderMode={renderMode}
            isConceptualDesign
            style={{ position: 'absolute', left: 0, top: height + 14, opacity: disclosureOpacity }}
          />
        </>
      ) : null}
    </div>
  );
};
