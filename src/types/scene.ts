/** Display mode switched from the header. */
export type ViewMode = 'surface' | 'subsurface';

/** Predefined camera positions. */
export type CameraView = 'top' | 'front' | 'side' | 'reset';

/** A request to move the camera. `id` changes on every request, so repeated clicks on the same view still animate. */
export interface CameraRequest {
  view: CameraView;
  id: number;
}

/** Camera position and orbit target in scene units. */
export interface CameraPreset {
  position: [number, number, number];
  target: [number, number, number];
}
