/**
 * Domain types for wells.
 *
 * Coordinate convention (field / engineering coordinates, metres):
 *   X — easting, Y — northing, Z — elevation (up is positive, ground level = 0).
 */

export type WellType = 'Oil' | 'Gas' | 'Water Injection';

export type WellStatus = 'Active' | 'Inactive' | 'Drilling' | 'Shut-in';

/** A single point of a well trajectory in field coordinates (metres). */
export interface FieldPoint {
  x: number;
  y: number;
  z: number;
}

export interface Well {
  id: string;
  name: string;
  type: WellType;
  status: WellStatus;
  /** Wellhead easting, m. */
  x: number;
  /** Wellhead northing, m. */
  y: number;
  /** Wellhead elevation, m. */
  surfaceZ: number;
  /** Measured depth along the wellbore, m. */
  totalDepth: number;
  /** Elevation of the bottom hole, m (negative below ground). */
  bottomHoleZ: number;
  /**
   * Optional survey stations from wellhead to bottom hole.
   * When omitted the well is treated as vertical.
   * Deviated and horizontal wells provide their own stations here.
   */
  trajectory?: FieldPoint[];
}
