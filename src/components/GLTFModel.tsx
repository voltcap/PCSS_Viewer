import { useGLTF } from '@react-three/drei';
import type { Vector3 } from '@react-three/fiber';
import type { RefObject } from 'react';
import type { Color } from 'react-aria-components';
import type { Object3D } from 'three';
import { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { useModel } from '@/utils/useModel';

interface GLTFModelProps {
  orbitRef: RefObject<OrbitControlsImpl | null>;
  modelRef: RefObject<Object3D | null>;
  displayAsWireframe: boolean;
  materialColor: Color;
  isSolidColorEnabled: boolean;
  modelUrl: string;
  modelCenter: RefObject<{ center: Vector3; z: number }>;
}
export function GLTFModel({ modelUrl, orbitRef, modelCenter, modelRef, ...options }: GLTFModelProps) {
  const { scene } = useGLTF(modelUrl);

  useModel(scene, orbitRef, modelCenter, options);

  return (
    <>
      <primitive
        object={scene}
        ref={modelRef}
      />
    </>
  );
}