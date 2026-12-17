import { useEffect, useMemo, useState } from 'react';
import { CurvePath, LineCurve3, type Vector3 } from 'three';
import { Html } from '@react-three/drei';
import type { ThreeEvent } from '@react-three/fiber';
import { CLICK_DRAG_TOLERANCE_PX, COLORS } from '../../config/scene';
import type { Well as WellData } from '../../types/well';
import { fieldToScene } from '../../utils/coordinates';
import { getWellTrajectory } from '../../utils/wellTrajectory';

interface WellProps {
  well: WellData;
  selected: boolean;
  onSelect: (id: string) => void;
}

/** Visual dimensions in scene units (symbolic, not to scale). */
const WELLBORE_RADIUS = 0.07;
const WELLHEAD_BASE = { radius: 0.32, height: 0.08 };
const WELLHEAD_STEM = { radius: 0.11, height: 0.7 };
const BOTTOM_HOLE_RADIUS = 0.22;
const SELECTION_RING = { radius: 0.6, tube: 0.03 };
const LABEL_OFFSET_Y = 1.25;
const TUBE_SEGMENTS_PER_LEG = 48;

/** Builds a piecewise-linear path through the trajectory stations (works for any well shape). */
function buildWellPath(points: Vector3[]): CurvePath<Vector3> {
  const path = new CurvePath<Vector3>();
  for (let i = 1; i < points.length; i += 1) {
    path.add(new LineCurve3(points[i - 1], points[i]));
  }
  return path;
}

export function Well({ well, selected, onSelect }: WellProps) {
  const [hovered, setHovered] = useState(false);

  const points = useMemo(() => getWellTrajectory(well).map(fieldToScene), [well]);
  const path = useMemo(() => buildWellPath(points), [points]);
  const wellhead = points[0];
  const bottomHole = points[points.length - 1];
  const tubeSegments = TUBE_SEGMENTS_PER_LEG * (points.length - 1);

  const color = selected ? COLORS.wellSelected : COLORS.well;
  const emissiveIntensity = selected ? 0.55 : hovered ? 0.25 : 0;

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : '';
    return () => {
      document.body.style.cursor = '';
    };
  }, [hovered]);

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    if (event.delta > CLICK_DRAG_TOLERANCE_PX) return;
    onSelect(well.id);
  };

  const handlePointerOver = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    setHovered(true);
  };

  return (
    <group
      name={well.id}
      onClick={handleClick}
      onPointerOver={handlePointerOver}
      onPointerOut={() => setHovered(false)}
    >
      {/* Wellbore: wellhead → bottom hole */}
      <mesh>
        <tubeGeometry args={[path, tubeSegments, WELLBORE_RADIUS, 12, false]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={emissiveIntensity}
          roughness={0.5}
        />
      </mesh>

      {/* Wellhead (simplified) */}
      <group position={wellhead}>
        <mesh position={[0, WELLHEAD_BASE.height / 2, 0]}>
          <cylinderGeometry args={[WELLHEAD_BASE.radius, WELLHEAD_BASE.radius, WELLHEAD_BASE.height, 24]} />
          <meshStandardMaterial color={COLORS.wellhead} metalness={0.4} roughness={0.5} />
        </mesh>
        <mesh position={[0, WELLHEAD_BASE.height + WELLHEAD_STEM.height / 2, 0]}>
          <cylinderGeometry args={[WELLHEAD_STEM.radius, WELLHEAD_STEM.radius, WELLHEAD_STEM.height, 16]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={emissiveIntensity}
            metalness={0.3}
            roughness={0.5}
          />
        </mesh>

        {selected && (
          <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <torusGeometry args={[SELECTION_RING.radius, SELECTION_RING.tube, 8, 48]} />
            <meshBasicMaterial color={COLORS.wellSelected} />
          </mesh>
        )}

        <Html position={[0, LABEL_OFFSET_Y, 0]} center zIndexRange={[10, 0]}>
          <div className={`scene-label${selected ? ' scene-label--selected' : ''}`}>{well.name}</div>
        </Html>
      </group>

      {/* Bottom hole */}
      <group position={bottomHole}>
        <mesh>
          <sphereGeometry args={[BOTTOM_HOLE_RADIUS, 24, 16]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={emissiveIntensity}
            roughness={0.4}
          />
        </mesh>

        {selected && (
          <Html position={[0.5, 0, 0]} zIndexRange={[10, 0]}>
            <div className="scene-label scene-label--selected">TD {well.totalDepth} m</div>
          </Html>
        )}
      </group>
    </group>
  );
}
