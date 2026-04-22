import type { Vector3 } from '@react-three/fiber';
import { type RefObject, useEffect, useState } from 'react';
import type { Color } from 'react-aria-components';
import { Group, Object3D } from 'three';
import { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { MTLLoader } from 'three/examples/jsm/loaders/MTLLoader.js';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';

import { useModel } from '@/utils/useModel';

interface OBJWithMTLModelProps {
  modelUrl: string;
  mtlUrl: string;
  modelRef: RefObject<Object3D | null>;
  orbitRef: RefObject<OrbitControlsImpl | null>;
  displayAsWireframe: boolean;
  materialColor: Color;
  isSolidColorEnabled: boolean;
  modelCenter: RefObject<{ center: Vector3; z: number }>;
}

export function OBJWithMTLModel({
  modelUrl,
  mtlUrl,
  orbitRef,
  modelCenter,
  modelRef,
  ...options
}: OBJWithMTLModelProps) {
  const [model, setModel] = useState<Group | null>(null);

  useEffect(() => {
    let isMounted = true;
    const basePath = mtlUrl.substring(0, mtlUrl.lastIndexOf('/') + 1);
    const mtlLoader = new MTLLoader();
    mtlLoader.setCrossOrigin('anonymous');
    mtlLoader.setResourcePath(basePath);
    mtlLoader.load(mtlUrl, (materials) => {
      materials.preload();

      const objLoader = new OBJLoader();
      objLoader.setMaterials(materials);
      objLoader.setCrossOrigin('anonymous');
      objLoader.load(modelUrl, (object) => {
        if (isMounted) {
          setModel(object);
        }
      });
    });

    return () => {
      isMounted = false;
    };
  }, [modelUrl, mtlUrl]);

  useModel(model, orbitRef, modelCenter, options);

  if (!model) return;

  return (
    <primitive
      object={model}
      ref={modelRef}
    />
  );
}
