import { Canvas } from '@react-three/fiber';
import { CAMERA_FOV, CAMERA_VIEWS, COLORS } from '../../config/scene';
import type { CameraRequest, ViewMode } from '../../types/scene';
import type { Well as WellData } from '../../types/well';
import { Well } from '../objects/Well';
import { CameraController } from './CameraController';
import { Grid } from './Grid';
import { Ground } from './Ground';
import '../../styles/scene.css';

interface SceneProps {
  wells: WellData[];
  selectedWellId: string | null;
  onSelectWell: (id: string) => void;
  onClearSelection: () => void;
  viewMode: ViewMode;
  cameraRequest: CameraRequest | null;
}

/** The 3D viewport: lights, environment, field objects and camera controls. */
export function Scene({
  wells,
  selectedWellId,
  onSelectWell,
  onClearSelection,
  viewMode,
  cameraRequest,
}: SceneProps) {
  return (
    <Canvas
      style={{ position: 'absolute', inset: 0 }}
      dpr={[1, 2]}
      camera={{ position: CAMERA_VIEWS.reset.position, fov: CAMERA_FOV, near: 0.1, far: 500 }}
      onPointerMissed={() => onClearSelection()}
    >
      <color attach="background" args={[COLORS.background]} />
      <ambientLight intensity={0.55} />
      <directionalLight position={[12, 25, 10]} intensity={1.3} />
      <directionalLight position={[-10, -15, -8]} intensity={0.35} />

      <Ground viewMode={viewMode} onClick={onClearSelection} />
      <Grid viewMode={viewMode} />

      {wells.map((well) => (
        <Well
          key={well.id}
          well={well}
          selected={well.id === selectedWellId}
          onSelect={onSelectWell}
        />
      ))}

      <CameraController request={cameraRequest} />
    </Canvas>
  );
}
