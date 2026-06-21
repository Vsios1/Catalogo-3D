import type { Hotspot } from '../../types';
import HotspotMarker from './HotspotMarker';

interface Props {
  hotspots: Hotspot[];
  onSelect: (hotspot: Hotspot) => void;
}

export default function HotspotLayer({ hotspots, onSelect }: Props) {
  return (
    <>
      {hotspots.map((hotspot) => (
        <HotspotMarker
          key={hotspot.id}
          hotspot={hotspot}
          onClick={() => onSelect(hotspot)}
        />
      ))}
    </>
  );
}