import { useLoader } from '@react-three/fiber';
import { type FC, useMemo } from 'react';
import { Box3, DoubleSide, Shape, ShapeGeometry, Vector3 } from 'three';
import { SVGLoader } from 'three-stdlib';





interface SVGMarkerProps {
  url: string;
  scale?: number;
  color?: string;
  transform?: string;
  anchor?: number[];
}

export const SVGMarker: FC<SVGMarkerProps> = ({ url, scale = 0.01, color, anchor = [0.5, 1] }) => {
  const { paths } = useLoader(SVGLoader, url);

  const shapes = useMemo(() => {
    const allShapes: Shape[] = [];
    paths.forEach((path) => {
      const shapesFromPath = path.toShapes(true);
      allShapes.push(...shapesFromPath);
    });
    return allShapes;
  }, [paths]);

  const bbox = useMemo(() => {
    const box = new Box3();
    shapes.forEach((shape) => {
      const geom = new ShapeGeometry(shape);
      geom.computeBoundingBox();
      if (geom.boundingBox) box.union(geom.boundingBox);
    });
    return box;
  }, [shapes]);

  const offsetX = -bbox.getSize(new Vector3()).x * anchor[0];
  const offsetY = -bbox.getSize(new Vector3()).y * anchor[1];

  return (
    <group
      scale={scale}
      rotation={[Math.PI, 0, 0]}
    >
      <group position={[offsetX, offsetY, 0]}>
        {shapes.map((shape, i) => (
          <mesh key={i}>
            <shapeGeometry args={[shape]} />
            <meshStandardMaterial
              color={color}
              side={DoubleSide}
              depthTest={false}
              depthWrite={false}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
};
