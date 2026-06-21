import type { Feature } from '../../types';

interface Props {
  features: Feature[];
  isOpen: boolean;
  onToggle: () => void;
}

export default function TechnicalSheet({ features, isOpen }: Props) {
  if (!isOpen) return null;

  return (
    <div className="rounded-xl border border-gray-700 overflow-hidden">
      <table className="w-full text-sm">
        <tbody>
          {features.map((f, i) => (
            <tr
              key={f.key}
              className={i % 2 === 0 ? 'bg-gray-900' : 'bg-gray-800/50'}
            >
              <td className="px-4 py-2.5 text-gray-500 font-medium w-1/2">
                {f.key}
              </td>
              <td className="px-4 py-2.5 text-gray-200">
                {f.value}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}