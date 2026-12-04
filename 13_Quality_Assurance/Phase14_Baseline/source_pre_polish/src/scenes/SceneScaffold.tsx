import React from 'react';
import { useCurrentFrame } from 'remotion';
import { CameraRig } from '../components/CameraRig';
import { PlaceholderFrame } from '../components/PlaceholderFrame';
import { Layer, SafeArea, SceneContainer } from '../components/SceneContainer';
import { Text } from '../components/Typography';
import { getBlueprintShot } from '../data/blueprint';
import { ENVIRONMENTS, sceneEnvironment } from '../data/theme';
import { shotAtFrame, type TimelineScene } from '../data/timeline';
import { RADII, SPACING } from '../data/typography';
import { missingAssetForSlot } from './placeholderSlots';

/**
 * Phase 11 foundation scaffold used for every scene until its Phase 12 task replaces it.
 * Shows scene/shot identity, the canonical environment and camera, and every placeholder slot.
 * It contains no frame-varying content besides the canonical camera, so held frames stay identical.
 */
export const SceneScaffold: React.FC<{ scene: TimelineScene }> = ({ scene }) => {
  const master = useCurrentFrame() + scene.masterStart;
  const shot = shotAtFrame(master);
  const bp = getBlueprintShot(shot.shotId);
  const env = sceneEnvironment(scene.sceneId);
  const e = ENVIRONMENTS[env];
  return (
    <SceneContainer sceneId={scene.sceneId}>
      <CameraRig camera={bp.camera} masterFrame={master}>
        <Layer id="L07_Headlines">
          <SafeArea style={{ display: 'flex', flexDirection: 'column', gap: SPACING.gridGapPx.standard }}>
            <Text role="technicalBadge" env={env} tone="secondary">
              FOUNDATION SCAFFOLD · {scene.sceneId} · {shot.shotId} · {bp.camera.id} · env.{env}
            </Text>
            <Text role="sectionTitle" env={env}>{scene.title}</Text>
            <Text role="subheadline" env={env} tone="secondary">
              Scene choreography not implemented (Phase 12). Environment: {e.label}.
            </Text>
            {shot.placeholders.length > 0 ? (
              <div style={{ display: 'flex', gap: SPACING.gridGapPx.standard, flexWrap: 'wrap', marginTop: SPACING.gridGapPx.wide }}>
                {shot.placeholders.map((slot) => (
                  <PlaceholderFrame key={slot} slot={slot} assetId={missingAssetForSlot(slot)} width={560} height={220} style={{ borderRadius: RADII.standardCard }} />
                ))}
              </div>
            ) : null}
          </SafeArea>
        </Layer>
      </CameraRig>
    </SceneContainer>
  );
};
