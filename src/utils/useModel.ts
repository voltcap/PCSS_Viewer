import { type Vector3, useThree } from '@react-three/fiber';
import { type RefObject, useEffect, useRef } from 'react';
import type { Color } from 'react-aria-components';
import { Group, Mesh, type Object3DEventMap, PerspectiveCamera } from 'three';
import { OrbitControls as OrbitControlsImpl } from 'three-stdlib';

import { fitCameraToObject } from '@/utils/utils';

interface OptionsProps {
  displayAsWireframe: boolean;
  materialColor: Color;
  isSolidColorEnabled: boolean;
}
export function useModel(
  model: Group<Object3DEventMap> | null,
  orbitRef: RefObject<OrbitControlsImpl | null>,
  modelCenter: RefObject<{ center: Vector3; z: number }>,

  options: OptionsProps
) {
  const { camera } = useThree();
  const originalColorsRef = useRef(new Map());

  useEffect(() => {
    if (model === null) return;

    fitCameraToObject(camera as PerspectiveCamera, orbitRef, model, modelCenter);
  }, [model]);

  useEffect(() => {
    model?.traverseVisible((mesh) => {
      if ('isGroup' in mesh && mesh.isGroup) return;
      if (mesh instanceof Mesh) {
        if (mesh.material.color && !originalColorsRef.current.has(mesh.material.uuid)) {
          originalColorsRef.current.set(mesh.material.uuid, mesh.material.color.clone());
        }

        mesh.material.wireframe = options.displayAsWireframe;
        if (options.isSolidColorEnabled && options.materialColor !== null) {
          mesh.material.color.set(options.materialColor.toHexInt());
        } else {
          const original = originalColorsRef.current.get(mesh.material.uuid);
          if (original && mesh.material.color) {
            mesh.material.color.copy(original);
          } else if (mesh.material.color) {
            mesh.material.color.setRGB(1, 1, 1);
          }
        }
      }
    });
  }, [options.displayAsWireframe, options.materialColor, options.isSolidColorEnabled]);
}
