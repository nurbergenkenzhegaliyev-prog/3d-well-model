import { useCallback, useState } from 'react';
import type { CameraRequest, CameraView } from '../types/scene';

/**
 * Holds camera move requests issued by the UI (outside the 3D canvas).
 * CameraController (inside the canvas) watches `cameraRequest` and animates to it.
 */
export function useCamera() {
  const [cameraRequest, setCameraRequest] = useState<CameraRequest | null>(null);

  const goToView = useCallback((view: CameraView) => {
    setCameraRequest((previous) => ({ view, id: (previous?.id ?? 0) + 1 }));
  }, []);

  return { cameraRequest, goToView };
}
