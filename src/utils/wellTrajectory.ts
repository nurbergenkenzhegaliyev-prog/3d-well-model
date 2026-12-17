import type { FieldPoint, Well } from '../types/well';

export type TrajectoryKind = 'Vertical' | 'Deviated' | 'Horizontal';

/**
 * Returns the survey stations of a well from wellhead to bottom hole.
 * Wells without explicit stations are vertical: wellhead → bottom hole.
 */
export function getWellTrajectory(well: Well): FieldPoint[] {
  if (well.trajectory && well.trajectory.length >= 2) {
    return well.trajectory;
  }
  return [
    { x: well.x, y: well.y, z: well.surfaceZ },
    { x: well.x, y: well.y, z: well.bottomHoleZ },
  ];
}

/** Classifies a trajectory by the inclination of its last segment. */
export function getTrajectoryKind(points: FieldPoint[]): TrajectoryKind {
  const last = points[points.length - 1];
  const prev = points[points.length - 2];
  const horizontal = Math.hypot(last.x - prev.x, last.y - prev.y);
  const vertical = Math.abs(last.z - prev.z);
  if (horizontal < 1e-6) return 'Vertical';
  const inclinationDeg = (Math.atan2(horizontal, vertical) * 180) / Math.PI;
  return inclinationDeg >= 80 ? 'Horizontal' : 'Deviated';
}
