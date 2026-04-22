import { Html, OrbitControls, useProgress } from '@react-three/drei';
import { type ThreeEvent, useFrame, useThree } from '@react-three/fiber';
import { type RefObject, Suspense,useEffect, useRef } from 'react';
import { type Color } from 'react-aria-components';
import { Box3, DirectionalLight, Object3D, type Object3DEventMap, Sphere, Vector3, WebGLRenderer } from 'three';
import { OrbitControls as OrbitControlsImpl } from 'three-stdlib';



import { Annotation, type AnnotationEntity } from '@/components/Annotation';
import { GLTFModel } from '@/components/GLTFModel';
import { OBJWithMTLModel } from '@/components/OBJWithMTLModel';
import { getModelSize } from '@/utils/utils';





function Loader() {
  return (
    <Html
      center
      className="w-[50svw]"
    >
      <svg
        aria-hidden="true"
        className="absolute inset-0 m-auto h-8 w-8 animate-spin fill-blue-600 text-gray-200 dark:text-gray-600"
        viewBox="0 0 100 101"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
          fill="currentColor"
        />
        <path
          d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
          fill="currentFill"
        />
      </svg>
    </Html>
  );
}

interface SceneProps {
  annotations: AnnotationEntity[];
  displayAsWireframe: boolean;
  orbitRef: RefObject<OrbitControlsImpl | null>;
  glRef: RefObject<WebGLRenderer | null>;
  materialColor: Color;
  isSolidColorEnabled: boolean;
  modelUrl: URL | null;
  mtlUrl: URL | null;
  modelCenter: RefObject<{ center: Vector3; z: number }>;
  isAddMode: boolean;
  onAddAnnotation: (point: Vector3) => void;
}

const Scene = ({
  annotations,
  orbitRef,
  displayAsWireframe,
  glRef,
  materialColor,
  isSolidColorEnabled,
  modelUrl,
  mtlUrl,
  modelCenter,
  isAddMode,
  onAddAnnotation,
}: SceneProps) => {
  // const newAnnotation = useRef<Group | null>(null);
  const modelRef = useRef<Object3D | null>(null);
  const pointLightRef = useRef<DirectionalLight | null>(null);
  const progress = useProgress();

  const fileExtension = modelUrl?.toString()?.split?.('.')?.at(-1)?.toLowerCase();

  const getModel = ({
    ext,
    mtlUrl,
    modelUrl,
  }: {
    ext: string | undefined;
    mtlUrl: URL | null;
    modelUrl: URL | null;
  }) => {
    if (modelUrl === null) return null;

    switch (ext) {
      case 'glb':
      case 'gltf': {
        return (
          <GLTFModel
            modelRef={modelRef}
            modelCenter={modelCenter}
            modelUrl={modelUrl?.toString()}
            displayAsWireframe={displayAsWireframe}
            materialColor={materialColor}
            isSolidColorEnabled={isSolidColorEnabled}
            orbitRef={orbitRef}
          />
        );
      }
      case 'obj': {
        if (mtlUrl === null) return null;

        return (
          <OBJWithMTLModel
            modelRef={modelRef}
            modelCenter={modelCenter}
            modelUrl={modelUrl.toString() as string}
            mtlUrl={mtlUrl.toString()}
            displayAsWireframe={displayAsWireframe}
            materialColor={materialColor}
            isSolidColorEnabled={isSolidColorEnabled}
            orbitRef={orbitRef}
          />
        );
      }
      default: {
        return null;
      }
    }
  };

  const model = getModel({ ext: fileExtension, modelUrl, mtlUrl });

  const onClick = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    if (!isAddMode) return;

    onAddAnnotation(e.point);
  };

  const getLightIntensity = (model: Object3D<Object3DEventMap> | null) => {
    if (!model) return 1;

    const box = new Box3().setFromObject(model);
    const sphere = new Sphere();
    box.getBoundingSphere(sphere);

    if(sphere.radius < 50) {
      return 5
    } else if(sphere.radius >= 50 && sphere.radius <= 400) {
      return 7
    } else if(sphere.radius > 400) {
      return 80
    }

    return 1
  }
  useEffect(() => {
    if (!modelRef.current || !orbitRef.current || !pointLightRef.current) return;

    const modelSize = getModelSize(modelRef.current);

    orbitRef.current.maxDistance = modelSize * 2;
    orbitRef.current.minDistance = modelSize * 0.1;

    pointLightRef.current.intensity = getLightIntensity(modelRef.current)

  }, [modelRef, orbitRef, progress.active]);


  useFrame((state) => {
    const behindCamera = new Vector3();
    state.camera.getWorldDirection(behindCamera);

    behindCamera
      .normalize()
      .multiplyScalar(-100)
      .add(state.camera.position);

    pointLightRef.current?.position.copy(behindCamera)
  })

  if (model === null) return;

  return (
    <Suspense fallback={<Loader />}>
      <WebGL glRef={glRef} />
      <directionalLight ref={pointLightRef} />
      {annotations.map((a) => (
        <Annotation
          key={a.id}
          data={a}
        />
      ))}
      <group onPointerDown={isAddMode ? onClick : undefined}>{model}</group>
      <OrbitControls ref={orbitRef} />
    </Suspense>
  );
};

interface WebGLProps {
  glRef: RefObject<WebGLRenderer | null>;
}

const WebGL = ({ glRef }: WebGLProps) => {
  glRef.current = useThree((state) => state.gl);
  return null;
};
export default Scene;
