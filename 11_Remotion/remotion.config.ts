// RevClyra Phase 11 render configuration.
// Deterministic output: fixed image format, no network fonts, overwrite internal previews in place.
import { Config } from '@remotion/cli/config';

Config.setEntryPoint('src/index.ts');
Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(95);
Config.setOverwriteOutput(true);
// Fonts load from local staged files via delayRender(); allow generous time on cold OneDrive reads.
Config.setDelayRenderTimeoutInMilliseconds(60000);

Config.overrideWebpackConfig((currentConfig) => {
  const mode = process.env.REVCLYRA_RENDER_MODE ?? process.env.REMOTION_RENDER_MODE ?? 'INTERNAL_PREVIEW';
  const plugins = (currentConfig.plugins ?? []).map((plugin) => {
    if (plugin && plugin.constructor?.name === 'DefinePlugin' && 'definitions' in plugin) {
      const defs = (plugin as { definitions: Record<string, unknown> }).definitions;
      return new (plugin.constructor as new (d: Record<string, unknown>) => typeof plugin)({
        ...defs,
        __REVCLYRA_RENDER_MODE__: JSON.stringify(mode),
        'process.env.REVCLYRA_RENDER_MODE': JSON.stringify(mode),
      });
    }
    return plugin;
  });
  return { ...currentConfig, plugins };
});
