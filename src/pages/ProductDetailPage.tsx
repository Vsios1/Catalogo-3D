import { useParams, useNavigate } from 'react-router-dom';
import { useProduct } from '../hooks/useProduct';
import Viewer3D from '../components/detail/Viewer3D';
import InfoPanel from '../components/detail/InfoPanel';

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = useProduct(id ?? '');

  if (!product) {
    return (
      <div className="h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-gray-400">Producto no encontrado.</p>
        <button
          onClick={() => navigate('/catalog')}
          className="px-6 py-2.5 bg-white text-black text-sm rounded-full hover:bg-gray-200 transition-colors"
        >
          Ver catálogo
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 bg-gray-950">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <button
          onClick={() => navigate('/catalog')}
          className="text-gray-500 hover:text-white text-sm mb-6 flex items-center gap-2 transition-colors"
        >
          ← Volver al catálogo
        </button>

        <div className="flex flex-col lg:flex-row gap-8 h-[80vh]">
          {/* Viewer 3D — 70% */}
          <div className="lg:w-[70%] h-64 lg:h-full">
            <Viewer3D
              modelUrl={product.modelUrl}
              hotspots={product.hotspots}
              fallbackImage={product.previewImage}
            />
          </div>

          {/* Info Panel — 30% */}
          <div className="lg:w-[30%] h-full py-2">
            <InfoPanel product={product} />
          </div>
        </div>
      </div>
    </div>
  );
}