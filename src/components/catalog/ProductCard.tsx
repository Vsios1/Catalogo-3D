import { useNavigate } from 'react-router-dom';
import type { Product } from '../../types';

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const navigate = useNavigate();

  return (
    <div className="group flex flex-col bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-gray-200 hover:shadow-md transition-all duration-300">
      <div className="aspect-square bg-gray-50 overflow-hidden">
        <img
          src={product.previewImage}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-5 flex flex-col gap-3">
        <div>
          <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">
            {product.category}
          </p>
          <h3 className="text-base font-semibold text-black">{product.name}</h3>
        </div>
        <button
          onClick={() => navigate(`/product/${product.id}`)}
          onKeyDown={(e) => e.key === 'Enter' && navigate(`/product/${product.id}`)}
          className="mt-auto w-full py-2.5 border border-black text-black text-sm font-medium rounded-full hover:bg-black hover:text-white transition-colors focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
        >
          Explorar
        </button>
      </div>
    </div>
  );
}