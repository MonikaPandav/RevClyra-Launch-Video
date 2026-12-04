import React from 'react';
import { isMissingAsset } from '../data/assets';
import { SCALES } from '../data/theme';
import { DisclosureTab } from './DisclosureTab';

/**
 * Replaceable slot for the official RevClyra logo. While the official vector/transparent masters are
 * MISSING, the slot shows the product name as clearly disclosed TEMPORARY DISPLAY TYPE (children) inside
 * a dashed slot boundary with a disclosure tab. It never traces or approximates the RC monogram.
 * When the asset arrives, swap `children` for the official <Img> and the disclosure disappears.
 */
export const LogoSlot: React.FC<{
  assetIds: string[]; // e.g. ['AST-MIS-LOGO-01', 'AST-MIS-LOGO-03']
  width: number;
  height: number;
  disclosureOpacity?: number;
  children: React.ReactNode;
}> = ({ assetIds, width, height, disclosureOpacity = 1, children }) => {
  const stillMissing = assetIds.filter(isMissingAsset);
  return (
    <div style={{ position: 'relative', width, height }}>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{children}</div>
      {stillMissing.length > 0 ? (
        <>
          <div style={{ position: 'absolute', inset: 0, border: `2px dashed ${SCALES.lavender['700']}`, borderRadius: 24, opacity: 0.55 * disclosureOpacity }} />
          <DisclosureTab
            assetId={stillMissing.join(' / ')}
            note="temporary display type, not the official logo"
            style={{ position: 'absolute', left: 0, top: height + 14, opacity: disclosureOpacity }}
          />
        </>
      ) : null}
    </div>
  );
};
