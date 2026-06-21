import { useRef } from 'react';
import { Billboard, Text } from '@react-three/drei';
import type { Hotspot } from '../../types';
import * as THREE from 'three';

interface Props {
  hotspot: Hotspot;
  onClick: () => void;
}

export default function HotspotMarker({ hotspot, onClick }: Props) {
  const meshRef = useRef<THREE.Mesh>(null);

  return (
    <Billboard position={hotspot.position}>
      <mesh
        ref={meshRef}
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
      >
        <circleGeometry args={[0.045, 32]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      <mesh position={[0, 0, -0.001]}>
        <circleGeometry args={[0.055, 32]} />
        <meshBasicMaterial color="#000000" opacity={0.4} transparent />
      </mesh>
      <Text
        position={[0.07, 0, 0.001]}
        fontSize={0.045}
        color="#ffffff"
        anchorX="left"
        anchorY="middle"
        outlineWidth={0.008}
        outlineColor="#000000"
      >
        {hotspot.label}
      </Text>
    </Billboard>
  );
}