// Phase 14D QA helper: node scripts/_p14d_stills.mjs <outDir> <composition> <frame...>
// Bundles once and renders the listed frames in a single browser session (default DESIGN_PREVIEW).
import { bundle } from '@remotion/bundler';
import { openBrowser, renderStill, selectComposition } from '@remotion/renderer';
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const webpack = createRequire(createRequire(import.meta.url).resolve('@remotion/bundler'))('webpack');

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const mode = process.env.REVCLYRA_RENDER_MODE || 'DESIGN_PREVIEW';
process.env.REVCLYRA_RENDER_MODE = mode;
const [outDir, comp, ...frames] = process.argv.slice(2);
const serveUrl = await bundle({
  entryPoint: path.join(ROOT, 'src/index.ts'),
  publicDir: path.join(ROOT, 'public'),
  webpackOverride: (c) => ({
    ...c,
    plugins: [...(c.plugins ?? []), new webpack.DefinePlugin({ __REVCLYRA_RENDER_MODE__: JSON.stringify(mode) })],
  }),
});
const browser = await openBrowser('chrome');
const composition = await selectComposition({ serveUrl, id: comp, puppeteerInstance: browser, inputProps: { renderMode: mode } });
mkdirSync(outDir, { recursive: true });
let failed = 0;
for (const f of frames) {
  const o = path.join(outDir, `${comp}_f${String(f).padStart(4, '0')}.png`);
  try {
    await renderStill({ serveUrl, composition, frame: Number(f), output: o, puppeteerInstance: browser, timeoutInMilliseconds: 60000, overwrite: true, inputProps: { renderMode: mode } });
    console.log('ok', f);
  } catch (e) {
    failed++;
    console.log('FAIL', f, String(e?.message ?? e).split('\n')[0]);
  }
}
await browser.close({ silent: true });
process.exit(failed ? 1 : 0);
