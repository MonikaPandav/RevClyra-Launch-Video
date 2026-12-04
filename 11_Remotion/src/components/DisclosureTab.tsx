import React from 'react';
import { PLACEHOLDER_LABEL } from '../data/productionLock';
import {
  DEFAULT_RENDER_MODE,
  formatSlotDisclosure,
  getRenderPolicy,
  type RenderMode,
} from '../data/renderConfig';
import { NEUTRAL, UI } from '../data/theme';
import { FONT_STACKS } from '../data/typography';

/**
 * Mode-aware slot disclosure pill.
 * - INTERNAL_PREVIEW: full hazard-bordered development label with asset ID.
 * - DESIGN_PREVIEW: concise conceptual-illustration notice without AST-MIS codes.
 * - FINAL_RELEASE: omitted when the slot's asset/evidence is approved; never suppresses
 *   mandatory product qualifications (handled separately by <QualificationBadge />).
 */
export const DisclosureTab: React.FC<{
  assetId: string;
  note: string;
  conceptualNote?: string;
  renderMode?: RenderMode;
  isConceptualDesign?: boolean;
  isAvailableAndApproved?: boolean;
  isRuntimeVerifiedEvidence?: boolean;
  style?: React.CSSProperties;
}> = ({
  assetId,
  note,
  conceptualNote = 'Conceptual design illustration — not a live product capture',
  renderMode = DEFAULT_RENDER_MODE,
  isConceptualDesign = true,
  isAvailableAndApproved = false,
  isRuntimeVerifiedEvidence = false,
  style,
}) => {
  const policy = getRenderPolicy(renderMode);
  const text = formatSlotDisclosure({
    mode: renderMode,
    assetId,
    internalLabel: PLACEHOLDER_LABEL,
    internalNote: note,
    conceptualLabel: conceptualNote,
    isConceptualDesign,
    isAvailableAndApproved,
    isRuntimeVerifiedEvidence,
  });
  if (!text) return null;

  const p = UI.placeholderFrame;
  if (policy.showInternalDevLabels) {
    return (
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'stretch',
          background: p.bg,
          border: `1.5px solid ${p.stripe}`,
          borderRadius: 8,
          overflow: 'hidden',
          ...style,
        }}
        data-placeholder={assetId}
      >
        <div
          style={{
            width: 26,
            background: `repeating-linear-gradient(45deg, ${p.stripe} 0px, ${p.stripe} 6px, ${p.bg} 6px, ${p.bg} 12px)`,
          }}
        />
        <div
          style={{
            padding: '6px 14px',
            fontFamily: FONT_STACKS.mono,
            fontSize: 17,
            lineHeight: 1.3,
            color: p.fg,
            whiteSpace: 'nowrap',
          }}
        >
          <span style={{ fontWeight: 700 }}>{PLACEHOLDER_LABEL}</span>
          {` · ${assetId} · ${note}`}
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        background: NEUTRAL.offWhite,
        border: `1.5px solid ${NEUTRAL.border}`,
        borderRadius: 999,
        padding: '6px 14px',
        fontFamily: FONT_STACKS.mono,
        fontSize: 16,
        lineHeight: 1.3,
        color: NEUTRAL.graphite,
        whiteSpace: 'nowrap',
        ...style,
      }}
      data-conceptual-disclosure={assetId}
    >
      {text}
    </div>
  );
};
