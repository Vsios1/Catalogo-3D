import { Link } from 'react-router-dom';
import type { Product } from '../../types';

interface Props {
  product: Product;
}

export default function HeroSection({ product }: Props) {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-gray-50">
      {product.heroImage && (
        <img
          src={product.heroImage}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
      )}
      <div className="relative z-10 text-center max-w-xl px-6">
        <p className="text-xs uppercase tracking-widest text-gray-400 mb-4">
          {product.category}
        </p>
        <h1 className="text-5xl font-semibold tracking-tight text-black mb-4">
          {product.name}
        </h1>
        <p className="text-gray-500 mb-10 text-lg leading-relaxed">
          {product.shortDescription}
        </p>
        <Link
          to="/catalog"
          className="inline-block px-8 py-3 bg-black text-white text-sm font-medium rounded-full hover:bg-gray-800 transition-colors"
        >
          Ver Catálogo
        </Link>
      </div>
    </section>
  );
}