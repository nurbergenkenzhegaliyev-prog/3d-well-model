import { useMemo } from 'react';
import { BufferGeometry, Float32BufferAttribute } from 'three';
import { Html } from '@react-three/drei';
import {
  COLORS,
  DEPTH_LABEL_STEP_M,
  DEPTH_LINE_STEP_M,
  FIELD_EXTENT_M,
  GRID_STEP_M,
  MAX_DISPLAY_DEPTH_M,
} from '../../config/scene';
import type { ViewMode } from '../../types/scene';
import { elevationToScene, horizontalToScene } from '../../utils/coordinates';

interface GridProps {
  viewMode: ViewMode;
}

/** Lifts the surface grid slightly above the ground plane to avoid z-fighting. */
const SURFACE_GRID_OFFSET = 0.01;

/**
 * Builds line segments for two vertical "walls" (north and west edges of the field)
 * showing depth levels, so subsurface positions can be read at a glance.
 */
function buildDepthWallGeometry(): BufferGeometry {
  const half = horizontalToScene(FIELD_EXTENT_M / 2);
  const bottom = elevationToScene(-MAX_DISPLAY_DEPTH_M);
  const vertices: number[] = [];

  for (let depth = 0; depth <= MAX_DISPLAY_DEPTH_M; depth += DEPTH_LINE_STEP_M) {
    const y = elevationToScene(-depth);
    vertices.push(-half, y, -half, half, y, -half); // north wall
    vertices.push(-half, y, -half, -half, y, half); // west wall
  }

  const verticalStep = GRID_STEP_M * 2;
  for (let m = -FIELD_EXTENT_M / 2; m <= FIELD_EXTENT_M / 2; m += verticalStep) {
    const s = horizontalToScene(m);
    vertices.push(s, 0, -half, s, bottom, -half);
    vertices.push(-half, 0, s, -half, bottom, s);
  }

  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(vertices, 3));
  return geometry;
}

function getDepthLabels(): number[] {
  const labels: number[] = [];
  for (let depth = 0; depth <= MAX_DISPLAY_DEPTH_M; depth += DEPTH_LABEL_STEP_M) {
    labels.push(depth);
  }
  return labels;
}

/** Surface coordinate grid, plus a depth reference grid in subsurface mode. */
export function Grid({ viewMode }: GridProps) {
  const size = horizontalToScene(FIELD_EXTENT_M);
  const divisions = FIELD_EXTENT_M / GRID_STEP_M;
  const half = size / 2;

  const depthWallGeometry = useMemo(buildDepthWallGeometry, []);
  const depthLabels = useMemo(getDepthLabels, []);

  return (
    <group>
      <gridHelper
        args={[size, divisions, COLORS.gridMajor, COLORS.gridMinor]}
        position={[0, SURFACE_GRID_OFFSET, 0]}
      />

      {viewMode === 'subsurface' && (
        <group>
          <lineSegments geometry={depthWallGeometry}>
            <lineBasicMaterial color={COLORS.depthGrid} transparent opacity={0.6} />
          </lineSegments>

          {depthLabels.map((depth) => (
            <Html
              key={depth}
              position={[-half - 0.6, elevationToScene(-depth), -half]}
              center
              zIndexRange={[10, 0]}
            >
              <div className="scene-label scene-label--depth">{depth} m</div>
            </Html>
          ))}
        </group>
      )}
    </group>
  );
}
