import { useEffect, useRef } from 'react';
import { MathUtils, Vector3 } from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { CAMERA_LIMITS, CAMERA_TRANSITION_SECONDS, CAMERA_VIEWS } from '../../config/scene';
import type { CameraRequest } from '../../types/scene';

interface CameraControllerProps {
  request: CameraRequest | null;
}

/** The subset of OrbitControls used here (avoids a direct dependency on three-stdlib types). */
interface OrbitControlsLike {
  target: Vector3;
  enabled: boolean;
  update: () => void;
}

interface CameraTransition {
  fromPosition: Vector3;
  fromTarget: Vector3;
  toPosition: Vector3;
  toTarget: Vector3;
  elapsed: number;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
}

const { min: BOUNDS_MIN, max: BOUNDS_MAX } = CAMERA_LIMITS.targetBounds;

/**
 * Orbit / zoom / pan navigation plus animated moves to preset views.
 * Limits: zoom distance is clamped and the orbit target cannot leave the field area.
 * OrbitControls keeps the polar angle within [0, π], so the camera never flips.
 */
export function CameraController({ request }: CameraControllerProps) {
  const camera = useThree((state) => state.camera);
  const controls = useThree((state) => state.controls) as unknown as OrbitControlsLike | null;

  const transition = useRef<CameraTransition | null>(null);
  const clampedTarget = useRef(new Vector3());
  const correction = useRef(new Vector3());

  // Start a new transition whenever a new request arrives.
  useEffect(() => {
    if (!request || !controls) return;
    const preset = CAMERA_VIEWS[request.view];
    transition.current = {
      fromPosition: camera.position.clone(),
      fromTarget: controls.target.clone(),
      toPosition: new Vector3(...preset.position),
      toTarget: new Vector3(...preset.target),
      elapsed: 0,
    };
    controls.enabled = false;
  }, [request, camera, controls]);

  useFrame((_, delta) => {
    if (!controls) return;

    const active = transition.current;
    if (active) {
      active.elapsed += delta;
      const progress = Math.min(active.elapsed / CAMERA_TRANSITION_SECONDS, 1);
      const eased = easeInOutCubic(progress);

      camera.position.lerpVectors(active.fromPosition, active.toPosition, eased);
      controls.target.lerpVectors(active.fromTarget, active.toTarget, eased);
      controls.update();

      if (progress >= 1) {
        transition.current = null;
        controls.enabled = true;
      }
      return;
    }

    // Keep the orbit target within bounds: shift camera and target together.
    const target = controls.target;
    clampedTarget.current.set(
      MathUtils.clamp(target.x, BOUNDS_MIN[0], BOUNDS_MAX[0]),
      MathUtils.clamp(target.y, BOUNDS_MIN[1], BOUNDS_MAX[1]),
      MathUtils.clamp(target.z, BOUNDS_MIN[2], BOUNDS_MAX[2]),
    );
    if (!clampedTarget.current.equals(target)) {
      correction.current.subVectors(clampedTarget.current, target);
      target.add(correction.current);
      camera.position.add(correction.current);
      controls.update();
    }
  });

  return (
    <OrbitControls
      makeDefault
      enableDamping
      dampingFactor={0.12}
      screenSpacePanning
      minDistance={CAMERA_LIMITS.minDistance}
      maxDistance={CAMERA_LIMITS.maxDistance}
      minPolarAngle={0}
      maxPolarAngle={Math.PI}
      target={CAMERA_VIEWS.reset.target}
    />
  );
}
