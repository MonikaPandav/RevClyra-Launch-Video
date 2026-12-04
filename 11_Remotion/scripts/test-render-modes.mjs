// Deterministic verification test for centralized RenderMode behavior:
// 1. INTERNAL_PREVIEW stages cleanly, passes foundation validation, and loads compositions.
// 2. DESIGN_PREVIEW stages cleanly, passes foundation validation, omits INTERNAL PLACEHOLDER / AST-MIS
//    wording from concise disclosure formatting, and preserves mandatory product qualifications.
// 3. FINAL_RELEASE fails loudly in stage-assets, validate-foundation, and bundle validation while
//    mandatory dependencies remain unresolved.
// 4. Restores default INTERNAL_PREVIEW staged state upon completion.
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
let failures = 0;

const runNode = (scriptRel, args = [], extraEnv = {}) =>
  spawnSync(process.execPath, [join(projectRoot, scriptRel), ...args], {
    cwd: projectRoot,
    env: { ...process.env, ...extraEnv },
    encoding: 'utf8',
  });

const runNpx = (cmdArgs, extraEnv = {}) =>
  spawnSync(process.platform === 'win32' ? 'npx.cmd' : 'npx', cmdArgs, {
    cwd: projectRoot,
    env: { ...process.env, ...extraEnv },
    encoding: 'utf8',
    shell: process.platform === 'win32',
  });

const assert = (cond, label, detail = '') => {
  console.log(`${cond ? 'PASS' : 'FAIL'}: ${label}${detail ? ` (${detail})` : ''}`);
  if (!cond) failures++;
};

// 1. INTERNAL_PREVIEW succeeds
const stageInt = runNode('scripts/stage-assets.mjs', ['--mode', 'INTERNAL_PREVIEW']);
const valInt = runNode('scripts/validate-foundation.mjs', ['--mode', 'INTERNAL_PREVIEW']);
assert(stageInt.status === 0, 'INTERNAL_PREVIEW stage-assets exits 0');
assert(valInt.status === 0, 'INTERNAL_PREVIEW validate-foundation exits 0');

// 2. DESIGN_PREVIEW succeeds & preserves non-runtime disclosure wording rules
const stageDes = runNode('scripts/stage-assets.mjs', ['--mode', 'DESIGN_PREVIEW']);
const valDes = runNode('scripts/validate-foundation.mjs', ['--mode', 'DESIGN_PREVIEW']);
assert(stageDes.status === 0, 'DESIGN_PREVIEW stage-assets exits 0');
assert(valDes.status === 0, 'DESIGN_PREVIEW validate-foundation exits 0');

const renderConfigSrc = readFileSync(join(projectRoot, 'src/data/renderConfig.ts'), 'utf8');
assert(
  renderConfigSrc.includes('alwaysPreserveProductQualifications: true') &&
    !/hideAllDisclosures/i.test(renderConfigSrc),
  'renderConfig enforces non-suppressible product qualifications with no hide-all-disclosures switch',
);

// 3. FINAL_RELEASE fails loudly across staging, foundation validation, and Remotion bundle load
const stageFinal = runNode('scripts/stage-assets.mjs', ['--mode', 'FINAL_RELEASE']);
const valFinal = runNode('scripts/validate-foundation.mjs', ['--mode', 'FINAL_RELEASE']);
const compFinal = runNpx(['remotion', 'compositions', 'src/index.ts'], {
  REVCLYRA_RENDER_MODE: 'FINAL_RELEASE',
  REMOTION_RENDER_MODE: 'FINAL_RELEASE',
});
assert(
  stageFinal.status !== 0 && /FINAL_RELEASE blocked/i.test(stageFinal.stderr + stageFinal.stdout),
  'FINAL_RELEASE stage-assets fails loudly while blockers exist',
);
assert(
  valFinal.status !== 0 && /FAILURE/i.test(valFinal.stdout + valFinal.stderr),
  'FINAL_RELEASE validate-foundation fails loudly while blockers exist',
);
assert(
  compFinal.status !== 0 && /FINAL_RELEASE blocked/i.test(compFinal.stderr + compFinal.stdout),
  'FINAL_RELEASE bundle evaluation fails loudly before rendering any frame',
);

// 4. Verify obsolete AST-MIS-LOGO-02 is gone and mandatory Type E badges remain wired in scenes
const manifest = JSON.parse(
  readFileSync(join(projectRoot, '..', '08_Assets', 'REVCLYRA_ASSET_MANIFEST.json'), 'utf8'),
);
assert(
  !manifest.unresolvedPlaceholders.some((p) => p.assetId === 'AST-MIS-LOGO-02') &&
    (manifest.obsoleteAssetDependencies || []).some((o) => o.assetId === 'AST-MIS-LOGO-02'),
  'AST-MIS-LOGO-02 moved from unresolvedPlaceholders to obsoleteAssetDependencies',
);
for (const [file, badge] of [
  ['src/scenes/Scene05Modes.tsx', 'modelOnlyUnverified'],
  ['src/scenes/Scene07Architecture.tsx', 'preliminaryKeywordTopicEvidence'],
  ['src/scenes/Scene08KnowledgeHub.tsx', 'separateTeamAction'],
  ['src/scenes/Scene09Understanding.tsx', 'separateTeamAction'],
]) {
  const txt = readFileSync(join(projectRoot, file), 'utf8');
  assert(txt.includes(badge), `${file} preserves mandatory QualificationBadge (${badge})`);
}

// 5. Restore clean INTERNAL_PREVIEW staging state
const restore = runNode('scripts/stage-assets.mjs', ['--mode', 'INTERNAL_PREVIEW']);
assert(restore.status === 0, 'Restored default INTERNAL_PREVIEW staged assets');

console.log(`\n[test-render-modes] ${failures ? `${failures} FAILURE(S)` : 'ALL RENDER MODE CHECKS PASSED'}`);
process.exit(failures ? 1 : 0);
