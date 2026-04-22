import type { Vector3 as TVector3 } from '@react-three/fiber';
import type { RefObject } from 'react';
import { Box3, Object3D, type PerspectiveCamera, Vector3 } from 'three';
import { OrbitControls as OrbitControlsImpl } from 'three-stdlib';

export function fitCameraToObject(
  camera: PerspectiveCamera,
  controls: RefObject<OrbitControlsImpl | null>,
  model: Object3D,
  modelCenter: RefObject<{ center: TVector3; z: number }>,
  offset = 1.25
) {
  const box = new Box3().setFromObject(model);
  const size = new Vector3();
  const center = new Vector3();
  box.getSize(size);
  box.getCenter(center);

  const modelSize = Math.max(size.x, size.y, size.z);
  const fov = camera.fov * (Math.PI / 180);
  const cameraZ = Math.abs(modelSize / (2 * Math.tan(fov / 2))) * offset;

  modelCenter.current = { center: new Vector3(center.x, center.y, center.z), z: cameraZ };

  camera.position.set(center.x, center.y, center.z + cameraZ);
  camera.lookAt(center);

  if (controls.current) {
    controls?.current.target.copy(center);
    controls?.current.update();
  }

  camera.updateProjectionMatrix();
}

export function getModelSize(object3D: Object3D) {
  const box = new Box3().setFromObject(object3D);
  const size = new Vector3();
  box.getSize(size);
  return size.length();
}
