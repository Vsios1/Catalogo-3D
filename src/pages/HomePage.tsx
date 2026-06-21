import { getFeaturedProduct } from '../data/products';
import HeroSection from '../components/home/HeroSection';

export default function HomePage() {
  const featured = getFeaturedProduct();

  if (!featured) {
    return (
      <div className="h-screen flex items-center justify-center text-gray-400">
        No hay producto destacado.
      </div>
    );
  }

  return <HeroSection product={featured} />;
}