import { useFrame, useThree } from '@react-three/fiber';
import { type RefObject, useState } from 'react';
import { Group, Vector3 } from 'three';

export function useDistanceScale(ref: RefObject<Group | null>, baseSize = 0.06) {
  const { camera } = useThree();
  const [distanceScale, setDistanceScale] = useState(1);

  useFrame(() => {
    if (ref.current === null) return;

    const worldPos = ref.current.getWorldPosition(new Vector3());
    const dist = worldPos.distanceTo(camera.position);

    setDistanceScale(dist * baseSize);
  });

  return distanceScale;
}
