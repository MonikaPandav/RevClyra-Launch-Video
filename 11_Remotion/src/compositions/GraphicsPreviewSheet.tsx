// Internal QA sheet for the 15 active v2 Signature Multicolor SVGs (replaces the stale v1 sheet).
// Each graphic sits on the canvas of the first scene it is intended for, with its bounds outlined
// so clipping is visible. Rendered as a Still; not film content.
import React from 'react';
import { AbsoluteFill, Img } from 'remotion';
import { assetSrc, GRAPHIC_ASSETS, MANIFEST_VERSION } from '../data/assets';
import { ENVIRONMENTS, NEUTRAL, sceneEnvironment, THEME_VERSION, UI } from '../data/theme';
import type { SceneId } from '../data/timeline';
import { FONT_STACKS } from '../data/typography';

export const SHEET = { width: 2400, height: 1560, cols: 5, cellW: 440, cellH: 300, gap: 24, top: 150, left: 52 } as const;

export const GraphicsPreviewSheet: React.FC = () => (
  <AbsoluteFill style={{ background: NEUTRAL.offWhite, fontFamily: FONT_STACKS.mono, color: NEUTRAL.primaryInk }}>
    <div style={{ position: 'absolute', left: SHEET.left, top: 40, fontSize: 40, fontFamily: FONT_STACKS.display, fontWeight: 800 }}>
      RevClyra — v2 Signature Multicolor Graphics · Internal QA Sheet
    </div>
    <div style={{ position: 'absolute', left: SHEET.left, top: 96, fontSize: 20, color: NEUTRAL.graphite }}>
      15 active AST-GFX v2 assets · manifest {MANIFEST_VERSION} · tokens {THEME_VERSION} · each cell = intended scene canvas · dashed = SVG bounds · INTERNAL — NOT FOR DISTRIBUTION
    </div>
    {GRAPHIC_ASSETS.map((a, i) => {
      const col = i % SHEET.cols; const row = Math.floor(i / SHEET.cols);
      const env = sceneEnvironment(a.intendedScenes[0] as SceneId);
      const e = ENVIRONMENTS[env];
      const x = SHEET.left + col * (SHEET.cellW + SHEET.gap);
      const y = SHEET.top + row * (SHEET.cellH + 150 + SHEET.gap);
      return (
        <div key={a.assetId} style={{ position: 'absolute', left: x, top: y, width: SHEET.cellW }}>
          <div style={{ width: SHEET.cellW, height: SHEET.cellH, background: e.canvas, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', border: `1px solid ${NEUTRAL.border}` }}>
            <Img src={assetSrc(a.assetId)} style={{ maxWidth: SHEET.cellW - 40, maxHeight: SHEET.cellH - 40, outline: `1.5px dashed ${UI.cursorClickPulse}` }} />
          </div>
          <div style={{ fontSize: 17, lineHeight: 1.35, marginTop: 10 }}>
            <div style={{ fontWeight: 700 }}>{a.assetId} · v{a.version} · {a.dimensions}</div>
            <div>{a.filename}</div>
            <div style={{ color: NEUTRAL.graphite }}>{a.intendedScenes.join(', ')} · env.{env}</div>
            <div style={{ color: NEUTRAL.muted }}>sha256 {a.sha256.slice(0, 16)}…</div>
          </div>
        </div>
      );
    })}
  </AbsoluteFill>
);
