import { useEffect } from 'react';
import type { Hotspot } from '../../types';

interface Props {
  hotspot: Hotspot | null;
  onClose: () => void;
}

export default function HotspotPopover({ hotspot, onClose }: Props) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  if (!hotspot) return null;

  return (
    <div
      className="absolute bottom-6 left-6 z-20 max-w-xs bg-black/80 backdrop-blur-sm text-white rounded-2xl p-5 shadow-xl"
      role="dialog"
      aria-modal="true"
    >
      <div className="flex items-start justify-between gap-4 mb-2">
        <h3 className="text-sm font-semibold leading-snug">{hotspot.title}</h3>
        <button
          onClick={onClose}
          className="text-white/50 hover:text-white text-lg leading-none mt-0.5 flex-shrink-0"
          aria-label="Cerrar"
        >
          ✕
        </button>
      </div>
      <p className="text-xs text-white/70 leading-relaxed">{hotspot.description}</p>
    </div>
  );
}