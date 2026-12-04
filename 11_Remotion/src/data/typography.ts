// Typography, spacing and radii from REVCLYRA_DESIGN_TOKENS.json (retained sections only;
// its color sections are superseded by the Signature Multicolor override and are never read).
import { canonical } from './canonical';

export type TypeRole =
  | 'heroHeadline' | 'sectionTitle' | 'subheadline' | 'uiCardHeading' | 'uiBodyExcerpt'
  | 'technicalBadge' | 'exhibitionCaption' | 'qualificationLabel';

interface TypeScaleEntry { min: number; max: number; lineHeight: number; letterSpacingEm: number; weight: number }
interface FamilyEntry { recommended: string; fallback: string[] }

interface DesignTokenDoc {
  typography: { families: { display: FamilyEntry; uiAndBody: FamilyEntry; technicalMono: FamilyEntry }; scalePx1080p: Record<TypeRole, TypeScaleEntry> };
  spacingAndLayout: {
    safeMarginsPx: { horizontal: number; vertical: number; bottomCaptionClearance: number };
    cardPaddingPx: { compact: number; standard: number; hero: number };
    gridGapPx: { tight: number; standard: number; wide: number };
  };
  borderRadiiPx: { badgePill: number; citationChip: number; standardCard: number; heroStagePanel: number };
}

const doc = canonical.designTokens as DesignTokenDoc;
const fam = doc.typography.families;
const stack = (f: FamilyEntry) => [f.recommended, ...f.fallback].map((n) => (n.includes(' ') ? `'${n}'` : n)).join(', ');

export const FONT_FAMILIES = {
  display: fam.display.recommended,
  body: fam.uiAndBody.recommended,
  mono: fam.technicalMono.recommended,
} as const;

export const FONT_STACKS = { display: stack(fam.display), body: stack(fam.uiAndBody), mono: stack(fam.technicalMono) } as const;

export const TYPE_SCALE = doc.typography.scalePx1080p;
export const SPACING = doc.spacingAndLayout;
export const RADII = doc.borderRadiiPx;

/** Role -> family. Display roles use Manrope, UI/body use DM Sans, technical labels use JetBrains Mono. */
export const ROLE_FAMILY: Record<TypeRole, keyof typeof FONT_STACKS> = {
  heroHeadline: 'display',
  sectionTitle: 'display',
  subheadline: 'body',
  uiCardHeading: 'display',
  uiBodyExcerpt: 'body',
  technicalBadge: 'mono',
  exhibitionCaption: 'body',
  qualificationLabel: 'mono',
};

/** Safe area derived from canonical margins: 96 px horizontal, 72 px vertical, 110 px caption lane. */
export const safeArea = (width: number, height: number) => {
  const m = SPACING.safeMarginsPx;
  return {
    left: m.horizontal,
    right: width - m.horizontal,
    top: m.vertical,
    bottom: height - Math.max(m.vertical, m.bottomCaptionClearance),
    captionLaneTop: height - m.bottomCaptionClearance,
    width: width - 2 * m.horizontal,
    height: height - m.vertical - Math.max(m.vertical, m.bottomCaptionClearance),
  };
};
