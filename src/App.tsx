import { type Camera, Canvas } from '@react-three/fiber';
import { type RefObject, useEffect, useRef, useState } from 'react';
import { type Color, Button as DefaultButton, parseColor } from 'react-aria-components';
import { Vector3, type WebGLRenderer } from 'three';
import { OrbitControls as OrbitControlsImpl } from 'three-stdlib';

import { type AnnotationEntity, type AnnotationStorageEntity } from '@/components/Annotation';
import { Instruction } from '@/components/Instruction';
import Scene from '@/components/Scene';
import { Reset } from '@/components/icons/Reset';
import Screenshot from '@/components/icons/Screenshot';
import { Settings } from '@/components/icons/Settings.tsx';
import { Button } from '@/components/ui/Button';
import { ColorPicker } from '@/components/ui/ColorPicker/ColorPicker';
import { Dialog } from '@/components/ui/Dialog';
import { Input } from '@/components/ui/Input';
import { Menu } from '@/components/ui/Menu/Menu';
import { MenuButton } from '@/components/ui/Menu/MenuButton';
import { MenuItem } from '@/components/ui/Menu/MenuItem';
import { MenuTrigger } from '@/components/ui/Menu/MenuTrigger';
import { Switch } from '@/components/ui/Switch';

function App() {
  const [isOptionsMenuOpen, setIsOptionsMenuOpen] = useState(false);
  const [isAnnotationsMenuOpen, setIsAnnotationsMenuOpen] = useState(false);
  const [displayAsWireframe, setDisplayAsWireframe] = useState(false);
  const [materialColor, setMaterialColor] = useState<Color>(parseColor('#000000'));
  const [isSolidColorEnabled, setIsSolidColorEnabled] = useState(false);
  const [isAddMode, setIsAddMode] = useState(false);
  const [modelUrl, setModelUrl] = useState<URL | null>(null);
  const [mtlUrl, setMtlUrl] = useState<URL | null>(null);
  const [annotations, setAnnotations] = useState<AnnotationEntity[]>([]);
  const [isAnnotationDetailsOpen, setIsAnnotationDetailsOpen] = useState(false);
  const [newAnnotation, setNewAnnotation] = useState<AnnotationEntity | null>(null);

  const orbitRef = useRef<OrbitControlsImpl>(null);
  const cameraRef = useRef<Camera>(null);
  const modelCenter = useRef<{ center: Vector3; z: number }>({ center: new Vector3(0, 0, 0), z: 0 });
  const glRef = useRef<WebGLRenderer>(null);
  const modelId = modelUrl?.toString();

  const INIT_POSITION = [0, 10, -10] as [number, number, number];

  useEffect(() => {
    const url = new URL(window.location.href);
    const modelUrl = url.searchParams.get('modelUrl');
    const materialUrl = url.searchParams.get('materialUrl');

    if (modelUrl) {
      let url;
      try {
        url = new URL(modelUrl);
        setModelUrl(url);
      } catch (error) {
        console.log(error);
      }
    }

    if (materialUrl) {
      let url;
      try {
        url = new URL(materialUrl);
        setMtlUrl(url);
      } catch (error) {
        console.log(error);
      }
    }
  }, []);

  useEffect(() => {
    if (modelId === undefined) return;

    for (const [key, models] of Object.entries(window.localStorage)) {
      if (key !== modelId) {
        continue;
      }

      const parsedModels = JSON.parse(models) as AnnotationStorageEntity[];

      const entries: AnnotationEntity[] = parsedModels.map((model) => ({
        ...model,
        vector: new Vector3(...model.vector),
      }));

      setAnnotations(entries);
    }
  }, [modelId]);

  const handleAddAnnotation = (vector: Vector3) => {
    const newAnnotation = { id: crypto.randomUUID(), vector };
    setNewAnnotation(newAnnotation);
    setIsAnnotationDetailsOpen(true);
  };

  const handleSaveAnnotation = (newAnnotation: AnnotationEntity, modelId: string | undefined) => {
    if (modelId === undefined) return;

    setNewAnnotation({ title: '', description: '', id: '', vector: new Vector3() });
    setAnnotations((p) => [...p, { ...newAnnotation }]);
    window.localStorage.setItem(
      modelId,
      JSON.stringify([...annotations, { ...newAnnotation, vector: newAnnotation.vector.toArray() }])
    );
  };

  const handleResetPosition = (
    orbitRef: RefObject<OrbitControlsImpl | null>,
    cameraRef: RefObject<Camera | null>,
    modelCenter: Vector3 | undefined,
    cameraZ: number | undefined
  ) => {
    if (orbitRef.current === null || cameraRef.current === null || modelCenter === undefined || cameraZ === undefined)
      return;

    const cameraPosition = modelCenter.clone().add(new Vector3(0, 0, cameraZ));

    cameraRef.current.position.set(cameraPosition.x, cameraPosition.y, cameraPosition.z);
    cameraRef.current.lookAt(modelCenter);

    orbitRef.current.target.copy(modelCenter);
    orbitRef.current.update();

    cameraRef.current.updateProjectionMatrix();
  };

  const handleLookAtAnnotation = (
    orbitRef: RefObject<OrbitControlsImpl | null>,
    cameraRef: RefObject<Camera | null>,
    annotationPosition: Vector3
  ) => {
    if (orbitRef.current === null || cameraRef.current === null) return;

    const distanceFromAnnotation = 60;
    const viewDirection = new Vector3(0, 0, 1);
    const newCameraPos = annotationPosition.clone().add(viewDirection.multiplyScalar(distanceFromAnnotation));

    cameraRef.current.position.copy(newCameraPos);
    orbitRef.current.target.copy(annotationPosition);
    orbitRef.current.update();
  };

  const handleAutorotate = (isSelected: boolean, orbitRef: RefObject<OrbitControlsImpl | null>) => {
    if (orbitRef.current === null) return;
    orbitRef.current.autoRotate = isSelected;
  };

  const handleDeleteAnnotation = (modelId: string | undefined, id: string | undefined) => {
    if (id === undefined || modelId === undefined) return;

    const newAnnotations = [...annotations];
    const filteredAnnotations = newAnnotations.filter((a) => a.id !== id);

    setAnnotations(filteredAnnotations);

    window.localStorage.setItem(
      modelId,
      JSON.stringify(filteredAnnotations.map((a) => ({ ...a, vector: a.vector.toArray() })))
    );
  };

  const handleExitAddMode = () => {
    setNewAnnotation(null);
    setIsAnnotationDetailsOpen(false);
    setIsAddMode(false);
  };

  const handleScreenshot = (gl: WebGLRenderer | null) => {
    if (gl === null) return;

    const link = document.createElement('a');
    link.setAttribute('download', 'canvas.jpg');
    link.setAttribute('href', gl.domElement.toDataURL('image/jpg').replace('image/jpg', 'image/octet-stream'));
    link.click();
  };

  return (
    <>
      <Canvas
        onCreated={({ camera }) => {
          cameraRef.current = camera;
        }}
        gl={{ preserveDrawingBuffer: true }}
        camera={{ position: cameraRef.current?.position ?? INIT_POSITION, far: 1000, near: 0.1 }}
        className="bg-radial from-gray-100 to-gray-300"
      >
        <Scene
          annotations={annotations}
          modelUrl={modelUrl}
          mtlUrl={mtlUrl}
          orbitRef={orbitRef}
          glRef={glRef}
          displayAsWireframe={displayAsWireframe}
          materialColor={materialColor}
          isSolidColorEnabled={isSolidColorEnabled}
          modelCenter={modelCenter}
          isAddMode={isAddMode}
          onAddAnnotation={(point) => handleAddAnnotation(point)}
        />
      </Canvas>
      <MenuTrigger>
        <MenuButton
          className="absolute bottom-2 left-2 max-w-fit rounded-lg aria-expanded:rounded-t-none xs:max-w-[280px] sm:top-2 sm:right-2 sm:bottom-auto sm:left-auto sm:aria-expanded:rounded-t-lg sm:aria-expanded:rounded-b-none"
          onPress={() => setIsOptionsMenuOpen((p) => !p)}
        >
          <span className="hidden xs:inline-flex">Options</span>
          <Settings className="xs:hidden" />
        </MenuButton>
        <Menu
          className="rounded-bl-none xs:rounded-b-none sm:rounded-t-none sm:rounded-b-lg"
          isOpen={isOptionsMenuOpen}
        >
          <MenuItem>
            <Button
              variant="text"
              onPress={() =>
                handleResetPosition(orbitRef, cameraRef, modelCenter.current?.center, modelCenter.current?.z)
              }
              className="cursor-pointer text-sm text-white"
            >
              <Reset />
              Reset position
            </Button>
          </MenuItem>
          <MenuItem className="border-b border-b-gray-300">
            <Button
              variant="text"
              onPress={() => handleScreenshot(glRef.current)}
              className="cursor-pointer text-sm text-white"
            >
              <Screenshot />
              Take screenshot
            </Button>
          </MenuItem>

          <MenuItem>
            <Switch onChange={(isSelected) => handleAutorotate(isSelected, orbitRef)}>Autorotate</Switch>
          </MenuItem>
          <MenuItem>
            <Switch onChange={(isSelected) => setDisplayAsWireframe(isSelected)}>Wireframe model</Switch>
          </MenuItem>
          <MenuItem>
            <Switch onChange={(isSelected) => setIsSolidColorEnabled(isSelected)}>Solid color</Switch>
          </MenuItem>
          {isSolidColorEnabled && (
            <MenuItem>
              <ColorPicker
                value={materialColor}
                onChange={(color) => setMaterialColor(color)}
              />
            </MenuItem>
          )}
        </Menu>
      </MenuTrigger>
      <MenuTrigger>
        <MenuButton
          className="absolute top-2 left-2 aria-expanded:rounded-b-none"
          onPress={() => setIsAnnotationsMenuOpen((p) => !p)}
        >
          Annotations
        </MenuButton>
        <Menu
          maxHeight={400}
          className="overflow-y-auto rounded-t-none"
          isOpen={isAnnotationsMenuOpen}
        >
          <MenuItem className="p-0">
            <Button
              className="w-full"
              onPress={() => setIsAddMode((p) => !p)}
            >
              {isAddMode ? 'Cancel' : 'Add anotation'}
            </Button>
          </MenuItem>
          {annotations.map(({ id, description, title, vector }) => (
            <MenuItem
              key={id}
              className="flex flex-col border-b border-b-neutral-500 py-3 last-of-type:border-b-0"
            >
              <div className="flex w-full items-baseline justify-between">
                <DefaultButton
                  onPress={() => handleLookAtAnnotation(orbitRef, cameraRef, vector)}
                  className="flex w-fit cursor-pointer text-sm"
                >
                  <span className="self-start font-medium text-blue-300">{title}</span>
                </DefaultButton>
                <Button
                  className="text-sm"
                  variant="text"
                  onPress={() => handleDeleteAnnotation(modelId, id)}
                >
                  Delete
                </Button>
              </div>
              <span className="mr-auto text-white">{description}</span>
            </MenuItem>
          ))}
        </Menu>
      </MenuTrigger>
      <Instruction />
      <Dialog
        title="Add Annotation"
        onClose={handleExitAddMode}
        isOpen={isAnnotationDetailsOpen}
        className="max-w-lg"
      >
        <div className="flex flex-col gap-4">
          <Input
            label="Title *"
            placeholder="Enter annotation title"
            value={newAnnotation?.title}
            onChange={(e) =>
              setNewAnnotation((p) => {
                if (p === null) return p;
                return { ...p, title: e.target.value };
              })
            }
            onKeyUp={(e) => {
              if (e.key !== 'Enter' || newAnnotation?.title?.length === 0) {
                return;
              }

              handleExitAddMode();
              if (newAnnotation === null) return;
              handleSaveAnnotation(newAnnotation, modelId);
            }}
          />
          <Input
            label="Description"
            placeholder="Enter annotation description"
            value={newAnnotation?.description}
            onChange={(e) =>
              setNewAnnotation((p) => {
                if (p === null) return p;
                return { ...p, description: e.target.value };
              })
            }
            onKeyUp={(e) => {
              if (e.key !== 'Enter' || newAnnotation?.title?.length === 0) {
                return;
              }

              handleExitAddMode();
              if (newAnnotation === null) return;
              handleSaveAnnotation(newAnnotation, modelId);
            }}
          />
          <div className="ml-auto flex gap-4">
            <Button
              variant="text"
              onPress={() => {
                handleExitAddMode();
              }}
            >
              Cancel
            </Button>
            <Button
              onPress={() => {
                handleExitAddMode();
                if (newAnnotation === null) return;
                handleSaveAnnotation(newAnnotation, modelId);
              }}
              isDisabled={newAnnotation?.title?.length === 0}
            >
              Add
            </Button>
          </div>
        </div>
      </Dialog>
    </>
  );
}

export default App;
