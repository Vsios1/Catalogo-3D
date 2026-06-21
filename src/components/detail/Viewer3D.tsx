import { Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, Center } from '@react-three/drei';
import { useWebGL } from '../../hooks/useWebGL';
import ModelLoader from './ModelLoader';
import HotspotLayer from './HotspotLayer';
import HotspotPopover from './HotspotPopover';
import type { Hotspot } from '../../types';

interface Props {
  modelUrl: string;
  hotspots: Hotspot[];
  fallbackImage: string;
}

function LoadingFallback() {
  return (
    <mesh>
      <boxGeometry args={[0.5, 0.5, 0.5]} />
      <meshBasicMaterial color="#333333" wireframe />
    </mesh>
  );
}

export default function Viewer3D({ modelUrl, hotspots, fallbackImage }: Props) {
  const webglSupported = useWebGL();
  const [activeHotspot, setActiveHotspot] = useState<Hotspot | null>(null);

  if (!webglSupported) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-gray-900 rounded-2xl gap-4">
        <img
          src={fallbackImage}
          alt="Vista previa del producto"
          className="max-h-64 object-contain rounded-xl"
        />
        <p className="text-gray-400 text-sm">
          Tu dispositivo no soporta visualización 3D
        </p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full rounded-2xl overflow-hidden bg-gray-900">
      <Canvas
        camera={{ position: [0, 0.5, 2], fov: 45 }}
        aria-label="Visor 3D interactivo del producto"
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <Suspense fallback={<LoadingFallback />}>
          <Center>
            <ModelLoader url={modelUrl} />
          </Center>
          <HotspotLayer
            hotspots={hotspots}
            onSelect={setActiveHotspot}
          />
        </Suspense>
        <OrbitControls
          enablePan={false}
          minDistance={0.5}
          maxDistance={6}
        />
        <Environment preset="studio" />
      </Canvas>

      <HotspotPopover
        hotspot={activeHotspot}
        onClose={() => setActiveHotspot(null)}
      />

      <div className="absolute bottom-6 right-6 text-xs text-white/30 select-none">
        Arrastra para rotar · Scroll para zoom
      </div>
    </div>
  );
}