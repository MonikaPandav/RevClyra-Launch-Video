// Phase 14D — shared conceptual workspace stage for S02-SH03, S03 and S04 (track A).
// The existing world window (WIN, 1480 x 620 at 220,300 in S02 space) now frames an aspect-preserving crop of the
// owner-approved conceptual mockup AST-CONCEPT-UI-01 (main pane, welcome header + research cards). The hero
// composer (ConceptualComposer) floats in front of it at exhibition scale; the mockup's own composer is cropped out
// so there is never a duplicate control. Mockups are design illustrations only (never runtime evidence).
import React from 'react';
import { ConceptualNote, UiScreen, type ImgRect } from '../components/UiScreen';
import type { RenderMode } from '../data/renderConfig';
import { NEUTRAL } from '../data/theme';

export const WORKSPACE_WIN = { x: 220, y: 300, w: 1480, h: 620, strip: 8, radius: 30 } as const;
/** UI-01 main pane crop (image px). Width 1350 -> 1480 world px (k = 1.096); height fills the window under the strip. */
export const WORKSPACE_CROP: ImgRect = { x: 322, y: 172, w: 1350, h: ((WORKSPACE_WIN.h - WORKSPACE_WIN.strip) * 1350) / WORKSPACE_WIN.w };
export const CONCEPT_NOTE_TEXT = 'Illustrative interface';

/** UI-01 backdrop placed inside the window (below the domain accent strip). */
/** `veil` 0..1: focus treatment (soft white veil + slight defocus) once the hero composer takes focus. */
export const WorkspaceBackdrop: React.FC<{ renderMode: RenderMode; width?: number; opacity?: number; veil?: number; assetId?: string }> = ({ renderMode, width = WORKSPACE_WIN.w, opacity = 1, veil = 0, assetId = 'AST-CONCEPT-UI-01' }) => (
  <div style={{ position: 'absolute', left: 0, top: WORKSPACE_WIN.strip, opacity }}>
    <UiScreen assetId={assetId} width={width} crop={WORKSPACE_CROP} frame={false} radius={0} renderMode={renderMode} filter={veil > 0 ? `blur(${(1.6 * veil).toFixed(3)}px)` : undefined} />
    {veil > 0 ? <div style={{ position: 'absolute', inset: 0, background: NEUTRAL.white, opacity: 0.5 * veil }} /> : null}
  </div>
);

/** Concise conceptual disclosure pinned to the window's top-left corner. */
export const WorkspaceNote: React.FC<{ renderMode: RenderMode; assetIds?: string[]; opacity?: number }> = ({ renderMode, assetIds = ['AST-CONCEPT-UI-01'], opacity = 1 }) => (
  <ConceptualNote assetIds={assetIds} text={CONCEPT_NOTE_TEXT} renderMode={renderMode} style={{ position: 'absolute', left: 24, top: 20, opacity }} />
);
