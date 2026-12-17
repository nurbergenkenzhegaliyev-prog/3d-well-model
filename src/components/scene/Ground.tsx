import { Mesh, type Raycaster, type Intersection } from 'three';
import type { ThreeEvent } from '@react-three/fiber';
import { CLICK_DRAG_TOLERANCE_PX, COLORS, FIELD_EXTENT_M } from '../../config/scene';
import type { ViewMode } from '../../types/scene';
import { horizontalToScene } from '../../utils/coordinates';

interface GroundProps {
  viewMode: ViewMode;
  /** Called when the user clicks the ground surface (used to clear the selection). */
  onClick: () => void;
}

const GROUND_OPACITY: Record<ViewMode, number> = {
  surface: 1,
  subsurface: 0.18,
};

/** Disables picking so objects below a see-through ground stay clickable. */
const NO_RAYCAST = (_raycaster: Raycaster, _intersects: Intersection[]) => {};

/** Ground surface: a horizontal plane at Z = 0 covering the field extent. */
export function Ground({ viewMode, onClick }: GroundProps) {
  const size = horizontalToScene(FIELD_EXTENT_M);
  const isSubsurface = viewMode === 'subsurface';

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    if (event.delta > CLICK_DRAG_TOLERANCE_PX) return;
    onClick();
  };

  return (
    <mesh
      rotation={[-Math.PI / 2, 0, 0]}
      raycast={isSubsurface ? NO_RAYCAST : Mesh.prototype.raycast}
      onClick={handleClick}
    >
      <planeGeometry args={[size, size]} />
      <meshStandardMaterial
        color={COLORS.ground}
        roughness={1}
        metalness={0}
        transparent
        opacity={GROUND_OPACITY[viewMode]}
        depthWrite={!isSubsurface}
      />
    </mesh>
  );
}
