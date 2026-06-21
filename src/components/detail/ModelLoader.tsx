import { useGLTF } from '@react-three/drei';
import { useEffect } from 'react';

interface Props {
  url: string;
}

export default function ModelLoader({ url }: Props) {
  const { scene } = useGLTF(url);

  useEffect(() => {
    return () => {
      useGLTF.clear(url);
    };
  }, [url]);

  return <primitive object={scene} dispose={null} />;
}