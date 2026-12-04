// Loads the staged SIL OFL fonts (Manrope, DM Sans, JetBrains Mono) from public/assets before any
// frame renders. Zero network font requests. Failures cancel the render instead of silently
// falling back to system fonts.
import { cancelRender, continueRender, delayRender } from 'remotion';
import { assetSrc, FONT_ASSETS } from '../data/assets';
import { FONT_FAMILIES } from '../data/typography';

// Standard Google Fonts subset ranges for the staged latin / latin-ext woff2 files.
const UNICODE_RANGE = {
  latin: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD',
  latinExt: 'U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF',
};

// Variable-axis weight ranges declared by the staged @fontsource-variable files.
const FAMILY_BY_FOLDER: Record<string, { family: string; weight: string }> = {
  Manrope: { family: FONT_FAMILIES.display, weight: '200 800' },
  DM_Sans: { family: FONT_FAMILIES.body, weight: '100 1000' },
  JetBrains_Mono: { family: FONT_FAMILIES.mono, weight: '100 800' },
};

export interface StagedFontFace { assetId: string; family: string; weight: string; style: 'normal' | 'italic'; subset: 'latin' | 'latinExt'; src: string }

export const STAGED_FONT_FACES: readonly StagedFontFace[] = FONT_ASSETS.map((a) => {
  const folder = a.relativePath.split('/')[2];
  const def = FAMILY_BY_FOLDER[folder];
  if (!def) throw new Error(`No family mapping for staged font folder ${folder}`);
  return {
    assetId: a.assetId,
    family: def.family,
    weight: def.weight,
    style: a.filename.includes('italic') ? 'italic' : 'normal',
    subset: a.filename.includes('latin-ext') ? 'latinExt' : 'latin',
    src: assetSrc(a.assetId),
  };
});

export const fontLoadReport: { loaded: string[]; failed: string[] } = { loaded: [], failed: [] };

let started = false;
export const ensureFontsLoaded = (): void => {
  if (started || typeof document === 'undefined') return;
  started = true;
  const handle = delayRender('Loading staged RevClyra fonts (Manrope, DM Sans, JetBrains Mono)');
  Promise.all(
    STAGED_FONT_FACES.map((f) =>
      new FontFace(f.family, `url('${f.src}') format('woff2')`, { weight: f.weight, style: f.style, unicodeRange: UNICODE_RANGE[f.subset] })
        .load()
        .then((face) => {
          // TS 5.9's DOM lib omits FontFaceSet.add (present in every Chromium Remotion uses).
          (document.fonts as unknown as { add: (f: FontFace) => void }).add(face);
          fontLoadReport.loaded.push(f.assetId);
        }),
    ),
  )
    .then(() => continueRender(handle))
    .catch((err: unknown) => cancelRender(err instanceof Error ? err : new Error(String(err))));
};
