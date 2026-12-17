import type { CameraPreset, CameraView } from '../types/scene';

/**
 * Field metres → scene units.
 * Horizontal: 1 unit = 100 m. Vertical: 1 unit = 200 m.
 * The vertical scale is a display convention so that the subsurface part fits the view.
 */
export const SCALE = {
  horizontal: 1 / 100,
  vertical: 1 / 200,
} as const;

/** Side length of the square field area, m. */
export const FIELD_EXTENT_M = 3000;
/** Surface grid spacing, m. */
export const GRID_STEP_M = 250;
/** Deepest level shown by the subsurface depth grid, m. */
export const MAX_DISPLAY_DEPTH_M = 2500;
/** Spacing of depth lines on the subsurface walls, m. */
export const DEPTH_LINE_STEP_M = 250;
/** Spacing of depth labels, m. */
export const DEPTH_LABEL_STEP_M = 500;

export const COLORS = {
  background: '#16181c',
  ground: '#2a2f27',
  gridMajor: '#4a525e',
  gridMinor: '#2f343c',
  depthGrid: '#34507a',
  well: '#3fb27f',
  wellSelected: '#4da3ff',
  wellhead: '#9aa3ae',
} as const;

export const CAMERA_LIMITS = {
  minDistance: 2,
  maxDistance: 80,
  /** The orbit target is kept inside this box (scene units) so panning cannot drift away. */
  targetBounds: {
    min: [-20, -16, -20] as const,
    max: [20, 4, 20] as const,
  },
} as const;

export const CAMERA_FOV = 45;
export const CAMERA_TRANSITION_SECONDS = 0.9;

/** Pointer movement (px) beyond which a click is treated as a drag and ignored for selection. */
export const CLICK_DRAG_TOLERANCE_PX = 4;

/** Scene-space Y of the middle of the displayed depth range. */
const MID_DEPTH_Y = -(MAX_DISPLAY_DEPTH_M * SCALE.vertical) / 2;

export const CAMERA_VIEWS: Record<CameraView, CameraPreset> = {
  reset: { position: [20, 8, 24], target: [0, MID_DEPTH_Y + 2, 0] },
  // A tiny Z offset keeps the orbit controls stable when looking straight down.
  top: { position: [0, 38, 0.01], target: [0, 0, 0] },
  front: { position: [0, MID_DEPTH_Y, 34], target: [0, MID_DEPTH_Y, 0] },
  side: { position: [34, MID_DEPTH_Y, 0], target: [0, MID_DEPTH_Y, 0] },
};
