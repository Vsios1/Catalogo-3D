import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="h-screen flex flex-col items-center justify-center gap-6 text-center px-6">
      <p className="text-xs uppercase tracking-widest text-gray-400">404</p>
      <h1 className="text-4xl font-semibold text-black">Página no encontrada</h1>
      <p className="text-gray-400 text-sm max-w-xs">
        La página que buscas no existe o fue movida.
      </p>
      <Link
        to="/"
        className="px-6 py-2.5 bg-black text-white text-sm font-medium rounded-full hover:bg-gray-800 transition-colors"
      >
        Volver al inicio
      </Link>
    </div>
  );
}