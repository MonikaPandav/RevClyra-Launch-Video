// Replaceable demonstration-evidence slots for the hero Scholar demo (S03 question, S04 answer and
// sources). Single source of truth: scenes read these slots and never hard-code evidence content.
//
// Status (08_Assets/REVCLYRA_PRODUCT_DEMO_EVIDENCE.md, manifest AST-MIS-UI-SCHOLAR / AST-MIS-UI-CHAT):
//   Q-01      PROPOSED working candidate (DEC-08) - not runtime-verified.
//   A-01      UNRESOLVED - no live Scholar answer observed. `content` must stay null.
//   CITE-01   UNRESOLVED - no live citation observed. `content` must stay null.
//   CITE-02   UNRESOLVED - optional second genuine source. `content` must stay null.
//   Scholar UI UNRESOLVED - no approved isolated capture.
// Populate `content` ONLY from an approved live run in an isolated demo environment with synthetic,
// rights-cleared data, after SAP BRIM reviewer sign-off. Until then scenes render disclosed, empty
// slots: no answer text, document names, links, page numbers, quotes, scores or verification results.
import { isMissingAsset } from './assets';
import { DEMO_Q01 } from './demoQuery';

export type EvidenceSlotStatus = 'PROPOSED_NOT_RUNTIME_VERIFIED' | 'UNRESOLVED_PLACEHOLDER' | 'APPROVED';

export interface CitationContent { documentTitle: string; snippet: string; locator?: string }

export interface EvidenceSlot<T> {
  id: string;
  assetId: string;
  status: EvidenceSlotStatus;
  /** Approved content. Null while unresolved: scenes must then render a disclosed empty slot. */
  content: T | null;
  /** Short disclosure note shown with the slot. */
  note: string;
}

const SCHOLAR_ASSET = 'AST-MIS-UI-SCHOLAR';

export const DEMO_EVIDENCE = {
  q01: { id: DEMO_Q01.id, assetId: 'AST-MIS-UI-CHAT', status: 'PROPOSED_NOT_RUNTIME_VERIFIED', content: DEMO_Q01.text, note: DEMO_Q01.disclosureNote } as EvidenceSlot<string>,
  a01: { id: 'A-01', assetId: SCHOLAR_ASSET, status: 'UNRESOLVED_PLACEHOLDER', content: null, note: 'answer not captured · reserved answer area' } as EvidenceSlot<string>,
  cite01: { id: 'CITE-01', assetId: SCHOLAR_ASSET, status: 'UNRESOLVED_PLACEHOLDER', content: null, note: 'empty source slot' } as EvidenceSlot<CitationContent>,
  cite02: { id: 'CITE-02', assetId: SCHOLAR_ASSET, status: 'UNRESOLVED_PLACEHOLDER', content: null, note: 'empty source slot' } as EvidenceSlot<CitationContent>,
  scholarUi: { id: 'SCHOLAR-UI', assetId: SCHOLAR_ASSET, status: 'UNRESOLVED_PLACEHOLDER', content: null, note: 'conceptual Scholar conversation, not a product capture' } as EvidenceSlot<string>,
} as const;

// Guard: a slot may hold content only once its status is APPROVED, and an APPROVED slot's asset must
// no longer be listed as missing in the manifest. Fails the render loudly otherwise.
for (const slot of Object.values(DEMO_EVIDENCE)) {
  if (slot.status === 'UNRESOLVED_PLACEHOLDER' && slot.content !== null) throw new Error(`${slot.id}: unresolved slot must not carry content`);
  if (slot.status === 'APPROVED' && isMissingAsset(slot.assetId)) throw new Error(`${slot.id}: marked APPROVED but ${slot.assetId} is still MISSING in the manifest`);
}
