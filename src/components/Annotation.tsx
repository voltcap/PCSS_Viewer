import { Billboard, Text } from '@react-three/drei';
import type { RefObject } from 'react';
import { useRef } from 'react';
import { Group, Vector3 } from 'three';

import { SVGMarker } from '@/components/Marker';
import { useDistanceScale } from '@/utils/useDistanceScale.ts';

export interface AnnotationEntity {
  id: string;
  vector: Vector3;
  title?: string;
  description?: string;
}
export interface AnnotationStorageEntity {
  id: string;
  vector: number[];
  title?: string;
  description?: string;
}

interface AnnotationProps {
  data?: AnnotationEntity;
  ref?: RefObject<Group | null>;
}

export function Annotation({ data }: AnnotationProps) {
  const markerRef = useRef<Group | null>(null);
  const distanceScale = useDistanceScale(markerRef, 0.2);

  return (
    <group position={data?.vector}>
      <Billboard>
        <group
          ref={markerRef}
          scale={distanceScale}
        >
          <SVGMarker
            url="/marker.svg"
            color="rgba(87,6,291,1)"
          />
        </group>
      </Billboard>

      {data?.title && (
        <Billboard>
          <group scale={distanceScale}>
            <Text
              material-depthTest={false}
              color="white"
              fontSize={0.2}
              anchorX="center"
              anchorY="top"
              outlineColor="black"
              outlineWidth={0.005}
            >
              {data.title}
            </Text>
          </group>
        </Billboard>
      )}
    </group>
  );
}
