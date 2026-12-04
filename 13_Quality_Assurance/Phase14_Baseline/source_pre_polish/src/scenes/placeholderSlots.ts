// Maps timeline placeholder slot names to the manifest's missing-asset IDs. Slots without a
// missing asset are owner-approval notes and render as labelled placeholders without an asset ID.
import { isMissingAsset } from '../data/assets';

const SLOT_ASSET: Array<[RegExp, string]> = [
  [/^LOGO_/, 'AST-MIS-LOGO-01'],
  [/^(UI_WORKSPACE|UI_COMPOSER|UI_SUBMIT|DEMO_Q01)/, 'AST-MIS-UI-CHAT'],
  [/^(DEMO_A01|DEMO_CITE)/, 'AST-MIS-UI-SCHOLAR'],
  [/^(UI_MODE_TOGGLE|SPRINT_)/, 'AST-MIS-UI-MODES'],
  [/^DEMO_ADMIN/, 'AST-MIS-UI-ADMIN'],
  [/^(DEMO_SHARE|DEMO_HUB)/, 'AST-MIS-UI-HUB'],
];

export const missingAssetForSlot = (slot: string): string | undefined => {
  const hit = SLOT_ASSET.find(([re]) => re.test(slot))?.[1];
  if (hit && !isMissingAsset(hit)) throw new Error(`Slot ${slot} maps to ${hit}, which is no longer listed as missing - re-verify before rendering it`);
  return hit;
};
