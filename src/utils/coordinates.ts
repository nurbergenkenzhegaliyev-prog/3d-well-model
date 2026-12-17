import { Vector3 } from 'three';
import { SCALE } from '../config/scene';
import type { FieldPoint } from '../types/well';

/**
 * Converts field coordinates (X east, Y north, Z up, metres)
 * to Three.js scene coordinates (Y up, -Z north, scene units).
 */
export function fieldToScene(point: FieldPoint): Vector3 {
  return new Vector3(
    point.x * SCALE.horizontal,
    point.z * SCALE.vertical,
    -point.y * SCALE.horizontal,
  );
}

/** Horizontal distance in metres → scene units. */
export function horizontalToScene(meters: number): number {
  return meters * SCALE.horizontal;
}

/** Elevation in metres (negative below ground) → scene Y. */
export function elevationToScene(elevation: number): number {
  return elevation * SCALE.vertical;
}
