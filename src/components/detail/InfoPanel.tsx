import { useState } from 'react';
import type { Product } from '../../types';
import TechnicalSheet from './TechnicalSheet';

interface Props {
  product: Product;
}

export default function InfoPanel({ product }: Props) {
  const [sheetOpen, setSheetOpen] = useState(false);

  return (
    <div className="flex flex-col gap-6 h-full overflow-y-auto">
      <div>
        <p className="text-xs uppercase tracking-widest text-gray-500 mb-2">
          {product.category}
        </p>
        <h1 className="text-2xl font-semibold text-white mb-3">
          {product.name}
        </h1>
        <p className="text-gray-400 text-sm leading-relaxed">
          {product.shortDescription}
        </p>
      </div>

      <button
        onClick={() => setSheetOpen((v) => !v)}
        aria-expanded={sheetOpen}
        className="w-full py-2.5 border border-gray-700 text-gray-300 text-sm font-medium rounded-full hover:border-white hover:text-white transition-colors"
      >
        {sheetOpen ? 'Ocultar ficha técnica' : 'Ficha Técnica Completa'}
      </button>

      <TechnicalSheet
        features={product.technicalSheet.features}
        isOpen={sheetOpen}
        onToggle={() => setSheetOpen((v) => !v)}
      />
    </div>
  );
}