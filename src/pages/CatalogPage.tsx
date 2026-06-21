import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { products, getCategories } from '../data/products';
import ProductCard from '../components/catalog/ProductCard';
import FilterBar from '../components/catalog/FilterBar';

export default function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') ?? '';

  const categories = getCategories();

  const filtered = useMemo(() =>
    activeCategory
      ? products.filter((p) => p.category === activeCategory)
      : products,
    [activeCategory]
  );

  const handleFilter = (category: string) => {
    if (category) {
      setSearchParams({ category });
    } else {
      setSearchParams({});
    }
  };

  return (
    <div className="min-h-screen bg-white pt-24 pb-16 px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10">
          <h1 className="text-3xl font-semibold tracking-tight text-black mb-6">
            Catálogo
          </h1>
          <FilterBar
            categories={categories}
            active={activeCategory}
            onChange={handleFilter}
          />
        </div>

        {filtered.length === 0 ? (
          <p className="text-gray-400 text-sm">
            No hay productos en esta categoría.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}