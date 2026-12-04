// Phase 11 foundation validator. Pure read-only checks against the canonical pre-production data
// and the 11_Remotion source tree. Exit code 1 on any failure.
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ws = resolve(projectRoot, '..');
const J = (rel) => JSON.parse(readFileSync(join(ws, rel), 'utf8'));
const timeline = J('06_Storyboard/REVCLYRA_MASTER_TIMELINE.json');
const blueprint = J('07_Animation_Specifications/REVCLYRA_ANIMATION_BLUEPRINT.json');
const tokens = J('02_Brand_Identity/REVCLYRA_MINIMAL_PEACH_FILM_TOKENS.json');
const manifest = J('08_Assets/REVCLYRA_ASSET_MANIFEST.json');
const audio = J('09_Audio/REVCLYRA_MASTER_AUDIO_TIMELINE.json');
const lock = J('10_Claude_Handover/REVCLYRA_PRODUCTION_LOCK.json');

let failures = 0;
const check = (cond, msg) => { console.log(`${cond ? 'PASS' : 'FAIL'}  ${msg}`); if (!cond) failures++; };
const info = (msg) => console.log(`INFO  ${msg}`);

// ---------- 1. Master timeline integrity ----------
const meta = timeline.metadata;
const total = meta.totalFrames;
check(meta.resolution.width === 1920 && meta.resolution.height === 1080 && meta.fps === 30 && total === 3600, `master spec 1920x1080 @ ${meta.fps} fps, ${total} frames`);
check(total === lock.videoSpec.totalFrames && meta.fps === lock.videoSpec.fps, 'timeline spec matches production lock');
let cursor = 0; let shotCount = 0; let sceneSum = 0;
for (const s of timeline.scenes) {
  const L = lock.scenes.find((x) => x.sceneId === s.sceneId);
  const ok = s.masterStart === cursor && s.masterEnd - s.masterStart + 1 === s.durationFrames && L && L.masterStart === s.masterStart && L.masterEnd === s.masterEnd;
  let sc = s.masterStart; let shotsOk = true;
  for (const sh of s.shots) {
    if (sh.masterStart !== sc || sh.masterEnd - sh.masterStart + 1 !== sh.durationFrames || sh.localStart !== sh.masterStart - s.masterStart) shotsOk = false;
    sc = sh.masterEnd + 1; shotCount++;
  }
  check(ok && shotsOk && sc === s.masterEnd + 1, `${s.sceneId} ${s.title}: f${s.masterStart}-${s.masterEnd} (${s.durationFrames} f, ${s.shots.length} shots) contiguous & lock-consistent`);
  cursor = s.masterEnd + 1; sceneSum += s.durationFrames;
}
check(timeline.scenes.length === 10 && shotCount === 32 && sceneSum === total && cursor === total, `10 scenes / ${shotCount} shots / ${sceneSum} frames cover 0-${cursor - 1} with zero gaps or overlaps`);

// ---------- 2. Blueprint vs timeline ----------
let bpOk = true; let camOk = true; let kfOk = true; let objectIds = new Set();
for (const s of blueprint.scenes) {
  const t = timeline.scenes.find((x) => x.sceneId === s.sceneId);
  if (!t || t.masterStart !== s.masterStart || t.masterEnd !== s.masterEnd) bpOk = false;
  for (const sh of s.shots) {
    const tsh = t && t.shots.find((x) => x.shotId === sh.shotId);
    if (!tsh || tsh.masterStart !== sh.masterStart || tsh.masterEnd !== sh.masterEnd) bpOk = false;
    const [f0, f1] = sh.camera.f;
    if (f0 < sh.masterStart || f1 > sh.masterEnd || f1 < f0) camOk = false;
    for (const o of sh.objects) { objectIds.add(o.id); for (const [f] of o.kf) if (f < 0 || f >= total) kfOk = false; }
  }
}
check(bpOk, 'blueprint scene/shot ranges identical to master timeline');
check(camOk, 'all 32 blueprint camera ranges sit inside their shot');
check(kfOk, 'all object keyframes inside 0-3599');
check(objectIds.size === 55, `blueprint stable object IDs: ${objectIds.size} (expected 55)`);
const sceneIdx = (id) => timeline.scenes.findIndex((s) => s.sceneId === id);
let trOk = blueprint.transitions.length === 9;
for (const t of blueprint.transitions) {
  const a = timeline.scenes[sceneIdx(t.from)]; const b = timeline.scenes[sceneIdx(t.to)];
  if (!a || !b || sceneIdx(t.to) !== sceneIdx(t.from) + 1 || t.masterRange[0] > a.masterEnd || t.masterRange[1] < b.masterStart || t.masterRange[1] - t.masterRange[0] + 1 !== t.dur) trOk = false;
}
check(trOk, '9 transitions T-01..T-09 join adjacent scenes and straddle each boundary');

// ---------- 3. Holds ----------
const hold = (id) => audio.protectedHolds.find((h) => h.holdId === id);
const h1 = hold('HOLD-01'); const h3 = hold('HOLD-03');
const s04sh02 = timeline.scenes[3].shots[1]; const s10sh03 = timeline.scenes[9].shots[2];
check(h1.startFrame === lock.videoSpec.readingHoldFrames.startFrame && h1.endFrame === lock.videoSpec.readingHoldFrames.endFrame && s04sh02.masterStart === h1.startFrame && s04sh02.masterEnd === h1.endFrame, `HOLD-01 reading hold f${h1.startFrame}-${h1.endFrame} = S04-SH02`);
check(h3.startFrame === lock.videoSpec.finalBrandHoldFrames.startFrame && h3.endFrame === total - 1 && s10sh03.masterStart === h3.startFrame, `HOLD-03 final static hold f${h3.startFrame}-${h3.endFrame} = S10-SH03`);
const finalCam = blueprint.scenes[9].shots[2].camera;
check(finalCam.id === 'cam.lockedFinale' && (!Array.isArray(finalCam.scale) || finalCam.scale[0] === finalCam.scale[1]) && finalCam.dx === undefined && finalCam.rx === undefined, 'S10-SH03 camera is cam.lockedFinale with zero delta');
const voInHold = audio.narrationEntries.filter((n) => audio.protectedHolds.some((h) => !h.voAllowed && n.startFrame <= h.endFrame && n.endFrame >= h.startFrame));
check(voInHold.length === 0, 'no narration overlaps a protected hold');

// ---------- 4. Environments / theme ----------
const envNames = Object.keys(tokens.environments);
const parseRef = (ref) => ref.split('->').map((p) => p.trim().match(/^env\.([A-Za-z]+)(\.canvas)?$/)?.[1]);
let refsOk = true; let arrowsOk = true;
for (const s of blueprint.scenes) for (const sh of s.shots) {
  const parts = parseRef(sh.background);
  if (parts.some((p) => !p || !envNames.includes(p))) refsOk = false;
  if (parts.length === 2) {
    const tr = blueprint.transitions.find((t) => (t.from === s.sceneId && s.shots[s.shots.length - 1] === sh) || (t.to === s.sceneId && s.shots[0] === sh));
    const from = tokens.sceneColorMapping[tr.from].environment; const to = tokens.sceneColorMapping[tr.to].environment;
    if (parts[0] !== from || parts[1] !== to) arrowsOk = false;
  }
}
check(refsOk, 'every blueprint shot background resolves to a Signature Multicolor environment');
check(arrowsOk, 'every "A -> B" shot background agrees with its transition scene environments');
check(timeline.scenes.every((s) => envNames.includes(tokens.sceneColorMapping[s.sceneId].environment)), 'all 10 scenes map to a defined environment');
check(tokens.sceneColorMapping.S07.environment === 'graphiteCinematic' && Object.values(tokens.sceneColorMapping).filter((m) => m.environment === 'graphiteCinematic').length === 1, 'architecture-studio environment (id graphiteCinematic) used only by S07');


const lum = (hex) => { const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const ratio = (a, b) => { const x = lum(a); const y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
for (const [name, env] of Object.entries(tokens.environments)) {
  const surfaces = [env.canvas, env.surface, ...(env.gradient ? tokens.gradients[env.gradient].stops : [])];
  const worst = Math.min(...surfaces.map((s) => ratio(env.textPrimary, s)));
  const worst2 = env.textSecondary ? Math.min(ratio(env.textSecondary, env.canvas), ratio(env.textSecondary, env.surface)) : 99;
  check(worst >= 4.5 && worst2 >= 4.5, `contrast ${name}: primary text >= ${worst.toFixed(2)}:1 on canvas/surface/gradient stops; secondary >= ${worst2.toFixed(2)}:1`);
}
check(tokens.environments.offWhiteClarity.canvas === '#FFFBF7' && tokens.environments.graphiteCinematic.canvas === '#F8FAFC' && Object.values(tokens.environments).every((e) => lum(e.canvas) > 0.85), 'Minimal Peach (DEC-16): warm-white canvas #FFFBF7, light architecture studio #F8FAFC, no dark environment');
const sigFills = ['lavender', 'lime', 'apricot', 'sky'].flatMap((k) => [tokens.scales[k]['300'], tokens.scales[k]['500']]);
check(sigFills.every((f) => ratio(tokens.core.pureWhite, f) < 4.5), 'white-on-signature-fill confirmed failing (guard in Typography must block it)');
const b = tokens.ui.qualificationBadges;
check(ratio(b.modelOnlyUnverified.fg, b.modelOnlyUnverified.bg) >= 4.5 && ratio(b.preliminaryKeywordTopicEvidence.fg, b.preliminaryKeywordTopicEvidence.bg) >= 4.5 && ratio(b.separateTeamAction.fg, b.separateTeamAction.bg) >= 4.5, 'qualification badges >= 4.5:1');

const RENDER_MODES = ['INTERNAL_PREVIEW', 'DESIGN_PREVIEW', 'FINAL_RELEASE'];
const modeFlagIdx = process.argv.indexOf('--mode');
const renderMode =
  (modeFlagIdx >= 0 ? process.argv[modeFlagIdx + 1] : undefined) ||
  process.env.REVCLYRA_RENDER_MODE ||
  'INTERNAL_PREVIEW';
check(RENDER_MODES.includes(renderMode), `render mode valid (${renderMode})`);

// ---------- 5. Audio timeline (read-only) ----------
const inRange = (f) => f >= 0 && f < total;
check(audio.narrationEntries.length === 23 && audio.narrationEntries.every((n) => inRange(n.startFrame) && inRange(n.endFrame) && n.endFrame >= n.startFrame), '23 narration entries inside 0-3599');
check(audio.soundEffectCues.length === 32 && audio.soundEffectCues.every((c) => inRange(c.frame)), '32 cues inside 0-3599');
check(audio.narrationEntries.reduce((a, n) => a + n.wordCount, 0) === 153, 'V2 narration = 153 words');
const stale = /#FF6238|#092426|#073B3A|#9AC8B2|#F7F6F2|warm pearl|teal|soft mint/i;
const discrepancies = [...audio.soundEffectCues.filter((c) => stale.test(c.description)).map((c) => `${c.cueId} @f${c.frame}: "${c.description}"`)];
info(`audio non-timing color-text discrepancies (frames unchanged, render uses Signature tokens): ${discrepancies.length}`);
discrepancies.forEach((d) => info(`  ${d}`));
if (renderMode === 'FINAL_RELEASE') {
  check(audio.audioMediaStatus !== 'NO_FINAL_AUDIO_RECORDED_PURCHASED_OR_GENERATED', 'FINAL_RELEASE requires recorded/licensed VO, music, and SFX stems');
} else {
  check(audio.audioMediaStatus === 'NO_FINAL_AUDIO_RECORDED_PURCHASED_OR_GENERATED', 'preview mode confirms audio media still absent (AudioTrackLayer must bind nothing)');
}

// ---------- 6. Manifest-driven staged assets ----------
const sha = (p) => createHash('sha256').update(readFileSync(p)).digest('hex');
const NEVER_RENDER = new Set(['AST-BRD-001', 'AST-PRV-001']);
const STAGEABLE_PREFIXES = ['AST-FNT-', 'AST-GFX-', 'AST-LOGO-', 'AST-BRD-LOGO-', 'AST-UI-IMG-', 'AST-UI-VID-', 'AST-CONCEPT-', 'AST-AUD-VO-', 'AST-AUD-MUS-', 'AST-AUD-SFX-'];
const activeIds = manifest.availableAssets.map((a) => a.assetId);
const uniqueActiveIds = new Set(activeIds);
const unresolvedIds = new Set(manifest.unresolvedPlaceholders.map((p) => p.assetId));
check(uniqueActiveIds.size === activeIds.length, 'manifest has zero duplicate active asset IDs');
check(activeIds.every((id) => !unresolvedIds.has(id)), 'no asset ID is both available and unresolved');
const activeStageable = manifest.availableAssets.filter(
  (a) => !NEVER_RENDER.has(a.assetId) && STAGEABLE_PREFIXES.some((p) => a.assetId.startsWith(p)),
);
const toStagedPath = (rel) => {
  const norm = rel.replace(/^08_Assets\//, '').replace(/^09_Audio\//, 'Audio/');
  return join(projectRoot, 'public', 'assets', norm);
};
const stagedOk = activeStageable.every((a) => {
  const p = toStagedPath(a.relativePath);
  return existsSync(p) && sha(p) === a.sha256;
});
check(stagedOk && activeStageable.length >= 23, `${activeStageable.length} manifest-driven active assets staged with matching SHA-256`);
check(existsSync(join(projectRoot, 'public', 'assets', 'STAGED_ASSETS.json')), 'STAGED_ASSETS.json generated by stage-assets.mjs');
check(manifest.availableAssets.filter((a) => a.assetId.startsWith('AST-GFX-')).every((a) => a.version === '2.0.0'), 'all staged graphics are v2 Signature Multicolor');
check(!existsSync(join(projectRoot, 'public', 'assets', 'Brand')), 'composite brand PNG (internal reference) NOT staged');
check(!(manifest.unresolvedPlaceholders || []).some((p) => p.assetId === 'AST-MIS-LOGO-02'), 'obsolete dark-BG logo dependency AST-MIS-LOGO-02 removed from active blockers');
if (renderMode === 'FINAL_RELEASE') {
  check(lock.readinessGates.GATE_B_FINAL_SCENE_IMPLEMENTATION.status === 'CLEARED', 'FINAL_RELEASE requires GATE_B_FINAL_SCENE_IMPLEMENTATION === CLEARED');
  check(lock.readinessGates.GATE_C_PUBLIC_RELEASE.status === 'CLEARED', 'FINAL_RELEASE requires GATE_C_PUBLIC_RELEASE === CLEARED');
  const hasFullLogo = activeStageable.some((a) => a.assetId === 'AST-MIS-LOGO-01' || a.assetId.startsWith('AST-LOGO-') || a.assetId.startsWith('AST-BRD-LOGO-'));
  const blockers = manifest.unresolvedPlaceholders.filter((p) => !(p.optionalWhenFullLockupApproved && hasFullLogo));
  check(blockers.length === 0, `FINAL_RELEASE requires zero unresolved mandatory placeholders (remaining: ${blockers.map((b) => b.assetId).join(', ') || 'none'})`);
}

// ---------- 7. Source hygiene / determinism ----------
const walk = (d) => readdirSync(d).flatMap((n) => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : [p]; });
const srcFiles = walk(join(projectRoot, 'src')).filter((p) => /\.(ts|tsx)$/.test(p));
const banned = [/Date\.now\s*\(/, /performance\.now\s*\(/, /Math\.random\s*\(/, /setTimeout\s*\(/, /setInterval\s*\(/, /@keyframes/, /\btransition\s*:/, /requestAnimationFrame/, /\bfetch\s*\(/];
const hits = [];
for (const f of srcFiles) {
  const text = readFileSync(f, 'utf8').replace(/\/\/.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '');
  for (const re of banned) if (re.test(text)) hits.push(`${relative(projectRoot, f)}: ${re}`);
  if (/#[0-9A-Fa-f]{6}\b|#[0-9A-Fa-f]{3}\b(?![0-9A-Za-z])/.test(text)) hits.push(`${relative(projectRoot, f)}: hardcoded HEX color`);
  if (/\b(3600|3599|3450)\b/.test(text)) hits.push(`${relative(projectRoot, f)}: hardcoded master-timing constant`);
  if (/SAP_BRIM|D:\\\\|Clyptus/i.test(text)) hits.push(`${relative(projectRoot, f)}: reference to application repository`);
}
check(hits.length === 0, `source hygiene across ${srcFiles.length} files (no wall-clock/random/CSS-animation/network APIs, no HEX, no master-timing literals, no app-repo refs)` + (hits.length ? '\n      ' + hits.join('\n      ') : ''));

console.log(`\n${failures ? `${failures} FAILURE(S)` : 'ALL FOUNDATION CHECKS PASSED'}`);
process.exit(failures ? 1 : 0);
