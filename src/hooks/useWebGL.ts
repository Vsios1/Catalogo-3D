import { useEffect, useState } from 'react';

export const useWebGL = (): boolean => {
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2') || canvas.getContext('webgl');
    setSupported(!!gl);
  }, []);

  return supported;
};